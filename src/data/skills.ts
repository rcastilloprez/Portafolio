import type { TechIconKey } from '../components/ui/TechIcon';

export type SkillProvenance = 'project' | 'academic' | 'certified' | 'learning';

export type SkillCategoryId =
  | 'all'
  | 'lenguajes'
  | 'software'
  | 'datos'
  | 'infraestructura'
  | 'herramientas';

export interface SkillSubItem {
  name: string;
  icon?: TechIconKey;
}

export interface SkillItem {
  name: string;
  icon: TechIconKey;
  category: Exclude<SkillCategoryId, 'all'>;
  provenance: SkillProvenance;
  details?: SkillSubItem[];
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
  { name: 'C', icon: 'c', category: 'lenguajes', provenance: 'project' },
  { name: 'C++', icon: 'cpp', category: 'lenguajes', provenance: 'academic' },

  // Software
  {
    name: 'React',
    icon: 'react',
    category: 'software',
    provenance: 'project',
    details: [
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'React Router', icon: 'reactrouter' },
      { name: 'TanStack Query', icon: 'tanstack' },
      { name: 'Zustand', icon: 'zustand' },
      { name: 'shadcn/ui', icon: 'shadcn' },
    ],
  },
  { name: 'Next.js', icon: 'nextjs', category: 'software', provenance: 'learning' },
  {
    name: 'Node.js',
    icon: 'nodejs',
    category: 'software',
    provenance: 'project',
    details: [{ name: 'Express.js', icon: 'express' }],
  },
  { name: 'PostgreSQL', icon: 'postgresql', category: 'software', provenance: 'project' },

  // Datos y ML
  {
    name: 'Ciencia de Datos',
    icon: 'datascience',
    category: 'datos',
    provenance: 'certified',
    details: [
      { name: 'Pandas', icon: 'pandas' },
      { name: 'Seaborn', icon: 'seaborn' },
      { name: 'Scikit-learn', icon: 'sklearn' },
      { name: 'Oracle Analytics', icon: 'oracle' },
    ],
  },

  // Redes y Electrónica
  { name: 'Fundamentos de Redes', icon: 'networking', category: 'infraestructura', provenance: 'learning' },
  { name: 'Electrónica', icon: 'electronics', category: 'infraestructura', provenance: 'learning' },
  { name: 'Electricidad Base', icon: 'electricity', category: 'infraestructura', provenance: 'learning' },

  // Herramientas
  { name: 'Git y GitHub', icon: 'git', category: 'herramientas', provenance: 'project' },
  { name: 'VS Code', icon: 'vscode', category: 'herramientas', provenance: 'project' },
  {
    name: 'Diseño UI',
    icon: 'figma',
    category: 'herramientas',
    provenance: 'project',
    details: [
      { name: 'Figma', icon: 'figma' },
      { name: 'Google Stitch', icon: 'stitch' },
    ],
  },
  {
    name: 'Microsoft Office',
    icon: 'microsoft',
    category: 'herramientas',
    provenance: 'project',
    details: [
      { name: 'Excel', icon: 'excel' },
      { name: 'Word', icon: 'word' },
      { name: 'PowerPoint', icon: 'powerpoint' },
      { name: 'Access', icon: 'access' },
    ],
  },
  { name: 'IA en Desarrollo', icon: 'ai', category: 'herramientas', provenance: 'project' },
];
