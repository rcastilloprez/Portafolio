/**
 * Genera una hoja de vida en formato PDF estándar (A4, 1 página, codificación WinAnsi)
 * en public/cv-roberto-carlos-castillo-perez.pdf sin dependencias externas.
 *
 * Para reemplazar el archivo por un CV diseñado externamente, basta con sobrescribir
 * public/cv-roberto-carlos-castillo-perez.pdf.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.resolve(__dirname, '../public/cv-roberto-carlos-castillo-perez.pdf');

// Escape string for PDF literal string in WinAnsiEncoding (Latin-1 subset)
function pdfEscape(str) {
  let out = '';
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (str[i] === '\\' || str[i] === '(' || str[i] === ')') {
      out += '\\' + str[i];
    } else if (code >= 32 && code <= 126) {
      out += str[i];
    } else if (code >= 160 && code <= 255) {
      // Octal escape for WinAnsi accented Spanish characters (áéíóúñÁÉÍÓÚÑ·)
      out += '\\' + code.toString(8).padStart(3, '0');
    } else if (code === 0x2022) {
      out += '\\225'; // bullet in WinAnsi
    } else if (code === 0x2013 || code === 0x2014) {
      out += '-';
    } else {
      out += ' ';
    }
  }
  return out;
}

function wrapText(text, maxChars) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length > maxChars) {
      if (current) lines.push(current);
      current = w;
    } else {
      current = current ? current + ' ' + w : w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

const cmds = [];
const PAGE_W = 595.28; // A4 width in pt
const PAGE_H = 841.89; // A4 height in pt
const MARGIN_L = 48;
const MARGIN_R = 48;
let y = PAGE_H - 48;

function drawText(text, x, yPos, font = 'F1', size = 10, color = [0.1, 0.12, 0.15]) {
  cmds.push(
    `BT /${font} ${size} Tf ${color[0]} ${color[1]} ${color[2]} rg 1 0 0 1 ${x.toFixed(2)} ${yPos.toFixed(2)} Tm (${pdfEscape(text)}) Tj ET`
  );
}

function drawRule(yPos, width = 0.8, color = [0.82, 0.84, 0.87]) {
  cmds.push(
    `q ${width} w ${color[0]} ${color[1]} ${color[2]} RG ${MARGIN_L} ${yPos.toFixed(2)} m ${(PAGE_W - MARGIN_R).toFixed(2)} ${yPos.toFixed(2)} l S Q`
  );
}

function addSectionTitle(title) {
  y -= 14;
  drawText(title.toUpperCase(), MARGIN_L, y, 'F2', 9.5, [0.11, 0.31, 0.85]);
  y -= 5;
  drawRule(y, 0.6, [0.85, 0.87, 0.9]);
  y -= 13;
}

function addParagraph(text, maxChars = 94, size = 9.3, indent = 0) {
  const lines = wrapText(text, maxChars);
  for (const line of lines) {
    drawText(line, MARGIN_L + indent, y, 'F1', size, [0.22, 0.26, 0.31]);
    y -= size + 3.2;
  }
}

// Header
drawText('ROBERTO CARLOS CASTILLO PEREZ', MARGIN_L, y, 'F2', 18, [0.07, 0.08, 0.1]);
y -= 17;
drawText('Tecnólogo en Desarrollo de Software · Estudiante de Electrónica', MARGIN_L, y, 'F2', 10.5, [0.11, 0.31, 0.85]);
y -= 14;
drawText(
  'Candelaria, Valle del Cauca, Colombia  ·  rcastilloprez@gmail.com',
  MARGIN_L,
  y,
  'F1',
  8.8,
  [0.32, 0.36, 0.42]
);
y -= 12;
drawText(
  'GitHub: github.com/rcastilloprez  ·  LinkedIn: linkedin.com/in/roberto-carlos-cast',
  MARGIN_L,
  y,
  'F1',
  8.8,
  [0.32, 0.36, 0.42]
);
y -= 8;
drawRule(y, 1.4, [0.07, 0.08, 0.1]);
y -= 4;

// Perfil
addSectionTitle('Perfil Profesional');
addParagraph(
  'Tecnólogo en Desarrollo de Software por la Universidad del Valle (sede Palmira) y estudiante de Desarrollo de Productos Electrónicos en el SENA. Enfocado en iniciar mi carrera profesional en tecnología aportando disciplina, pensamiento analítico, desarrollo web full-stack con React, Node.js y PostgreSQL, fundamentos en ciencia de datos y aprendizaje continuo hacia software, infraestructura y electrónica.'
);

// Proyecto Destacado
addSectionTitle('Proyecto Destacado');
drawText('A&C Soluciones — Plataforma Web de Gestión Operativa (React · Node.js · PostgreSQL)', MARGIN_L, y, 'F2', 9.8, [0.07, 0.08, 0.1]);
y -= 12;
drawText('Repositorio: https://github.com/FiveDevCode/A-C-Soluciones', MARGIN_L, y, 'F1', 8.5, [0.11, 0.31, 0.85]);
y -= 12;
addParagraph(
  'Plataforma web desarrollada para una empresa dedicada a servicios y reparaciones de sistemas hidroeléctricos:',
  94,
  9.1
);
const bullets = [
  'Gestión de solicitudes de servicio registradas por clientes.',
  'Asignación de técnicos por parte de administradores y administración de herramientas.',
  'Gestión de usuarios y control de acceso basado en roles: administrador, contable, técnico y cliente.',
];
for (const b of bullets) {
  addParagraph('• ' + b, 90, 9.0, 8);
}

// Formación Académica
addSectionTitle('Formación Académica');
const edu = [
  [
    'Tecnólogo en Desarrollo de Software — Universidad del Valle (sede Palmira)',
    'Graduación aprox. abril de 2026',
  ],
  [
    'Tecnólogo en Desarrollo de Productos Electrónicos — SENA (Modalidad virtual)',
    'En curso desde marzo de 2026 (~2 años)',
  ],
  [
    'Ingeniería Eléctrica — Universidad del Valle (sede Cali - Meléndez)',
    'Admitido · Proyección académica (no cursada)',
  ],
  [
    'Bachiller Técnico en Contabilización de Operaciones Comerciales y Financieras',
    'Graduado en 2020',
  ],
];
for (const [title, period] of edu) {
  drawText(title, MARGIN_L, y, 'F2', 9.2, [0.07, 0.08, 0.1]);
  y -= 11.5;
  drawText(period, MARGIN_L, y, 'F1', 8.6, [0.35, 0.4, 0.46]);
  y -= 13;
}

// Certificaciones
addSectionTitle('Certificaciones y Formación Complementaria');
drawText('Programa de Ciencia de Datos y Machine Learning — Alura (6 formaciones · 326 horas)', MARGIN_L, y, 'F2', 9.2, [0.07, 0.08, 0.1]);
y -= 11.5;
addParagraph('Conocimientos en Python, Pandas, Seaborn, Scikit-learn, Oracle Analytics y análisis de datos.', 94, 8.8);
y -= 2;
drawText('Conceptos Básicos de Redes — Cisco', MARGIN_L, y, 'F2', 9.2, [0.07, 0.08, 0.1]);
y -= 11.5;
addParagraph('Fundamentos de arquitectura de redes, conectividad y comunicación entre dispositivos.', 94, 8.8);

// Conocimientos y Habilidades Técnicas
addSectionTitle('Conocimientos y Habilidades Técnicas');
addParagraph('Aplicados en proyecto y flujo diario: JavaScript, React, Node.js, PostgreSQL, desarrollo de aplicaciones web, Git y GitHub, Visual Studio Code, herramientas de IA aplicadas al desarrollo.', 94, 8.9);
addParagraph('Formación académica y certificada: Java, Python, C, C++, diseño y estructuración de sistemas, Pandas, Seaborn, Scikit-learn, Oracle Analytics, análisis de datos, fundamentos de redes.', 94, 8.9);
addParagraph('En formación activa: Electrónica, desarrollo de productos electrónicos (SENA), fundamentos de electricidad e ingeniería.', 94, 8.9);

// Idiomas y Proyección
addSectionTitle('Idiomas y Áreas de Interés Futuro');
addParagraph('Español: Idioma principal (nativo). Inglés: En proceso de aprendizaje, comprensión lectora en desarrollo y capacidad para comprender contenido audiovisual con subtítulos.', 94, 8.9);
addParagraph('Áreas de interés profesional (en desarrollo futuro): Ingeniería de software, backend y arquitectura de sistemas, Java y Spring, React, DevOps, ciberseguridad, sistemas distribuidos, infraestructura y centros de datos, IA y MLOps, electrónica, electricidad, matemáticas y física aplicadas.', 94, 8.9);

// Assemble valid PDF 1.4
const stream = cmds.join('\n');
const objects = [
  '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
  '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
  `3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W.toFixed(2)} ${PAGE_H.toFixed(2)}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj`,
  '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >> endobj',
  '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >> endobj',
  `6 0 obj << /Length ${Buffer.byteLength(stream, 'latin1')} >> stream\n${stream}\nendstream endobj`,
];

let pdf = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
const offsets = [0];
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, 'latin1'));
  pdf += obj + '\n';
}

const xrefStart = Buffer.byteLength(pdf, 'latin1');
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += '0000000000 65535 f \n';
for (let i = 1; i < offsets.length; i++) {
  pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
}
pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, Buffer.from(pdf, 'latin1'));
console.log(`Generated CV PDF at ${outPath} (${Buffer.byteLength(pdf, 'latin1')} bytes)`);
