export type SkillLevel = 'Project-proven' | 'Working knowledge' | 'Foundational';

export type Skill = { name: string; level: SkillLevel };

export type PieceShape = 'box' | 'cylinder' | 'torus';

export type PieceMaterial = 'paint' | 'chrome' | 'glass' | 'rubber' | 'dark' | 'light' | 'screen';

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

const WHEEL_X = 0.9;
const WHEEL_Z = 1.25;

const wheels: CarPiece[] = CORNERS.map(([sx, sz]) => ({
  shape: 'cylinder',
  args: [0.36, 0.36, 0.28, 28],
  position: [sx * WHEEL_X, 0.36, sz * WHEEL_Z],
  rotation: [0, 0, Math.PI / 2],
  material: 'rubber',
  explode: [sx * 1.5, 0, sz * 0.7],
}));

const brakeDiscs: CarPiece[] = CORNERS.map(([sx, sz]) => ({
  shape: 'cylinder',
  args: [0.22, 0.22, 0.05, 24],
  position: [sx * 0.74, 0.36, sz * WHEEL_Z],
  rotation: [0, 0, Math.PI / 2],
  material: 'chrome',
  explode: [sx * 1.0, 0.15, sz * 0.35],
}));

const suspensionSprings: CarPiece[] = CORNERS.map(([sx, sz]) => ({
  shape: 'cylinder',
  args: [0.03, 0.03, 0.45, 8],
  position: [sx * 0.7, 0.6, sz * WHEEL_Z],
  material: 'chrome',
  explode: [sx * 0.5, 0.6, sz * 0.3],
}));

const headlightLamps: CarPiece[] = SIDES.map((sx) => ({
  shape: 'box',
  args: [0.34, 0.12, 0.06],
  position: [sx * 0.6, 0.72, 2.12],
  material: 'light',
  explode: [sx * 0.9, 0.5, 1.2],
}));

const doorPanels: CarPiece[] = SIDES.map((sx) => ({
  shape: 'box',
  args: [0.06, 0.5, 0.95],
  position: [sx * 0.86, 0.8, -0.35],
  material: 'paint',
  explode: [sx * 1.7, 0.25, -0.2],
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
    pieces: [{ shape: 'box', args: [0.9, 0.45, 1.0], position: [0, 0.72, 1.45], material: 'dark', explode: [0, 1.2, 1.2] }],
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
        args: [0.2, 0.2, 1.0, 20],
        position: [0, 0.55, 0.35],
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
    pieces: [{ shape: 'box', args: [1.3, 0.18, 0.26], position: [0, 0.95, 0.55], material: 'dark', explode: [0, 1.4, 0.8] }],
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
    pieces: [{ shape: 'box', args: [0.4, 0.12, 0.3], position: [0.45, 0.72, 0.2], material: 'dark', explode: [0.9, 0.9, -0.8] }],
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
    pieces: [{ shape: 'box', args: [0.42, 0.22, 0.03], position: [0.35, 1.0, 0.7], material: 'screen', explode: [0.7, 1.1, 1.2] }],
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
    pieces: wheels,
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
      { shape: 'box', args: [1.7, 0.2, 3.9], position: [0, 0.5, 0], material: 'paint', explode: [0, -0.2, 0] },
      { shape: 'box', args: [1.4, 0.55, 1.9], position: [0, 1.07, -0.3], material: 'glass', explode: [0, 0.9, -1.2] },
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
    pieces: [{ shape: 'torus', args: [0.16, 0.022, 8, 24], position: [-0.35, 1.05, 0.05], rotation: [-1.0, 0, 0], material: 'dark', explode: [-0.6, 1.4, -1.0] }],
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
    pieces: headlightLamps,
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
    pieces: doorPanels,
  },
  {
    id: 'hood',
    name: 'Hood',
    category: 'Deployment',
    description: 'Ships finished work to the web so it can be used by real people.',
    skills: [{ name: 'Vercel', level: 'Working knowledge' }],
    pieces: [{ shape: 'box', args: [1.6, 0.07, 1.3], position: [0, 0.98, 1.45], material: 'paint', explode: [0, 2.0, 2.6] }],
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
      { shape: 'cylinder', args: [0.055, 0.055, 3.2, 12], position: [0.3, 0.3, -0.6], rotation: [Math.PI / 2, 0, 0], material: 'chrome', explode: [0.7, 0.25, -1.0] },
      { shape: 'box', args: [0.25, 0.2, 0.5], position: [0.3, 0.3, -2.3], material: 'chrome', explode: [0.7, 0.25, -1.8] },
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
