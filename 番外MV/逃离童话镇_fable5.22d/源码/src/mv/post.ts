/**
 * 后期合成（WebGL2）：场景层 → 线条抖动 / 故障 / 径向模糊 / 色散 / 辉光 / 渐变映射 / 暗角 / 扫描线 / 遮幅
 * → 叠加清晰的文字层（只带极轻的色散与光晕）→ 颗粒 / 闪白 / 淡出。
 * 文字不吃场景特效，所以始终锐利。没有 WebGL2 时退回纯 2D 合成。
 */
export interface Post {
  ca: number; bloom: number; grain: number; vig: number; glitch: number; zoom: number;
  flash: number; fc: [number, number, number]; inv: number;
  gAmt: number; gA: [number, number, number]; gB: [number, number, number];
  scan: number; bars: number; shx: number; shy: number; boil: number; fade: number; sat: number; punch: number; tca: number;
}
export const defPost = (): Post => ({
  ca: 0.0025, bloom: 0.55, grain: 0.07, vig: 0.55, glitch: 0, zoom: 0, flash: 0, fc: [1, 1, 1], inv: 0,
  gAmt: 0, gA: [0.08, 0.02, 0.12], gB: [1, 0.92, 0.85], scan: 0.12, bars: 0, shx: 0, shy: 0, boil: 0.6, fade: 0, sat: 1, punch: 0, tca: 0.0008,
});
export const hex3 = (h: string): [number, number, number] => { const n = parseInt(h.slice(1), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };

const VS = `#version 300 es
in vec2 p; out vec2 vUv; void main(){ vUv = p*0.5+0.5; gl_Position = vec4(p,0.,1.); }`;
const FS = `#version 300 es
precision highp float;
uniform sampler2D uS, uT; uniform float uTime; uniform vec2 uRes, uSh;
uniform float uCA,uBloom,uGrain,uVig,uGlitch,uZoom,uFlash,uInv,uGAmt,uScan,uBars,uBoil,uFade,uSat,uPunch,uTCA;
uniform vec3 uFC,uGA,uGB;
in vec2 vUv; out vec4 o;
float h(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453); }
vec3 ca(vec2 uv){
  vec2 d = uv-0.5; float k = uCA*(0.4+2.2*dot(d,d));
  return vec3(texture(uS,0.5+d*(1.0+k*2.0)).r, texture(uS,uv).g, texture(uS,0.5+d*(1.0-k*2.0)).b);
}
void main(){
  vec2 uv = vUv, c = uv-0.5;
  float bt = floor(uTime*12.0);
  vec2 suv = 0.5 + c/(1.0+uPunch) + uSh;
  suv += uBoil*0.0011*vec2(sin(uv.y*43.0+bt*1.7)+sin(uv.y*17.0-bt*2.9), cos(uv.x*39.0+bt*2.3)+cos(uv.x*13.0-bt*1.3));
  float sl = floor(uv.y*26.0+bt*3.0), gr = h(vec2(sl,bt));
  suv.x += uGlitch*step(0.7,gr)*(h(vec2(sl+3.0,bt))-0.5)*0.16;
  suv.y += uGlitch*step(0.95,h(vec2(bt,3.0)))*0.03;
  vec3 col;
  if(uZoom>0.002){ col=vec3(0.); vec2 d=suv-0.5; for(int i=0;i<7;i++){ col+=ca(0.5+d*(1.0-uZoom*float(i)*0.02)); } col/=7.0; }
  else col = ca(suv);
  vec2 px = 1.0/uRes; vec3 bl = vec3(0.);
  for(int i=0;i<4;i++){ float a = float(i)*1.5708+0.6; vec2 dv = vec2(cos(a),sin(a));
    bl += textureLod(uS,suv+dv*px*9.0,3.5).rgb*0.14 + textureLod(uS,suv+dv*px*26.0,5.0).rgb*0.11; }
  bl = max(bl-0.3,0.0)*1.7; col = 1.0-(1.0-col)*(1.0-clamp(bl*uBloom,0.0,1.0));
  float l = dot(col,vec3(.299,.587,.114));
  col = mix(col, mix(uGA,uGB,smoothstep(0.0,1.0,l))*(0.55+0.75*l), uGAmt);
  col = mix(vec3(dot(col,vec3(.299,.587,.114))), col, uSat);
  col = mix(col, 1.0-col, uInv);
  col *= 1.0 - uVig*smoothstep(0.32,0.98,length(c*vec2(1.0,0.82)));
  col *= 1.0 - uScan*0.5*step(0.5,fract(uv.y*270.0));
  float bar = step(uv.y,uBars)+step(1.0-uBars,uv.y); col *= 1.0-min(bar,1.0);
  vec4 tr = texture(uT,uv+vec2(uTCA,0.)), tg = texture(uT,uv), tb = texture(uT,uv-vec2(uTCA,0.));
  vec3 glow = textureLod(uT,uv,3.0).rgb*0.22;
  col += glow*(1.0-tg.a);
  col = vec3(col.r*(1.0-tr.a)+tr.r, col.g*(1.0-tg.a)+tg.g, col.b*(1.0-tb.a)+tb.b);
  col += (h(uv*uRes+fract(uTime)*91.7)-0.5)*uGrain;
  col = mix(col, uFC, clamp(uFlash,0.,1.));
  col *= 1.0-uFade;
  o = vec4(col,1.0);
}`;

export class Compositor {
  ok = false;
  private gl: WebGL2RenderingContext | null = null;
  private g2: CanvasRenderingContext2D | null = null;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private texS: WebGLTexture | null = null; private texT: WebGLTexture | null = null;
  constructor(private out: HTMLCanvasElement, allowGL = true) {
    const gl = allowGL ? out.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }) : null;
    if (!gl) { this.g2 = out.getContext('2d'); return; }
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader'); return s; };
    try {
      const pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr) || 'link');
      gl.useProgram(pr);
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      for (const n of ['uS', 'uT', 'uTime', 'uRes', 'uSh', 'uCA', 'uBloom', 'uGrain', 'uVig', 'uGlitch', 'uZoom', 'uFlash', 'uInv', 'uGAmt', 'uScan', 'uBars', 'uBoil', 'uFade', 'uSat', 'uPunch', 'uTCA', 'uFC', 'uGA', 'uGB']) this.u[n] = gl.getUniformLocation(pr, n);
      const tex = () => { const t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
      this.texS = tex(); this.texT = tex();
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      this.gl = gl; this.ok = true;
    } catch (e) { console.warn('[post] WebGL2 不可用，退回 2D 合成', e); this.gl = null; this.g2 = null; }
  }
  get webgl() { return !!this.gl; }
  render(scene: HTMLCanvasElement, txt: HTMLCanvasElement, p: Post, t: number) {
    const gl = this.gl, w = this.out.width, h = this.out.height;
    if (!gl) {
      const g = this.g2; if (!g) return;
      g.globalAlpha = 1; g.filter = 'none'; g.drawImage(scene, 0, 0, w, h);
      if (p.bars > 0) { g.fillStyle = '#000'; g.fillRect(0, 0, w, h * p.bars); g.fillRect(0, h * (1 - p.bars), w, h * p.bars); }
      g.drawImage(txt, 0, 0, w, h);
      if (p.flash > 0.01) { g.fillStyle = `rgba(${p.fc[0] * 255 | 0},${p.fc[1] * 255 | 0},${p.fc[2] * 255 | 0},${Math.min(1, p.flash)})`; g.fillRect(0, 0, w, h); }
      if (p.fade > 0.01) { g.fillStyle = `rgba(0,0,0,${Math.min(1, p.fade)})`; g.fillRect(0, 0, w, h); }
      return;
    }
    gl.viewport(0, 0, w, h);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.texS);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, scene); gl.generateMipmap(gl.TEXTURE_2D);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.texT);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, txt); gl.generateMipmap(gl.TEXTURE_2D);
    const u = this.u;
    gl.uniform1i(u.uS, 0); gl.uniform1i(u.uT, 1); gl.uniform1f(u.uTime, t); gl.uniform2f(u.uRes, w, h); gl.uniform2f(u.uSh, p.shx, p.shy);
    gl.uniform1f(u.uCA, p.ca); gl.uniform1f(u.uBloom, p.bloom); gl.uniform1f(u.uGrain, p.grain); gl.uniform1f(u.uVig, p.vig);
    gl.uniform1f(u.uGlitch, p.glitch); gl.uniform1f(u.uZoom, p.zoom); gl.uniform1f(u.uFlash, p.flash); gl.uniform1f(u.uInv, p.inv);
    gl.uniform1f(u.uGAmt, p.gAmt); gl.uniform1f(u.uScan, p.scan); gl.uniform1f(u.uBars, p.bars); gl.uniform1f(u.uBoil, p.boil);
    gl.uniform1f(u.uFade, p.fade); gl.uniform1f(u.uSat, p.sat); gl.uniform1f(u.uPunch, p.punch); gl.uniform1f(u.uTCA, p.tca);
    gl.uniform3fv(u.uFC, p.fc); gl.uniform3fv(u.uGA, p.gA); gl.uniform3fv(u.uGB, p.gB);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
