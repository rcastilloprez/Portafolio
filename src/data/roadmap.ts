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
    title: 'Ciencia de Datos y Machine Learning — Alura (326 h)',
    detail: 'Programa completado en análisis de datos, Pandas, Seaborn, Scikit-learn y Oracle Analytics.',
    type: 'completed',
  },
  {
    period: 'En curso',
    title: 'Productos Electrónicos (SENA) y Redes (Cisco)',
    detail: 'Ampliación activa del perfil hacia electrónica, hardware y fundamentos de redes.',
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
