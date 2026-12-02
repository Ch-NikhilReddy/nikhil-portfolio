export type SkillLevel = 'Project-proven' | 'Working knowledge' | 'Foundational';

export type Skill = { name: string; level: SkillLevel };

export type PieceShape = 'box' | 'rounded' | 'cylinder' | 'torus';

export type PieceMaterial =
  | 'paint'
  | 'chrome'
  | 'rim'
  | 'glass'
  | 'rubber'
  | 'dark'
  | 'light'
  | 'tail'
  | 'screen';

export type Vec3 = [number, number, number];

export type CarPiece = {
  shape: PieceShape;
  args: number[];
  position: Vec3;
  rotation?: Vec3;
  material: PieceMaterial;
  /** Offset applied at full explosion, relative to the resting position. */
  explode: Vec3;
};

export type CarPartId =
  | 'engine'
  | 'transmission'
  | 'dashboard'
  | 'electronics'
  | 'navigation'
  | 'wheels'
  | 'chassis'
  | 'steering'
  | 'headlights'
  | 'doors'
  | 'hood'
  | 'suspension'
  | 'exhaust'
  | 'brakes';

export type CarPart = {
  id: CarPartId;
  name: string;
  category: string;
  description: string;
  skills: Skill[];
  pieces: CarPiece[];
};

const CORNERS: Array<[number, number]> = [
  [-1, -1],
  [1, -1],
  [-1, 1],
  [1, 1],
];

const SIDES: number[] = [-1, 1];

const WHEEL_X = 0.92;
const WHEEL_Y = 0.34;
const WHEEL_Z = 1.4;
const TYRE_RADIUS = 0.34;
const TYRE_WIDTH = 0.28;
const RIM_RADIUS = 0.22;

const tyres: CarPiece[] = CORNERS.map(([sx, sz]) => ({
  shape: 'cylinder',
  args: [TYRE_RADIUS, TYRE_RADIUS, TYRE_WIDTH, 36],
  position: [sx * WHEEL_X, WHEEL_Y, sz * WHEEL_Z],
  rotation: [0, 0, Math.PI / 2],
  material: 'rubber',
  explode: [sx * 1.5, 0, sz * 0.7],
}));

const rimFaces: CarPiece[] = CORNERS.map(([sx, sz]) => ({
  shape: 'cylinder',
  args: [RIM_RADIUS, RIM_RADIUS, 0.02, 32],
  position: [sx * (WHEEL_X + TYRE_WIDTH / 2 + 0.01), WHEEL_Y, sz * WHEEL_Z],
  rotation: [0, 0, Math.PI / 2],
  material: 'rim',
  explode: [sx * 1.9, 0, sz * 0.7],
}));

const hubCaps: CarPiece[] = CORNERS.map(([sx, sz]) => ({
  shape: 'cylinder',
  args: [0.08, 0.08, 0.03, 20],
  position: [sx * (WHEEL_X + TYRE_WIDTH / 2 + 0.03), WHEEL_Y, sz * WHEEL_Z],
  rotation: [0, 0, Math.PI / 2],
  material: 'chrome',
  explode: [sx * 2.1, 0, sz * 0.7],
}));

const brakeDiscs: CarPiece[] = CORNERS.map(([sx, sz]) => ({
  shape: 'cylinder',
  args: [0.2, 0.2, 0.05, 28],
  position: [sx * 0.74, WHEEL_Y, sz * WHEEL_Z],
  rotation: [0, 0, Math.PI / 2],
  material: 'chrome',
  explode: [sx * 1.0, 0.15, sz * 0.35],
}));

const suspensionSprings: CarPiece[] = CORNERS.map(([sx, sz]) => ({
  shape: 'cylinder',
  args: [0.03, 0.03, 0.5, 8],
  position: [sx * 0.7, 0.6, sz * WHEEL_Z],
  material: 'chrome',
  explode: [sx * 0.5, 0.6, sz * 0.3],
}));

const headlamps: CarPiece[] = SIDES.map((sx) => ({
  shape: 'rounded',
  args: [0.42, 0.14, 0.08, 0.03],
  position: [sx * 0.6, 0.76, 2.24],
  material: 'light',
  explode: [sx * 0.9, 0.5, 1.2],
}));

const taillamps: CarPiece[] = SIDES.map((sx) => ({
  shape: 'rounded',
  args: [0.4, 0.12, 0.08, 0.03],
  position: [sx * 0.62, 0.8, -2.26],
  material: 'tail',
  explode: [sx * 0.9, 0.5, -1.2],
}));

