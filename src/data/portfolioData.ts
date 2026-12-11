export type SkillCategory = 'Programming' | 'Web Technologies' | 'Networking' | 'Tools';

export type SkillStage = 'Core Foundation' | 'Applied in Practice' | 'Hands-on Tool' | 'Currently Learning';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  stage: SkillStage;
  levelPercent: number;
  summary: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: 'Infosys' | 'Cisco' | 'FutureSkills Prime';
  focus: string;
}

export interface StrengthItem {
  id: string;
  title: string;
  description: string;
}

export interface NetworkZone {
  id: string;
  zone: string;
  subnet: string;
  devices: string;
  purpose: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'LEDIYA A.',
  role: 'Computer Science Engineering Student | Aspiring Web Developer',
  typingRoles: [
    'Aspiring Web Developer',
    'Computer Science Engineering Student',
    'Frontend & Networking Learner',
  ],
  intro:
    "I'm a passionate Computer Science student interested in web development, programming and building useful digital solutions.",
  degree: 'Second-Year B.E. Computer Science and Engineering',
  college: "St. Joseph's Institute of Technology, Chennai",
  cgpa: '8.9/10',
  school: 'St. Thomas Matriculation Higher Secondary School, Thoothukudi',
  email: 'lediyadoss1602@gmail.com',
  location: 'Thoothukudi, Tamil Nadu',
  linkedInName: 'Lediya Doss',
  heroImage: '/src/assets/images/lediya_hero_portrait_1796987364374.jpg',
  aboutImage: '/src/assets/images/lediya_about_portrait_1796987367161.jpg',
  projectImage: '/src/assets/images/airport_networking_topology_1796987364157.jpg',
};

export const SKILLS: SkillItem[] = [
  {
    id: 'c',
    name: 'C',
    category: 'Programming',
    stage: 'Core Foundation',
    levelPercent: 80,
    summary: 'Structured programming, pointers, arrays, functions, and problem-solving fundamentals.',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Programming',
    stage: 'Core Foundation',
    levelPercent: 78,
    summary: 'Object-oriented programming concepts, classes, inheritance, and algorithmic practice.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    stage: 'Core Foundation',
    levelPercent: 75,
    summary: 'Clean scripting, data structures, and rapid logic prototyping.',
  },
  {
    id: 'java',
    name: 'Java (Learning)',
    category: 'Programming',
    stage: 'Currently Learning',
    levelPercent: 52,
    summary: 'Currently building object-oriented application skills using Java and NetBeans.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Technologies',
    stage: 'Applied in Practice',
    levelPercent: 88,
    summary: 'Semantic HTML5 page structure practised during coursework and web internship.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web Technologies',
    stage: 'Applied in Practice',
    levelPercent: 84,
    summary: 'Responsive layouts, typography, Flexbox, Grid, and clean visual styling.',
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    category: 'Web Technologies',
    stage: 'Applied in Practice',
    levelPercent: 82,
    summary: 'Practised during CBMTECH Solution internship for responsive multi-device grids and UI.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web Technologies',
    stage: 'Core Foundation',
    levelPercent: 74,
    summary: 'DOM manipulation, interactive validation, and foundational frontend logic.',
  },
  {
    id: 'networking',
    name: 'Computer Networking',
    category: 'Networking',
    stage: 'Core Foundation',
    levelPercent: 80,
    summary: 'OSI layers, IPv4 subnetting, routing basics, switching, and LAN segmentation.',
  },
  {
    id: 'packet-tracer',
    name: 'Cisco Packet Tracer',
    category: 'Networking',
    stage: 'Applied in Practice',
    levelPercent: 84,
    summary: 'Used to design, configure, and test the Airport Networking topology simulation.',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    stage: 'Hands-on Tool',
    levelPercent: 86,
    summary: 'Primary code editor for web development, debugging, and project organization.',
  },
  {
    id: 'netbeans',
    name: 'NetBeans',
    category: 'Tools',
    stage: 'Hands-on Tool',
    levelPercent: 70,
    summary: 'IDE used for writing, compiling, and practising Java coursework.',
  },
];

export const INTERNSHIP = {
  company: 'CBMTECH Solution Private Limited',
  role: 'Web Development Intern',
  highlights: [
    'Practised HTML and Bootstrap to structure multi-section web pages.',
    'Learned responsive webpage design principles across desktop, tablet, and mobile viewports.',
    'Built a practical foundation in frontend development workflows and clean layout composition.',
  ],
};

