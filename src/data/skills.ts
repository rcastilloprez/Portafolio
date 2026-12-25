import type { TechIconKey } from '../components/ui/TechIcon';

export type SkillProvenance = 'project' | 'academic' | 'certified' | 'learning';

export type SkillCategoryId =
  | 'all'
  | 'lenguajes'
  | 'software'
  | 'datos'
  | 'infraestructura'
  | 'herramientas';

export interface SkillItem {
  name: string;
  icon: TechIconKey;
  category: Exclude<SkillCategoryId, 'all'>;
  provenance: SkillProvenance;
  details?: string[];
}

export const provenanceMeta: Record<SkillProvenance, { label: string }> = {
  project: { label: 'Proyecto' },
  academic: { label: 'Académico' },
  certified: { label: 'Certificado' },
  learning: { label: 'En curso' },
};

export const skillCategories: { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'lenguajes', label: 'Lenguajes' },
  { id: 'software', label: 'Software' },
  { id: 'datos', label: 'Datos y ML' },
  { id: 'infraestructura', label: 'Redes y Electrónica' },
  { id: 'herramientas', label: 'Herramientas' },
];

export const skills: SkillItem[] = [
  // Lenguajes
  { name: 'JavaScript', icon: 'javascript', category: 'lenguajes', provenance: 'project' },
  { name: 'TypeScript', icon: 'typescript', category: 'lenguajes', provenance: 'project' },
  { name: 'Java', icon: 'java', category: 'lenguajes', provenance: 'academic' },
  { name: 'Python', icon: 'python', category: 'lenguajes', provenance: 'learning' },
  { name: 'C', icon: 'c', category: 'lenguajes', provenance: 'academic' },
  { name: 'C++', icon: 'cpp', category: 'lenguajes', provenance: 'academic' },

  // Software
  { name: 'React', icon: 'react', category: 'software', provenance: 'project' },
  { name: 'Next.js', icon: 'nextjs', category: 'software', provenance: 'learning' },
  { name: 'Tailwind CSS', icon: 'tailwind', category: 'software', provenance: 'project' },
  { name: 'React Router', icon: 'reactrouter', category: 'software', provenance: 'project' },
  { name: 'TanStack Query', icon: 'tanstack', category: 'software', provenance: 'project' },
  { name: 'Zustand', icon: 'zustand', category: 'software', provenance: 'project' },
  { name: 'shadcn/ui', icon: 'shadcn', category: 'software', provenance: 'project' },
  { name: 'Node.js', icon: 'nodejs', category: 'software', provenance: 'project' },
  { name: 'Express.js', icon: 'express', category: 'software', provenance: 'project' },
  { name: 'PostgreSQL', icon: 'postgresql', category: 'software', provenance: 'project' },
  { name: 'Aplicaciones Web', icon: 'web', category: 'software', provenance: 'project' },
  { name: 'Diseño de Sistemas', icon: 'systems', category: 'software', provenance: 'academic' },

  // Datos y ML
  { name: 'Ciencia de Datos', icon: 'datascience', category: 'datos', provenance: 'certified' },
  { name: 'Pandas y Seaborn', icon: 'pandas', category: 'datos', provenance: 'certified' },
  { name: 'Scikit-learn', icon: 'sklearn', category: 'datos', provenance: 'certified' },
  { name: 'Oracle Analytics', icon: 'oracle', category: 'datos', provenance: 'certified' },

  // Redes y Electrónica
  { name: 'Fundamentos de Redes', icon: 'networking', category: 'infraestructura', provenance: 'learning' },
  { name: 'Electrónica', icon: 'electronics', category: 'infraestructura', provenance: 'learning' },
  { name: 'Electricidad Base', icon: 'electricity', category: 'infraestructura', provenance: 'learning' },

  // Herramientas
  { name: 'Git y GitHub', icon: 'git', category: 'herramientas', provenance: 'project' },
  { name: 'VS Code', icon: 'vscode', category: 'herramientas', provenance: 'project' },
  { name: 'Figma', icon: 'figma', category: 'herramientas', provenance: 'project' },
  { name: 'Google Stitch', icon: 'stitch', category: 'herramientas', provenance: 'project' },
  {
    name: 'Microsoft Office',
    icon: 'microsoft',
    category: 'herramientas',
    provenance: 'project',
    details: ['Excel', 'Word', 'PowerPoint', 'Access'],
  },
  { name: 'IA en Desarrollo', icon: 'ai', category: 'herramientas', provenance: 'project' },
];
