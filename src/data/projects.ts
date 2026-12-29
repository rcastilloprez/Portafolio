export interface ProjectExplorerItem {
  id: string;
  name: string;
  summary: string;
  tags: string[];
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
  statusTag?: string;
  repoUrl: string;
  liveUrl?: string;
  previewImage?: string;
  previewImageMobile?: string;
  stack: string[];
  problem: string;
  roleSummary?: string;
  features: string[];
  explorerTitle?: string;
  explorerItems?: ProjectExplorerItem[];
  architecture?: ArchitectureLayer[];
  roadmapNote?: string;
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
    previewImage: '/ac-soluciones-preview.webp',
    previewImageMobile: '/ac-soluciones-preview-mobile.webp',
    stack: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Vercel', 'Render'],
    problem:
      'Centraliza las solicitudes de clientes, la asignación de técnicos, el control de herramientas y los permisos por rol en una sola plataforma web.',
    roleSummary:
      'Líder de frontend y apoyo en arquitectura, backend y base de datos; además colaboré en diseño UI en Figma, documentación y planificación ágil con Scrum (épicas e historias de usuario).',
    features: [
      'Gestión de solicitudes de servicio de clientes.',
      'Asignación de técnicos por parte de administradores.',
      'Administración de herramientas.',
      'Gestión de usuarios y control de acceso por roles.',
    ],
    explorerTitle: 'Roles del sistema',
    explorerItems: [
      {
        id: 'admin',
        name: 'Administrador',
        summary:
          'Gestiona usuarios, roles, asignación de técnicos a solicitudes y control de herramientas.',
        tags: ['Usuarios y Roles', 'Solicitudes', 'Asignación de Técnicos', 'Herramientas'],
      },
      {
        id: 'contable',
        name: 'Contable',
        summary:
          'Perfil diferenciado con acceso específico al seguimiento administrativo y contable.',
        tags: ['Control Administrativo', 'Seguimiento Operativo'],
      },
      {
        id: 'tecnico',
        name: 'Técnico',
        summary:
          'Consulta los servicios asignados y las herramientas asociadas a cada intervención.',
        tags: ['Servicios Asignados', 'Herramientas'],
      },
      {
        id: 'cliente',
        name: 'Cliente',
        summary:
          'Registra solicitudes de servicio o reparación y consulta sus requerimientos.',
        tags: ['Solicitudes de Servicio', 'Perfil de Cliente'],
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
  {
    id: 'chip8-emulator',
    code: 'PRJ-02',
    name: 'Emulador CHIP-8',
    subtitle:
      'Implementación desde cero en C de la máquina virtual clásica CHIP-8 con SDL3 para renderizado 2D y manejo de eventos.',
    domain: 'Sistemas de bajo nivel · Máquina Virtual',
    statusTag: 'En desarrollo',
    repoUrl: 'https://github.com/rcastilloprez/chip8',
    stack: ['C', 'SDL3', 'GCC', 'GNU Make', 'Git'],
    problem:
      'Modela la arquitectura de hardware de una máquina virtual de 8 bits separando memoria, registros, pila de llamadas y teclado en módulos independientes y verificables.',
    features: [
      'Núcleo central struct chip8 con inicialización limpia (memset) y configuración centralizada en config.h.',
      'Memoria RAM plana de 4096 bytes con validación de límites mediante assert().',
      'Registros de CPU (V0–VF, I, PC, SP, temporizadores a 60 Hz) y pila de llamadas de 16 niveles.',
      'Teclado virtual hexadecimal (0–F) con mapeo SDL3, ventana 640×320 y compilación modular con Makefile.',
    ],
    explorerTitle: 'Módulos de la máquina virtual',
    explorerItems: [
      {
        id: 'memory',
        name: 'Memoria (4 KB)',
        summary:
          'Array plano de 4096 bytes direccionables individualmente con lectura/escritura controlada y verificación de límites [0..4095] mediante assert.',
        tags: ['chip8memory.h', '4096 bytes', 'Bounds Check'],
      },
      {
        id: 'registers',
        name: 'Registros CPU',
        summary:
          '16 registros de propósito general de 8 bits (V0–VF), registro índice I (16 bits), Program Counter (PC), Stack Pointer (SP) y timers de delay y sonido a 60 Hz.',
        tags: ['chip8registers.h', 'V0–VF', 'PC / SP', 'Timers 60 Hz'],
      },
      {
        id: 'stack',
        name: 'Pila (16 niveles)',
        summary:
          'Almacena direcciones de retorno de 16 bits para subrutinas (CALL/RET) mediante chip8_stack_push y chip8_stack_pop validando límites sobre SP.',
        tags: ['chip8stack.h', '16 niveles', 'CALL / RET'],
      },
      {
        id: 'keyboard',
        name: 'Teclado & SDL3',
        summary:
          'Mapeo del teclado hexadecimal original de 16 teclas (0x0–0xF) a eventos SDL3, ventana de 640×320 px (escala ×10 de 64×32) y bucle principal de renderizado.',
        tags: ['chip8keyboard.h', 'main.c', 'SDL3', '640×320'],
      },
    ],
    architecture: [
      {
        layer: 'Núcleo VM',
        technology: 'C (modular)',
        purpose: 'Módulos independientes para memoria, registros, pila y teclado en struct chip8.',
      },
      {
        layer: 'Gráficos y Entrada',
        technology: 'SDL3',
        purpose: 'Ventana 640×320, renderer 2D por hardware y bucle de eventos de teclado.',
      },
      {
        layer: 'Sistema de Build',
        technology: 'GCC · GNU Make',
        purpose: 'Compilación separada a archivos objeto (.o) y enlace final con libSDL3.',
      },
    ],
    roadmapNote:
      'En desarrollo activo · Próximos hitos: buffer de pantalla 64×32 (sprites XOR), cargador de ROMs (.ch8), ciclo Fetch-Decode-Execute (~35 opcodes) y audio con SDL_AudioStream.',
  },
];
