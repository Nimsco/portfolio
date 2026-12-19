"use client";

import { Float, Sparkles } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { Group } from "three";

export function FloatingObject({ mobile, reducedMotion, turn }: { mobile: boolean; reducedMotion: boolean; turn: number }) {
  const assembly = useRef<Group>(null);
  const orbit = useRef<Group>(null);
  const satellites = useRef<Group>(null);
  const fragments = useRef<Group>(null);
  const appliedTurn = useRef(0);
  const invalidate = useThree(state => state.invalidate);
  useEffect(() => { invalidate(); }, [turn, invalidate]);

  useFrame((state, delta) => {
    if (!assembly.current) return;
    const nextTurn = reducedMotion ? turn : appliedTurn.current + (turn - appliedTurn.current) * 0.12;
    assembly.current.rotation.y += nextTurn - appliedTurn.current;
    appliedTurn.current = nextTurn;
    if (reducedMotion) return;
    const pointer = mobile ? { x: 0, y: 0 } : state.pointer;
    assembly.current.rotation.y += delta * 0.13;
    assembly.current.rotation.x += (pointer.y * 0.22 - assembly.current.rotation.x) * 0.045;
    assembly.current.rotation.z += (-pointer.x * 0.16 - assembly.current.rotation.z) * 0.045;
    if (orbit.current) orbit.current.rotation.z += delta * 0.12;
    if (satellites.current) satellites.current.rotation.y += delta * 0.28;
    if (fragments.current) {
      fragments.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.45) * 0.09;
      fragments.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.08;
    }
  });

  return (
    <>
      <group ref={assembly} rotation={[0.2, -0.25, 0.12]}>
        <Float speed={reducedMotion ? 0 : 1.4} floatIntensity={reducedMotion ? 0 : 0.34} rotationIntensity={0}>
          <mesh>
            <icosahedronGeometry args={[0.96, 0]} />
            <meshPhysicalMaterial color="#8ca8ff" metalness={0.68} roughness={0.18} clearcoat={1} flatShading />
          </mesh>
          <mesh scale={1.045} rotation={[0.15, 0.3, 0]}>
            <icosahedronGeometry args={[0.96, 0]} />
            <meshBasicMaterial color="#b9ceff" wireframe transparent opacity={0.32} />
          </mesh>
          <mesh rotation={[0.4, 0.1, 0.3]}>
            <torusGeometry args={[1.18, 0.035, 8, 96]} />
            <meshStandardMaterial color="#c0d0ff" metalness={0.8} roughness={0.22} />
          </mesh>
          <group ref={orbit}>
            {[[0.5, 0.15, -0.25], [1.15, 0.35, 0.5], [0.1, 1.18, 0.6]].slice(0, mobile ? 2 : 3).map((rotation, index) => (
              <mesh key={index} rotation={rotation as [number, number, number]}>
                <torusGeometry args={[1.48 + index * 0.18, 0.009, 6, 96]} />
                <meshBasicMaterial color={index === 1 ? "#a582ff" : "#8fb2ff"} transparent opacity={0.65 - index * 0.1} />
              </mesh>
            ))}
          </group>
          <group ref={satellites}>
            {[0, 2.1, 4.2].slice(0, mobile ? 2 : 3).map((angle, index) => (
              <mesh key={angle} position={[Math.cos(angle) * 1.62, Math.sin(angle) * 0.72, Math.sin(angle) * 1.15]}>
                <octahedronGeometry args={[0.1 + index * 0.015]} />
                <meshStandardMaterial color={index === 1 ? "#a582ff" : "#b7d0ff"} emissive={index === 1 ? "#6941cf" : "#426cff"} emissiveIntensity={1.5} metalness={0.5} roughness={0.2} />
              </mesh>
            ))}
          </group>
        </Float>
      </group>
      {!mobile ? <group ref={fragments}>
        {([
          { position: [-1.65, 0.85, -0.5], rotation: [0.3, 0.5, 0.6], size: 0.23 },
          { position: [1.72, -0.8, -0.35], rotation: [0.6, -0.3, 0.2], size: 0.19 },
          { position: [0.85, 1.55, -0.8], rotation: [0.1, 0.4, -0.5], size: 0.14 },
        ] as const).map(({ position, rotation, size }) => <group key={position[0]} position={[...position]} rotation={[...rotation]}>
          <mesh scale={[0.7, 1.5, 0.7]}>
            <octahedronGeometry args={[size]} />
            <meshPhysicalMaterial color="#a6bbff" metalness={0.75} roughness={0.16} clearcoat={1} />
          </mesh>
        </group>)}
      </group> : null}
      {!mobile && !reducedMotion ? <Sparkles count={55} scale={5.3} size={1.8} speed={0.22} color="#c6d5ff" opacity={0.65} /> : null}
    </>
  );
}
