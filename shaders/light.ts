export const vertex = `
varying vec2 tex;
void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`;
export const fragment = `
uniform float time;
varying vec2 tex;
void main(){
 float d=abs(tex.y-.5);
 float wave=pow(.5+.5*cos(12.*tex.x-time),14.);
 float core=1.-smoothstep(.008,.026,d);
 float edge=smoothstep(0.,.1,tex.x)*(1.-smoothstep(.92,1.,tex.x));
 vec3 hue=mix(vec3(1.,.035,.045),vec3(1.,.96,.88),core*(.36+wave*.64));
 gl_FragColor=vec4(hue,edge*(core+.49*exp(-9.*d)+wave*.34*exp(-4.*d)));
}`;
export const organic = `
#include <begin_vertex>
transformed.y+=.047*sin(position.x*4.+phase)*cos(position.z*3.+phase*.4);
`;
