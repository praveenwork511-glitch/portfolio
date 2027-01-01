export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages & Core',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    category: 'Frontend & 3D',
    items: ['React', 'Three.js', 'React Three Fiber', 'GSAP'],
  },
  {
    category: 'Backend & Cloud',
    items: ['FastAPI', 'Flask', 'MySQL', 'AWS (Planned)'],
  },
  {
    category: 'AI, Quantum & Networks',
    items: ['Qiskit / QSVM / QNN', 'NLP', 'MAPE-K / SDN', 'AI Agents'],
  },
];
