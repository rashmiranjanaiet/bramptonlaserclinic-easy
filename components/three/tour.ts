import * as T from "three";
import { getImageProps } from "next/image";
import { services } from "@/data/clinic";

// Recycle three frames along an infinite corridor. Movement is in world space.
// The spring carries the camera through the aperture before settling at a photo.
export function tour(host: HTMLElement, target: () => number) {
  const canvas = document.createElement("canvas");
  if (!canvas.getContext("webgl2", { antialias: true, alpha: true })) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(46, 1, 0.05, 26);
  const loader = new T.TextureLoader(),
    textures = new Map<number, T.Texture>();
  const width = services.length;
  let active = true;
  function photo(index: number) {
    const n = ((index % width) + width) % width;
    if (!textures.has(n)) {
      const { props } = getImageProps({
        src: `/images/service-selector/0${n + 1}.webp`,
        width: 600,
        height: 600,
        alt: "",
      });
      const tex = loader.load(props.src, (t) => {
        if (!active) return;
        const r = t.image.width / t.image.height;
        t.repeat.set(Math.min(1, 1 / r), Math.min(1, r));
        t.offset.set((1 - t.repeat.x) / 2, (1 - t.repeat.y) / 2);
        host.dataset.ready = "true";
      });
      tex.colorSpace = T.SRGBColorSpace;
      textures.set(n, tex);
    }
    return textures.get(n)!;
  }
  const rings = Array.from({ length: 17 }, (_, i) => {
    const mat = new T.MeshStandardMaterial({
      color: i % 3 === 0 ? 0xffc783 : 0xe59691,
      metalness: 0.48,
      roughness: 0.32,
    });
    const rim = new T.Mesh(
      new T.TorusGeometry(1.45, i % 3 === 0 ? 0.022 : 0.008, 8, 104),
      mat,
    );
    scene.add(rim);
    return rim;
  });
  const frames = [-1, 0, 1].map((offset) => {
    const mesh = new T.Mesh(
      new T.CircleGeometry(1.31, 96),
      new T.MeshBasicMaterial({ map: photo(offset), transparent: true }),
    );
    scene.add(mesh);
    return mesh;
  });
  const profile = frames[0].geometry.attributes.position.array.slice();
  const light = new T.DirectionalLight(0xffeacf, 3.5);
  light.position.set(1, 4, 6);
  scene.add(light, new T.AmbientLight(0xffddd9, 1.6));
  let x = 0,
    y = 0,
    frame = 0,
    time = 0,
    position = -0.41,
    velocity = 0;
  function move(e: PointerEvent) {
    const bounds = host.getBoundingClientRect();
    x = (e.clientX - bounds.x) / bounds.width - 0.5;
    y = 0.5 - (e.clientY - bounds.y) / bounds.height;
  }
  function leave() {
    x = y = 0;
  }
  function render(now: number) {
    frame = requestAnimationFrame(render);
    if (now - time < 22) return;
    const dt = Math.min((now - time) / 1000, 0.04);
    time = now;
    velocity += (target() - position) * 55 * dt;
    velocity *= Math.exp(-11 * dt);
    position += velocity * dt;
    const travel = position * 6;
    const near = Math.round(position);
    camera.position.set(
      x * 0.54 + 0.12 * Math.sin(travel),
      y * 0.42,
      4.24 - travel,
    );
    camera.lookAt(0, 0, -travel);
    frames.forEach((mesh, n) => {
      const index = near + n - 1,
        delta = position - index;
      mesh.position.z = -index * 6;
      mesh.material.map = photo(index);
      mesh.material.opacity = T.MathUtils.clamp(
        1.15 - Math.abs(delta) * 1.97,
        0,
        1,
      );
      mesh.visible = mesh.material.opacity > 0.01;
      const pos = mesh.geometry.attributes.position;
      // Morph a circular photograph into a soft five-lobed aperture during flight.
      const blend = 0.024 + 0.085 * Math.min(1, Math.abs(velocity));
      for (let i = 1; i < pos.count; i++) {
        const a = (i * 2 * Math.PI) / (pos.count - 2);
        const r = 1 + blend * Math.sin(5 * a + now * 0.0015);
        pos.setXYZ(
          i,
          profile[3 * i] * r,
          profile[3 * i + 1] * r,
          0.08 * Math.cos(3 * a + now * 0.001),
        );
      }
      pos.needsUpdate = true;
    });
    rings.forEach((rim, i) => {
      const z = ((((travel + 30 + i * 0.76) % 12.92) + 12.92) % 12.92) - 9.4;
      rim.position.set(
        0.18 * Math.sin(z * 0.54 + travel),
        0.1 * Math.cos(z),
        z - travel,
      );
      rim.rotation.set(
        0.14 * Math.sin(i + now * 0.0006),
        0.18 * Math.cos(i + now * 0.0008),
        now * 0.00035 + i,
      );
      const size = 1.14 + 0.05 * Math.cos(now * 0.001 + i);
      rim.scale.set(size, size * 0.96, 1);
    });
    renderer.render(scene, camera);
  }
  const watch = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting) frame = requestAnimationFrame(render);
  });
  const resize = new ResizeObserver(() => {
    const w = host.clientWidth,
      h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });
  host.append(canvas);
  resize.observe(host);
  watch.observe(host);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  return () => {
    active = false;
    cancelAnimationFrame(frame);
    watch.disconnect();
    resize.disconnect();
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", leave);
    textures.forEach((t) => t.dispose());
    for (const obj of [...frames, ...rings]) {
      obj.geometry.dispose();
      obj.material.dispose();
    }
    renderer.dispose();
    canvas.remove();
    delete host.dataset.ready;
  };
}
