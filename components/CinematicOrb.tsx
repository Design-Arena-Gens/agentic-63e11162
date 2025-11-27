/* eslint-disable react/no-unknown-property */
"use client";

import { Float, PerspectiveCamera } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function OrbMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(t / 2) * 0.6;
    meshRef.current.rotation.y = Math.sin(t / 3) * 0.8;
    meshRef.current.position.y = Math.sin(t / 1.8) * 0.1;
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshStandardMaterial
          color="#00D1FF"
          roughness={0.15}
          metalness={0.85}
          emissive="#00D1FF"
          emissiveIntensity={1.1}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.65, 2]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={1}
          metalness={0.2}
          transparent
          opacity={0.08}
        />
      </mesh>
    </group>
  );
}

export function CinematicOrb() {
  return (
    <div className="relative h-[480px] w-full max-w-[500px] overflow-hidden rounded-[40px] border border-white/5 bg-black/50 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-0 glow" aria-hidden />
      <Canvas
        className="grain"
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: true
        }}
      >
        <color attach="background" args={["#060606"]} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[2, 2, 3]} intensity={1.4} />
        <directionalLight position={[-2, -1, -2]} intensity={0.55} color="#00D1FF" />
        <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1.1}>
          <OrbMesh />
        </Float>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={42} />
        <spotLight
          position={[0, 6, 3]}
          intensity={1.1}
          angle={0.4}
          penumbra={1}
          color="#00D1FF"
          castShadow
        />
      </Canvas>
      <div className="pointer-events-none absolute inset-x-0 bottom-10 flex justify-center text-center text-xs font-code tracking-[0.35em] uppercase text-accentSecondary/70">
        Cinematic Depth // Editorial Precision
      </div>
    </div>
  );
}