const doorPanels: CarPiece[] = SIDES.map((sx) => ({
  shape: 'rounded',
  args: [0.08, 0.42, 1.25, 0.03],
  position: [sx * 0.92, 0.72, -0.25],
  material: 'paint',
  explode: [sx * 1.7, 0.25, -0.2],
}));

const sideMirrors: CarPiece[] = SIDES.map((sx) => ({
  shape: 'rounded',
  args: [0.12, 0.1, 0.18, 0.03],
  position: [sx * 1.0, 1.0, 0.45],
  material: 'paint',
  explode: [sx * 1.4, 0.4, 0.5],
}));

export const CAR_PARTS: CarPart[] = [
  {
    id: 'engine',
    name: 'Engine',
    category: 'Programming',
    description: 'The core logic behind every product I build, written in Java, JavaScript, and TypeScript.',
    skills: [
      { name: 'Java', level: 'Working knowledge' },
      { name: 'JavaScript', level: 'Project-proven' },
      { name: 'TypeScript', level: 'Project-proven' },
    ],
    pieces: [{ shape: 'rounded', args: [1.0, 0.32, 0.9, 0.05], position: [0, 0.7, 1.5], material: 'dark', explode: [0, 1.2, 1.2] }],
  },
  {
    id: 'transmission',
    name: 'Transmission',
    category: 'Backend Development',
    description: 'Moves data between the interface and the database through server logic and REST APIs.',
    skills: [
      { name: 'Node.js', level: 'Project-proven' },
      { name: 'Express.js', level: 'Project-proven' },
      { name: 'REST APIs', level: 'Project-proven' },
    ],
    pieces: [
      {
        shape: 'cylinder',
        args: [0.14, 0.14, 1.7, 20],
        position: [0, 0.55, -0.25],
        rotation: [Math.PI / 2, 0, 0],
        material: 'dark',
        explode: [0, -0.25, -1.6],
      },
    ],
  },
  {
    id: 'dashboard',
    name: 'Dashboard',
    category: 'Frontend Development',
    description: 'The part users see and touch: responsive interfaces built with React and Tailwind CSS.',
    skills: [
      { name: 'React', level: 'Project-proven' },
      { name: 'HTML', level: 'Project-proven' },
      { name: 'CSS', level: 'Project-proven' },
      { name: 'Tailwind CSS', level: 'Project-proven' },
    ],
    pieces: [{ shape: 'rounded', args: [1.45, 0.18, 0.3, 0.05], position: [0, 0.98, 0.8], material: 'dark', explode: [0, 1.4, 0.8] }],
  },
  {
    id: 'electronics',
    name: 'Electronic System',
    category: 'Database',
    description: 'Stores and retrieves application data. I have worked with relational and document databases.',
    skills: [
      { name: 'PostgreSQL', level: 'Working knowledge' },
      { name: 'MySQL', level: 'Working knowledge' },
      { name: 'MongoDB', level: 'Project-proven' },
    ],
    pieces: [{ shape: 'rounded', args: [0.28, 0.14, 0.7, 0.04], position: [0, 0.72, -0.6], material: 'dark', explode: [0.9, 0.9, -0.8] }],
  },
  {
    id: 'navigation',
    name: 'Navigation System',
    category: 'Other Technical Knowledge',
    description: 'Core computer science foundations that guide how I design systems and reason about them.',
    skills: [
      { name: 'DBMS', level: 'Foundational' },
      { name: 'Operating Systems', level: 'Foundational' },
      { name: 'Computer Networks', level: 'Foundational' },
      { name: 'AI/ML fundamentals', level: 'Foundational' },
    ],
    pieces: [{ shape: 'box', args: [0.42, 0.2, 0.03], position: [0.35, 1.02, 0.97], material: 'screen', explode: [0.7, 1.1, 1.2] }],
  },
  {
    id: 'wheels',
    name: 'Wheels',
    category: 'Development Tools',
    description: 'The everyday tools that keep my work organised, versioned, and testable.',
    skills: [
      { name: 'Git', level: 'Project-proven' },
      { name: 'GitHub', level: 'Project-proven' },
      { name: 'VS Code', level: 'Working knowledge' },
      { name: 'Postman', level: 'Working knowledge' },
    ],
    pieces: [...tyres, ...rimFaces, ...hubCaps],
  },
  {
    id: 'chassis',
    name: 'Chassis',
    category: 'Software Engineering',
    description: 'The structure everything else sits on: engineering fundamentals and how I approach software as a whole.',
    skills: [
      { name: 'Object-Oriented Programming', level: 'Foundational' },
      { name: 'Data Structures and Algorithms', level: 'Foundational' },
      { name: 'Problem Solving', level: 'Working knowledge' },
      { name: 'Software Development', level: 'Project-proven' },
    ],
    pieces: [
      { shape: 'rounded', args: [1.8, 0.5, 4.5, 0.12], position: [0, 0.6, 0], material: 'paint', explode: [0, -0.25, 0] },
      { shape: 'rounded', args: [1.5, 0.55, 2.4, 0.16], position: [0, 1.1, -0.15], material: 'glass', explode: [0, 0.9, -1.2] },
      { shape: 'rounded', args: [1.56, 0.06, 2.2, 0.03], position: [0, 1.41, -0.15], material: 'paint', explode: [0, 1.2, -0.15] },
      { shape: 'rounded', args: [1.8, 0.45, 0.8, 0.1], position: [0, 0.9, -1.85], material: 'paint', explode: [0, 0.7, -1.8] },
    ],
  },
  {
    id: 'steering',
    name: 'Steering Wheel',
    category: 'Interaction',
    description: 'Handles how people steer the experience: events, state, and responsive input.',
    skills: [
      { name: 'JavaScript', level: 'Project-proven' },
      { name: 'React', level: 'Project-proven' },
    ],
    pieces: [{ shape: 'torus', args: [0.17, 0.022, 8, 24], position: [-0.36, 1.0, 0.42], rotation: [-1.0, 0, 0], material: 'dark', explode: [-0.6, 1.4, -1.0] }],
  },
  {
    id: 'headlights',
    name: 'Headlights',
    category: 'Responsive UI',
    description: 'Make sure the interface is clear and readable on every screen size.',
    skills: [
      { name: 'Responsive Design', level: 'Project-proven' },
      { name: 'Tailwind CSS', level: 'Project-proven' },
    ],
    pieces: [
      ...headlamps,
      ...taillamps,
      { shape: 'rounded', args: [1.8, 0.2, 0.2, 0.06], position: [0, 0.42, 2.3], material: 'rubber', explode: [0, 0.2, 1.2] },
    ],
  },
  {
    id: 'doors',
    name: 'Doors',
    category: 'Access Control',
    description: 'Controls who gets in and what they can do once they are inside.',
    skills: [
      { name: 'Authentication', level: 'Project-proven' },
      { name: 'Role-Based Access Control', level: 'Project-proven' },
    ],
    pieces: [...doorPanels, ...sideMirrors],
  },
  {
    id: 'hood',
    name: 'Hood',
    category: 'Deployment',
    description: 'Ships finished work to the web so it can be used by real people.',
    skills: [{ name: 'Vercel', level: 'Working knowledge' }],
    pieces: [{ shape: 'rounded', args: [1.7, 0.08, 1.4, 0.03], position: [0, 0.9, 1.55], material: 'paint', explode: [0, 1.6, 2.4] }],
  },
  {
    id: 'suspension',
    name: 'Suspension',
    category: 'Full-Stack Development',
    description: 'Connects the frontend and backend so the whole product absorbs bumps and keeps moving.',
    skills: [
      { name: 'Full-Stack Development', level: 'Project-proven' },
      { name: 'REST APIs', level: 'Project-proven' },
    ],
    pieces: suspensionSprings,
  },
  {
    id: 'exhaust',
    name: 'Exhaust System',
    category: 'Networking',
    description: 'How data leaves the system: network fundamentals and API communication.',
    skills: [
      { name: 'Computer Networks', level: 'Foundational' },
      { name: 'REST APIs', level: 'Project-proven' },
    ],
    pieces: [
      { shape: 'cylinder', args: [0.05, 0.05, 2.5, 12], position: [0.4, 0.2, -1.1], rotation: [Math.PI / 2, 0, 0], material: 'chrome', explode: [0.7, 0.25, -1.0] },
      { shape: 'rounded', args: [0.32, 0.18, 0.5, 0.06], position: [0.4, 0.2, -2.4], material: 'chrome', explode: [0.7, 0.25, -1.8] },
      { shape: 'rounded', args: [1.8, 0.2, 0.2, 0.06], position: [0, 0.42, -2.3], material: 'rubber', explode: [0, 0.1, -1.2] },
    ],
  },
  {
    id: 'brakes',
    name: 'Brake Discs',
    category: 'Debugging',
    description: 'Stops problems early: tracing bugs, reviewing changes, and recovering safely with Git.',
    skills: [{ name: 'Debugging', level: 'Working knowledge' }],
    pieces: brakeDiscs,
  },
];

export function findCarPart(id: CarPartId | null): CarPart | undefined {
  return CAR_PARTS.find((part) => part.id === id);
}
