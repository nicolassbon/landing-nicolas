const OUTPUT_PAGE = "High-Fi Desktop";
const SCREEN_NAME = "Landing / High-Fi Desktop / ES-AR / Mocha";

const C = {
  page: "#11111B",
  raised: "#181825",
  surface: "#1E1E2E",
  surface0: "#313244",
  surface1: "#45475A",
  surface2: "#585B70",
  text: "#CDD6F4",
  secondary: "#BAC2DE",
  muted: "#A6ADC8",
  overlay: "#7F849C",
  primary: "#89B4FA",
  focus: "#B4BEFE",
  peach: "#FAB387",
  green: "#A6E3A1",
};

const root = figma.root;
const existing = root.children.find((page) => page.name === OUTPUT_PAGE);
if (existing) existing.remove();

const page = figma.createPage();
page.name = OUTPUT_PAGE;
figma.currentPage = page;

const fonts = {
  inter: { family: "Inter", style: "Regular" },
  interBold: { family: "Inter", style: "Bold" },
  lato: { family: "Lato", style: "Regular" },
  latoBold: { family: "Lato", style: "Bold" },
};

for (const font of Object.values(fonts)) {
  await figma.loadFontAsync(font);
}

function solid(hex, opacity = 1) {
  const value = hex.replace("#", "");
  return {
    type: "SOLID",
    color: {
      r: parseInt(value.slice(0, 2), 16) / 255,
      g: parseInt(value.slice(2, 4), 16) / 255,
      b: parseInt(value.slice(4, 6), 16) / 255,
    },
    opacity,
  };
}

function frame(parent, name, x, y, width, height, fill = null, radius = 0) {
  const node = figma.createFrame();
  node.name = name;
  node.resize(width, height);
  node.x = x;
  node.y = y;
  node.fills = fill ? [solid(fill)] : [];
  node.strokes = [];
  node.cornerRadius = radius;
  node.clipsContent = true;
  parent.appendChild(node);
  return node;
}

function box(parent, name, x, y, width, height, fill, radius = 0, stroke = null) {
  const node = figma.createRectangle();
  node.name = name;
  node.resize(width, height);
  node.x = x;
  node.y = y;
  node.fills = [solid(fill)];
  node.strokes = stroke ? [solid(stroke)] : [];
  node.strokeWeight = stroke ? 1 : 0;
  node.cornerRadius = radius;
  parent.appendChild(node);
  return node;
}

function text(parent, name, value, x, y, width, size = 16, color = C.text, heading = false, bold = false, align = "LEFT") {
  const node = figma.createText();
  node.name = name;
  node.fontName = heading ? (bold ? fonts.latoBold : fonts.lato) : (bold ? fonts.interBold : fonts.inter);
  node.fontSize = size;
  node.characters = value;
  node.fills = [solid(color)];
  node.textAlignHorizontal = align;
  node.textAutoResize = "HEIGHT";
  node.resize(width, Math.max(24, size * 2));
  node.x = x;
  node.y = y;
  parent.appendChild(node);
  return node;
}

function rule(parent, x, y, width, color = C.surface1) {
  return box(parent, "Divider", x, y, width, 1, color);
}

function section(parent, name, y, height, raised = false) {
  return frame(parent, `Section / ${name}`, 0, y, 1440, height, raised ? C.raised : C.page);
}

function sectionTitle(parent, eyebrow, titleValue, bodyValue, y = 64) {
  text(parent, "Section Eyebrow", eyebrow.toUpperCase(), 96, y, 320, 12, C.primary, false, true);
  text(parent, "Section Title", titleValue, 96, y + 28, 760, 40, C.text, true, true);
  if (bodyValue) text(parent, "Section Intro", bodyValue, 96, y + 84, 880, 16, C.secondary);
}

const components = root.findAll((node) => node.type === "COMPONENT");
const byName = new Map(components.map((node) => [node.name, node]));
const usedComponents = [];

