'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import type { ComponentRef, MutableRefObject } from 'react';
import { PMREMGenerator } from 'three';
import type { Group, Mesh, MeshBasicMaterial, WebGLRenderer } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CarModel } from './CarModel';
import { MustangModel } from './MustangModel';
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

function createReflectionEnvironment(renderer: WebGLRenderer) {
  const generator = new PMREMGenerator(renderer);
  const environment = generator.fromScene(new RoomEnvironment(), 0.04).texture;
  generator.dispose();
  return environment;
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
  const gl = useThree((state) => state.gl);
  const environment = useMemo(() => createReflectionEnvironment(gl), [gl]);

  useEffect(() => () => environment.dispose(), [environment]);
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
      <primitive attach="environment" object={environment} />
      <color attach="background" args={['#14171d']} />
      <fog attach="fog" args={['#14171d', 12, 50]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 8, 6]} intensity={1.2} color="#f1f4f8" />
      <directionalLight position={[-6, 4, -8]} intensity={1.8} color="#f5a524" />
      <pointLight position={[0, 3.5, 6]} intensity={1.4} color="#f7f1e3" distance={16} decay={1.6} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[220, 220]} />
        <meshStandardMaterial color="#1b1e25" roughness={0.45} metalness={0.4} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]}>
        <planeGeometry args={[12, 180]} />
        <meshStandardMaterial color="#262a33" roughness={0.15} metalness={0.6} />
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
        <Suspense
          fallback={
            <CarModel
              progressRef={progressRef}
              activePartId={activePartId}
              headlightsOn={headlightsOn}
              onHover={onHover}
              onSelect={onSelect}
            />
          }
        >
          <MustangModel progressRef={progressRef} activePartId={activePartId} onHover={onHover} onSelect={onSelect} />
        </Suspense>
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
