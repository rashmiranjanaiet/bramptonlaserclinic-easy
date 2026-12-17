import * as T from "three";

// A full-screen shader, with a small advected density field for fluid and combustion.
export function atmosphere(id: number, scene: T.Scene) {
  const field = new Float32Array(128 * 128),
    previous = field.slice(),
    older = field.slice();
  const texture = new T.DataTexture(
    new Uint8Array(field.length),
    128,
    128,
    T.RedFormat,
  );
  texture.magFilter = T.LinearFilter;
  const image = [82, 83, 84, 85, 88].includes(id)
    ? new T.TextureLoader().load("/images/service-selector/05.webp")
    : new T.Texture();
  const uniforms = {
    time: { value: 0 },
    cursor: { value: new T.Vector2(0.5, 0.5) },
    portrait: { value: image },
    density: { value: texture },
  };
  const mat = new T.ShaderMaterial({
    uniforms,
    defines: { MODE: id },
    vertexShader: `
 varying vec2 v;
 void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
 `,
    fragmentShader: `
 varying vec2 v;
 uniform float time;
 uniform vec2 cursor;
 uniform sampler2D portrait,density;
 float hash(vec2 p){return fract(sin(dot(p,vec2(12.89,78.23)))*43758.54);}
 float noise(vec2 p){
 vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);}
 float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=noise(p)*a;p=mat2(1.8,1.1,-1.1,1.8)*p;a*=.5;}return s;}
 void main(){
 float t=time;vec2 p=v-.5;vec2 d=v-cursor;float r=length(d);vec3 rose=vec3(.93,.43,.44),gold=vec3(1.,.83,.63),c=vec3(.12,.04,.14);
 #if MODE==52
 c=mix(rose,gold,.5+.5*sin(t+p.x*4.+sin(p.y*3.+t)));
 #elif MODE==53
 for(int i=0;i<6;i++){float k=float(i);float h=p.y+.22*sin(5.*p.x+t*.6+k*.18)+.18*noise(v*4.+t*.35);c+=mix(vec3(.12,.8,.65),rose,k*.2)*exp(-abs(h)*13.)*.42;}
 #elif MODE==54 || MODE==86 || MODE==87
 float f=texture2D(density,v+.052*(fbm(7.*v-vec2(0,t))-.5)).r;
 #if MODE==87
 c=vec3(.04,.01,.055)+vec3(2.7*f,2.*f*f,1.2*pow(f,4.));
 #elif MODE==86
 c+=vec3(.94,.81,.82)*sqrt(f)*(.6+.8*fbm(v*13.-t*.4));
 #else
 c+=mix(rose,gold,fbm(v*7.+t*.3))*sqrt(f);
 #endif
 #elif MODE==56
 vec2 q=v*vec2(72.,40.);float h=hash(vec2(floor(q.x),1.));q.y+=t*(6.+h*13.);
 float b=hash(floor(q)*6.+floor(fract(q)*vec2(4.,6.)));c=vec3(.02,.9,.58)*step(.47,b)*pow(fract(q.y/22.+h),3.);
 #elif MODE==57
 vec2 q=vec2(p.x,1.)/(abs(p.y)+.04);q.y+=t;
 vec2 g=abs(fract(q)-.5)/fwidth(q);c+=rose*(1.-min(min(g.x,g.y),1.))*.7+gold*.02/(abs(p.y)+.05);
 #elif MODE==58
 for(int i=0;i<24;i++){float k=float(i)*.017;c+=rose*.0009/(.003+abs(p.y+.25*sin(6.*v.x+t+k*6.)+.2-k));}
 #elif MODE==59
 c+=rose*.45+vec3(hash(gl_FragCoord.xy+t)*.26);
 #elif MODE==81
 c+=.55+.45*cos(vec3(0.,1.4,2.6)+fbm(5.*v+fbm(4.*v+t*.3))*10.+t);
 #elif MODE==89
 vec2 q=p-.25*vec2(cos(t),sin(t));c+=gold*.026/(.002+dot(q,q)*4.)+rose*.006/(.003+abs(length(q)-.24));
 #else
 vec2 uv=v;
 #if MODE==82
 uv+=.065*(fbm(v*5.+t)-.5);
 #elif MODE==85
 uv-=d*.48*smoothstep(.0,.18,.26-r);
 #elif MODE==88
 vec2 h=vec2(1./128.,0.);
 uv+=.08*vec2(texture2D(density,v+h).r-texture2D(density,v-h).r,texture2D(density,v+h.yx).r-texture2D(density,v-h.yx).r);
 #endif
 c=texture2D(portrait,uv).rgb;
 #if MODE==83
 c.r=texture2D(portrait,uv+.025*sin(t*3.)).r;c.b=texture2D(portrait,uv-.025*sin(t*3.)).b;
 #elif MODE==84
 c=vec3(.29,.99,.98)*c.r*(.78+.22*sin(v.y*340.+t*8.))+.18*cos(vec3(0.,2.,4.)+v.y*7.+t);
 #elif MODE==85
 c+=.4*exp(-abs(r-.245)*140.);
 #endif
 #endif
 gl_FragColor=vec4(c,1.);
 }`,
  });
  const plane = new T.Mesh(new T.PlaneGeometry(2, 2), mat);
  plane.frustumCulled = false;
  scene.add(plane);
  return {
    dispose() {
      image.dispose();
      texture.dispose();
    },
    tick(t: number, x: number, y: number) {
      uniforms.time.value = t;
      uniforms.cursor.value.set(x, y);
      if (id === 88) {
        // Damped finite-difference wave equation with a moving disturbance.
        for (let j = 1; j < 127; j++)
          for (let i = 1; i < 127; i++) {
            const k = j * 128 + i;
            field[k] =
              0.984 *
              ((previous[k - 1] +
                previous[k + 1] +
                previous[k - 128] +
                previous[k + 128]) *
                0.5 -
                older[k]);
            if ((i - x * 128) ** 2 + (j - y * 128) ** 2 < 5)
              field[k] = Math.sin(t * 13);
            texture.image.data![k] = Math.max(
              0,
              Math.min(255, 128 + field[k] * 112),
            );
          }
        older.set(previous);
        previous.set(field);
        texture.needsUpdate = true;
        return;
      }
      if (![54, 86, 87].includes(id)) return;
      previous.set(field);
      for (let j = 2; j < 126; j++)
        for (let i = 2; i < 126; i++) {
          const k = j * 128 + i,
            fluid = id === 54,
            fire = id === 87;
          const u =
            i +
            1.15 * Math.sin(j * 0.13 + t * 2) +
            0.5 * Math.cos(i * 0.21 - t * 3);
          const v =
            j -
            (fluid
              ? 0.85 * Math.cos(i * 0.12 + t)
              : 1.3 + 0.45 * Math.sin(i * 0.19 + t));
          const idx = Math.floor(u) + 128 * Math.floor(v),
            a = u % 1,
            b = v % 1;
          const sample = (l: number) =>
            previous[l] * (1 - a) + previous[l + 1] * a;
          const f = sample(idx) * (1 - b) + sample(idx + 128) * b;
          const dist = (i - x * 128) ** 2 + (j - y * 128) ** 2;
          const base =
            j < 6 && Math.abs(i - 64) < (fire ? 29 : 7)
              ? Math.random() * 1.6
              : 0;
          field[k] = Math.max(
            base,
            dist < 65 ? 1 : 0,
            f * (fire ? 0.974 : 0.991),
          );
          texture.image.data![k] = Math.min(255, field[k] * 255);
        }
      texture.needsUpdate = true;
    },
  };
}
