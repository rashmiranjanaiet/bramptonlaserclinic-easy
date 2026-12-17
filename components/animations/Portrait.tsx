"use client";

import { useEffect, useRef } from "react";

// Sample the very same optimized image as the <img>. UVs account for object-fit
// and the art direction on mobile. The HTML image is always the fallback.
const vertex = `#version 300 es
out vec2 uv;
void main(){
 vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 uv=vec2(p.x,1.-p.y);
 gl_Position=vec4(p*2.-1.,0.,1.);
}`;
const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D photo;
uniform vec4 crop;
uniform vec4 lens;
uniform float age;
uniform float water;
void main(){
 vec2 offset=uv-lens.xy;
 vec2 d=offset*vec2(lens.z,1.);
 float r=length(d);
 float glass=1.-smoothstep(.095,.17,r);
 float intensity=lens.w;
 float ring=exp(-abs(r-.15)*250.);
 float wave=sin(86.*r-6.*age)*exp(-r*6.)*.013;
 float intro=1.-smoothstep(0.,1.8,age);
 vec2 fluid=vec2(sin(uv.y*15.+age*5.),cos(uv.x*16.-age*3.))*.017*intro;
 vec2 pos=uv+fluid+intensity*(offset*((water*.6+.4)*wave/(r+.001)-.19*glass));
 vec2 pixel=pos*crop.xy+crop.zw;
 vec2 prism=.018*d*(intensity*glass+intro);
 vec3 c=vec3(texture(photo,pixel+prism).r,texture(photo,pixel).g,texture(photo,pixel-prism).b);
 float gleam=exp(-abs(uv.x-uv.y*.33+1.-mod(age*.44,3.))*16.);
 color=vec4(c+intensity*(ring*.42+glass*.03)+vec3(1.,.88,.72)*.17*gleam,1.);
}`;
export default function Portrait({
  paused = false,
  water = false,
}: {
  paused?: boolean;
  water?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      image = canvas.previousElementSibling as HTMLImageElement;
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    if (paused || pref.matches) return;
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;
    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    const bind = (key: string) => gl.getUniformLocation(program, key);
    const crop = bind("crop"),
      lens = bind("lens"),
      time = bind("age");
    gl.uniform1f(bind("water"), Number(water));
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    let frame = 0,
      last = 0,
      ready = false,
      visible = false,
      x = 0.48,
      y = 0.52,
      tx = x,
      ty = y,
      amount = 0,
      inside = false;
    const start = performance.now();
    function animate(now: number) {
      frame = requestAnimationFrame(animate);
      if (now - last < 31) return;
      last = now;
      const age = Math.max(0, now - start) / 1000;
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      amount += ((inside ? 1 : 0) - amount) * 0.15;
      gl!.uniform1f(time, age);
      gl!.uniform4f(lens, x, y, canvas.width / canvas.height, amount);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      canvas.style.opacity = "1";
    }
    const run = () => {
      cancelAnimationFrame(frame);
      if (visible && ready && !pref.matches)
        frame = requestAnimationFrame(animate);
      else canvas.style.opacity = "0";
    };
    const fit = () => {
      if (!ready) return;
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(devicePixelRatio, 1400 / Math.max(w, h));
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      gl.viewport(0, 0, canvas.width, canvas.height);
      const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
      const sx = w / image.naturalWidth / scale,
        sy = h / image.naturalHeight / scale;
      const [ox, oy] = getComputedStyle(image)
        .objectPosition.split(" ")
        .map((v) => parseFloat(v) / 100);
      gl.uniform4f(crop, sx, sy, (1 - sx) * ox, (1 - sy) * oy);
    };
    const load = () => {
      if (!image.naturalWidth) return;
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image,
      );
      ready = true;
      fit();
      run();
    };
    const move = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      tx = (e.clientX - rect.left) / rect.width;
      ty = (e.clientY - rect.top) / rect.height;
      inside = true;
    };
    const out = () => {
      inside = false;
    };
    const host = canvas.parentElement!;
    const resize = new ResizeObserver(fit);
    resize.observe(canvas);
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    });
    seen.observe(canvas);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerdown", move);
    host.addEventListener("pointerleave", out);
    pref.addEventListener("change", run);
    image.addEventListener("load", load);
    if (image.complete) load();
    return () => {
      cancelAnimationFrame(frame);
      canvas.style.opacity = "0";
      pref.removeEventListener("change", run);
      image.removeEventListener("load", load);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", move);
      host.removeEventListener("pointerleave", out);
      seen.disconnect();
      resize.disconnect();
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
      if (!canvas.isConnected)
        gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [paused, water]);
  return <canvas ref={ref} className="optics" aria-hidden="true" />;
}