function instanceShell(parent, componentName, name, x, y, width, height, hideText = true) {
  const master = byName.get(componentName);
  if (!master) throw new Error(`Missing component: ${componentName}`);
  const instance = master.createInstance();
  instance.name = `Instance / ${name}`;
  instance.resize(width, height);
  instance.x = x;
  instance.y = y;
  parent.appendChild(instance);
  if (hideText) {
    for (const child of instance.findAll((node) => node.type === "TEXT")) child.visible = false;
  }
  usedComponents.push(componentName);
  return instance;
}

function customButton(parent, componentName, label, x, y, width, icon = null) {
  instanceShell(parent, componentName, `${label} Button`, x, y, width, 48);
  text(parent, "Button Label", label, x + 20, y + 14, width - 40, 14, componentName.includes("Primary") ? C.page : C.text, false, true, "CENTER");
  if (icon) text(parent, "Button Icon", icon, x + width - 32, y + 13, 16, 16, componentName.includes("Primary") ? C.page : C.primary, false, true, "CENTER");
}

function cardShell(parent, componentName, name, x, y, width, height) {
  return instanceShell(parent, componentName, name, x, y, width, height);
}

async function imageFill(node, path) {
  const bytes = new Uint8Array(await Bun.file(path).arrayBuffer());
  const image = figma.createImage(bytes);
  node.fills = [{ type: "IMAGE", scaleMode: "FILL", imageHash: image.hash }];
}

function chip(parent, label, x, y, width) {
  box(parent, `Technology Chip / ${label}`, x, y, width, 28, C.surface0, 9999, C.surface1);
  text(parent, "Technology Label", label, x + 12, y + 6, width - 24, 12, C.secondary, false, true, "CENTER");
}

function metric(parent, value, label, x, y, width) {
  const card = frame(parent, `Evidence / ${label}`, x, y, width, 112, C.surface, 16);
  card.strokes = [solid(C.surface1)];
  card.strokeWeight = 1;
  text(card, "Evidence Value", value, 20, 20, width - 40, 24, C.primary, true, true);
  text(card, "Evidence Label", label, 20, 60, width - 40, 13, C.muted);
}

const screen = frame(page, SCREEN_NAME, 200, 100, 1440, 7224, C.page);
screen.strokes = [solid(C.surface1)];
screen.strokeWeight = 1;

// Header
const header = section(screen, "Header", 0, 104, true);
instanceShell(header, "Header/Viewport=Desktop", "Header Desktop", 32, 16, 1376, 72);
box(header, "Identity Mark", 64, 32, 40, 40, C.primary, 12);
text(header, "Identity Initials", "NB", 64, 42, 40, 16, C.page, false, true, "CENTER");
text(header, "Identity Name", "Nicolás Bon", 120, 28, 180, 18, C.text, true, true);
text(header, "Identity Role", "Desarrollador de software", 120, 56, 220, 12, C.muted);
const nav = ["Servicios", "Proyectos", "Proceso", "Sobre mí", "Contacto"];
nav.forEach((label, index) => text(header, `Navigation / ${label}`, label, 416 + index * 108, 44, 96, 13, C.secondary, false, index === 1, "CENTER"));
text(header, "Locale Control", "ES  /  EN", 992, 44, 88, 13, C.text, false, true, "CENTER");
instanceShell(header, "IconButton/Type=Theme", "Theme Control", 1096, 28, 48, 48, false);
customButton(header, "Button/Secondary/State=Default", "Descargar CV", 1160, 28, 184);

// Hero
const hero = section(screen, "Hero", 104, 900);
text(hero, "Hero Eyebrow", "HOLA, SOY NICOLÁS BON", 96, 104, 480, 13, C.primary, false, true);
text(hero, "Hero Title", "Desarrollador de software\nespecializado en productos web.", 96, 144, 640, 60, C.text, true, true);
text(hero, "Hero Value Proposition", "Desarrollo productos web sólidos y mantenibles, con foco en backend, arquitectura clara y calidad de código.", 96, 304, 600, 20, C.secondary);
customButton(hero, "Button/Primary/State=Default", "Ver proyectos", 96, 400, 184, "↘");
customButton(hero, "Button/Secondary/State=Default", "Descargar CV", 296, 400, 184);
customButton(hero, "Button/Ghost/State=Default", "Contacto", 496, 400, 152);

