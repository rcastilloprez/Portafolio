export interface ProjectRoleDetail {
  id: 'admin' | 'contable' | 'tecnico' | 'cliente';
  name: string;
  summary: string;
  systemModules: string[];
}

export interface ArchitectureLayer {
  layer: string;
  technology: string;
  purpose: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  domain: string;
  repoUrl: string;
  liveUrl?: string;
  previewImage?: string;
  previewImageMobile?: string;
  stack: string[];
  problem: string;
  features: string[];
  roles?: ProjectRoleDetail[];
  architecture?: ArchitectureLayer[];
}

export const projects: ProjectItem[] = [
  {
    id: 'ac-soluciones',
    code: 'PRJ-01',
    name: 'A&C Soluciones',
    subtitle:
      'Plataforma web para una empresa de servicios y reparaciones de sistemas hidroeléctricos.',
    domain: 'Servicios hidroeléctricos · Full-Stack',
    repoUrl: 'https://github.com/FiveDevCode/A-C-Soluciones',
    liveUrl: 'https://a-c-soluciones.vercel.app/',
    previewImage: '/ac-soluciones-preview.png',
    previewImageMobile: '/ac-soluciones-preview-mobile.png',
    stack: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Vercel', 'Render'],
    problem:
      'Centraliza las solicitudes de clientes, la asignación de técnicos, el control de herramientas y los permisos por rol en una sola plataforma web.',
    features: [
      'Gestión de solicitudes de servicio de clientes.',
      'Asignación de técnicos por parte de administradores.',
      'Administración de herramientas.',
      'Gestión de usuarios y control de acceso por roles.',
    ],
    roles: [
      {
        id: 'admin',
        name: 'Administrador',
        summary:
          'Gestiona usuarios, roles, asignación de técnicos a solicitudes y control de herramientas.',
        systemModules: ['Usuarios y Roles', 'Solicitudes', 'Asignación de Técnicos', 'Herramientas'],
      },
      {
        id: 'contable',
        name: 'Contable',
        summary:
          'Perfil diferenciado con acceso específico al seguimiento administrativo y contable.',
        systemModules: ['Control Administrativo', 'Seguimiento Operativo'],
      },
      {
        id: 'tecnico',
        name: 'Técnico',
        summary:
          'Consulta los servicios asignados y las herramientas asociadas a cada intervención.',
        systemModules: ['Servicios Asignados', 'Herramientas'],
      },
      {
        id: 'cliente',
        name: 'Cliente',
        summary:
          'Registra solicitudes de servicio o reparación y consulta sus requerimientos.',
        systemModules: ['Solicitudes de Servicio', 'Perfil de Cliente'],
      },
    ],
    architecture: [
      {
        layer: 'Frontend',
        technology: 'React · Vercel',
        purpose: 'Interfaz modular por roles, desplegada en Vercel.',
      },
      {
        layer: 'Backend',
        technology: 'Node.js & Express.js · Render',
        purpose: 'API REST, lógica de negocio y control de roles en Render.',
      },
      {
        layer: 'Base de datos',
        technology: 'PostgreSQL',
        purpose: 'Persistencia relacional de usuarios, servicios y herramientas.',
      },
    ],
  },
];
