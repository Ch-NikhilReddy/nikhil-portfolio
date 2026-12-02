import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import type { MutableRefObject } from 'react';
import { BoxGeometry, CylinderGeometry, TorusGeometry } from 'three';
import type { BufferGeometry, Mesh } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CAR_PARTS } from '@/lib/car-parts';
import type { CarPartId, CarPiece, PieceMaterial } from '@/lib/car-parts';

type MaterialSpec = {
  color: string;
  metalness: number;
  roughness: number;
  clearcoat?: number;
  emissive?: string;
  emissiveIntensity?: number;
  opacity?: number;
};

const MATERIALS: Record<PieceMaterial, MaterialSpec> = {
  paint: { color: '#b8c0cb', metalness: 0.85, roughness: 0.3, clearcoat: 1 },
  chrome: { color: '#d7dde6', metalness: 1, roughness: 0.12 },
  rim: { color: '#8a929e', metalness: 1, roughness: 0.28 },
  glass: { color: '#0f1d2a', metalness: 0.2, roughness: 0.05, opacity: 0.8 },
  rubber: { color: '#121214', metalness: 0, roughness: 0.85 },
  dark: { color: '#2a2f38', metalness: 0.5, roughness: 0.4 },
  light: { color: '#fff4d6', metalness: 0, roughness: 0.2, emissive: '#fff1c2' },
  tail: { color: '#4a0c10', metalness: 0.1, roughness: 0.25, emissive: '#ff2b2b', emissiveIntensity: 0.6 },
  screen: { color: '#0b2430', metalness: 0.2, roughness: 0.3, emissive: '#3fd0ff', emissiveIntensity: 0.5 },
};

const HIGHLIGHT_COLOR = '#f5a524';
const HEADLIGHT_ON_INTENSITY = 1.6;
const HEADLIGHT_OFF_INTENSITY = 0.05;
const ROUNDED_BOX_SEGMENTS = 3;

function createGeometry(piece: CarPiece): BufferGeometry {
  const [a = 0, b = 0, c = 0, d = 0] = piece.args;
  switch (piece.shape) {
    case 'rounded':
      return new RoundedBoxGeometry(a, b, c, ROUNDED_BOX_SEGMENTS, d);
    case 'cylinder':
      return new CylinderGeometry(a, b, c, d);
    case 'torus':
      return new TorusGeometry(a, b, c, d);
    default:
      return new BoxGeometry(a, b, c);
  }
}

type CarPieceMeshProps = {
  piece: CarPiece;
  partId: CarPartId;
  index: number;
  progressRef: MutableRefObject<number>;
  highlighted: boolean;
  headlightsOn: boolean;
  onHover: (id: CarPartId | null) => void;
  onSelect: (id: CarPartId) => void;
};

function CarPieceMesh({
  piece,
  partId,
  index,
  progressRef,
  highlighted,
  headlightsOn,
  onHover,
  onSelect,
}: CarPieceMeshProps) {
  const meshRef = useRef<Mesh>(null);
  const geometry = useMemo(() => createGeometry(piece), [piece]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const progress = progressRef.current;
    const [x, y, z] = piece.position;
    const [offsetX, offsetY, offsetZ] = piece.explode;
    const hover = Math.sin(clock.elapsedTime * 1.1 + index * 0.9) * 0.06 * progress;
    mesh.position.set(x + offsetX * progress, y + offsetY * progress + hover, z + offsetZ * progress);
  });

  const spec = MATERIALS[piece.material];
  const isHeadlight = piece.material === 'light';
  const emissive = highlighted ? HIGHLIGHT_COLOR : (spec.emissive ?? '#000000');
  const emissiveIntensity = highlighted
    ? 0.6
    : isHeadlight
      ? headlightsOn
        ? HEADLIGHT_ON_INTENSITY
        : HEADLIGHT_OFF_INTENSITY
      : (spec.emissiveIntensity ?? 0);

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={piece.position}
      rotation={piece.rotation}
      onPointerOver={(event) => {
        event.stopPropagation();
        onHover(partId);
      }}
      onPointerOut={() => onHover(null)}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(partId);
      }}
    >
      <meshPhysicalMaterial
        color={spec.color}
        metalness={spec.metalness}
        roughness={spec.roughness}
        clearcoat={spec.clearcoat ?? 0}
        clearcoatRoughness={0.08}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
        transparent={spec.opacity !== undefined}
        opacity={spec.opacity ?? 1}
      />
    </mesh>
  );
}

type CarModelProps = {
  progressRef: MutableRefObject<number>;
  activePartId: CarPartId | null;
  headlightsOn: boolean;
  onHover: (id: CarPartId | null) => void;
  onSelect: (id: CarPartId) => void;
};

export function CarModel({ progressRef, activePartId, headlightsOn, onHover, onSelect }: CarModelProps) {
  return (
    <>
      {CAR_PARTS.flatMap((part) =>
        part.pieces.map((piece, index) => (
          <CarPieceMesh
            key={`${part.id}-${index}`}
            piece={piece}
            partId={part.id}
            index={index}
            progressRef={progressRef}
            highlighted={part.id === activePartId}
            headlightsOn={headlightsOn}
            onHover={onHover}
            onSelect={onSelect}
          />
        )),
      )}
    </>
  );
}