const company = frame(hero, "Audience Path / Companies", 96, 496, 292, 196, C.surface, 16);
company.strokes = [solid(C.surface1)];
company.strokeWeight = 1;
text(company, "Audience Label", "EMPRESAS", 24, 24, 244, 12, C.primary, false, true);
text(company, "Audience Copy", "Conocé mis proyectos, capacidades y formación.", 24, 60, 244, 16, C.text, true, true);
text(company, "Audience Action", "Ver proyectos y CV  →", 24, 144, 244, 13, C.primary, false, true);

const clients = frame(hero, "Audience Path / Clients", 404, 496, 292, 196, C.surface, 16);
clients.strokes = [solid(C.surface1)];
clients.strokeWeight = 1;
text(clients, "Audience Label", "CLIENTES", 24, 24, 244, 12, C.peach, false, true);
text(clients, "Audience Copy", "¿Tenés un proyecto en mente? Contame qué necesitás.", 24, 60, 244, 16, C.text, true, true);
text(clients, "Audience Action", "Hablemos de tu proyecto  →", 24, 144, 244, 13, C.primary, false, true);

const browser = frame(hero, "Hero / Evidence Browser", 760, 96, 584, 660, C.raised, 16);
browser.strokes = [solid(C.surface1)];
browser.strokeWeight = 1;
box(browser, "Browser Dot / Red", 24, 24, 12, 12, "#F38BA8", 9999);
box(browser, "Browser Dot / Yellow", 44, 24, 12, 12, "#F9E2AF", 9999);
box(browser, "Browser Dot / Green", 64, 24, 12, 12, "#A6E3A1", 9999);
text(browser, "Browser Address", "evidencia / productos-web", 104, 20, 360, 12, C.overlay);
const heroNido = box(browser, "Image / Nido Public Landing", 24, 64, 536, 244, C.surface0, 12);
const heroBudget = box(browser, "Image / Budgeting Dashboard", 24, 328, 252, 188, C.surface0, 12);
const heroTrivia = box(browser, "Image / Mi Preguntados Roulette", 292, 328, 268, 188, C.surface0, 12);
text(browser, "Evidence Caption", "Productos reales, decisiones técnicas y contribuciones verificables.", 24, 548, 536, 16, C.secondary, true, true);
text(browser, "Evidence Detail", "Backend · Arquitectura · Integraciones · Producto", 24, 592, 536, 13, C.muted);
await imageFill(heroNido, "/home/nico/proyectos/landing-nicolas/src/assets/projects/nido/nido-landing-hero.png");
await imageFill(heroBudget, "/home/nico/proyectos/landing-nicolas/src/assets/projects/budgeting/dashboard-overview.png");
await imageFill(heroTrivia, "/home/nico/proyectos/landing-nicolas/src/assets/projects/mi-preguntados/roulette.png");

// Services
const services = section(screen, "Services", 1004, 760, true);
sectionTitle(services, "Qué hago", "Soluciones web con propósito", "Soluciones pensadas para comunicar con claridad, generar oportunidades y simplificar procesos.");
const serviceData = [
  ["Sitios web profesionales", "Construí una presencia clara y confiable para tu negocio o perfil.", "Landing pages y sitios institucionales compactos."],
  ["Sitios para generar oportunidades", "Convertí visitas en consultas mediante mensajes y recorridos claros.", "CTAs, formularios y SEO técnico básico."],
  ["Aplicaciones web a medida", "Digitalizá un proceso con una herramienta adaptada a tu forma de trabajar.", "Backend, APIs, autenticación, datos e integraciones."],
  ["Diseño web y contenido guiados", "Definí una experiencia clara y usable antes de comenzar a construir.", "Estructura, interfaz y contenido dentro del proyecto."],
];
serviceData.forEach((item, index) => {
  const x = 96 + index * 312;
  cardShell(services, "Card/Service/Default", `Service Card ${index + 1}`, x, 220, 288, 408);
  box(services, "Service Number", x + 24, 244, 48, 48, index === 3 ? C.peach : C.surface0, 12);
  text(services, "Service Index", `0${index + 1}`, x + 24, 258, 48, 14, index === 3 ? C.page : C.primary, false, true, "CENTER");
  text(services, "Service Title", item[0], x + 24, 320, 240, 22, C.text, true, true);
  text(services, "Service Outcome", item[1], x + 24, 392, 240, 15, C.secondary);
  rule(services, x + 24, 500, 240);
  text(services, "Service Includes", item[2], x + 24, 528, 240, 13, C.muted);
});

