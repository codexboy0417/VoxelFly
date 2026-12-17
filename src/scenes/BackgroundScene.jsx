import { useFrame } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Land() {
  const { scene } = useGLTF("/models/land/6f9d610206c245478b07f32b4451cf09.gltf");
  const landRef = useRef();

  useFrame((state, delta) => {
    if (!landRef.current) return;
    // Slow cinematic turntable rotation
    landRef.current.rotation.y += delta * 0.035;
  });

  return (
    <group position={[-1.2, -3.8, 1.8]} rotation={[0.28, 0, 0]}>
      <primitive
        ref={landRef}
        object={scene}
        scale={0.072}
      />
    </group>
  );
}

function Drone() {
  const { scene } = useGLTF("/models/drone/54615efde3654019b93a74fae1431067.gltf");

  const droneRef = useRef();
  const angle = useRef(0);

  useFrame((state, delta) => {
    if (!droneRef.current) return;

    // Fast circular orbit speed
    angle.current += delta * 1.15;

    const radiusX = 5.6;
    const radiusZ = 3.8;
    const centerZ = 0.8;
    const baseY = 4.9;

    const a = angle.current;

    // Circular trajectory at optimal height
    droneRef.current.position.x = Math.sin(a) * radiusX;
    droneRef.current.position.z = Math.cos(a) * radiusZ + centerZ;

    // Smooth organic vertical flight
    droneRef.current.position.y =
      baseY + Math.sin(a * 1.5) * 0.35;

    // Realistic flight physics: face flight direction + banking roll into turns
    const vx = Math.cos(a) * radiusX;
    const vz = -Math.sin(a) * radiusZ;
    droneRef.current.rotation.y = Math.atan2(vx, vz);

    // Lean forward for speed + bank into the turn
    droneRef.current.rotation.x = 0.18;
    droneRef.current.rotation.z = -0.28;
  });

  return (
    <primitive
      ref={droneRef}
      object={scene}
      scale={0.72}
      position={[0, 6.3, 5]}
    />
  );
}

export default function BackgroundScene() {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;

    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouseX * 0.08,
      0.03
    );

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -mouseY * 0.04,
      0.03
    );
  });

  return (
    <>
      <Environment preset="night" />

      <ambientLight intensity={1.2} />

      <directionalLight
        position={[5, 10, 5]}
        intensity={2}
      />

      <group ref={groupRef}>
        <Land />
        <Drone />
      </group>
    </>
  );
}
