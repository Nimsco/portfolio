"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import type { Group } from "three";

function FilmReel() {
  const reels = useRef<Group>(null);
  useFrame((_, delta) => {
    if (reels.current) reels.current.children.forEach((reel, index) => {
      const spokes = reel.children.slice(2);
      spokes.forEach((spoke) => { spoke.rotation.z += delta * (index ? -0.55 : 0.55); });
    });
  });
  return <group ref={reels} rotation={[0.12, -0.2, -0.15]}>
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
  const messages = useRef<Group>(null);
  useFrame(({ clock }) => {
    messages.current?.children.forEach((child, i) => {
      child.position.y = (i - 1) * 0.2 + Math.sin(clock.elapsedTime * 1.8 - i * 0.8) * 0.075;
    });
  });
  return <group ref={messages} rotation={[0.1, -0.25, 0.1]}>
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
    const t = state.clock.elapsedTime;
    const px = mobile ? 0 : state.pointer.x;
    const py = mobile ? 0 : state.pointer.y;
    const target = variant === "showgraphy" ? [0.12, Math.sin(t * 0.7) * 0.32, -0.15]
      : variant === "neforum" ? [0.15 + Math.sin(t * 1.5) * 0.08, -0.25, Math.sin(t * 1.2) * 0.08]
      : variant === "experience-title" ? [0.2, -0.25 + Math.sin(t * 0.7) * 0.2, 0]
      : variant === "contact-title" ? [0.12, -0.18 + Math.sin(t) * 0.15, -0.12]
      : variant === "skills-title" ? [0.3, t * 0.35, 0.1]
      : [0.22 + Math.sin(t * 0.8) * 0.16, t * 0.18, 0.1];
    body.current.rotation.x += (target[0] + py * 0.2 - body.current.rotation.x) * 0.08;
    body.current.rotation.y += (target[1] + px * 0.2 - body.current.rotation.y) * 0.08;
    body.current.rotation.z += (target[2] - body.current.rotation.z) * 0.08;
    body.current.position.y = variant === "experience-title" ? 0 : Math.sin(t * (variant === "neforum" ? 1.8 : 1)) * 0.06;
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
      {["about-title", "skills-title"].includes(variant) ? <group ref={rings}>
        {(mobile ? [0, 1] : [0, 1, 2]).map((index) => (
          <mesh key={index} rotation={[0.35 + index * 0.55, index * 0.35, index * 0.65]}>
            <torusGeometry args={[1.12 + index * 0.16, index === 0 ? 0.018 : 0.009, 6, 80]} />
            <meshBasicMaterial color={index === 1 ? "#a582ff" : "#89aaff"} transparent opacity={0.75 - index * 0.12} />
          </mesh>
        ))}
      </group> : null}
      {variant === "profiles-title" ? <group ref={satellites}>
        {(mobile ? [0, 2.1] : [0, 2.1, 4.2]).map((angle, index) => (
          <mesh key={angle} position={[Math.cos(angle) * 1.3, Math.sin(angle) * 0.65, Math.sin(angle) * 0.9]}>
            <octahedronGeometry args={[0.105]} />
            <meshStandardMaterial color={index === 1 ? "#a582ff" : "#b9d0ff"} emissive="#4166cb" emissiveIntensity={1.2} />
          </mesh>
        ))}
      </group> : null}
    </>
  );
}

let webglAvailable: boolean | undefined;

class ArtBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function ArtScene({ variant, paused, mobile, onReady, onFailure }: { variant: string; paused: boolean; mobile: boolean; onReady: () => void; onFailure: () => void }) {
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (webglAvailable === undefined) {
        try {
          const gl = document.createElement("canvas").getContext("webgl2");
          webglAvailable = Boolean(gl);
          gl?.getExtension("WEBGL_lose_context")?.loseContext();
        } catch { webglAvailable = false; }
      }
      if (webglAvailable) setSupported(true);
      else onFailure();
    });
    return () => cancelAnimationFrame(frame);
  }, [onFailure]);
  if (!supported) return null;
  return (
    <ArtBoundary onFailure={onFailure}>
    <Canvas camera={{ position: [0, 0, variant.endsWith("-title") ? 4.15 : 4.9], fov: 40 }} dpr={mobile ? 1 : [1, 1.25]} frameloop={paused ? "demand" : "always"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} fallback={null} onCreated={onReady}>
      <Sculpture variant={variant} paused={paused} mobile={mobile} />
    </Canvas>
    </ArtBoundary>
  );
}