// Featured projects
const projects = section(screen, "Featured Projects", 1764, 1120);
sectionTitle(projects, "Proyectos destacados", "Tres productos, tres contextos honestos", "Evidencia visual, aporte técnico y acciones que distinguen demo, repositorio, arquitectura y caso de estudio.");
const projectData = [
  {
    name: "Nido",
    meta: "Proyecto final universitario · equipo de 8",
    summary: "Gestión compartida del hogar para alacena, recetas, tareas y finanzas.",
    contribution: "Aporte principal: backend .NET, arquitectura en capas, autenticación, integraciones, infraestructura, testing y coordinación técnica. También onboarding, pagos, gamificación y Telegram en frontend.",
    chips: [[".NET", 64], ["PostgreSQL", 104], ["Docker", 76]],
    actions: ["Caso de estudio", "Arquitectura/API"],
    image: "/home/nico/proyectos/landing-nicolas/src/assets/projects/nido/nido-landing-hero.png",
    note: "Landing pública. El flujo autenticado no se presenta como demo activa.",
  },
  {
    name: "Budgeting App",
    meta: "Desafío individual de entrevista técnica",
    summary: "Control de gastos con historial editable, panel mensual y presupuesto semanal.",
    contribution: "Next.js con API Spring Boot/PostgreSQL, sesiones y CSRF, Flyway y Testcontainers. La captura asistida por voz propone datos y requiere confirmación humana.",
    chips: [["Next.js", 84], ["Spring Boot", 112], ["PostgreSQL", 104]],
    actions: ["Demo", "Repositorio"],
    image: "/home/nico/proyectos/landing-nicolas/src/assets/projects/budgeting/dashboard-overview.png",
    note: "Demo pública disponible. No se afirma borrado ni CRUD completo.",
  },
  {
    name: "Mi Preguntados",
    meta: "Proyecto académico colaborativo",
    summary: "Trivia con ruleta, ayudas, puntaje dinámico, roles, reportes y desafíos.",
    contribution: "Contribuciones verificadas: flujo de juego, bonus por tiempo, ruleta y ayudas, roles/reportes, Mercado Pago, geolocalización, ranking, PDF/email, PSR-4 y consultas MySQL parametrizadas.",
    chips: [["PHP", 64], ["MySQL", 76], ["Composer", 92]],
    actions: ["Repositorio", "Caso de estudio"],
    image: "/home/nico/proyectos/landing-nicolas/src/assets/projects/mi-preguntados/roulette.png",
    note: "Repositorio como evidencia. Sin afirmación de demo pública.",
  },
];

for (let index = 0; index < projectData.length; index++) {
  const item = projectData[index];
  const x = 96 + index * 416;
  cardShell(projects, "ProjectCard/Viewport=Desktop", `${item.name} Project Card`, x, 220, 392, 800);
  const image = box(projects, `Image / ${item.name}`, x + 20, 240, 352, 196, C.surface0, 12);
  await imageFill(image, item.image);
  text(projects, "Project Name", item.name, x + 20, 464, 352, 28, C.text, true, true);
  text(projects, "Project Context", item.meta, x + 20, 508, 352, 12, index === 0 ? C.peach : C.primary, false, true);
  text(projects, "Project Summary", item.summary, x + 20, 548, 352, 15, C.secondary);
  text(projects, "Project Contribution", item.contribution, x + 20, 632, 352, 13, C.muted);
  let chipX = x + 20;
  for (const [label, width] of item.chips) {
    chip(projects, label, chipX, 784, width);
    chipX += width + 8;
  }
  customButton(projects, "Button/Secondary/State=Default", item.actions[0], x + 20, 836, 168);
  customButton(projects, "Button/Ghost/State=Default", item.actions[1], x + 204, 836, 168);
  text(projects, "Project Availability", item.note, x + 20, 908, 352, 12, C.overlay);
}

