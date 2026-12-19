"use client";

/*
 * Hero 3D scene: a line-follower robot (modelled on the NRC 2026 winner:
 * yellow wheels, wing-shaped IR sensor bar, blue controller board) driving a
 * white track on a dark floor. Everything is built from primitives in code,
 * so there are no model files to download.
 */
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const BG = "#101113";
const LINE = "#f6f5f4";
const GOLD = "#e3b23c";

/** Closed track with long sweeps and one tight hairpin, like a competition layout. */
function useTrack() {
  return useMemo(() => {
    const pts: [number, number][] = [
      [-6.5, 1.2], [-3.6, 2.8], [-0.6, 1.7], [2.2, 3.1], [5.4, 2.5], [7.0, 0.2],
      [5.6, -1.9], [3.4, -1.1], [1.8, -2.6], [-1.2, -2.9], [-4.4, -2.3], [-7.0, -0.6],
    ];
    const curve = new THREE.CatmullRomCurve3(
      pts.map(([x, z]) => new THREE.Vector3(x, 0, z)),
      true,
      "catmullrom",
      0.5
    );

    // Flat ribbon along the curve: two vertices per sample, offset sideways.
    const samples = 800;
    const width = 0.16;
    const positions: number[] = [];
    const indices: number[] = [];
    const up = new THREE.Vector3(0, 1, 0);
    const side = new THREE.Vector3();
    for (let i = 0; i <= samples; i++) {
      const u = (i % samples) / samples;
      const p = curve.getPointAt(u);
      const t = curve.getTangentAt(u);
      side.crossVectors(up, t).normalize().multiplyScalar(width / 2);
      positions.push(p.x + side.x, 0.004, p.z + side.z, p.x - side.x, 0.004, p.z - side.z);
      if (i < samples) {
        const a = i * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return { curve, geometry, length: curve.getLength() };
  }, []);
}

function Wheel({ z, spin }: { z: number; spin: React.RefObject<THREE.Group | null> }) {
  return (
    <group position={[-0.22, 0.13, z]}>
      <group ref={spin}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.13, 0.11, 28]} />
          <meshStandardMaterial color={GOLD} roughness={0.85} />
        </mesh>
        {/* hub with spokes so the spin reads */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.115, 16]} />
          <meshStandardMaterial color="#2a2e36" metalness={0.4} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, z > 0 ? 0.06 : -0.06]}>
          <boxGeometry args={[0.12, 0.02, 0.005]} />
          <meshStandardMaterial color="#5d605b" />
        </mesh>
      </group>
    </group>
  );
}

