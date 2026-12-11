// 可选视觉语言：曲线纸带 / 疏密雨点 / 低机位长焦。不是统一套在所有作品上的滤镜。
import * as THREE from 'three';
import { cam, type ShotDef } from '@tpl/core';
import { LOOKS, mixLook } from '@tpl/kit';
import { noiseAt, rainAt, springAt } from '@tpl/motion';

export const EXPRESSIVE_SHOT: ShotDef = {
  id: 'EX', look: 'night', title: '风与回声', note: '可选曲面舞台，连续变光、带惯性的纸带、景深、轻微呼吸机位；不继承固定小屋构图。', cast: ['whale'],
  cameraMotion: { seed: 27, position: 0.012, roll: 0.001, punch: 0 },
  lighting: f => mixLook(LOOKS.night, { ...LOOKS.golden, top: 0x577d91, hor: 0xf5d6c8 }, f.u),
  post: f => ({ focus: 9, focusRange: 2.2, aperture: 3, bloom: 0.18, threshold: 0.72, radius: 7, saturation: 0.88 + f.u * 0.12, vignette: 0.14 }),
  build(k) {
    const floor = new THREE.Mesh(new THREE.CircleGeometry(45, 80), new THREE.MeshToonMaterial({color: 0x365460}));
    floor.rotation.x = -Math.PI/2; k.add(floor);
    const ribbons = Array.from({length: 5}, (_, i) => {
      const geometry = new THREE.PlaneGeometry(0.28 + i * 0.06, 5, 1, 24);
      const mesh = new THREE.Mesh(geometry, new THREE.MeshToonMaterial({color: [0xe8c6c0,0x8dbab3,0xe9d49c][i%3], side: THREE.DoubleSide}));
      k.add(mesh, (i-2)*2.4, 3, -2-i); return {mesh, original: Array.from(geometry.attributes.position.array)};
    });
    const rain = Array.from({length: 32}, () => {
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.018,4,3), new THREE.MeshBasicMaterial({color:0xb6dde7})); drop.scale.y = 5; k.add(drop); return drop;
    });
    const whale = k.actor('whale');
    return f => {
      ribbons.forEach(({mesh,original},i) => {
        const p = mesh.geometry.attributes.position;
        for(let j=0;j<p.count;j++) {
          const x=original[j*3],y=original[j*3+1],z=original[j*3+2],free=(2.5-y)/5;
          p.setXYZ(j,x+free*noiseAt(f.T*.7-free*.9,i+8)*.65,y,z+free*Math.sin(f.T*1.6-free*2+i)*.45);
        }
        p.needsUpdate=true; mesh.geometry.computeVertexNormals();
      });
      rain.forEach((drop,i)=>{const p=rainAt(f.T,i,47);drop.position.set(p.x,p.y,p.z-5);});
      const p = Math.max(0,Math.min(1,(f.t-1)/.25));
      whale.transition('whale_idle','whale_wave',p).at(0,0,0).tilt(noiseAt(f.T*.8,19)*.015).lift(springAt(f.t,0,.025,1,.6));
      // 同一段曲线噪声不同相位，而不是所有物体同时正弦摆动。
      return cam([1.4,.95,9],[-.25,1.15,0],f.u<.5?48:48+(f.u-.5)*4);
    };
  },
};
