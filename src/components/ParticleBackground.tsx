import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ParticleSwarmProps {
  count?: number;
}

function ParticleSwarm({ count = 12000 }: ParticleSwarmProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  const pColor = useMemo(() => new THREE.Color(), []);
  
  // Mouse tracker for interactive organic drift
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const positions = useMemo(() => {
    const pos: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      pos.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 100,
          (Math.random() - 0.5) * 100,
          (Math.random() - 0.5) * 100
        )
      );
    }
    return pos;
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  const geometry = useMemo(() => new THREE.TetrahedronGeometry(0.22), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime() * 0.45;
    const mouse = mouseRef.current;

    const scale = 45;
    const twist = 1.35;
    const gravity = 0.0;
    const chaos = 0.5;
    const golden = 1.618033988749895;

    for (let i = 0; i < count; i++) {
      const theta = i * golden * Math.PI * 2;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      
      const radius = scale * (0.85 + 0.25 * Math.sin(time * 0.4 + i * 0.001));
      const rWarp = radius + chaos * 8 * Math.sin(theta * 3 + phi * 2 + time * 0.6);
      const thetaWarp = theta + twist * Math.sin(phi * 4 + time * 0.35);

      const x = rWarp * Math.sin(phi) * Math.cos(thetaWarp);
      const y = rWarp * Math.cos(phi);
      const z = rWarp * Math.sin(phi) * Math.sin(thetaWarp);

      const gx = x + chaos * 2.5 * Math.sin(y * 0.08 + time * 0.4) + mouse.x * 6;
      const gy = y + gravity * 0.15 + chaos * 2 * Math.sin(x * 0.07 + z * 0.05 + time * 0.25) + mouse.y * 6;
      const gz = z + chaos * 2.5 * Math.cos(x * 0.06 + y * 0.08 + time * 0.35);

      target.set(gx, gy, gz);

      // Celestial Cyan, Emerald and Electric Indigo palette tailored for dark theme
      const hue = (0.52 + 0.16 * Math.sin(theta * 0.4 + phi * 0.25 + time * 0.04)) % 1.0;
      const lightness = 0.45 + 0.35 * (0.5 + 0.5 * Math.sin(time * 0.15 + i * 0.0006));
      
      pColor.setHSL(hue, 0.9, Math.min(0.85, Math.max(0.2, lightness)));

      positions[i].lerp(target, 0.06);
      dummy.position.copy(positions[i]);
      dummy.rotation.x = time * 0.2 + i * 0.01;
      dummy.rotation.y = time * 0.15 + i * 0.02;
      dummy.updateMatrix();

      meshRef.current.setMatrixAt(i, dummy.matrix);
      meshRef.current.setColorAt(i, pColor);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  });

  return <instancedMesh ref={meshRef} args={[geometry, material, count]} />;
}

export function ParticleBackground() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className="fixed inset-0 -z-20 pointer-events-none bg-radial-gradient" />
    );
  }

  return (
    <div
      className="fixed inset-0 -z-20 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 95], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={['#080d1a', 60, 130]} />
        <ParticleSwarm count={12000} />
      </Canvas>

      {/* Subtle vignette and contrast backdrop to preserve 100% readability of text */}
      <div className="absolute inset-0 bg-background/55 backdrop-blur-[1px] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/80 pointer-events-none" />
    </div>
  );
}
