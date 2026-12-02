export const person = {
  name: 'Nikhil Reddy Chittepu',
  shortName: 'Nikhil Reddy',
  title: 'Software Developer | Full-Stack Developer | IT Graduate',
  location: 'Hyderabad, India',
  email: 'nikhilreddynikhil988@gmail.com',
  githubUrl: 'https://github.com/Ch-NikhilReddy',
  linkedinUrl: 'https://linkedin.com/in/ch-nikhil-reddy',
  resumePath: '/resume.pdf',
  introLine: 'I don’t just write code. I engineer experiences.',
} as const;

export const targetRoles = [
  'Graduate Engineer Trainee',
  'Associate Software Engineer',
  'Junior Software Developer',
  'Full-Stack Developer',
  'Frontend Developer',
  'Backend Developer',
] as const;

export const navigation = [
  { label: 'Garage', href: '#garage' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
] as const;

export const about = {
  heading: 'THE PERSON BEHIND THE CODE',
  introduction:
    'I am a B.Tech Information Technology student graduating in 2027 in Hyderabad. I build full-stack web applications with React, Next.js, TypeScript, Node.js and databases, and I have shipped projects that include REST APIs, authentication, and role-based access.',
  technicalInterests:
    'Full-stack web development, clean API design, database-backed workflows, and the frontend experiences people actually use.',
  problemSolving:
    'I break a problem into small, testable pieces, read the existing code before changing it, and use Git to keep each change easy to review and undo.',
  careerGoals:
    'I am looking for an entry-level software engineering or web development role where I can keep building production software and grow as a full-stack developer.',
} as const;

export const education = {
  institution: 'Anurag University, Hyderabad',
  degree: 'B.Tech in Information Technology',
  period: '2023 – 2027',
} as const;

export type ExperienceEntry = {
  role: string;
  organization: string;
  period: string;
  highlights: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: 'Web Development Intern',
    organization: 'Unified Mentor',
    period: 'Jul 2025 – Oct 2025',
    highlights: [
      'Built responsive web application interfaces using HTML, CSS and JavaScript.',
      'Worked with Git workflows for debugging, code collaboration and project updates.',
      'Gained practical exposure to frontend development practices and the software development lifecycle.',
    ],
  },
];

export const achievements = [
  {
    title: 'Web Development Internship Certificate',
    detail: 'Unified Mentor',
  },
  {
    title: 'Networking Basics',
    detail: 'Cisco Networking Academy',
  },
  {
    title: 'Academic research proposal',
    detail: 'Co-authored the Adaptive Cognitive Firewall (ACF) mini project proposal: an offline-first host-based security system with monitoring, detection, enforcement and a conversational security assistant.',
  },
] as const;

export type Project = {
  title: string;
  tagline: string;
  description: string;
  features: string[];
  stack: string[];
  githubUrl: string;
  liveUrl: string | null;
  accent: 'amber' | 'silver';
};

export const projects: Project[] = [
  {
    title: '2Carvn',
    tagline: 'Education platform',
    description:
      'An education platform with a React and Vite frontend and an Express and Prisma backend on PostgreSQL. Each school is isolated at the database level.',
    features: [
      'Multi-school tenancy with school-scoped data',
      'PostgreSQL row-level security policies for tenant isolation',
      'Course, module and chapter hierarchy',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Express', 'Prisma', 'PostgreSQL'],
    githubUrl: 'https://github.com/reddynikhil8572-boop/2carvn',
    liveUrl: null,
    accent: 'amber',
  },
  {
    title: 'HostelMitra',
    tagline: 'Hostel and PG booking',
    description:
      'A hostel and PG booking platform for Hyderabad with a student mobile app, an owner dashboard and an admin panel, all served by one API.',
    features: [
      'Hostel and PG search with rent, gender, sharing and amenity filters',
      'Bed-level availability with overlap detection',
      'Booking flow with payment on a mock gateway',
      'Owner dashboard and admin verification panel',
    ],
    stack: ['Express', 'Prisma', 'TypeScript', 'React', 'Vite', 'Expo / React Native'],
    githubUrl: 'https://github.com/Ch-NikhilReddy/Hostal-app',
    liveUrl: null,
    accent: 'silver',
  },
  {
    title: 'Millet Jar',
    tagline: 'E-commerce storefront',
    description: 'An e-commerce website with product listings, a shopping cart and checkout.',
    features: ['Product listings', 'Shopping cart', 'Checkout'],
    stack: ['Next.js', 'React', 'TypeScript'],
    githubUrl: 'https://github.com/reddynikhil8572-boop/milletjar-web',
    liveUrl: null,
    accent: 'amber',
  },
];
