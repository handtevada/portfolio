export interface Job {
  from: number;
  /** Omit for the current role. */
  to?: number;
  title: string;
  company: string;
  summary?: string;
  tools?: string[];
}

export interface Link {
  label: string;
  handle: string;
  href: string;
}

export const profile = {
  name: 'Keerati Yuonghirun',
  email: 'keerati.dir@gmail.com',
};

export const jobs: Job[] = [
  {
    from: 2024,
    title: 'Team Lead Software Engineer',
    company: 'Clicknext',
    summary:
      'Lead a team of 7–8 engineers building content platforms and a tele-medicine system, working closely with client teams. Run proofs of concept to evaluate new technology and improve how we build.',
    tools: ['.NET Core', 'Next.js', 'Node.js', 'MySQL', 'Jitsi'],
  },
  {
    from: 2023,
    to: 2024,
    title: 'Senior Software Engineer',
    company: 'Zortout',
    summary:
      'Built an order and stock management web app, with Hangfire handling high transaction volumes. Integrated services such as LINE Shop and INET eTax.',
    tools: ['C#', '.NET', 'Azure', 'Hangfire'],
  },
  {
    from: 2020,
    to: 2023,
    title: 'Full-stack Developer',
    company: 'True Outsource',
    summary:
      'Replaced legacy desktop software with a web app and created an online course platform. Mentored junior frontend developers.',
    tools: ['React', 'Next.js', 'Keycloak'],
  },
  {
    from: 2019,
    to: 2020,
    title: 'Software Engineer',
    company: 'Tangerine',
    summary:
      'Developed internal ERP web apps for clients, from research and design to working with vendors on the backend.',
    tools: ['GCP', 'Node.js', '.NET Core', 'Docker', 'K8s', 'OpenShift', 'Jenkins'],
  },
  {
    from: 2015,
    to: 2019,
    title: 'Senior .NET Developer',
    company: 'Piesoft',
    summary:
      'Built software for television stations, covering development, code structure, infrastructure design, UX/UI, vendors and customer support.',
    tools: ['C#', 'SQL Server', 'MongoDB', 'Kafka', 'Docker', 'React', 'Lumen'],
  },
  {
    from: 2013,
    to: 2015,
    title: 'Java Developer',
    company: 'AR Soft',
    summary:
      'Developed a finance web app for cooperatives and oversaw its loan and payment module, in a team implementing CMMI level 3.',
    tools: ['Java', 'ZK', 'Tomcat', 'SQL Server', 'Ubuntu'],
  },
  { from: 2012, to: 2012, title: 'Apprentice', company: 'TESA Hyper Camp' },
];

export const formatPeriod = ({ from, to }: Job) => {
  if (to === undefined) return `${from}–now`;
  return from === to ? `${from}` : `${from}–${to}`;
};

export const skills = [
  {
    name: 'Full stack',
    detail:
      'Building systems from the ground up, maintaining and evolving existing ones, integrating third-party services, researching new technology and coaching team members.',
  },
  {
    name: 'Databases',
    detail:
      'Designing schemas, writing complex queries and tuning performance across MySQL, MongoDB, Microsoft SQL Server and Redis.',
  },
  {
    name: 'Cloud',
    detail: 'Deploying and managing applications on GCP and Azure.',
  },
  {
    name: 'DevOps',
    detail: 'CI/CD pipelines, containers with Docker, and infrastructure as code.',
  },
  {
    name: 'Servers',
    detail:
      'Windows Server: diagnosing and resolving system issues. Linux: comfortable with the basics and with researching the rest.',
  },
];

export const tools = [
  'C#',
  'React',
  'Node.js',
  'Lumen',
  'WordPress',
  'Firebase',
  'Git',
  'Docker',
  'K8s',
  'Kafka',
  'Kong',
  'Jenkins',
];

export const strengths = ['Problem solving', 'adaptability', 'teamwork', 'time management'];

export const education = {
  degree: 'Bachelor of Computer Engineering',
  school: 'Naresuan University, Phitsanulok',
  gpa: '2.7',
};

export const languages = [
  { name: 'Thai', level: 'Native' },
  { name: 'English', level: 'Intermediate' },
  { name: 'Japanese', level: 'Basic' },
];

export const hobbies = [
  { name: 'Photography', detail: '@algobalen0 on Instagram' },
  { name: 'Blogging', detail: 'Technology and programming, on Medium' },
  { name: 'Sport', detail: 'Football, running, table tennis' },
  { name: 'Games', detail: 'Go, ROV, Roblox' },
  { name: 'Trading', detail: 'Stocks, crypto, gold' },
];

export const links: Link[] = [
  { label: 'GitHub', handle: 'handtevada', href: 'https://github.com/handtevada' },
  { label: 'Medium', handle: '@directorys', href: 'https://medium.com/@directorys' },
  { label: 'X', handle: '@Algobaleno', href: 'https://x.com/Algobaleno' },
  { label: 'Instagram', handle: 'directorys', href: 'https://www.instagram.com/directorys/' },
];
