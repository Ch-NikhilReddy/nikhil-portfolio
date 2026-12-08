'use client';

import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import type { MutableRefObject } from 'react';
import { Box3, Color, Matrix4, Mesh, Vector3 } from 'three';
import type { Group, Material, MeshStandardMaterial, Object3D } from 'three';
import type { CarPartId } from '@/lib/car-parts';

const MODEL_URL = '/models/mustang-1969.glb';
useGLTF.preload(MODEL_URL);
const CAR_LENGTH = 4.6;
const BODY_PAINT_HEX = '#3d5a45';
const BLANK_PANEL_BRIGHTNESS = 2.4;
const EXPLODE_DISTANCE: Record<CarPartId, number> = {
  wheels: 1.1,
  doors: 0.9,
  steering: 0.5,
  chassis: 0.25,
  engine: 0,
  transmission: 0,
  dashboard: 0,
  electronics: 0,
  navigation: 0,
  hood: 0,
  suspension: 0,
  exhaust: 0,
  headlights: 0,
  brakes: 0,
};
const HIGHLIGHT_HEX = '#f5a524';
const NO_HIGHLIGHT_HEX = '#000000';
const STRAY_HELPER_EXTENT = 100;

type ModelPiece = {
  mesh: Mesh;
  partId: CarPartId;
  restPosition: Vector3;
  direction: Vector3;
  distance: number;
};

type PreparedModel = {
  root: Object3D;
  pieces: ModelPiece[];
  scale: number;
  offset: Vector3;
};

type MustangModelProps = {
  progressRef: MutableRefObject<number>;
  activePartId: CarPartId | null;
  onHover: (id: CarPartId | null) => void;
  onSelect: (id: CarPartId) => void;
};

// Rims and bolts are unnamed "Circle"/"Bolt" meshes at the hub positions; they must explode with their tires.
const WHEEL_HUB_LATERAL_RANGE: [number, number] = [0.85, 1.0];
const WHEEL_HUB_HEIGHT_RANGE: [number, number] = [0.15, 0.3];
const WHEEL_HUB_MAX_Z = -0.4;

function isWheelHub(position: Vector3) {
  const lateral = Math.abs(position.x);
  return (
    lateral >= WHEEL_HUB_LATERAL_RANGE[0] &&
    lateral <= WHEEL_HUB_LATERAL_RANGE[1] &&
    position.y >= WHEEL_HUB_HEIGHT_RANGE[0] &&
    position.y <= WHEEL_HUB_HEIGHT_RANGE[1] &&
    position.z < WHEEL_HUB_MAX_Z
  );
}

function classifyMesh(mesh: Mesh): CarPartId {
  const normalized = mesh.name.toLowerCase();
  if (normalized.includes('tire') || isWheelHub(mesh.position)) return 'wheels';
  if (normalized.includes('steering')) return 'steering';
  if (normalized.includes('door')) return 'doors';
  return 'chassis';
}

function materialsOf(mesh: Mesh) {
  return Array.isArray(mesh.material) ? mesh.material : [mesh.material];
}

function cloneWithBodyPaint(material: Material): MeshStandardMaterial {
  const copy = material.clone() as MeshStandardMaterial;
  const { r, g, b } = copy.color;
  const isBlankWhite = !copy.map && r + g + b > BLANK_PANEL_BRIGHTNESS;
  if (isBlankWhite) copy.color.set(BODY_PAINT_HEX);
  return copy;
}

function setHighlight(mesh: Mesh, highlighted: boolean) {
  for (const material of materialsOf(mesh)) {
    const standard = material as MeshStandardMaterial;
    if (standard.emissive instanceof Color) {
      standard.emissive.set(highlighted ? HIGHLIGHT_HEX : NO_HIGHLIGHT_HEX);
    }
  }
}

function prepareModel(source: Group): PreparedModel {
  const root = source.clone(true);
  root.updateMatrixWorld(true);

  const bounds = new Box3();
  const meshes: Mesh[] = [];
  root.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    const meshBounds = new Box3().setFromObject(object);
    if (meshBounds.getSize(new Vector3()).length() > STRAY_HELPER_EXTENT) return;
    bounds.union(meshBounds);
    meshes.push(object);
  });

  const size = bounds.getSize(new Vector3());
  const center = bounds.getCenter(new Vector3());
  const scale = CAR_LENGTH / Math.max(size.x, size.z);
  const offset = new Vector3(-center.x, -bounds.min.y, -center.z);

  const pieces = meshes.map((mesh) => {
    mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map(cloneWithBodyPaint)
      : cloneWithBodyPaint(mesh.material);
    const partId = classifyMesh(mesh);
    const meshCenter = new Box3().setFromObject(mesh).getCenter(new Vector3());
    const offsetFromCenter = meshCenter.clone().sub(center);
    const worldDirection =
      partId === 'wheels' ? new Vector3(Math.sign(offsetFromCenter.x) || 1, 0, 0) : offsetFromCenter;
    if (worldDirection.lengthSq() === 0) worldDirection.set(0, 1, 0);
    worldDirection.normalize();
    const worldToParent = new Matrix4().copy(mesh.parent?.matrixWorld ?? new Matrix4()).invert();
    const direction = worldDirection.clone().transformDirection(worldToParent);
    mesh.userData.partId = partId;
    return {
      mesh,
      partId,
      restPosition: mesh.position.clone(),
      direction,
      distance: EXPLODE_DISTANCE[partId] / scale,
    };
  });

  return { root, pieces, scale, offset };
}

export function MustangModel({ progressRef, activePartId, onHover, onSelect }: MustangModelProps) {
  const { scene } = useGLTF(MODEL_URL);
  const model = useMemo(() => prepareModel(scene), [scene]);

  useEffect(() => {
    for (const piece of model.pieces) {
      setHighlight(piece.mesh, piece.partId === activePartId);
    }
  }, [model, activePartId]);

  useFrame(() => {
    const progress = progressRef.current;
    for (const piece of model.pieces) {
      piece.mesh.position.copy(piece.restPosition).addScaledVector(piece.direction, piece.distance * progress);
    }
  });

  return (
    <group
      position={model.offset.clone().multiplyScalar(model.scale)}
      scale={model.scale}
      onPointerOver={(event) => {
        event.stopPropagation();
        onHover((event.object.userData.partId as CarPartId | undefined) ?? 'chassis');
      }}
      onPointerOut={() => onHover(null)}
      onClick={(event) => {
        event.stopPropagation();
        onSelect((event.object.userData.partId as CarPartId | undefined) ?? 'chassis');
      }}
    >
      <primitive object={model.root} />
    </group>
  );
}
