export interface ProjectEntry {
  id: string;
  number: string;
  title: string;
  status: 'Featured' | 'Previously discussed';
  environmentName: string;
  techStack: string[];
  description: string;
  githubUrl?: string;
  demoUrl?: string;
}

export const projects: ProjectEntry[] = [
  {
    id: 'self-healing-networks',
    number: '01',
    title: 'Self-Healing Computer Networks',
    status: 'Featured',
    environmentName: 'Network Control War Room',
    techStack: ['Python', 'MAPE-K', 'SDN', 'AI/ML'],
    description: 'Autonomous network failure detection and recovery.',
  },
  {
    id: 'quantum-breast-cancer',
    number: '02',
    title: 'Breast Cancer Prediction Using Quantum Computing',
    status: 'Featured',
    environmentName: 'Quantum Laboratory',
    techStack: ['Qiskit', 'QSVM', 'QNN', 'ML'],
    description: 'Quantum and classical machine-learning comparison.',
  },
  {
    id: 'cloud-bus-booking',
    number: '03',
    title: 'Cloud-Based Bus Booking System',
    status: 'Featured',
    environmentName: 'Smart Transportation Hub',
    techStack: ['FastAPI', 'React', 'MySQL', 'AWS planned'],
    description: 'Full-stack booking application with cloud integration.',
  },
  {
    id: 'blockchain-dairy-delivery',
    number: '04',
    title: 'Blockchain-Based Dairy Delivery System',
    status: 'Previously discussed',
    environmentName: 'Digital Trust Vault',
    techStack: ['Blockchain', 'MetaMask', 'SHA-256'],
    description: 'Transparent dairy delivery and transaction tracking.',
  },
  {
    id: 'nexus-analyzer',
    number: '05',
    title: 'NEXUS ANALYZER — AI Resume Skill Gap Analyzer',
    status: 'Previously discussed',
    environmentName: 'AI Career Observatory',
    techStack: ['Python', 'AI', 'NLP'],
    description: 'Resume analysis and job-skill gap identification.',
  },
  {
    id: 'multi-agent-devops',
    number: '06',
    title: 'Multi-Agent DevOps',
    status: 'Previously discussed',
    environmentName: 'Autonomous Cloud Command Center',
    techStack: ['AI Agents', 'DevOps', 'Automation'],
    description: 'Multi-agent infrastructure monitoring and diagnosis.',
  },
];
