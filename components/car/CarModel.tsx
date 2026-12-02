import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { MutableRefObject } from 'react';
import type { Mesh } from 'three';
import { CAR_PARTS } from '@/lib/car-parts';
import type { CarPartId, CarPiece, PieceMaterial } from '@/lib/car-parts';

type MaterialSpec = {
  color: string;
  metalness: number;
  roughness: number;
  emissive?: string;
  emissiveIntensity?: number;
  opacity?: number;
};

const MATERIALS: Record<PieceMaterial, MaterialSpec> = {
  paint: { color: '#2b2f36', metalness: 0.6, roughness: 0.32 },
  chrome: { color: '#c3c9d3', metalness: 1, roughness: 0.14 },
  glass: { color: '#16222e', metalness: 0.1, roughness: 0.05, opacity: 0.6 },
  rubber: { color: '#0a0a0b', metalness: 0, roughness: 0.92 },
  dark: { color: '#1a1d23', metalness: 0.4, roughness: 0.5 },
  light: { color: '#fff4d6', metalness: 0, roughness: 0.2, emissive: '#fff1c2' },
  screen: { color: '#0b2430', metalness: 0.2, roughness: 0.3, emissive: '#3fd0ff', emissiveIntensity: 0.5 },
};

const HIGHLIGHT_COLOR = '#f5a524';
const HEADLIGHT_ON_INTENSITY = 1.6;
const HEADLIGHT_OFF_INTENSITY = 0.05;

function PieceGeometry({ piece }: { piece: CarPiece }) {
  const args = piece.args as [number, number, number, number];
  if (piece.shape === 'cylinder') return <cylinderGeometry args={args} />;
  if (piece.shape === 'torus') return <torusGeometry args={args} />;
  return <boxGeometry args={args} />;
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
      <PieceGeometry piece={piece} />
      <meshStandardMaterial
        color={spec.color}
        metalness={spec.metalness}
        roughness={spec.roughness}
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
