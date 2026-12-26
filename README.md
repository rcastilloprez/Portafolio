# Portafolio Profesional — Roberto Carlos Castillo Pérez

Portafolio web personal desarrollado con **React**, **TypeScript**, **Vite**, **Tailwind CSS** y **Framer Motion**, diseñado con una arquitectura escalable basada en datos tipados.

## Estructura del proyecto

- `src/data/` — Contenido centralizado y tipado (`profile.ts`, `skills.ts`, `projects.ts`, `education.ts`, `roadmap.ts`).
- `src/components/layout/` — Barra de navegación fija con seguimiento de sección activa y pie de página.
- `src/components/sections/` — Secciones principales (`Hero`, `About`, `Skills`, `Projects`, `Education`, `TimelineAndRoadmap`, `Contact`).
- `src/components/cv/` — Visor interactivo de hoja de vida con opción de impresión y descarga directa en PDF.
- `public/foto.webp` — Fotografía profesional optimizada en WebP.
- `public/HV_Roberto_Carlos_Castillo_Perez.pdf` — Hoja de vida oficial en formato PDF (visualizable en escritorio y accesible con botones nativos en móvil).

## Comandos principales

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Cómo actualizar tu información

1. **Datos personales:** edita `src/data/profile.ts`.
2. **Nuevos proyectos:** agrega un nuevo objeto al arreglo `projects` en `src/data/projects.ts`.
3. **Fotografía y hoja de vida en PDF:** para actualizarlas en el futuro, reemplaza `public/foto.webp` o `public/HV_Roberto_Carlos_Castillo_Perez.pdf` manteniendo el mismo nombre (o actualiza las rutas en `src/data/profile.ts`).
4. **Formulario de contacto directo:** el formulario envía mensajes directamente a `rcastilloprez@gmail.com` mediante FormSubmit (sin abrir el cliente de correo del visitante). El primer envío desde producción enviará un correo único de activación a tu Gmail; tras confirmarlo, todos los mensajes llegan directo a tu bandeja con `Reply-To` al correo del visitante. Opcionalmente puedes usar otro endpoint definiendo `VITE_CONTACT_ENDPOINT`.