// Process
const process = section(screen, "How I Work", 2884, 680, true);
sectionTitle(process, "Cómo trabajo", "Entender primero. Construir mejor.", "Un proceso breve, explícito y orientado a reducir riesgos antes de sumar complejidad.");
const processData = [
  ["Entender", "Aclaramos el problema, las personas y el resultado esperado antes de hablar de tecnología."],
  ["Definir", "Ordeno alcance, recorridos, evidencia y decisiones para que el trabajo sea verificable."],
  ["Construir y verificar", "Implemento por partes pequeñas, pruebo supuestos y cuido arquitectura y calidad."],
  ["Entregar y aprender", "Documento lo importante, facilito la continuidad y uso el resultado para mejorar."],
];
processData.forEach((item, index) => {
  const x = 96 + index * 312;
  cardShell(process, "Card/Process/Default", `Process Card ${index + 1}`, x, 224, 288, 328);
  text(process, "Process Index", `0${index + 1}`, x + 24, 248, 48, 12, C.primary, false, true);
  text(process, "Process Title", item[0], x + 24, 292, 240, 22, C.text, true, true);
  text(process, "Process Copy", item[1], x + 24, 352, 240, 14, C.secondary);
  box(process, "Process Accent", x + 24, 492, 72, 4, index === 3 ? C.peach : C.primary, 2);
});

// About
const about = section(screen, "About", 3564, 760);
const portraitFrame = frame(about, "About / Portrait Frame", 96, 80, 456, 600, C.surface, 16);
portraitFrame.strokes = [solid(C.surface1)];
portraitFrame.strokeWeight = 1;
const portrait = box(portraitFrame, "Image / Approved Profile", 20, 20, 416, 520, C.surface0, 12);
await imageFill(portrait, "/home/nico/proyectos/landing-nicolas/src/assets/profile-picture.webp");
text(portraitFrame, "Portrait Caption", "Nicolás Bon · Buenos Aires, Argentina", 24, 560, 408, 13, C.muted);
text(about, "About Eyebrow", "SOBRE MÍ", 632, 96, 320, 12, C.primary, false, true);
text(about, "About Title", "Entender primero.\nConstruir mejor.", 632, 136, 616, 44, C.text, true, true);
text(about, "About Copy", "Soy Nicolás Bon, Técnico Universitario en Desarrollo Web y desarrollador de software enfocado en productos web. Me gusta comprender qué necesita una persona antes de decidir cómo construirlo. Disfruto especialmente del backend, la arquitectura clara y convertir ideas en soluciones útiles y mantenibles.\n\nAprendo haciendo, y hoy exploro cómo la IA está transformando el desarrollo: la uso para ampliar posibilidades y acelerar el aprendizaje, sin reemplazar el criterio ni la comprensión. Cada proyecto es una oportunidad para resolver mejor y seguir creciendo.", 632, 264, 616, 17, C.secondary);
metric(about, "Backend", "Foco técnico", 632, 536, 180);
metric(about, "Producto", "Mirada integral", 828, 536, 180);
metric(about, "Calidad", "Criterio continuo", 1024, 536, 224);

