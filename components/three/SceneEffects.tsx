"use client";
import { useRef, useEffect, useState } from "react";
import * as T from "three";
import { BVHLoader } from "three/examples/jsm/loaders/BVHLoader.js";
import { atmosphere } from "./Atmosphere";

function build(
  scene: T.Scene,
  camera: T.PerspectiveCamera,
  id: number,
  inline: boolean,
) {
  const root = new T.Group();
  scene.add(root);
  const gold = new T.MeshStandardMaterial({
    color: 0xffc79a,
    metalness: 0.53,
    roughness: 0.26,
  });
  const blush = new T.MeshStandardMaterial({
    color: 0xffdecb,
    roughness: 0.36,
  });
  const ruby = new T.MeshStandardMaterial({ color: 0xa1375a, roughness: 0.28 });
  const dark = new T.MeshBasicMaterial({ color: 0x391734 });
  const ball = new T.SphereGeometry(1, 48, 32);
  function ellipsoid(
    parent: T.Object3D,
    mat: T.Material,
    pos: number[],
    size: number[],
  ) {
    const mesh = new T.Mesh(ball, mat);
    mesh.position.fromArray(pos);
    mesh.scale.fromArray(size);
    parent.add(mesh);
    return mesh;
  }
  const light = new T.DirectionalLight(0xfff1de, 3.1);
  light.position.set(3, 5, 4);
  scene.add(light, new T.HemisphereLight(0xffeeee, 0xd06899, 1.6));
  const { sin, cos } = Math;
  let active = true;
  let danceTime = -Infinity;
  let tick = (t: number, x: number, y: number, amp: number) => {};
  let dispose = () => {};
  if ([51, 55, 60, 46, 101].includes(id)) {
    const count = id === 60 ? 62 : 2400,
      geometry = new T.BufferGeometry(),
      positions = new Float32Array(count * 3);
    const seed = Array.from({ length: count }, () =>
      new T.Vector3().randomDirection().multiplyScalar(0.4 + Math.random() * 2),
    );
    geometry.setAttribute("position", new T.BufferAttribute(positions, 3));
    const cloud = new T.Points(
      geometry,
      new T.PointsMaterial({
        color: 0xffcd9e,
        size: id === 60 ? 0.062 : 0.028,
      }),
    );
    cloud.frustumCulled = false;
    root.add(cloud);
    const lines = new T.LineSegments(
      new T.BufferGeometry(),
      new T.LineBasicMaterial({
        transparent: true,
        opacity: 0.4,
        color: 0xffcdb9,
      }),
    );
    lines.frustumCulled = false;
    if (id === 60) {
      lines.geometry.setAttribute(
        "position",
        new T.BufferAttribute(new Float32Array(count * count * 3), 3),
      );
      root.add(lines);
    }
    tick = (t) => {
      const links: number[] = [];
      seed.forEach((v, i) => {
        const a = i * 0.13,
          b = i * 0.91;
        const point = v.clone();
        if (id === 101)
          point
            .set(
              (1 + 0.35 * cos(b)) * cos(a),
              (1 + 0.35 * cos(b)) * sin(a),
              0.35 * sin(b),
            )
            .addScaledVector(v, (1 - cos(t * 1.7)) ** 3 * 0.4);
        if (id === 46) point.multiplyScalar(0.03 + (t % 3) ** 0.65 * 2);
        if (id === 51)
          point.set(
            v.x * 2,
            ((v.y + 3 + t * (0.15 + (i % 5) * 0.05)) % 5) - 2.5,
            v.z,
          );
        if (id === 55)
          point.set(v.x * 2, v.y * 2, ((v.z * 3 + 10 + t * 2) % 10) - 5);
        if (id === 60) {
          point.x += 0.4 * sin(t + a);
          point.y += 0.4 * cos(t + b);
          for (let j = 0; j < i; j++) {
            const other = new T.Vector3().fromArray(positions, 3 * j);
            if (other.distanceTo(point) < 0.84)
              links.push(...other.toArray(), ...point.toArray());
          }
        }
        point.toArray(positions, i * 3);
      });
      if (id === 60) {
        const attr = lines.geometry.attributes.position;
        attr.array.set(links);
        attr.needsUpdate = true;
        lines.geometry.setDrawRange(0, links.length / 3);
      }
      geometry.attributes.position.needsUpdate = true;
      root.rotation.y = t * (id === 55 ? 0.03 : 0.18);
    };
  } else if (id >= 51 && id <= 89) {
    const fx = atmosphere(id, scene);
    tick = fx.tick;
    dispose = fx.dispose;
  } else if (id === 97) {
    new BVHLoader().load("/models/pirouette.bvh", ({ skeleton, clip }) => {
      if (!active) return;
      const hip = skeleton.bones[0];
      root.add(hip);
      root.scale.setScalar(0.017);
      const mixer = new T.AnimationMixer(hip);
      mixer.clipAction(clip).play();
      const links = skeleton.bones.slice(1).map((bone) => {
        const joint = ellipsoid(root, blush, [0, 0, 0], [2, 2, 2]),
          rod = ellipsoid(root, gold, [0, 0, 0], [1, 1, 1]);
        return () => {
          const v = root.worldToLocal(bone.getWorldPosition(new T.Vector3())),
            w = root.worldToLocal(
              bone.parent!.getWorldPosition(new T.Vector3()),
            );
          joint.position.copy(v);
          rod.position.lerpVectors(v, w, 0.5);
          rod.scale.set(1.45, 1.45, v.distanceTo(w) / 2);
          rod.lookAt(bone.getWorldPosition(new T.Vector3()));
        };
      });
      tick = (t) => {
        mixer.setTime(t);
        root.position.copy(hip.position).multiplyScalar(-0.017);
        root.updateMatrixWorld(true);
        links.forEach((fn) => fn());
      };
    });
  } else if (id === 43 || id === 44 || (id >= 91 && id <= 96)) {
    const head = new T.Group();
    root.add(head);
    head.position.y = 0.84;
    ellipsoid(head, blush, [0, 0, 0], [0.64, 0.56, 0.56]);
    ellipsoid(root, ruby, [0, -0.17, 0], [0.43, 0.56, 0.33]);
    const eyes = [-1, 1].map((s) => {
      ellipsoid(head, blush, [s * 0.23, 0.02, 0.495], [0.154, 0.175, 0.07]);
      const eye = ellipsoid(
        head,
        dark,
        [s * 0.23, 0.02, 0.55],
        [0.075, 0.096, 0.035],
      );
      ellipsoid(eye, blush, [-0.26, 0.33, 0.86], [0.2, 0.19, 0.18]);
      ellipsoid(head, gold, [s * 0.6, 0, 0], [0.09, 0.18, 0.13]);
      return eye;
    });
    const mouth = ellipsoid(head, ruby, [0, -0.2, 0.52], [0.105, 0.025, 0.028]);
    const limbs = [-1, 1].map((s) => {
      const arm = new T.Group(),
        leg = new T.Group(),
        knee = new T.Group();
      root.add(arm, leg);
      leg.add(knee);
      arm.position.set(0.44 * s, 0.18, 0);
      leg.position.set(0.21 * s, -0.52, 0);
      knee.position.y = -0.42;
      ellipsoid(arm, blush, [0, -0.4, 0], [0.118, 0.47, 0.13]);
      ellipsoid(leg, ruby, [0, -0.21, 0], [0.155, 0.32, 0.155]);
      ellipsoid(knee, blush, [0, -0.22, 0], [0.127, 0.28, 0.127]);
      ellipsoid(knee, gold, [0, -0.47, 0.08], [0.16, 0.11, 0.25]);
      return { s, arm, leg, knee };
    });
    // Retarget the supplied BVH onto the guide's simplified skeleton.
    let pose: ((seconds: number) => void) | undefined;
    if (inline && id === 96)
      new BVHLoader().load("/models/pirouette.bvh", ({ skeleton, clip }) => {
        if (!active) return;
        const hip = skeleton.bones[0],
          mixer = new T.AnimationMixer(hip);
        mixer.clipAction(clip).play();
        const bones = new Map(skeleton.bones.map((b) => [b.name, b]));
        const local = (name: string) =>
          hip.worldToLocal(bones.get(name)!.getWorldPosition(new T.Vector3()));
        const down = new T.Vector3(0, -1, 0);
        pose = (seconds) => {
          if (seconds < 0 || seconds > clip.duration) return;
          const weight = Math.min(
            1,
            seconds * 4,
            (clip.duration - seconds) * 4,
          );
          mixer.setTime(seconds);
          hip.updateMatrixWorld(true);
          root.quaternion.slerp(hip.quaternion, weight);
          const relativeHead = hip.quaternion
            .clone()
            .invert()
            .multiply(
              bones.get("head")!.getWorldQuaternion(new T.Quaternion()),
            );
          head.quaternion.slerp(relativeHead, weight);
          for (const { s, arm, leg, knee } of limbs) {
            const side = s === 1 ? "l" : "r";
            const axis = (a: string, b: string) =>
              new T.Quaternion().setFromUnitVectors(
                down,
                local(side + b)
                  .sub(local(side + a))
                  .normalize(),
              );
            arm.quaternion.slerp(axis("Shldr", "Hand"), weight);
            leg.quaternion.slerp(axis("Thigh", "Shin"), weight);
            knee.quaternion.slerp(
              leg.quaternion.clone().invert().multiply(axis("Shin", "Foot")),
              weight,
            );
          }
        };
      });
    if (id >= 93 && !inline) {
      camera.position.z = 2.35;
      root.position.y = -0.84;
    }
    tick = (t, x, y, amp) => {
      if ([91, 92].includes(id)) {
        const speed = id === 92 ? 10 : 5,
          phase = t * speed;
        root.rotation.y = 0.95;
        root.position.y = Math.abs(sin(phase)) * 0.12;
        limbs.forEach(({ s, arm, leg, knee }) => {
          leg.rotation.x = s * sin(phase) * (id === 92 ? 1.05 : 0.55);
          arm.rotation.x = -leg.rotation.x;
          knee.rotation.x =
            Math.max(0, s * cos(phase)) * (id === 92 ? 1.35 : 0.65);
        });
      } else if (id === 43) {
        limbs[1].arm.rotation.z = 2.35 + sin(t * 6) * 0.45;
        head.rotation.z = 0.16 * sin(t * 2);
      }
      if (id === 44 || id === 95) {
        head.rotation.y = (x - 0.5) * 1.45;
        head.rotation.x = (0.5 - y) * 0.93;
      }
      if (id === 44) root.rotation.y = (x - 0.5) * 0.55;
      eyes.forEach((eye, i) => {
        if (id === 94 || id === 44) {
          eye.position.x = (i ? 1 : -1) * 0.23 + (x - 0.5) * 0.14;
          eye.position.y = 0.02 + (y - 0.5) * 0.14;
        }
        eye.scale.y = 0.096 * (sin(t * 2) > 0.98 ? 0.1 : 1);
      });
      if (id === 93) {
        mouth.scale.set(
          0.14 + 0.06 * sin(t * 3),
          0.03 + 0.055 * (1 - sin(t * 3)),
          0.04,
        );
        head.rotation.z = 0.18 * sin(t * 3);
      }
      if (id === 96) mouth.scale.y = 0.018 + amp * 0.15;
      if (inline && id === 96) {
        // Walk in to greet visitors, then follow their pointer and speak on request.
        const walk = Math.min(1, t / 2.8),
          stride =
            Math.sin(t * (t < 1.2 ? 6 : 10) + (t < 1.2 ? 0 : -4.8)) *
            (1 - walk ** 6);
        const direction = walk < 1 ? 0.93 * (1 - walk ** 6) : 0;
        root.position.set(
          -3.6 * (1 - walk),
          Math.abs(stride) * 0.14 + 0.035 * Math.sin(t * 2),
          0,
        );
        root.rotation.set(0, direction + (x - 0.5) * 0.6, 0);
        head.rotation.set((0.5 - y) * 0.7, (x - 0.5) * 0.95, 0.1 * sin(t * 2));
        for (const { s, arm, leg, knee } of limbs) {
          leg.rotation.set(s * stride * (t < 1.2 ? 0.55 : 0.95), 0, 0);
          arm.rotation.set(-leg.rotation.x, 0, 0);
          knee.rotation.set(Math.max(0, leg.rotation.x) * 1.1, 0, 0);
          arm.rotation.z =
            s > 0 && walk === 1 ? 1.8 + 0.47 * sin(t * 4) : s * 0.08;
        }
        eyes.forEach((eye, i) => {
          eye.position.x = (i ? 1 : -1) * 0.23 + (x - 0.5) * 0.12;
          eye.position.y = 0.02 + (y - 0.5) * 0.11;
        });
        mouth.scale.x = 0.11 + 0.04 * sin(t * 2) + amp * 0.04;
        mouth.position.y = -0.21 + sin(t * 3) * 0.013;
        root.scale.setScalar(1 + amp * 0.09);
        light.intensity = 3.1 + amp * 4;
        pose?.(t - danceTime);
      }
    };
  } else if ([48, 50, 98, 99].includes(id)) {
    const beacons: T.Mesh[] = [];
    if (id === 99)
      for (let i = 0; i < 10; i++)
        beacons.push(
          ellipsoid(
            root,
            gold,
            [sin(i * 2) * 0.85, cos(i * 2) * 0.65, -4 * i],
            [0.18, 0.18, 0.18],
          ),
        );
    scene.fog = new T.FogExp2(0x471629, 0.094);
    for (let i = 0; i < 22; i++) {
      const ring = new T.Mesh(
        new T.TorusGeometry(1.75, 0.055, 12, 80),
        i % 2 ? gold : blush,
      );
      ring.position.set(0.6 * sin(i * 0.67), 0, -i * 2);
      root.add(ring);
      for (const s of [-1, 1])
        ellipsoid(root, ruby, [2.3 * s, -1, -2 * i], [0.39, 1.6, 0.4]);
    }
    tick = (t, x, y) => {
      camera.position.set(
        (x - 0.5) * 2,
        (y - 0.5) * 1.5,
        4 -
          (id === 48
            ? y * 32
            : id === 99
              ? (t * 3) % 42
              : (t * (id === 98 ? 4 : 2)) % 40),
      );
      for (const b of beacons) {
        if (camera.position.z > 3) b.visible = true;
        if (camera.position.distanceTo(b.position) < 0.48) b.visible = false;
      }
      root.rotation.z = id === 50 ? t * 0.5 : 0;
    };
  } else if (id === 45) {
    for (const [radius, height, y, material] of [
      [0.62, 1.7, -0.35, ruby],
      [0.59, 0.18, 0.58, gold],
      [0.34, 0.48, 0.91, blush],
      [0.37, 0.14, 1.22, gold],
    ] as const) {
      const piece = new T.Mesh(
        new T.CylinderGeometry(radius, radius, height, 64),
        material,
      );
      piece.position.y = y;
      root.add(piece);
    }
    ellipsoid(root, gold, [0, -0.31, 0.616], [0.21, 0.32, 0.022]);
    tick = (t, x, y) => {
      root.rotation.set((y - 0.5) * 1.4, (x - 0.5) * 6.28 + t * 0.2, 0);
    };
  } else if (id === 49) {
    const orb = ellipsoid(root, gold, [0, 1, 0], [0.45, 0.45, 0.45]);
    ellipsoid(root, ruby, [0, -1.5, 0], [1.8, 0.08, 1.8]);
    let speed = 0,
      last = 0;
    tick = (t, x) => {
      const dt = Math.min(t - last, 0.05);
      last = t;
      speed -= 8 * dt;
      orb.position.y += speed * dt;
      if (orb.position.y < -0.97) {
        orb.position.y = -0.97;
        speed = 6;
      }
      orb.position.x += (x * 2 - 1 - orb.position.x) * 0.13;
    };
  } else {
    const geom =
      id === 47 || id === 90
        ? new T.SphereGeometry(1.2, 80, 60)
        : new T.TorusKnotGeometry(0.91, 0.27, 156, 24);
    const object = new T.Mesh(geom, gold);
    root.add(object);
    const pos = geom.attributes.position,
      base = pos.array.slice();
    tick = (t, x, y, amp) => {
      if (id === 42) {
        camera.position.set(4 * sin(t), 1, 4 * cos(t));
        camera.lookAt(0, 0, 0);
      } else root.rotation.set(t * 0.34, t * 0.65, t * 0.17);
      if (id === 100) root.scale.setScalar(0.72 + amp * 1.35);
      if (id === 47 || id === 90) {
        for (let i = 0; i < pos.count; i++) {
          const v = new T.Vector3().fromArray(base, 3 * i);
          if (id === 47)
            v.multiplyScalar(
              T.MathUtils.lerp(
                1,
                1 / Math.max(Math.abs(v.x), Math.abs(v.y), Math.abs(v.z)),
                0.5 + 0.5 * sin(t * 2),
              ),
            );
          else
            v.multiplyScalar(
              1 + 0.22 * sin(v.y * 6 + t * 3 + x) * cos(v.x * 4 + t + y),
            );
          pos.setXYZ(i, v.x, v.y, v.z);
        }
        pos.needsUpdate = true;
        geom.computeVertexNormals();
      }
    };
  }
  return {
    dance: (time: number) => {
      danceTime = time;
    },
    update: (...args: Parameters<typeof tick>) => tick(...args),
    cleanup() {
      active = false;
      dispose();
      scene.traverse((o) => {
        if (
          o instanceof T.Mesh ||
          o instanceof T.Points ||
          o instanceof T.LineSegments
        ) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
    },
  };
}
export default function Scene({
  id,
  inline = false,
}: {
  id: number;
  inline?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null),
    sound = useRef<(() => void) | null>(null);
  const [error, fail] = useState(false);
  useEffect(() => {
    const canvas = ref.current!,
      scene = new T.Scene(),
      camera = new T.PerspectiveCamera(45, 1, 0.1, 80);
    if (!canvas.getContext("webgl2", { alpha: true, antialias: true })) {
      fail(true);
      return;
    }
    const renderer = new T.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    camera.position.z = 5;
    const fx = build(scene, camera, id, inline);
    let x = 0.5,
      y = 0.5,
      frame = 0,
      last = 0;
    const resize = new ResizeObserver(() => {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      const scale = inline ? Math.min(1.5, 920 / Math.max(w, h)) : 1;
      renderer.setSize(Math.max(1, w * scale), Math.max(1, h * scale), false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    resize.observe(canvas);
    const interactive = inline ? canvas.closest("section") || canvas : canvas;
    const move = (e: PointerEvent) => {
      const r = interactive.getBoundingClientRect();
      x = (e.clientX - r.left) / r.width;
      y = 1 - (e.clientY - r.top) / r.height;
    };
    interactive.addEventListener("pointermove", move);
    let audio: AudioContext | undefined, meter: AnalyserNode | undefined;
    const start = performance.now();
    const data = new Uint8Array(256);
    let voice: HTMLAudioElement | undefined;
    if (!inline && (id === 96 || id === 100)) {
      const greeting = new Audio("/models/welcome.wav");
      voice = greeting;
      greeting.preload = "none";
      greeting.onended = () => fx.dance((performance.now() - start) / 1000);
      sound.current = () => {
        if (!audio) {
          audio = new AudioContext();
          meter = audio.createAnalyser();
          meter.fftSize = 512;
          audio.createMediaElementSource(greeting).connect(meter);
          meter.connect(audio.destination);
        }
        audio.resume();
        greeting.currentTime = 0;
        greeting.play().catch(() => fail(true));
      };
    }
    function render(now: number) {
      frame = requestAnimationFrame(render);
      if (now - last < 24) return;
      last = now;
      meter?.getByteTimeDomainData(data);
      const amp = meter ? Math.min(1, (Math.max(...data) / 128) * 3 - 3) : 0;
      fx.update(Math.max(0, now - start) / 1000, x, y, Math.max(0, amp));
      renderer.render(scene, camera);
    }
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      interactive.removeEventListener("pointermove", move);
      resize.disconnect();
      sound.current = null;
      voice?.pause();
      audio?.close();
      fx.cleanup();
      renderer.dispose();
    };
  }, [id, inline]);
  return (
    <>
      <canvas ref={ref} aria-label="Interactive animation" />
      {inline ? null : error ? (
        <span className="cue">Preview unavailable in this browser</span>
      ) : [96, 100].includes(id) ? (
        <button className="cue" onClick={() => sound.current?.()}>
          Play greeting ♪
        </button>
      ) : [44, 45, 48, 49, 54, 85, 88, 94, 95, 99].includes(id) ? (
        <span className="cue">
          {id === 99
            ? "Steer through the gold spheres"
            : "Move your pointer or drag"}
        </span>
      ) : null}
    </>
  );
}
