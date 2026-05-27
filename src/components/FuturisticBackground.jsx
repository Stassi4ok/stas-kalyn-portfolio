import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

// =========================
// PARTICLES
// =========================

function InteractiveParticles() {
  const pointsRef = useRef();

  const { mouse } = useThree();

  // original positions
  const positions = useMemo(() => {
    const arr = new Float32Array(3000);

    for (let i = 0; i < 3000; i += 3) {
      arr[i] = (Math.random() - 0.5) * 20;
      arr[i + 1] = (Math.random() - 0.5) * 20;
      arr[i + 2] = (Math.random() - 0.5) * 20;
    }

    return arr;
  }, []);

  // mutable animated positions
  const animated = useMemo(
    () => new Float32Array(positions),
    [positions]
  );

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    for (let i = 0; i < animated.length; i += 3) {
      const ox = positions[i];
      const oy = positions[i + 1];
      const oz = positions[i + 2];

      let x = animated[i];
      let y = animated[i + 1];

      // mouse position in scene
      const mouseX = mouse.x * 8;
      const mouseY = mouse.y * 5;

      // distance to mouse
      const dx = x - mouseX;
      const dy = y - mouseY;

      const dist = Math.sqrt(dx * dx + dy * dy);

      // repulsion
      if (dist < 2.5) {
        const force = (2.5 - dist) * 0.03;

        x += dx * force;
        y += dy * force;
      }

      // smooth return
      x += (ox - x) * 0.02;
      y += (oy - y) * 0.02;

      // floating movement
      y += Math.sin(time + ox) * 0.002;

      animated[i] = x;
      animated[i + 1] = y;
      animated[i + 2] = oz;
    }

    // update geometry
    pointsRef.current.geometry.attributes.position.array =
      animated;

    pointsRef.current.geometry.attributes.position.needsUpdate =
      true;

    // slow rotation
    pointsRef.current.rotation.y = time * 0.02;
    pointsRef.current.rotation.x = time * 0.01;
  });

  return (
    <Points
      ref={pointsRef}
      positions={animated}
      stride={3}
      frustumCulled
    >
      <PointMaterial
        transparent
        color="#8b5cf6"
        size={0.06}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// =========================
// MAIN COMPONENT
// =========================

export default function FuturisticBackground() {
  return (
    <div className="fixed inset-0 bg-black">
      <Canvas camera={{ position: [0, 0, 10] }}>
        {/* fog */}
        <fog attach="fog" args={["#050816", 8, 25]} />

        {/* lighting */}
        <ambientLight intensity={0.5} />

        <pointLight
          position={[5, 5, 5]}
          intensity={30}
          color="#8b5cf6"
        />

        <pointLight
          position={[-5, -5, 5]}
          intensity={20}
          color="#22d3ee"
        />

        {/* particles */}
        <InteractiveParticles />
      </Canvas>

      {/* overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(0,0,0,0.7))]" />
    </div>
  );
}