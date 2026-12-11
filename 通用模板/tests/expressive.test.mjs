import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import './tpl-loader.mjs';
import * as THREE from 'three';
const {noiseAt,springAt,bakeMotion,rainAt,breatheCamera,mouthAt,faceWithSpeech} = await import('../engine/motion.ts');
const {Actor,ATLAS_META} = await import('../engine/actors.ts');
const {cam} = await import('../engine/core.ts');
const {LOOKS,mixLook} = await import('../engine/kit.ts');
const {postValues} = await import('../engine/post.ts');
const {subtitleStyle} = await import('../engine/subtitle-layout.ts');
const {fontCoverage} = await import('../engine/glyphs.ts');
const {textPreflight} = await import('../engine/text.ts');
const {castPreflight} = await import('../engine/engine.ts');
const {planByCues} = await import('../engine/timeline.ts');
const atlas=()=>({tex:new THREE.Texture(),w:ATLAS_META.w,h:ATLAS_META.h,rects:ATLAS_META.s,anchors:{},url:'test'});
const times=[0,.03,.5,1,1.01,3,8];

test('连续噪声、雨点、机位：正序 / 乱序 / 新实例同值，不共用随机流',()=>{
  const sample=t=>[noiseAt(t,7),rainAt(t,3,8),breatheCamera(cam([0,1,9],[0,1,0]),t,{seed:17})];
  const expected=times.map(sample);
  for(const i of [6,0,3,1,5,2,4])assert.deepEqual(sample(times[i]),expected[i]);
  assert.ok(Math.abs(noiseAt(1-1e-5,7)-noiseAt(1+1e-5,7))<1e-6);
  assert.notEqual(noiseAt(.3,7),noiseAt(.3,8));
  assert.throws(()=>rainAt(0,1,1,0));assert.throws(()=>noiseAt(NaN));
});
test('弹簧：初值、欠阻尼超调、临界与过阻尼收敛、非法输入',()=>{
  for(const d of [0.3,1,2]) {assert.equal(springAt(0,2,8,2,d),2);assert.ok(Math.abs(springAt(20,2,8,2,d)-8)<1e-6);}
  assert.ok(springAt(.25,0,1,2,.3)>1);assert.throws(()=>springAt(1,0,1,0));
});
test('固定步长模拟：过去物理步允许影响未来；查询不受页面历史影响、返回值不能污染缓存',()=>{
  const make=()=>bakeMotion([0,0],3,120,([x,v],t,dt)=>{const a=-18*(x-1)-4*v+noiseAt(t,13)*.1;return [x+(v+a*dt)*dt,v+a*dt];});
  const a=make(),b=make(),expected=times.map(t=>a(t));
  for(const i of [6,3,0,1,5,2,4])assert.deepEqual(b(times[i]),expected[i]);
  const old=a(1);a(1)[0]=99;assert.deepEqual(a(1),old);assert.deepEqual(a(99),a(3));
  assert.throws(()=>bakeMotion([0],1,120,()=>[NaN]));
});
test('口型时间表：句间 / 结束闭口，逆序仍一致，直接连接独立五官 faceState',()=>{
  const cues=[{start:1,end:1.2,open:.8},{start:1.2,end:1.5,open:.3}];
  assert.deepEqual([0,1,1.2,1.5,2].map(t=>mouthAt(t,cues)),[0,.8,.3,0,0]);
  assert.equal(faceWithSpeech({time:1,emotion:'happy',strength:.5},cues).mouth,.8);
  assert.throws(()=>mouthAt(1,[cues[1],cues[0]]));
});
test('造型过渡：单卡单材质，双端显式参数，begin 复位，脚底锚点不动',()=>{
  const a=new Actor(atlas(),'whale');a.begin();a.transition('whale_idle','whale_wave',.4);
  const digest=a.stateLine(),count=a.holder.children.length;
  assert.match(digest,/过渡=whale_idle,whale_wave,0.4/);
  a.begin();a.set('whale_idle');a.begin();a.transition('whale_idle','whale_wave',.4);
  assert.equal(a.stateLine(),digest);assert.equal(a.holder.children.length,count);
  a.begin();assert.match(a.stateLine(),/过渡=$/);assert.equal(a.probe().bad,null);
  assert.throws(()=>a.transition('missing','whale_wave',.4));assert.throws(()=>a.transition('whale_idle','whale_wave',NaN));
});
test('连续光照插值允许自定义色，不是只切14个预设',()=>{
  assert.deepEqual(mixLook(LOOKS.day,LOOKS.night,0),LOOKS.day);
  assert.deepEqual(mixLook(LOOKS.day,LOOKS.night,1),LOOKS.night);
  const m=mixLook(LOOKS.day,LOOKS.night,.5);assert.notEqual(m.sun,LOOKS.day.sun);assert.notEqual(m.sun,LOOKS.night.sun);
});
test('每镜后处理参数缺省复位，不继承上一镜；非法数值拒绝',()=>{
  assert.equal(postValues({bloom:.5}).bloom,.5);assert.equal(postValues({}).bloom,0);
  for(const o of [{focus:0},{aperture:99},{bloom:NaN},{vignette:2}])assert.throws(()=>postValues(o));
});
test('字幕可上 / 下 / 居中、左右对齐、关闭，不依赖动画与固定底栏',()=>{
  assert.equal(subtitleStyle({anchor:'top',align:'left',inset:90},.5).padding,45);
  assert.equal(subtitleStyle({anchor:'top'}).justifyContent,'flex-start');
  assert.equal(subtitleStyle({hidden:true}).display,'none');assert.throws(()=>subtitleStyle({fontScale:NaN}));
});
test('第二套字体真实入库并有OFL；文字预检按选中字体，不接受任意系统字体',()=>{
  const font=fontCoverage(fs.readFileSync(new URL('../engine/assets/fonts/ZCOOLXiaoWei-Regular.ttf',import.meta.url)));
  const p={kind:'mv',lines:['明天你好'],font:'serif'};
  assert.ok(font.count>6000);assert.equal(textPreflight(p,[],font).problems.length,0);
  assert.ok(textPreflight(p,[{shot:'x',text:'你好',font:'20px sans-serif'}],font).problems.length);
  assert.equal(textPreflight(p,[{shot:'x',text:'你好',font:'20px "ZCOOL XiaoWei"'}],font).problems.length,0);
  assert.match(fs.readFileSync(new URL('../engine/assets/fonts/OFL-ZCOOLXiaoWei.txt',import.meta.url),'utf8'),/SIL OPEN FONT LICENSE/);
});
test('角色预检也比较光照与后处理，不只是角色状态',()=>{
  let calls=0;
  const def={id:'X',look:'day',title:'',note:'',cast:[],post:()=>({bloom:++calls/100}),build:()=>()=>cam([0,1,9],[0,1,0])};
  const tl=planByCues([0],[.2],[{id:'X'}],{tail:0,lead:0,minGap:0,beat:'none'});
  assert.ok(castPreflight([def],tl,atlas()).problems.some(p=>p.includes('后处理')));
});