// Capabilities
const capabilities = section(screen, "Capabilities", 4324, 680, true);
sectionTitle(capabilities, "Capacidades", "De la API al producto", "Grupos concretos de trabajo, sin convertir tecnologías en una pared de logos.");
const capabilityData = [
  ["Backend e integraciones", "APIs, autenticación, autorización, bases de datos, pagos, mensajería e infraestructura.", ".NET · Spring Boot · PHP · PostgreSQL · MySQL"],
  ["Frontend y producto", "Interfaces web, recorridos claros, formularios, paneles y flujos con confirmación humana.", "Next.js · TypeScript · UI accesible · Diseño guiado"],
  ["Arquitectura y calidad", "Capas claras, migraciones, testing de integración, seguridad de sesión y documentación útil.", "Clean Architecture · Flyway · Testcontainers · Docker"],
];
capabilityData.forEach((item, index) => {
  const x = 96 + index * 416;
  cardShell(capabilities, "Card/Capability/Default", `Capability Card ${index + 1}`, x, 220, 392, 344);
  box(capabilities, "Capability Accent", x + 24, 244, 56, 8, index === 2 ? C.focus : C.primary, 4);
  text(capabilities, "Capability Title", item[0], x + 24, 284, 344, 22, C.text, true, true);
  text(capabilities, "Capability Copy", item[1], x + 24, 344, 344, 14, C.secondary);
  rule(capabilities, x + 24, 456, 344);
  text(capabilities, "Capability Evidence", item[2], x + 24, 484, 344, 12, C.muted);
});

// Education and credentials
const education = section(screen, "Education and Credentials", 5004, 860);
sectionTitle(education, "Formación y credenciales", "Base académica y aprendizaje continuo", "Información publicable y precisa sobre formación, certificaciones e idiomas.");
const credentialData = [
  ["UNLaM", "Tecnicatura Universitaria en Desarrollo Web", "Formación académica finalizada en julio de 2026. Título formal en emisión.", "2023–2026"],
  ["Oracle Cloud", "OCI 2025 Foundations Associate", "Credencial pública emitida el 13 de junio de 2026 y vigente hasta junio de 2028.", "Certificación"],
  ["Oracle Next Education", "ONE Back End + ruta OCI", "326 h de formación Back End y 58 h de preparación avanzada hacia OCI Foundations.", "Formación complementaria"],
  ["Idiomas", "Español nativo · inglés B2", "Inglés B2 autoevaluado, con foco en lectura técnica y comunicación profesional; oralidad en desarrollo.", "Autoevaluado"],
];
credentialData.forEach((item, index) => {
  const x = 96 + (index % 2) * 636;
  const y = 220 + Math.floor(index / 2) * 260;
  cardShell(education, "Card/Credential/Default", `Credential Card ${index + 1}`, x, y, 612, 236);
  text(education, "Credential Kicker", item[0].toUpperCase(), x + 24, y + 24, 300, 12, index === 3 ? C.peach : C.primary, false, true);
  text(education, "Credential Title", item[1], x + 24, y + 60, 564, 22, C.text, true, true);
  text(education, "Credential Copy", item[2], x + 24, y + 108, 564, 14, C.secondary);
  text(education, "Credential Meta", item[3], x + 24, y + 188, 564, 12, C.muted, false, true);
});

// Contact
const contact = section(screen, "Contact", 5864, 1100, true);
sectionTitle(contact, "Contacto", "¿Hablamos?", "Si tenés una oportunidad laboral, un proyecto o una colaboración en mente, contame el contexto y te responderé por email.");
const contactInfo = frame(contact, "Contact / Direct Channels", 96, 232, 424, 700, C.surface, 16);
contactInfo.strokes = [solid(C.surface1)];
contactInfo.strokeWeight = 1;
text(contactInfo, "Contact Panel Title", "Canales directos", 32, 32, 360, 24, C.text, true, true);
text(contactInfo, "Contact Panel Intro", "El formulario es el canal principal. También podés escribirme o revisar mi trabajo en estas plataformas.", 32, 84, 360, 15, C.secondary);
const channels = [
  ["Email", "nicolasbon019@gmail.com"],
  ["LinkedIn", "linkedin.com/in/niicolasbon"],
  ["GitHub", "github.com/nicolassbon"],
];
channels.forEach((item, index) => {
  const y = 204 + index * 112;
  box(contactInfo, "Channel Icon", 32, y, 44, 44, C.surface0, 12, C.surface1);
  text(contactInfo, "Channel Name", item[0], 96, y, 280, 13, C.primary, false, true);
  text(contactInfo, "Channel Value", item[1], 96, y + 28, 280, 14, C.text);
});
rule(contactInfo, 32, 548, 360);
text(contactInfo, "Contact Privacy Note", "Tus datos se usan únicamente para responder y dar seguimiento a tu consulta. No se usan para marketing.", 32, 580, 360, 13, C.muted);

