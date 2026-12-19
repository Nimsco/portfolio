"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

function FilmReel() {
  return <group rotation={[0.12, -0.2, -0.15]}>
    {[-0.46, 0.46].map((x) => <group key={x} position={[x, x * 0.35, 0]}>
      <mesh><torusGeometry args={[0.39, 0.065, 10, 48]} /><meshPhysicalMaterial color="#91afff" metalness={0.7} roughness={0.18} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.11, 0.11, 0.17, 16]} /><meshStandardMaterial color="#a582ff" metalness={0.6} roughness={0.25} /></mesh>
      {[0, 1, 2, 3].map((i) => <mesh key={i} rotation={[0, 0, i * Math.PI / 2]}>
        <boxGeometry args={[0.62, 0.055, 0.09]} /><meshStandardMaterial color="#6689e2" metalness={0.6} roughness={0.25} />
      </mesh>)}
    </group>)}
  </group>;
}

function DiscussionForms() {
  return <group rotation={[0.1, -0.25, 0.1]}>
    {[-1, 0, 1].map((i) => <group key={i} position={[i * 0.22, i * 0.2, i * 0.22]}>
      <mesh><boxGeometry args={[0.9, 0.52, 0.13]} /><meshPhysicalMaterial color={i === 0 ? "#a582ff" : "#789dff"} metalness={0.55} roughness={0.2} /></mesh>
      <mesh position={[-0.28, -0.29, 0]} rotation={[0, 0, Math.PI]}><coneGeometry args={[0.12, 0.2, 3]} /><meshStandardMaterial color="#789dff" /></mesh>
      {[0, 1, 2].map((dot) => <mesh key={dot} position={[-0.22 + dot * 0.22, 0, 0.08]}><sphereGeometry args={[0.055, 10, 8]} /><meshStandardMaterial color="#d7e4ff" /></mesh>)}
    </group>)}
  </group>;
}

function SectionForm({ variant }: { variant: string }) {
  if (variant === "contact-title") return <group rotation={[0.12, -0.18, -0.12]}>
    <mesh><boxGeometry args={[1.15, 0.76, 0.16]} /><meshPhysicalMaterial color="#668df1" metalness={0.6} roughness={0.2} /></mesh>
    {[-1, 1].map((side) => <mesh key={side} position={[side * 0.26, 0.06, 0.09]} rotation={[0, 0, side * 0.55]}>
      <boxGeometry args={[0.65, 0.035, 0.025]} /><meshStandardMaterial color="#c2d4ff" />
    </mesh>)}
  </group>;
  if (variant === "experience-title") return <group rotation={[0.2, -0.25, 0]}>
    {[0, 1, 2].map((i) => <mesh key={i} position={[(i - 1) * 0.3, (i - 1) * 0.27, 0]}>
      <boxGeometry args={[0.65, 0.24, 0.55]} /><meshPhysicalMaterial color={i === 1 ? "#a582ff" : "#7598ef"} metalness={0.65} roughness={0.2} />
    </mesh>)}
  </group>;
  if (variant === "profiles-title") return <group>
    {[0, 1, 2].map((i) => <mesh key={i} position={[Math.cos(i * 2.094) * 0.55, Math.sin(i * 2.094) * 0.55, 0]}>
      <icosahedronGeometry args={[0.25, 1]} /><meshPhysicalMaterial color={i === 1 ? "#a582ff" : "#789dff"} metalness={0.65} roughness={0.2} />
    </mesh>)}
    <mesh><torusGeometry args={[0.5, 0.025, 6, 48]} /><meshStandardMaterial color="#b9d0ff" /></mesh>
  </group>;
  return null;
}

function Sculpture({ variant, paused, mobile }: { variant: string; paused: boolean; mobile: boolean }) {
  const body = useRef<Group>(null);
  const rings = useRef<Group>(null);
  const satellites = useRef<Group>(null);
  const isSkills = variant === "skills-title";
  const isRound = variant === "about-title" || variant === "profiles-title";
  useFrame((state, delta) => {
    if (paused || !body.current) return;
    body.current.rotation.y += delta * 0.22;
    body.current.rotation.x += ((mobile ? 0 : state.pointer.y * 0.3) + 0.22 - body.current.rotation.x) * 0.05;
    body.current.rotation.z += ((mobile ? 0 : -state.pointer.x * 0.2) - body.current.rotation.z) * 0.05;
    body.current.position.y = Math.sin(state.clock.elapsedTime * 1.3) * 0.07;
    if (rings.current) rings.current.rotation.z += delta * 0.15;
    if (satellites.current) satellites.current.rotation.y += delta * 0.5;
  });
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 4, 4]} intensity={2.5} color="#d8e6ff" />
      <pointLight position={[-3, -1, 2]} intensity={16} color="#487cff" />
      <pointLight position={[2, 1, -2]} intensity={10} color="#a582ff" />
      <group ref={body} rotation={[0.22, 0.4, 0]}>
        {variant === "showgraphy" ? <FilmReel /> : variant === "neforum" ? <DiscussionForms /> : ["contact-title", "experience-title", "profiles-title"].includes(variant) ? <SectionForm variant={variant} /> : <>
        <mesh>
          {isSkills ? <boxGeometry args={[0.95, 0.95, 0.95]} /> : isRound ? <dodecahedronGeometry args={[0.78, 0]} /> : <octahedronGeometry args={[0.92, 0]} />}
          <meshPhysicalMaterial color="#7d9fff" metalness={0.65} roughness={0.2} clearcoat={1} flatShading />
        </mesh>
        <mesh scale={1.055} rotation={[0.08, 0.1, 0.06]}>
          {isSkills ? <boxGeometry args={[0.95, 0.95, 0.95]} /> : isRound ? <dodecahedronGeometry args={[0.78, 0]} /> : <octahedronGeometry args={[0.92, 0]} />}
          <meshBasicMaterial color="#c4d5ff" wireframe transparent opacity={0.35} />
        </mesh>
        </>}
      </group>
      <group ref={rings}>
        {(mobile ? [0, 1] : [0, 1, 2]).map((index) => (
          <mesh key={index} rotation={[0.35 + index * 0.55, index * 0.35, index * 0.65]}>
            <torusGeometry args={[1.12 + index * 0.16, index === 0 ? 0.018 : 0.009, 6, 80]} />
            <meshBasicMaterial color={index === 1 ? "#a582ff" : "#89aaff"} transparent opacity={0.75 - index * 0.12} />
          </mesh>
        ))}
      </group>
      <group ref={satellites}>
        {(mobile ? [0, 2.1] : [0, 2.1, 4.2]).map((angle, index) => (
          <mesh key={angle} position={[Math.cos(angle) * 1.3, Math.sin(angle) * 0.65, Math.sin(angle) * 0.9]}>
            <octahedronGeometry args={[0.105]} />
            <meshStandardMaterial color={index === 1 ? "#a582ff" : "#b9d0ff"} emissive="#4166cb" emissiveIntensity={1.2} />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default function ArtScene({ variant, paused, mobile, onReady }: { variant: string; paused: boolean; mobile: boolean; onReady: () => void }) {
  return (
    <Canvas camera={{ position: [0, 0, variant.endsWith("-title") ? 4.15 : 4.9], fov: 40 }} dpr={mobile ? 1 : [1, 1.25]} frameloop={paused ? "demand" : "always"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} fallback={null} onCreated={onReady}>
      <Sculpture variant={variant} paused={paused} mobile={mobile} />
    </Canvas>
  );
}
