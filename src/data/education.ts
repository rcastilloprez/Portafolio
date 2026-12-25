import type { EmblemKey } from '../components/ui/InstitutionEmblem';

export type EducationStatus = 'completed' | 'in_progress' | 'projected';

export interface EducationItem {
  id: string;
  emblem: EmblemKey;
  degree: string;
  institution: string;
  locationOrMode: string;
  period: string;
  status: EducationStatus;
  statusLabel: string;
  note?: string;
}

export interface CertificationItem {
  id: string;
  emblem: EmblemKey;
  title: string;
  issuer: string;
  metrics: string;
  status: EducationStatus;
  statusLabel: string;
  topics: string[];
}

export const educationList: EducationItem[] = [
  {
    id: 'univalle-software',
    emblem: 'univalle',
    degree: 'Tecnólogo en Desarrollo de Software',
    institution: 'Universidad del Valle — Sede Palmira',
    locationOrMode: 'Palmira, Valle del Cauca',
    period: 'Graduación aprox. abril 2026',
    status: 'completed',
    statusLabel: 'Completada',
  },
  {
    id: 'sena-electronica',
    emblem: 'sena',
    degree: 'Tecnólogo en Desarrollo de Productos Electrónicos',
    institution: 'SENA',
    locationOrMode: 'Modalidad virtual · Duración aprox. 2 años',
    period: 'Iniciado marzo 2026',
    status: 'in_progress',
    statusLabel: 'En curso',
  },
  {
    id: 'univalle-electrica',
    emblem: 'univalle',
    degree: 'Ingeniería Eléctrica',
    institution: 'Universidad del Valle — Sede Cali (Meléndez)',
    locationOrMode: 'Cali, Valle del Cauca',
    period: 'Admitido · Proyección',
    status: 'projected',
    statusLabel: 'Proyección académica',
    note: 'Admitido al programa. No cursada ni finalizada.',
  },
  {
    id: 'bachiller-tecnico',
    emblem: 'colegio',
    degree: 'Bachiller Técnico en Contabilización de Operaciones Comerciales y Financieras',
    institution: 'I.E. Nuestra Señora de la Candelaria',
    locationOrMode: 'Candelaria, Valle del Cauca',
    period: 'Graduado 2020',
    status: 'completed',
    statusLabel: 'Graduado',
  },
];

export const certificationsList: CertificationItem[] = [
  {
    id: 'alura-ds-ml',
    emblem: 'alura',
    title: 'Ciencia de Datos y Machine Learning',
    issuer: 'Alura',
    metrics: '6 formaciones · 326 h',
    status: 'completed',
    statusLabel: 'Completada',
    topics: ['Python', 'Pandas', 'Seaborn', 'Scikit-learn', 'Oracle Analytics', 'Análisis de Datos'],
  },
  {
    id: 'cisco-redes',
    emblem: 'cisco',
    title: 'Conceptos Básicos de Redes',
    issuer: 'Cisco',
    metrics: 'Cisco Networking Academy',
    status: 'in_progress',
    statusLabel: 'En curso',
    topics: ['Fundamentos de Redes', 'Protocolos', 'Infraestructura'],
  },
];
