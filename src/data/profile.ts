export interface LanguageProficiency {
  name: string;
  status: string;
  detail: string;
}

export interface ProfileData {
  fullName: string;
  shortName: string;
  monogram: string;
  roleTitle: string;
  tagline: string;
  location: string;
  regionShort: string;
  age: number;
  availability: string;
  email: string;
  photo: string;
  /** Campo opcional editable */
  phone?: string;
  links: {
    github: string;
    linkedin: string;
    cvPdf: string;
  };
  languages: LanguageProficiency[];
  aboutParagraphs: string[];
  principles: {
    index: string;
    title: string;
    description: string;
  }[];
  careerGoal: string;
}

export const profile: ProfileData = {
  fullName: 'Roberto Carlos Castillo Pérez',
  shortName: 'Roberto Castillo',
  monogram: 'RC',
  roleTitle: 'Tecnólogo en Desarrollo de Software',
  tagline:
    'Desarrollo web full-stack, bases de datos y formación en electrónica orientados a construir sistemas confiables y bien estructurados.',
  location: 'Candelaria, Valle del Cauca, Colombia',
  regionShort: 'Valle del Cauca, CO',
  age: 23,
  availability: 'Disponible para primera oportunidad en tecnología',
  email: 'rcastilloprez@gmail.com',
  photo: '/foto.jpeg',
  phone: '',
  links: {
    github: 'https://github.com/rcastilloprez',
    linkedin: 'https://www.linkedin.com/in/roberto-carlos-cast/',
    cvPdf: '/HV_Roberto_Carlos_Castillo_Perez.pdf',
  },
  languages: [
    {
      name: 'Español',
      status: 'Nativo',
      detail: 'Idioma principal.',
    },
    {
      name: 'Inglés',
      status: 'Intermedio',
      detail: 'Lectura técnica intermedia y comprensión de contenido audiovisual con subtítulos, en práctica continua.',
    },
  ],
  aboutParagraphs: [
    'Soy Tecnólogo en Desarrollo de Software por la Universidad del Valle (sede Palmira) y llevo un año cursando el Tecnólogo en Desarrollo de Productos Electrónicos en el SENA. Mi base inicial en contabilización comercial me dio orden analítico para entender procesos reales antes de llevarlos a código.',
    'Busco mi primera oportunidad laboral en tecnología para aportar responsabilidad, criterio técnico y aprendizaje constante en un equipo donde pueda crecer hacia una carrera integral entre software, infraestructura, electrónica e ingeniería.',
  ],
  principles: [
    {
      index: '01',
      title: 'Claridad y orden técnico',
      description: 'Código legible, estructura limpia y documentación honesta.',
    },
    {
      index: '02',
      title: 'Aprendizaje continuo',
      description: 'Formación constante uniendo teoría universitaria y práctica real.',
    },
    {
      index: '03',
      title: 'Visión de sistemas',
      description: 'Interés por conectar software, redes, infraestructura y electrónica.',
    },
  ],
  careerGoal:
    'Integrar ingeniería de software, infraestructura tecnológica, electrónica e ingeniería eléctrica a lo largo de mi carrera.',
};