export const PROJECT_AIRPORT = {
  title: 'Airport Networking – Cisco Packet Tracer',
  subtitle: 'Simulated Multi-Zone Enterprise Network Topology',
  image: PORTFOLIO_PROFILE.projectImage,
  description:
    'Designed and simulated an interconnected airport network infrastructure in Cisco Packet Tracer linking terminal operations, air traffic control, security checkpoints, and administrative systems with structured IP addressing and segmented switching.',
  tools: ['Cisco Packet Tracer', 'Computer Networking', 'IP Addressing', 'Routing & Switching'],
  zones: [
    {
      id: 'atc',
      zone: 'Air Traffic Control Tower',
      subnet: 'Dedicated Control VLAN',
      devices: 'Core Switch, Operations Workstations, Redundant Router Link',
      purpose: 'Isolated operational traffic supporting reliable low-latency internal routing.',
    },
    {
      id: 'terminal',
      zone: 'Passenger Terminal & Wi-Fi',
      subnet: 'Segmented Guest & Display VLANs',
      devices: 'Access Points, Distribution Switches, Flight Information Terminals',
      purpose: 'Separated passenger wireless access from airport display and check-in traffic.',
    },
    {
      id: 'security',
      zone: 'Security & Check-In Counters',
      subnet: 'Operations Subnet',
      devices: 'Check-In Desks, Scanner Terminals, Access Switches',
      purpose: 'Connected gate and boarding counters directly to internal airport servers.',
    },
    {
      id: 'backbone',
      zone: 'Core Routing Backbone',
      subnet: 'Inter-VLAN Point-to-Point Links',
      devices: 'Core Routers, Layer-3 Switches, Server Rack',
      purpose: 'Handled packet forwarding, DHCP/static addressing verification, and end-to-end ping tests.',
    },
  ] as NetworkZone[],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'inf-js',
    title: 'JavaScript',
    issuer: 'Infosys',
    focus: 'Client-side scripting fundamentals and interactive browser logic.',
  },
  {
    id: 'inf-nwt',
    title: 'Networking and Web Technology',
    issuer: 'Infosys',
    focus: 'Core web architecture principles and foundational computer networking.',
  },
  {
    id: 'inf-html5',
    title: 'HTML5',
    issuer: 'Infosys',
    focus: 'Semantic document structure, accessible markup, and modern web elements.',
  },
  {
    id: 'inf-spark',
    title: 'Apache Spark Streaming',
    issuer: 'Infosys',
    focus: 'Introduction to real-time data stream processing concepts.',
  },
  {
    id: 'inf-bootstrap',
    title: 'Twitter Bootstrap',
    issuer: 'Infosys',
    focus: 'Responsive grid systems, layout utilities, and UI components.',
  },
  {
    id: 'inf-css3',
    title: 'CSS3',
    issuer: 'Infosys',
    focus: 'Modern styling, responsive layout rules, and visual presentation.',
  },
  {
    id: 'cisco-hw',
    title: 'Hardware and Upgrade Support',
    issuer: 'Cisco',
    focus: 'PC hardware components, diagnostics, maintenance, and system upgrades.',
  },
  {
    id: 'fsp-digital',
    title: 'Digital 101-30',
    issuer: 'FutureSkills Prime',
    focus: 'Foundational digital fluency across emerging software and computing concepts.',
  },
];

export const STRENGTHS: StrengthItem[] = [
  {
    id: 'quick-learner',
    title: 'Quick Learner',
    description: 'Adapts steadily to new programming languages, frameworks, and engineering tools.',
  },
  {
    id: 'teamwork',
    title: 'Teamwork',
    description: 'Collaborates constructively with peers on lab simulations, coursework, and web builds.',
  },
  {
    id: 'positive-attitude',
    title: 'Positive Attitude',
    description: 'Approaches debugging challenges and new coursework with curiosity and composure.',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    description: 'Breaks down technical tasks systematically from requirements to working solutions.',
  },
  {
    id: 'communication',
    title: 'Communication',
    description: 'Explains technical ideas clearly in documentation, team discussions, and presentations.',
  },
  {
    id: 'time-management',
    title: 'Time Management',
    description: 'Balances academic excellence (8.9 CGPA) alongside internships and certifications.',
  },
];