const form = frame(contact, "Contact / Structured Enquiry Form", 552, 232, 792, 780, C.surface, 16);
form.strokes = [solid(C.surface1)];
form.strokeWeight = 1;
instanceShell(form, "ContactForm/Viewport=Desktop", "Contact Form Desktop", 16, 16, 760, 748);
text(form, "Form Title", "Contame el contexto", 40, 36, 712, 24, C.text, true, true);
const fields = [
  ["Nombre *", "Tu nombre", 40, 104, 340],
  ["Email *", "nombre@email.com", 412, 104, 340],
  ["Organización", "Opcional", 40, 208, 340],
  ["Motivo *", "Oportunidad laboral", 412, 208, 340],
];
fields.forEach((item, index) => {
  instanceShell(form, index === 3 ? "FormField/Select/State=Default" : "FormField/Input/State=Default", `Form Field ${index + 1}`, item[2], item[3], item[4], 80);
  text(form, "Field Label", item[0], item[2] + 16, item[3] + 12, item[4] - 32, 12, C.secondary, false, true);
  text(form, "Field Value", item[1], item[2] + 16, item[3] + 40, item[4] - 32, 14, C.overlay);
});
instanceShell(form, "FormField/Textarea/State=Default", "Message Field", 40, 320, 712, 184);
text(form, "Field Label", "Mensaje *", 56, 332, 680, 12, C.secondary, false, true);
text(form, "Field Value", "Contame qué necesitás, qué querés lograr y cualquier contexto útil.", 56, 364, 680, 14, C.overlay);
instanceShell(form, "ConsentCheckbox/State=Default", "Privacy Consent", 40, 536, 712, 56);
box(form, "Consent Box", 40, 548, 20, 20, C.raised, 4, C.primary);
text(form, "Consent Copy", "Al enviar el formulario, confirmás que leíste el Aviso de privacidad.", 76, 544, 652, 13, C.secondary);
text(form, "Privacy Copy", "Usaré estos datos únicamente para responder y dar seguimiento a tu consulta. No los utilizaré para marketing.", 40, 612, 712, 12, C.muted);
customButton(form, "Button/Primary/State=Default", "Enviar mensaje", 40, 672, 216, "→");
text(form, "Required Fields Note", "* Campos obligatorios", 280, 688, 240, 12, C.overlay);

// Footer
const footer = section(screen, "Footer", 6964, 260);
instanceShell(footer, "Footer/Viewport=Desktop", "Footer Desktop", 32, 24, 1376, 212);
text(footer, "Footer Identity", "Nicolás Bon", 64, 64, 240, 22, C.text, true, true);
text(footer, "Footer Role", "Desarrollador de software especializado en productos web.", 64, 104, 360, 13, C.muted);
text(footer, "Footer Links", "Proyectos   ·   CV   ·   Privacidad", 520, 76, 400, 13, C.secondary, false, true, "CENTER");
text(footer, "Footer Behavior", "ES / EN · Tema independiente del idioma", 520, 112, 400, 12, C.overlay, false, false, "CENTER");
text(footer, "Footer Social", "Email   ·   LinkedIn   ·   GitHub", 1032, 76, 312, 13, C.primary, false, true, "RIGHT");
text(footer, "Footer Copyright", "© 2026 Nicolás Bon", 1032, 112, 312, 12, C.overlay, false, false, "RIGHT");

page.selection = [screen];
figma.viewport.scrollAndZoomIntoView([screen]);

({
  screenId: screen.id,
  width: screen.width,
  height: screen.height,
  instanceCount: page.findAll((node) => node.type === "INSTANCE").length,
  componentsUsed: [...new Set(usedComponents)].sort(),
});
