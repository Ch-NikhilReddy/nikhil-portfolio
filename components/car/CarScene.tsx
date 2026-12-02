'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import { useEffect, useRef, useState } from 'react';
import type { ComponentRef, MutableRefObject } from 'react';
import type { Group, Mesh, MeshBasicMaterial } from 'three';
import { CarModel } from './CarModel';
import type { CarPartId } from '@/lib/car-parts';
import { INTRO_DURATION, getIntroPose, isDriftPhase } from '@/lib/intro-timeline';

const PUFF_COUNT = 10;
const CAMERA_POSITION: [number, number, number] = [4.5, 2.6, 8.5];
const ORBIT_TARGET: [number, number, number] = [0, 0.6, 0];
const HEADLIGHTS_ON_AT = 0.6;
const EXPLODE_SPEED = 2.6;
const NARROW_VIEWPORT_PX = 640;

export type CarSceneProps = {
  skipToken: number;
  resetToken: number;
  explodeRequested: boolean;
  reducedMotion: boolean;
  activePartId: CarPartId | null;
  onIntroComplete: () => void;
  onHover: (id: CarPartId | null) => void;
  onSelect: (id: CarPartId) => void;
};

function damp(current: number, target: number, speed: number, delta: number) {
  return current + (target - current) * (1 - Math.exp(-speed * delta));
}

function Scene({
  skipToken,
  resetToken,
  explodeRequested,
  reducedMotion,
  activePartId,
  onIntroComplete,
  onHover,
  onSelect,
}: CarSceneProps) {
  const narrow = useThree((state) => state.size.width < NARROW_VIEWPORT_PX);
  const timeRef = useRef(reducedMotion ? INTRO_DURATION : 0);
  const progressRef: MutableRefObject<number> = useRef(reducedMotion && explodeRequested ? 1 : 0);
  const explodeRef = useRef(explodeRequested);
  const introDoneRef = useRef(reducedMotion);
  const headlightsRef = useRef(false);
  const carRef = useRef<Group>(null);
  const puffRefs = useRef<Array<Mesh | null>>([]);
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const [headlightsOn, setHeadlightsOn] = useState(false);
  const smokeMaterialRef = useRef<MeshBasicMaterial>(null);

  useEffect(() => {
    explodeRef.current = explodeRequested;
  }, [explodeRequested]);

  useEffect(() => {
    if (skipToken > 0) timeRef.current = INTRO_DURATION;
  }, [skipToken]);

  useEffect(() => {
    if (resetToken > 0) controlsRef.current?.reset();
  }, [resetToken]);

  useFrame((_, delta) => {
    if (timeRef.current < INTRO_DURATION) {
      timeRef.current = Math.min(timeRef.current + delta, INTRO_DURATION);
    }
    const time = timeRef.current;
    const pose = getIntroPose(time);

    if (carRef.current) {
      carRef.current.position.set(pose.x, 0, pose.z);
      carRef.current.rotation.y = pose.yaw;
    }

    if (!headlightsRef.current && time > HEADLIGHTS_ON_AT) {
      headlightsRef.current = true;
      setHeadlightsOn(true);
    }

    if (!introDoneRef.current && time >= INTRO_DURATION) {
      introDoneRef.current = true;
      onIntroComplete();
    }

    const explodeTarget = introDoneRef.current && explodeRef.current ? 1 : 0;
    progressRef.current = reducedMotion
      ? explodeTarget
      : damp(progressRef.current, explodeTarget, EXPLODE_SPEED, delta);

    const driftActive = isDriftPhase(time);
    puffRefs.current.forEach((puff, index) => {
      if (!puff) return;
      const life = (time * 0.7 + index / PUFF_COUNT) % 1;
      const side = index % 2 === 0 ? -1 : 1;
      puff.position.set(pose.x + side * 0.9, 0.35 + life * 0.8, pose.z - 1.6 - life * 0.8);
      puff.scale.setScalar(0.3 + life * 1.2);
    });
    if (smokeMaterialRef.current) {
      smokeMaterialRef.current.opacity = driftActive ? 0.18 : 0;
    }
  });

  return (
    <>
      <color attach="background" args={['#050608']} />
      <fog attach="fog" args={['#050608', 10, 46]} />
      <ambientLight intensity={0.22} />
      <directionalLight position={[-5, 7, -4]} intensity={0.7} color="#c9d6ea" />
      <pointLight position={[0, 3.5, 6]} intensity={1.4} color="#f7f1e3" distance={16} decay={1.6} />
      <pointLight position={[-6, 1.5, -10]} intensity={0.9} color="#f5a524" distance={22} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[220, 220]} />
        <meshStandardMaterial color="#060709" roughness={0.6} metalness={0.2} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]}>
        <planeGeometry args={[12, 180]} />
        <meshStandardMaterial color="#0c0e12" roughness={0.12} metalness={0.7} />
      </mesh>

      <Sparkles
        count={narrow ? 20 : 70}
        scale={[14, 3, 26]}
        position={[0, 1.2, -6]}
        size={2}
        speed={0.25}
        color="#d4d8df"
        opacity={0.45}
      />

      <group ref={carRef}>
        <CarModel
          progressRef={progressRef}
          activePartId={activePartId}
          headlightsOn={headlightsOn}
          onHover={onHover}
          onSelect={onSelect}
        />
      </group>

      {Array.from({ length: PUFF_COUNT }, (_, index) => (
        <mesh
          key={index}
          ref={(node) => {
            puffRefs.current[index] = node;
          }}
        >
          <sphereGeometry args={[1, 10, 8]} />
          <meshBasicMaterial
            ref={index === 0 ? smokeMaterialRef : undefined}
            color="#c9ced6"
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      ))}

      <OrbitControls
        ref={controlsRef}
        target={ORBIT_TARGET}
        enablePan={false}
        enableDamping
        minDistance={4.5}
        maxDistance={16}
        maxPolarAngle={Math.PI / 2.05}
      />
    </>
  );
}

export function CarScene(props: CarSceneProps) {
  return (
    <Canvas
      className="absolute inset-0"
      camera={{ position: CAMERA_POSITION, fov: 35 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <Scene {...props} />
    </Canvas>
  );
}
