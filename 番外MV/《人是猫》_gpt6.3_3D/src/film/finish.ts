import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

// Orthographic depth is linear. Sampling it at two scales gives tiny contact
// shadows between overlapping locks of hair and the broad soft shading of a toy.
export function makeFinish(renderer: T.WebGLRenderer) {
  const depth = new T.DepthTexture(1, 1, T.UnsignedIntType)
  const frame = new T.WebGLRenderTarget(1, 1, { depthTexture: depth, samples: 4 })
  const uniforms = {
    art: { value: frame.texture }, depth: { value: depth },
    unit: { value: new T.Vector2(1 / 1600, 1 / 900) },
    shadow: { value: 1 },
  }
  const shader = new T.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader: `varying vec2 st;
      void main(){ st = uv; gl_Position=vec4(position,1.); }`,
    fragmentShader: `
      uniform sampler2D art;
      uniform sampler2D depth;
      uniform vec2 unit;
      uniform float shadow;
      varying vec2 st;
      void main(){
        vec4 c = texture2D(art,st);
        float z = texture2D(depth,st).x;
        if(z < 0.999 && c.a > 0.0){
          float ao = 0.;
          float theta = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))) * 2.15;
          vec2 dir = vec2(cos(theta),sin(theta));
          mat2 turn = mat2(-.73737,.67549,-.67549,-.73737);
          for(int i=0;i<24;i++){
            float f = float(i) / 24.;
            float r = 1.3 + f*f*28.;
            float height=(z - texture2D(depth,st + dir * r * unit).x)*5599.;
            float bias = 1.0 + 0.66*f;
            float shade = smoothstep(bias,bias+1.8,height/r) * (1.-smoothstep(100.,430.,height));
            ao += shade * (.98 + 0.42*dir.y - 0.24*dir.x);
            dir = turn*dir;
          }
          float ink = min(.52,ao / 22.);
          c.rgb *= 1. - ink * vec3(.82,.93,.66);
        }
        if(shadow > 0. && c.a < 1.){
          float drop = texture2D(art, st+unit*vec2(14.,17.)).a * shadow * .78 * (1.-c.a);
          c += vec4(.12,.13,.3,1.) * drop;
        }
        gl_FragColor=c;
      }`,
  })
  const plane = new FullScreenQuad(shader)
  return {
    render(scene: T.Scene, camera: T.OrthographicCamera, shadow: number) {
      frame.setSize(renderer.domElement.width, renderer.domElement.height)
      uniforms.shadow.value = shadow
      uniforms.unit.value.set(1 / (camera.right - camera.left), 1 / (camera.top - camera.bottom))
      renderer.setRenderTarget(frame)
      renderer.render(scene, camera)
      renderer.setRenderTarget(null)
      plane.render(renderer)
    },
    dispose() {
      frame.dispose()
      shader.dispose()
      plane.dispose()
    },
  }
}