"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { usePreferences } from "@/components/providers/ThemeProvider";

/** The neural core: layered glass geometry, wireframe skin and orbital rings. */
export function NeuralCore() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { reduceMotion } = usePreferences();

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.42, 3), []);

  useFrame((state, delta) => {
    const { pointer: p } = state;
    pointer.current.x += (p.x - pointer.current.x) * 0.05;
    pointer.current.y += (p.y - pointer.current.y) * 0.05;

    const g = group.current;
    if (!g) return;

    const t = state.clock.elapsedTime;
    const spin = reduceMotion ? 0 : delta * 0.12;

    g.rotation.y += spin + (reduceMotion ? 0 : 0);
    g.rotation.y = reduceMotion ? 0.4 : g.rotation.y;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, pointer.current.y * 0.5 + 0.1, 0.06);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -pointer.current.x * 0.28, 0.06);
    g.position.y = reduceMotion ? 0 : Math.sin(t * 0.6) * 0.06;

    if (inner.current) {
      const pulse = reduceMotion ? 1 : 1 + Math.sin(t * 1.4) * 0.06;
      inner.current.scale.setScalar(pulse);
    }
    if (ringA.current) ringA.current.rotation.z += reduceMotion ? 0 : delta * 0.22;
    if (ringB.current) ringB.current.rotation.x -= reduceMotion ? 0 : delta * 0.16;
  });

  return (
    <group ref={group} dispose={null}>
      {/* Glass shell */}
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#0b1026"
          metalness={0.95}
          roughness={0.14}
          emissive="#0a1a4d"
          emissiveIntensity={0.5}
          flatShading
        />
      </mesh>

      {/* Wireframe skin */}
      <mesh geometry={geometry} scale={1.008}>
        <meshBasicMaterial color="#5b86ff" wireframe transparent opacity={0.26} />
      </mesh>

      {/* Inner filament core */}
      <mesh ref={inner} geometry={geometry} scale={0.62}>
        <meshBasicMaterial color="#2e5bff" transparent opacity={0.22} />
      </mesh>
      <mesh scale={0.2}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#9dc0ff" />
      </mesh>

      {/* Orbital rings */}
      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[2.05, 0.004, 8, 128]} />
        <meshBasicMaterial color="#2e5bff" transparent opacity={0.65} />
      </mesh>
      <mesh ref={ringB} rotation={[0.4, Math.PI / 3, 0]}>
        <torusGeometry args={[2.42, 0.003, 8, 128]} />
        <meshBasicMaterial color="#00ffc2" transparent opacity={0.35} />
      </mesh>

      {/* Orbiting satellites */}
      {[0, 1, 2].map((index) => (
        <Satellite key={index} index={index} />
      ))}
    </group>
  );
}

function Satellite({ index }: { index: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const radius = 1.9 + index * 0.22;
  const speed = 0.24 + index * 0.09;

  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + index * 2.1;
    if (!ref.current) return;
    ref.current.position.set(
      Math.cos(t) * radius,
      Math.sin(t * 0.9) * 0.75,
      Math.sin(t) * radius,
    );
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.028 + index * 0.008, 12, 12]} />
      <meshBasicMaterial color={index === 1 ? "#00ffc2" : "#8fb2ff"} />
    </mesh>
  );
}

/** A drifting shell of dust particles that adds depth without costing much. */
export function ParticleField({ count = 900 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const { reduceMotion } = usePreferences();

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 3.2 + Math.random() * 5.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      array[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      array[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      array[i * 3 + 2] = radius * Math.cos(phi);
    }
    return array;
  }, [count]);

  useFrame((state, delta) => {
    if (!points.current || reduceMotion) return;
    points.current.rotation.y += delta * 0.014;
    points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.06) * 0.08;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        color="#9fb6ff"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
