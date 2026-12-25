export interface TimelineMilestone {
  period: string;
  title: string;
  detail: string;
  type: 'completed' | 'active' | 'projection';
}

export interface InterestCluster {
  title: string;
  areas: string[];
}

export const timelineMilestones: TimelineMilestone[] = [
  {
    period: '2020',
    title: 'Bachiller Técnico en Contabilización',
    detail: 'Base en procesos administrativos, financieros y orden analítico.',
    type: 'completed',
  },
  {
    period: 'Formación complementaria',
    title: 'Alura (326 h) y Cisco Redes',
    detail: 'Ciencia de Datos, Machine Learning en Python y fundamentos de redes.',
    type: 'completed',
  },
  {
    period: 'Marzo 2026',
    title: 'Inicio en Productos Electrónicos — SENA',
    detail: 'Ampliación del perfil hacia electrónica y sistemas físicos.',
    type: 'active',
  },
  {
    period: 'Abril 2026 (aprox.)',
    title: 'Tecnólogo en Desarrollo de Software — Univalle',
    detail: 'Cierre de formación universitaria y proyecto A&C Soluciones.',
    type: 'completed',
  },
  {
    period: 'Proyección',
    title: 'Primera experiencia laboral e Ing. Eléctrica',
    detail: 'Incorporación a la industria tech y proyección académica en Univalle Cali.',
    type: 'projection',
  },
];

export const futureInterests: InterestCluster[] = [
  {
    title: 'Software y Arquitectura',
    areas: [
      'Ingeniería de software',
      'Backend y arquitectura',
      'Java y Spring',
      'React y frontend',
    ],
  },
  {
    title: 'Infraestructura y Seguridad',
    areas: [
      'DevOps',
      'Ciberseguridad',
      'Sistemas distribuidos',
      'Centros de datos e infraestructura',
    ],
  },
  {
    title: 'IA, Electrónica y Ciencias',
    areas: [
      'IA y MLOps',
      'Electrónica',
      'Electricidad',
      'Matemáticas y física aplicadas',
    ],
  },
];
