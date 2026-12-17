import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import { vertex, fragment, organic } from "@/shaders/light";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
type Props = {
  skin: boolean;
  index: number;
  active: boolean;
  loaded: (r: boolean) => void;
};
function Ribbon({ offset }: { offset: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const geometry = useMemo(() => {
    const path = new THREE.CatmullRomCurve3(
      [
        [-0.78, 0.55, -0.7],
        [-1.51, 0.04, -0.4],
        [-1.71, -0.53, 0],
        [-0.96, -0.75, 0.45],
        [0.39, -0.45, 0.61],
        [1.64, 0.21, 0.42],
        [2.45, 1, 0.05],
      ].map((v) => new THREE.Vector3(...v)),
    );
    const g = new THREE.PlaneGeometry(1, 1, 120, 1),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = g.attributes.uv.getX(i),
        a = path.getPointAt(u),
        b = path.getTangentAt(u),
        w = (i > 120 ? 1 : -1) * (offset ? 0.019 : 0.086);
      p.setXYZ(i, a.x - b.y * w, a.y + b.x * w, a.z);
    }
    return g;
  }, [offset]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame(({ clock }) => {
    mat.current.uniforms.time.value = clock.elapsedTime * 1.65;
  });
  return (
    <mesh
      geometry={geometry}
      position={[0, offset, 0]}
      rotation-z={offset * 0.68}
    >
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={{ time: { value: 0 } }}
        transparent
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}
function Optics() {
  const particles = useMemo(
    () =>
      Float32Array.from(
        { length: innerWidth < 760 ? 99 : 300 },
        (_, i) =>
          Math.sin(i * 27.32 + i * i * 0.74) * (i % 3 === 0 ? 1.95 : 1.35),
      ),
    [],
  );
  const dust = useRef<THREE.Points>(null!);
  useFrame(({ clock }) => {
    dust.current.rotation.z = clock.elapsedTime * 0.036;
  });
  return (
    <>
      <Ribbon offset={0} />
      <Ribbon offset={-0.056} />
      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#ff674c"
          size={0.009}
          opacity={0.6}
          transparent
        />
      </points>
    </>
  );
}
function Layer({ i, index }: { i: number; index: number }) {
  const ref = useRef<THREE.Group>(null!),
    phase = useMemo(() => ({ value: 0 }), []);
  useFrame(({ clock }, dt) => {
    phase.value = clock.elapsedTime + i;
    ref.current.position.y = THREE.MathUtils.damp(
      ref.current.position.y,
      (1 - i) * 0.61 + (index - i) * 0.12,
      5,
      dt,
    );
  });
  return (
    <group ref={ref} position-y={(1 - i) * 0.61}>
      <RoundedBox args={[2.42, 0.27, 2.05]} radius={0.12} smoothness={6}>
        <meshPhysicalMaterial
          color={["#f7ac94", "#d87070", "#e19d63"][i]}
          transparent
          opacity={i < index ? 0.35 : 1}
          roughness={0.28}
          clearcoat={0.7}
          emissive={index === i ? "#681e0c" : "#000"}
          onBeforeCompile={(s) => {
            s.uniforms.phase = phase;
            s.vertexShader =
              "uniform float phase;\n" +
              s.vertexShader.replace("#include <begin_vertex>", organic);
          }}
        />
      </RoundedBox>
    </group>
  );
}
function Layers({ index }: { index: number }) {
  const glow = useRef<THREE.PointLight>(null!);
  useFrame(({ clock }) => {
    glow.current.intensity = 1.3 + 0.8 * Math.sin(clock.elapsedTime * 3);
  });
  const end = 0.81 - index * 0.61;
  return (
    <>
      {[0, 1, 2].map((i) => (
        <Layer key={i} i={i} index={index} />
      ))}
      <group position-y={1.64}>
        {[0.31, 0.29, 0.23, 0.19].map((r, i) => (
          <mesh key={i} position-y={-i * 0.078}>
            <cylinderGeometry args={[r, r - 0.015, 0.072, 64]} />
            <meshStandardMaterial
              color={i === 1 ? "#450006" : "#fbf6ee"}
              roughness={0.2}
              metalness={0.52}
            />
          </mesh>
        ))}
        <mesh position-y={-0.28}>
          <sphereGeometry args={[0.09, 24, 16]} />
          <meshBasicMaterial color="#ff2929" />
        </mesh>
      </group>
      <mesh position-y={(1.39 + end) / 2}>
        <cylinderGeometry args={[0.012, 0.017, 1.39 - end, 16]} />
        <meshBasicMaterial color="#ff1322" />
      </mesh>
      <mesh position-y={end} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.13, 0.008, 8, 48]} />
        <meshBasicMaterial color="#ff2222" />
      </mesh>
      <pointLight
        ref={glow}
        color="#ff1122"
        position={[0, end + 0.08, 0]}
        distance={1.5}
      />
    </>
  );
}
function Rig({ skin, index, loaded }: Props) {
  const studio = useRef<THREE.DirectionalLight>(null!),
    ref = useRef<THREE.Group>(null!),
    state = useRef({ progress: 0, x: 0, y: 0 });
  useEffect(() => {
    const s = state.current,
      trigger = document.querySelector(
        skin ? "#technology, .facial-orbit" : ".hero",
      )!;
    const tween = gsap.to(s, {
      progress: 1,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: skin ? "top bottom" : "top top",
        end: "bottom top",
        scrub: 0.4,
      },
    });
    function move(e: PointerEvent) {
      s.x = e.clientX / innerWidth - 0.5;
      s.y = e.clientY / innerHeight - 0.5;
    }
    window.addEventListener("pointermove", move);
    loaded(true);
    return () => {
      window.removeEventListener("pointermove", move);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [skin, loaded]);
  useFrame(({ camera, clock }, dt) => {
    const { progress: p, x, y } = state.current,
      t = clock.elapsedTime,
      r = ref.current,
      d = (a: number, b: number) => THREE.MathUtils.damp(a, b, 4, dt);
    studio.current.intensity = 1.5 + p * 2;
    studio.current.position.x = 3 - p * 6;
    camera.position.z = d(
      camera.position.z,
      6 - p * 0.7 + (skin ? 0.6 + index * 0.13 : 0),
    );
    r.rotation.x = d(r.rotation.x, (skin ? 0.5 : 0) + y * 0.22 + p * 0.23);
    r.rotation.y = d(
      r.rotation.y,
      (skin ? -0.8 : 0) + x * 0.35 + p * 0.65 + Math.sin(t * 0.53) * 0.09,
    );
    r.rotation.z = d(
      r.rotation.z,
      (skin ? 0 : 0.1 * Math.sin(t * 0.76) + 0.08 * Math.sin(index * 2)) +
        p * 0.16,
    );
    r.position.y = d(
      r.position.y,
      Math.sin(t * 0.86) * 0.07 + p * (skin ? 0.14 : 0.5),
    );
  });
  return (
    <group ref={ref}>
      <directionalLight ref={studio} position={[3, 5, 4]} />
      {skin ? <Layers index={index} /> : <Optics />}
    </group>
  );
}
export default function Scene(props: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 38 }}
      dpr={[1, innerWidth < 760 ? 1.25 : 1.75]}
      frameloop={props.active ? "always" : "never"}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ gl }) =>
        gl.domElement.addEventListener("webglcontextlost", () =>
          props.loaded(false),
        )
      }
    >
      <AdaptiveDpr />
      <ambientLight intensity={1.3} />
      <directionalLight position={[-4, 1, -3]} color="#ffc1af" intensity={3} />
      <Rig {...props} />
    </Canvas>
  );
}
