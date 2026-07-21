"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Grid, Edges } from "@react-three/drei";
import * as THREE from "three";

const CYAN = "#22E3FF";
const VIOLET = "#8B5CF6";
const BG = "#05060A";

/* Camera drifts gently toward the cursor so the scene feels alive at rest.
   (Scroll-driven flythrough arrives in Pass 2.) */
function CameraRig({ reduced }) {
  // Track the window pointer directly (the canvas has pointer-events:none
  // so DOM buttons stay clickable).
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (reduced) return;
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  useFrame(({ camera }) => {
    if (reduced) return;
    camera.position.x += (mouse.current.x * 0.6 - camera.position.x) * 0.03;
    camera.position.y += (1.2 + mouse.current.y * 0.3 - camera.position.y) * 0.03;
    camera.lookAt(0, 0.6, -14);
  });
  return null;
}

/* Monolithic slabs floating along the corridor, edges lit so they read
   against the dark. They bloom in Pass 3. */
function Monoliths() {
  const slabs = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 10; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      arr.push({
        pos: [
          side * (2.6 + Math.random() * 2.4),
          -0.5 + Math.random() * 2.5,
          -4 - i * 2.6,
        ],
        scale: [
          0.5 + Math.random() * 0.7,
          2 + Math.random() * 3,
          0.5 + Math.random() * 0.7,
        ],
        rot: Math.random() * Math.PI,
        speed: 0.05 + Math.random() * 0.12,
        color: i % 3 === 0 ? VIOLET : CYAN,
      });
    }
    return arr;
  }, []);

  const group = useRef();
  useFrame((_, dt) => {
    if (!group.current) return;
    group.current.children.forEach((m, i) => {
      m.rotation.y += slabs[i].speed * dt;
    });
  });

  return (
    <group ref={group}>
      {slabs.map((s, i) => (
        <mesh key={i} position={s.pos} scale={s.scale} rotation={[0, s.rot, 0]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color="#0a0e1a"
            metalness={0.6}
            roughness={0.35}
            emissive={s.color}
            emissiveIntensity={0.12}
          />
          <Edges threshold={15} color={s.color} />
        </mesh>
      ))}
    </group>
  );
}

/* Drifting dust / embers catching the light. */
function Particles({ count = 1800 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 22;
      p[i * 3 + 1] = (Math.random() - 0.5) * 12;
      p[i * 3 + 2] = -Math.random() * 34;
    }
    return p;
  }, [count]);

  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.01;
    ref.current.position.z = (ref.current.position.z + dt * 0.15) % 3;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color={CYAN}
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Environment({ reduced }) {
  return (
    <>
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 5, 26]} />

      <ambientLight intensity={0.12} />
      <pointLight position={[0, 3, -14]} intensity={40} color={CYAN} distance={40} />
      <pointLight position={[4, 1, -6]} intensity={16} color={VIOLET} distance={24} />

      {/* god-ray-ish glow ahead the camera flies toward */}
      <mesh position={[0, 0.8, -20]}>
        <circleGeometry args={[1.1, 48]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.5} />
      </mesh>

      <Grid
        position={[0, -1.6, -8]}
        args={[60, 60]}
        infiniteGrid
        cellSize={0.6}
        cellThickness={0.5}
        cellColor="#123"
        sectionSize={3}
        sectionThickness={1}
        sectionColor={CYAN}
        fadeDistance={30}
        fadeStrength={2}
      />

      <Monoliths />
      <Particles />
      <CameraRig reduced={reduced} />
    </>
  );
}

export default function Scene() {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 1.2, 6], fov: 60, near: 0.1, far: 100 }}
      frameloop={reduced ? "demand" : "always"}
    >
      <Environment reduced={reduced} />
    </Canvas>
  );
}