function Robot({ curve, length, animate }: { curve: THREE.CatmullRomCurve3; length: number; animate: boolean }) {
  const body = useRef<THREE.Group>(null);
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const u = useRef(0.08);
  const tA = useMemo(() => new THREE.Vector3(), []);
  const tB = useMemo(() => new THREE.Vector3(), []);

  const place = (delta: number) => {
    if (!body.current) return;
    // Slow down into curves like a PID-tuned robot: speed follows how straight the track is ahead.
    curve.getTangentAt(u.current, tA);
    curve.getTangentAt((u.current + 0.012) % 1, tB);
    const straight = THREE.MathUtils.clamp(tA.dot(tB), 0, 1);
    const speed = 1.1 + 1.5 * Math.pow(straight, 6); // units per second
    u.current = (u.current + (delta * speed) / length) % 1;

    const p = curve.getPointAt(u.current);
    curve.getTangentAt(u.current, tA);
    body.current.position.set(p.x, 0, p.z);
    body.current.rotation.y = Math.atan2(-tA.z, tA.x);
    const roll = (delta * speed) / 0.13;
    if (left.current) left.current.rotation.z -= roll;
    if (right.current) right.current.rotation.z -= roll;
  };

  // Static pose when motion is off.
  useEffect(() => {
    if (!animate) place(0);
  });

  useFrame((_, delta) => {
    if (animate) place(Math.min(delta, 0.05));
  });

  return (
    <group ref={body} scale={1.6}>
      {/* chassis plate */}
      <RoundedBox args={[0.78, 0.05, 0.42]} radius={0.02} position={[0, 0.12, 0]} castShadow>
        <meshStandardMaterial color="#16181c" roughness={0.6} />
      </RoundedBox>
      {/* sensor wing: the IR array that reads the line */}
      <RoundedBox args={[0.14, 0.03, 0.62]} radius={0.012} position={[0.42, 0.06, 0]} castShadow>
        <meshStandardMaterial color="#1a1c20" roughness={0.5} />
      </RoundedBox>
      {[-0.26, -0.19, -0.11, -0.04, 0.04, 0.11, 0.19, 0.26].map((z) => (
        <mesh key={z} position={[0.45, 0.08, z]}>
          <boxGeometry args={[0.025, 0.012, 0.025]} />
          <meshStandardMaterial color="#c0392b" emissive="#5a1410" roughness={0.4} />
        </mesh>
      ))}
      {/* struts from chassis to wing */}
      <mesh position={[0.33, 0.09, 0.12]}>
        <boxGeometry args={[0.12, 0.02, 0.025]} />
        <meshStandardMaterial color="#2a2e36" />
      </mesh>
      <mesh position={[0.33, 0.09, -0.12]}>
        <boxGeometry args={[0.12, 0.02, 0.025]} />
        <meshStandardMaterial color="#2a2e36" />
      </mesh>
      {/* controller board with header pins */}
      <mesh position={[0.02, 0.17, 0]} castShadow>
        <boxGeometry args={[0.3, 0.025, 0.16]} />
        <meshStandardMaterial color="#1f4e79" roughness={0.45} metalness={0.1} />
      </mesh>
      <mesh position={[0.02, 0.19, 0.06]}>
        <boxGeometry args={[0.24, 0.02, 0.02]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[0.02, 0.19, -0.06]}>
        <boxGeometry args={[0.24, 0.02, 0.02]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      {/* battery pack */}
      <RoundedBox args={[0.2, 0.08, 0.3]} radius={0.015} position={[-0.25, 0.19, 0]} castShadow>
        <meshStandardMaterial color="#2a2e36" roughness={0.7} />
      </RoundedBox>
      {/* front caster ball */}
      <mesh position={[0.28, 0.035, 0]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshStandardMaterial color="#afb0b1" metalness={0.8} roughness={0.25} />
      </mesh>
      <Wheel z={0.27} spin={left} />
      <Wheel z={-0.27} spin={right} />
    </group>
  );
}

/** Camera drifts a little toward the cursor for a sense of depth. */
function CameraRig({ animate }: { animate: boolean }) {
  const target = useRef({ x: 0, y: 0 });
  const base = useMemo(() => new THREE.Vector3(0.6, 5.4, 9.2), []);
  const look = useMemo(() => new THREE.Vector3(0.4, 0, -0.2), []);

  useEffect(() => {
    if (!animate) return;
    const move = (e: PointerEvent) => {
      target.current.x = e.clientX / window.innerWidth - 0.5;
      target.current.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [animate]);

  // Camera changes go through the frame state (the R3F way), every rendered frame.
  const scratch = useRef(new THREE.Vector3());
  useFrame(({ camera, size, scene }) => {
    // Narrow canvases (phones) pull the camera back so the whole track stays in frame,
    // and the fog moves back with it so the track stays bright.
    const pullBack = Math.max(1, 2.4 / (size.width / size.height));
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.near = 8 * pullBack;
      scene.fog.far = 20 * pullBack;
    }
    const goal = scratch.current.copy(base).sub(look).multiplyScalar(pullBack).add(look);
    if (animate) {
      goal.x += target.current.x * 1.4;
      goal.y -= target.current.y * 0.6;
      camera.position.lerp(goal, 0.04);
    } else {
      camera.position.copy(goal);
    }
    camera.lookAt(look);
  });
  return null;
}

function Scene({ animate }: { animate: boolean }) {
  const { curve, geometry, length } = useTrack();
  return (
    <>
      <fog attach="fog" args={[BG, 8, 20]} />
      <ambientLight intensity={0.45} />
      <hemisphereLight args={["#f6f5f4", "#101113", 0.35]} />
      <directionalLight position={[4, 9, 6]} intensity={1.6} />
      <directionalLight position={[-6, 4, -4]} intensity={0.35} color="#ebc261" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#141518" roughness={1} />
      </mesh>
      <mesh geometry={geometry}>
        <meshStandardMaterial color={LINE} roughness={0.55} />
      </mesh>

      <Robot curve={curve} length={length} animate={animate} />
      <ContactShadows position={[0, 0.006, 0]} scale={18} resolution={512} blur={2.4} opacity={0.65} far={1.2} frames={animate ? Infinity : 1} />
      <CameraRig animate={animate} />
    </>
  );
}

export default function RobotScene({ running, animate }: { running: boolean; animate: boolean }) {
  return (
    <Canvas
      camera={{ fov: 38, near: 0.1, far: 60, position: [0.6, 5.4, 9.2] }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      frameloop={running && animate ? "always" : "demand"}
      fallback={null}
      aria-hidden="true"
    >
      <Scene animate={animate} />
    </Canvas>
  );
}
