"use client";
import { Canvas, ThreeEvent } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense, useMemo } from "react";
import * as THREE from "three";

const parts = [
  "Epidermis",
  "Dermis",
  "Hair follicle",
  "Blood vessel",
  "Subcutaneous tissue",
  "Light and heat",
];
const partIndex = (name: string) => {
  if (name.startsWith("Hair")) return 2;
  if (name.startsWith("Blood") || name === "Vein") return 3;
  if (name.startsWith("Subcutaneous")) return 4;
  if (name.startsWith("Light")) return 5;
  if (name.startsWith("Dermis")) return 1;
  return parts.indexOf(name);
};
function Model({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (index: number) => void;
}) {
  const { scene } = useGLTF("/models/skin-anatomy.glb");
  const copy = useMemo(() => scene.clone(true), [scene]);
  const display = useMemo(() => copy.clone(true), [copy, selected]);
  display.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    const index = partIndex(object.name);
    if (index < 0) return;
    const material = (object.material as THREE.MeshStandardMaterial).clone();
    if (index === selected) {
      material.emissive = new THREE.Color("#df4a20");
      material.emissiveIntensity = 0.16;
    }
    object.material = material;
  });
  const click = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    const index = partIndex(event.object.name);
    if (index >= 0) onSelect(index);
  };
  return <primitive object={display} onClick={click} rotation={[0, -0.3, 0]} />;
}
export default function SkinAnatomy({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (index: number) => void;
}) {
  return (
    <Canvas
      camera={{ position: [5, 3.2, 6], fov: 38 }}
      dpr={[1, 1.7]}
      gl={{ antialias: true }}
      aria-label="Rotatable 3D skin anatomy model"
    >
      <color attach="background" args={["#fffaf7"]} />
      <ambientLight intensity={1.8} />
      <directionalLight position={[3, 6, 5]} intensity={2.2} />
      <directionalLight position={[-4, 2, -3]} intensity={0.7} />
      <Suspense fallback={null}>
        <Model selected={selected} onSelect={onSelect} />
      </Suspense>
      <OrbitControls
        enablePan={false}
        minDistance={5}
        maxDistance={12}
        minPolarAngle={0.25}
        maxPolarAngle={2.2}
      />
    </Canvas>
  );
}
useGLTF.preload("/models/skin-anatomy.glb");
