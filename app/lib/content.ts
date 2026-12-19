/**
 * Contenido centralizado del sitio.
 *
 * FUENTES (todo lo de aquí sale de documentos reales, nada inventado):
 *  - referencias/MEDIA KIT MS 2026 .pdf      → rama "Publicidad"
 *  - public/VISUAL CURRICULUM.pdf       → trayectoria y formación
 *  - public/WEB Mariangisaavedra.com.docx → arquitectura de las dos ramas
 *
 * ARQUITECTURA: el sitio tiene dos ramas y nada más.
 *  - Publicidad      → /publicidad
 *  - Capacitaciones  → /capacitaciones, dividida en tres subpáginas que no se
 *    solapan: Personalizadas (destacada), In Company y grupales, Conferencias.
 *
 * Las correcciones finales de Mariangi prevalecen sobre los materiales originales.
 */

import type { StaticImageData } from "next/image";
import servicioAlcance from "@/public/360.jpeg";
import campanaVideo from "@/public/images/portafolio/campana-video.webp";
import conferenciasPublico from "@/public/images/portafolio/conferencias-publico.webp";
import eventoFiat from "@/public/images/portafolio/evento-fiat.webp";
import eventoMundoPlast from "@/public/images/portafolio/evento-mundo-plast.webp";
import farmaciaSantaRosa from "@/public/images/portafolio/farmacia-santa-rosa.webp";
import formacionEquipos from "@/public/images/portafolio/formacion-equipos.webp";
import hostEventos from "@/public/images/portafolio/host-eventos.webp";
import hostFedecamaras from "@/public/images/portafolio/host-fedecamaras.webp";
import reelFiat from "@/public/images/portafolio/reel-fiat.webp";
import reelMarca from "@/public/images/portafolio/reel-marca.webp";
import reelMundoPlast from "@/public/images/portafolio/reel-mundo-plast.webp";
import servicioVideos from "@/public/images/portafolio/servicio-videos.webp";
import temaOratoria from "@/public/images/portafolio/tema-oratoria-gerencial.webp";
import temaAsertiva from "@/public/images/portafolio/tema-comunicacion-asertiva.webp";
import temaAtencion from "@/public/images/portafolio/tema-atencion-cliente.webp";
import temaHabilidades from "@/public/images/portafolio/tema-habilidades-blandas.webp";
import voiceOverMagica from "@/public/images/portafolio/voice-over-magica.webp";

/* ─────────────────────────────  Identidad  ───────────────────────────── */

export const site = {
  name: "Mariangi Saavedra",
  tagline: "Exprésate a toda voz y deja tu huella",
  roles: ["Host", "Locutora", "Imagen de Marcas", "Coach de Oratoria"],
  yearsOfExperience: 13,
  location: "Barinas, Venezuela",
  activeCountries: ["Venezuela", "Argentina", "Colombia"],
  instagram: "https://instagram.com/mariangisaavedra",
  instagramHandle: "@mariangisaavedra",
  email: "mariangisaavedra@gmail.com",
  /** wa.me exige el número internacional sin signos ni espacios. */
  whatsappNumber: "584149544415",
  whatsappDisplay: "0414-9544415",
};

export const waGreeting =
  "¡Hola Mariangi! Vi tu página web y me gustaría recibir más información.";

export const waLink = (message: string = waGreeting) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

/* ─────────────────────────────  Fotografía  ──────────────────────────── */

/**
 * Originales de 4000x6000 (~5 MB) reducidos a 2000px de ancho.
 * Los originales `DSC_*` quedan en public/images pero fuera de git.
 */
export const fotos = {
  inCompany: {
    src: "/images/portafolio/hero-in-company.webp",
    alt: "Mariangi impartiendo una capacitación a un equipo de trabajo",
    pos: "90% 45%",
  },
  retrato: {
    src: "/images/mariangi-retrato.jpg",
    alt: "Mariangi Saavedra en primer plano, con chaqueta negra, mirando a cámara",
    /** Altura de la cara en la foto: fija el recorte del héroe a sangre. */
    pos: "50% 42%",
  },
  corporativo: {
    src: "/images/mariangi-corporativo.jpg",
    alt: "Mariangi Saavedra de cuerpo entero con traje negro en un salón corporativo",
    pos: "50% 26%",
  },
  gala: {
    src: "/images/mariangi-gala.jpg",
    alt: "Mariangi Saavedra con vestido largo color vino en un evento de gala",
    pos: "50% 30%",
  },
} as const;

/* ──────────────────────────────  Navegación  ─────────────────────────── */

/**
 * Las tres subcategorías de Capacitaciones. Alimentan el menú, la portada,
 * la página de Capacitaciones y las pestañas de cada subpágina, así que el
 * orden y los nombres se cambian solo aquí.
 *
 * Personalizadas va primero y `destacada`: es el servicio que más interesa
 * mostrar desde la entrada de la sección.
 */
export type RamaCapacitacion = {
  slug: "personalizadas" | "in-company" | "conferencias";
  href: string;
  nombre: string;
  para: string;
  resumen: string;
  destacada?: boolean;
};

export const ramasCapacitacion: RamaCapacitacion[] = [
  {
    slug: "personalizadas",
    href: "/capacitaciones/personalizadas",
    nombre: "Personalizadas",
    para: "Para ti",
    resumen: "Uno a uno conmigo.",
    destacada: true,
  },
  {
    slug: "in-company",
    href: "/capacitaciones/in-company",
    nombre: "In Company y grupales",
    para: "Para empresas y grupos",
    resumen: "Programas para tu equipo, grupos reducidos y talleres abiertos.",
  },
  {
    slug: "conferencias",
    href: "/capacitaciones/conferencias",
    nombre: "Conferencias",
    para: "Para eventos",
    resumen: "Charlas para eventos corporativos, institucionales y abiertos.",
  },
];

type NavItem = {
  label: string;
  href: string;
  sub?: { label: string; href: string; resumen: string }[];
};

export const nav: NavItem[] = [
  { label: "Publicidad", href: "/publicidad" },
  {
    label: "Capacitaciones",
    href: "/capacitaciones",
    sub: ramasCapacitacion.map((r) => ({
      label: r.nombre,
      href: r.href,
      resumen: r.resumen,
    })),
  },
  { label: "Sobre mí", href: "/sobre-mi" },
  { label: "Contacto", href: "/contacto" },
];

/* ─────────────────────  Las dos ramas (núcleo del sitio)  ───────────── */

export const ramas = {
  publicidad: {
    href: "/publicidad",
    numero: "01",
    para: "Para empresas y marcas",
    titulo: "Publicidad",
    subtitulo: "Mi voz y mi imagen al servicio de tu marca",
    texto:
      "Como Voz e Imagen de Marcas me convierto en el rostro y el sonido que transmite confianza, profesionalismo y cercanía a tu público objetivo.",
    puntos: [
      "Campañas audiovisuales para redes sociales, web y TV",
      "Locución y voz comercial",
      "Host de eventos corporativos y especiales",
    ],
    cta: "Ver planes de publicidad",
  },
  capacitaciones: {
    href: "/capacitaciones",
    numero: "02",
    para: "Para personas, equipos y eventos",
    titulo: "Capacitaciones",
    subtitulo: "Oratoria y comunicación que transforma resultados",
    texto: "Elige el tipo de capacitación que buscas:",
    cta: "Ver capacitaciones",
  },
};

/* ──────────────────────  Manifiesto / ¿Quién soy?  ───────────────────── */

export const manifiesto = {
  eyebrow: "¿Quién soy?",
  destacado:
    "Creo firmemente en el poder de la comunicación y en la capacidad de un mensaje que, entregado con criterio y convicción, puede transformar cualquier circunstancia.",
  /** En la portada va un solo párrafo: el resto de la historia está en /sobre-mi. */
  texto:
    "Soy Mariangi Saavedra, profesional de la voz y coach de oratoria. Mi misión es transformar la manera en que líderes y marcas se comunican, brindando técnicas de alto impacto que fortalecen los vínculos humanos y potencian cada escenario.",
};

/* ────────────────────────  Credibilidad (home)  ──────────────────────── */

export const metricas = {
  marcas: "+390",
  formacion: "+500",
  nivelUno: "+99",
};

export const credenciales = [
  { valor: `${site.yearsOfExperience} años`, label: "De trayectoria profesional" },
  { valor: metricas.marcas, label: "Marcas impulsadas" },
  { valor: metricas.formacion, label: "Personas capacitadas" },
];

/* ──────────────────────────  RAMA 1 · Publicidad  ────────────────────── */

/* ────────────────────────  Reels destacados  ─────────────────────────── */
/** URLs reales extraídas de los hipervínculos de los PDF. */

export const reels = [
  { url: "https://www.instagram.com/reel/C4dTsJ5AmHZ/", nota: "", portada: campanaVideo },
  {
    url: "https://www.instagram.com/reel/DO895ohEW6D/",
    nota: "Más de 16.000 visualizaciones",
    portada: reelFiat,
  },
  {
    url: "https://www.instagram.com/reel/DRnI848ge1D/",
    nota: "Alcance de más de 18.000 cuentas y 37.000 reproducciones",
    portada: reelMarca,
  },
  { url: "https://www.instagram.com/reel/DRumq6iEXrf/", nota: "", portada: reelMundoPlast },
  { url: "https://www.instagram.com/reel/DZFkOEiRZCV/", nota: "Farmacia Santa Rosa", portada: farmaciaSantaRosa },
];

/* ──────────────────────────  Planes (Media Kit)  ─────────────────────── */

export const planes = [
  {
    nombre: "Plan Focus",
    incluye: ["1 Reel comercial"],
    texto: "Ideal para impacto inmediato y presencia de marca.",
    idealPara:
      "Pieza única de alto impacto, perfecta para anunciar lanzamientos, promociones puntuales o impulsar tu marca en múltiples plataformas.",
    destacado: false,
  },
  {
    nombre: "Plan Evolución",
    incluye: ["2 Reels", "Difusión en Historias"],
    texto:
      "Diseñado para marcas que buscan estética y narrativa visual recurrente.",
    idealPara:
      "Reforzar tu presencia publicitaria con mayor frecuencia, sosteniendo la atención de tu audiencia con contenido estratégico.",
    destacado: false,
  },
  {
    nombre: "Plan Embajadora PRO",
    incluye: [
      "3 Reels",
      "Set de fotos",
      "Historias constantes (4 días/mes)",
      "Voz comercial para otros medios",
    ],
    texto:
      "Posicionamiento total y exclusividad como embajadora de la marca.",
    idealPara:
      "Desplegar una campaña integral en secuencia audiovisual con exclusividad sectorial garantizada para tu marca.",
    destacado: true,
  },
];

const fotoPortafolio = (src: StaticImageData, alt: string, pos = "center") => ({
  src,
  alt,
  pos,
});

export const fotosPortafolio = {
  hostEventos: fotoPortafolio(hostEventos, "Mariangi con un micrófono en el podio de MAG"),
  galaFedecamaras: fotoPortafolio(hostFedecamaras, "Mariangi con los asistentes a la cena de gala de Fedecámaras Barinas", "50% 82%"),
  fiat: fotoPortafolio(eventoFiat, "Mariangi en un evento de FIAT", "50% 44%"),
  mundoPlast: fotoPortafolio(eventoMundoPlast, "Mariangi en un evento de Mundo Plast", "50% 38%"),
  campanaAudiovisual: fotoPortafolio(servicioVideos, "Mariangi en el set de una campaña", "50% 28%"),
  alcance: fotoPortafolio(servicioAlcance, "Mariangi mostrando productos para una campaña publicitaria", "50% 25%"),
  voiceOver: fotoPortafolio(voiceOverMagica, "Mariangi en una imagen promocional de Mágica 90.9 FM"),
  conferencias: fotoPortafolio(conferenciasPublico, "Mariangi junto a participantes de una actividad formativa"),
  equipos: fotoPortafolio(formacionEquipos, "Grupo de participantes del portafolio de formación de Mariangi"),
};

export const serviciosPublicidad = [
  {
    titulo: "Host de eventos",
    texto: "Conducción profesional para eventos corporativos y especiales.",
    foto: fotosPortafolio.hostEventos,
    mensaje:
      "¡Hola Mariangi! Quiero consultar tu disponibilidad como host para un evento.",
  },
  {
    titulo: "Voice Over",
    texto: "Voz comercial para jingles, demos, cuñas, e-learning, documentales y piezas de radio, TV, redes sociales o web.",
    foto: fotosPortafolio.voiceOver,
    mensaje: "¡Hola Mariangi! Necesito una cotización de Voice Over / locución.",
  },
  {
    titulo: "Videos",
    texto: "Creación de contenido audiovisual: reels, stories, en vivo y campañas digitales para tu marca.",
    foto: fotosPortafolio.campanaAudiovisual,
    mensaje: "¡Hola Mariangi! Quiero cotizar la creación de videos para mi marca.",
  },
  {
    titulo: "Alcance 360",
    texto: "Gestión publicitaria de alto impacto en medios tradicionales y exteriores: radio FM, vallas y pantallas LED.",
    foto: fotosPortafolio.alcance,
    mensaje: "¡Hola Mariangi! Me interesa el servicio Alcance 360.",
  },
];

export const testimonios = [
  {
    texto: "Queremos agradecer tu apoyo con los videos publicitarios de nuestra empresa Mundoplast, por tu carisma que conecta emocionalmente con todo nuestro público, y todo el valor que nos aporta con el mensaje que trasmites hacia nuestros clientes.",
    autor: "Karina He",
    cargo: "CEO, Mundo Plast",
  },
  {
    texto: "Mariangi Saavedra es una excelente profesional que reúne todas las condiciones para el trabajo que se le asignó que dicho sea de paso lo cumplió tal cual estaba programado.",
    autor: "Miguel Hidalgo",
    cargo: "Gerente comercial del Grupo Automotriz Nemer",
  },
];

/* ───────────────────────  RAMA 2 · Capacitaciones  ───────────────────── */

/* ─────────────  2.1 · Personalizadas (producto VIP, uno a uno)  ──────── */

const modulosNivelUno = [
  "Módulo 01: Comunicación verbal",
  "Módulo 02: Comunicación no verbal",
  "Módulo 03: Diseño de discurso",
  "Módulo 04: Manejo del miedo escénico",
];

export const vip = {
  eyebrow: "VIP · Uno a uno",
  titulo: "Capacitación",
  destacado: "personalizada",
  lead: "Entrenamiento 1 a 1 diseñado sobre tu punto de partida real. A través de 4 módulos clave, dominaremos juntos las herramientas comunicacionales que te llevarán a proyectar seguridad y alcanzar tus objetivos.",
  mensaje:
    "¡Hola Mariangi! Quiero reservar mi cupo en el Nivel 1 de Oratoria Personalizada. ¿Me cuentas la disponibilidad y las modalidades?",
  cta: "Reservar mi cupo en Nivel 1",

  paraQuien:
    "Profesionales y directivos que necesitan resultados concretos en poco tiempo, y quien prefiere trabajar sus bloqueos en privado.",

  formas: [
    {
      nombre: "Oratoria Express",
      texto:
        "Domina los 4 módulos en una semana intensiva. Ideal para preparar con urgencia una presentación, entrevista o discurso clave.",
    },
    {
      nombre: "Oratoria con Acompañamiento",
      texto:
        "Un proceso progresivo módulo por módulo (1 sesión semanal), con asignación de prácticas y seguimiento directo por WhatsApp.",
    },
  ],

  ideal: [
    "Preparar una ponencia o presentación concreta",
    "Ganar presencia para un nuevo cargo",
    "Superar el miedo escénico sin exponerte ante un grupo",
  ],

  diagnostico: "Diagnóstico inicial: Evaluación de tu punto de partida.",
  cierreNivelUno:
    "Consecución de objetivos: Entrenamiento con metodología 100% teórico-práctica durante toda la formación.",
  modulosNivelUno,

  niveles: [
    {
      n: "Nivel 1",
      nombre: "Fundamentos",
      estado: `Más solicitado · ${metricas.nivelUno} casos de éxito`,
      para: "Para quienes desean superar el miedo escénico, estructurar sus ideas y proyectar seguridad desde cero.",
      incluye: modulosNivelUno,
      resultado: "Hablar con claridad, dominio escénico y total seguridad en cualquier entorno.",
    },
    {
      n: "Nivel 2",
      nombre: "Dominio y Proyección",
      estado: "Próximamente · Nivel intermedio",
      para: "Diseñado para quienes ya dominan las bases y buscan persuadir, conectar emocionalmente y sostener la atención de audiencias exigentes.",
      incluye: [
        "Narrativa persuasiva y conexión con la audiencia",
        "Manejo del espacio, ritmo e improvisación",
        "Lectura del público y adaptación en vivo",
      ],
      resultado: "Liderar conversaciones y presentaciones manteniendo el interés de principio a fin.",
    },
    {
      n: "Nivel 3",
      nombre: "Alto Impacto y Autoridad",
      estado: "Próximamente · Nivel avanzado",
      para: "Entrenamiento superior para líderes, voceros y figuras públicas que comunican desde una posición de influencia.",
      incluye: [
        "Presencia ejecutiva y voz de autoridad",
        "Vocería en medios, entrevistas y escenarios masivos",
        "Preparación estratégica de conferencias",
      ],
      resultado: "Una voz reconocible que abre puertas, posiciona tu marca y deja huella.",
    },
  ],
};

export const procesoEmpresas = [
  {
    n: "01",
    titulo: "Reunión exploratoria",
    texto: "Nos sentamos a conversar para entender dónde estás, qué necesitas comunicar y ante quién.",
  },
  {
    n: "02",
    titulo: "Diagnóstico de debilidades",
    texto: "Identifico con precisión qué está frenando tu comunicación: técnica, estructura, presencia o seguridad.",
  },
  {
    n: "03",
    titulo: "Propuesta de capacitación",
    texto: "Adaptamos un programa existente a tus requerimientos o diseñamos una formación desde cero para lograr resultados reales en tu equipo.",
  },
];

/* ─────────────────────  2.2 · In Company y grupales  ─────────────────── */

/**
 * Formatos de /capacitaciones/in-company. Salen de las modalidades del
 * documento de Mariangi (Empresarial, Semi-personalizada y Grupal abierto);
 * la Personalizada NO está aquí: tiene su propia subpágina.
 *
 * El desarrollo de cada formato es BORRADOR a validar.
 */
export const formatosGrupales = [
  {
    id: "empresas",
    nombre: "In Company",
    etiqueta: "Para empresas",
    lead: "Programas diseñados sobre lo que le pasa de verdad a tu equipo, en tus instalaciones o en remoto.",
    puntos: [
      "Diagnóstico previo del equipo",
      "Programa diseñado a la medida",
      "Sesiones presenciales o remotas",
      "Informe de cierre con resultados",
    ],
    cta: "Solicitar propuesta",
    mensaje:
      "¡Hola Mariangi! Quiero información sobre capacitación In Company para mi empresa.",
  },
  {
    id: "grupo-reducido",
    nombre: "Grupo reducido",
    etiqueta: "Semi-personalizada · 3 personas",
    lead: "Grupos de tres: atención cercana y el empuje de practicar con otros.",
    puntos: [
      "Máximo tres participantes",
      "Cada quien trabaja su propio caso",
      "Práctica cruzada: hablas y también escuchas",
      "Retroalimentación mía y de tus compañeros",
    ],
    cta: "Consultar grupo reducido",
    mensaje:
      "¡Hola Mariangi! Me interesa la capacitación en grupo reducido (3 personas).",
  },
  {
    id: "taller-abierto",
    nombre: "Taller abierto",
    etiqueta: "Inscripción individual",
    lead: "Talleres con inscripción individual: la forma más accesible de empezar.",
    puntos: [
      "Fechas anunciadas con antelación",
      "Te inscribes por tu cuenta, sin necesidad de grupo",
      "Se practica desde el primer día",
      "Certificado de participación",
    ],
    cta: "Ver próximas fechas",
    mensaje:
      "¡Hola Mariangi! ¿Cuándo es el próximo taller abierto de oratoria?",
  },
];

type Tema = {
  slug: string;
  nombre: string;
  texto: string;
  eje: string;
  objetivo: string;
  publico: string;
  beneficios: string[];
  foto: ReturnType<typeof fotoPortafolio>;
};

const fotoAtencionAlCliente = fotoPortafolio(temaAtencion, "Participantes de una capacitación de Mariangi con sus certificados");

export const temas: Tema[] = [
  {
    slug: "oratoria-gerencial",
    nombre: "Oratoria Gerencial",
    foto: fotoPortafolio(temaOratoria, "Grupo de participantes de una formación en oratoria", "50% 55%"),
    texto: "Presencia, persuasión y autoridad comunicacional para directivos, gerentes y líderes de equipo.",
    eje: "Liderazgo",
    objetivo:
      "Desarrollar la presencia y la autoridad comunicacional que exige una posición de liderazgo, para que el mensaje del gerente se sostenga tanto en una reunión de directorio como frente a todo el equipo.",
    publico:
      "Gerentes, directores, jefes de área y profesionales en posiciones de decisión.",
    beneficios: [
      "Hablar con autoridad sin caer en la imposición",
      "Sostener la calma y el mensaje bajo presión",
      "Transmitir decisiones difíciles con claridad",
      "Ganar credibilidad frente a pares y superiores",
    ],
  },
  {
    slug: "comunicacion-asertiva",
    nombre: "Comunicación Asertiva",
    foto: fotoPortafolio(temaAsertiva, "Mariangi impartiendo una capacitación a los participantes de ASOWEB"),
    texto: "Herramientas prácticas para decir lo necesario, en el momento justo y fortalecer el trabajo en equipo.",
    eje: "Habilidades Blandas",
    objetivo:
      "Dar herramientas para expresar lo que se necesita decir sin agresividad y sin sumisión, sosteniendo la relación y el objetivo al mismo tiempo.",
    publico:
      "Cualquier profesional o equipo que necesite manejar conversaciones difíciles: liderazgo, atención al público, áreas de tensión.",
    beneficios: [
      "Decir que no sin romper la relación",
      "Plantear un desacuerdo sin escalarlo",
      "Poner límites con claridad y respeto",
      "Bajar el desgaste emocional del día a día",
    ],
  },
  {
    slug: "atencion-al-cliente",
    nombre: "Atención al Cliente",
    foto: fotoAtencionAlCliente,
    texto: "Trato, tono y resolución en el punto de contacto con el cliente.",
    eje: "Servicio",
    objetivo:
      "Estandarizar la calidad del trato en el punto de contacto, para que la experiencia del cliente no dependa de quién lo atienda ese día.",
    publico:
      "Personal de mostrador, recepción, caja, salón y cualquier rol en contacto directo con el cliente.",
    beneficios: [
      "Trato homogéneo en todo el personal",
      "Manejo del cliente molesto sin perder el control",
      "Lenguaje que resuelve en vez de excusarse",
      "Percepción de marca más profesional",
    ],
  },
  {
    slug: "atencion-al-cliente-call-center",
    nombre: "Atención al Cliente para Call Center",
    foto: fotoAtencionAlCliente,
    texto: "Locución telefónica, manejo de guion y control de la conversación.",
    eje: "Servicio",
    objetivo:
      "Trabajar la voz como única herramienta disponible: sin gesto ni mirada, el tono y la dicción sostienen toda la experiencia del cliente.",
    publico:
      "Operadores de call center, soporte telefónico, televentas y cobranzas.",
    beneficios: [
      "Voz clara y sostenida durante toda la jornada",
      "Conexión con el cliente y dominio de la conversación",
      "Manejo de guiones de venta, cobro y reclamos",
      "Menos fatiga vocal y emocional",
    ],
  },
  {
    slug: "habilidades-blandas",
    nombre: "Habilidades Blandas y Formación Corporativa",
    foto: fotoPortafolio(temaHabilidades, "Mariangi con un grupo de participantes en formación corporativa", "50% 50%"),
    texto:
      "Liderazgo, motivación, sentido de pertenencia y programas a la medida.",
    eje: "Habilidades Blandas",
    objetivo:
      "Diseñamos tu capacitación desde cero, integrando técnicas y estrategias de alto impacto para desarrollar las destrezas exactas que tu equipo requiere: liderazgo, ventas, motivación, trabajo en equipo, sentido de pertenencia y cultura organizacional.",
    publico:
      "Organizaciones completas, equipos en proceso de cambio y programas de desarrollo interno.",
    beneficios: [
      "Soluciones a lo que hoy frena a tu equipo: abordamos desde la raíz tus retos reales.",
      "Mayor conexión y compromiso: tu equipo se identifica con ejemplos de su propio entorno laboral.",
      "Liderazgo y pertenencia activos: fortalecemos la motivación y la cultura que sostiene los resultados.",
      "Aplicación inmediata en el puesto: herramientas prácticas listas para ejecutarse desde el primer día.",
    ],
  },
];

export const getTema = (slug: string) => temas.find((tema) => tema.slug === slug);

export const atencionAlCliente = {
  nombre: "Atención al Cliente & Call Center",
  presencial: "atencion-al-cliente",
  telefonica: "atencion-al-cliente-call-center",
};

export const temasDestacados = temas
  .filter((tema) => tema.slug !== atencionAlCliente.telefonica)
  .map((tema) => {
    if (tema.slug === atencionAlCliente.presencial) {
      return {
        ...tema,
        nombre: atencionAlCliente.nombre,
        texto: "Protocolo verbal, tono, manejo de objeciones y resolución efectiva tanto presencial como telefónica.",
      };
    }
    if (tema.slug === "habilidades-blandas") {
      return {
        ...tema,
        eje: "A la medida",
        texto: "Diseñamos programas desde cero según los retos de tu empresa: oratoria en ventas, trabajo en equipo, motivación al logro, sentido de pertenencia y liderazgo.",
      };
    }
    return tema;
  });

/* ─────────────────────────  2.3 · Conferencias  ──────────────────────── */

export const conferencias = [
  {
    titulo: "Celébrate",
    linea: "Autorreconocimiento y amor propio",
    texto: "Una experiencia emotiva y movilizadora diseñada para reconectar con el valor personal, fortalecer la autoestima y celebrar cada etapa de crecimiento.",
  },
  {
    titulo: "El Líder de Tu Vida",
    linea: "Liderazgo y empoderamiento femenino",
    texto: "Herramientas prácticas de autoliderazgo, toma de decisiones y proyección personal para asumir el protagonismo en el ámbito profesional y de vida.",
  },
  {
    titulo: "Humanos de Alto Valor",
    linea: "Ética, valores y propósito",
    texto: "Una reflexión profunda sobre integridad, criterio y excelencia humana para elevar la cultura y las relaciones dentro de cualquier organización o comunidad.",
  },
];

export const metodologia = {
  titulo: "Cómo trabajamos",
  pasos: [
    {
      n: "01",
      titulo: "Diagnóstico",
      texto: "Evaluamos el punto de partida real (Punto A) para identificar oportunidades de mejora.",
    },
    {
      n: "02",
      titulo: "Objetivos",
      texto: "Definimos metas claras y medibles (Punto B) alineadas con tu propósito o el de tu empresa.",
    },
    {
      n: "03",
      titulo: "Herramientas",
      texto: "Aplicamos técnicas estratégicas adaptadas a la formación elegida y al diagnóstico previo.",
    },
    {
      n: "04",
      titulo: "Práctica",
      texto: "Entrenamiento constante en vivo bajo una metodología 100% teórico-práctica.",
    },
  ],
};

export const pruebaFormacion = [
  { valor: metricas.formacion, label: "Profesionales capacitados" },
  { valor: "2021", label: "Speaker desde" },
  { valor: "2022", label: "Mentorías con Academia USICA desde" },
];

/* ───────────────────────  Trayectoria (Visual CV)  ───────────────────── */

export const perfilProfesional = [
  "Comunicadora con 13 años de trayectoria proyectando marcas en radio y diversos escenarios y formando líderes a través de la oratoria y el coaching comunicacional.",
  "Creo firmemente en el poder de la comunicación y en la capacidad de un mensaje que, entregado con criterio y convicción, puede transformar cualquier circunstancia en una experiencia memorable.",
  "Fusiono técnicas de locución con herramientas de Coaching y Programación Neurolingüística (PNL) para desarrollar mensajes de alto impacto tanto en el ámbito corporativo como en proyectos de radio y de marca.",
];

export const radio = {
  titulo: "Locución y producción · Identidad sonora",
  texto:
    "He dominado diversos formatos y estilos de programación, desarrollando campañas publicitarias con identidad sonora: comerciales en vivo, cuñas pregrabadas y sweepers que potencian el posicionamiento de marca.",
  emisoras: [
    { nombre: "Marquesa", dial: "101.7 FM", periodo: "2013 – 2015", logo: "/images/marcas/marquesa-1017.webp" },
    { nombre: "Hits", dial: "97.7 FM", periodo: "2015 – 2018", logo: "/images/marcas/hits-barinas.webp" },
    { nombre: "Circuito Líder Barinas", dial: "107.9 FM", periodo: "2016", logo: "/images/marcas/circuito-lider.webp" },
    { nombre: "Mágica", dial: "90.9 FM", periodo: "2021 – 2026", logo: "/images/marcas/magica.webp" },
  ],
};

export const imagenDeMarca = {
  titulo: "Imagen de marca y estrategia audiovisual",
  texto:
    "Embajadora e imagen oficial para campañas de alto impacto en medios tradicionales, exteriores (vallas y pantallas LED) y plataformas digitales, conectando marcas con audiencias reales.",
  claim: "Versatilidad · Credibilidad · Impacto",
  sectores: [
    "Médico",
    "Gastronómico",
    "Industrial",
    "Automotriz",
    "Educativo",
  ],
};

export const facilitacion = {
  titulo: "Facilitadora y coach comunicacional",
  texto: "Mentora y facilitadora de programas formativos en oratoria estratégica, liderazgo y habilidades blandas. Entreno a profesionales, marcas personales y equipos corporativos en sectores empresariales, institucionales y académicos.",
};

export const hosting = {
  titulo: "Conducción & Hosting",
  texto:
    "Conducción profesional de eventos corporativos, institucionales y lanzamientos de marca, especializándome en narrar la historia de cada cliente para generar una conexión genuina y de alto impacto con audiencias masivas.",
  claim:
    "No es solo una presentación: es la conexión y experiencia con el público y el cliente.",
  hitos: [
    {
      grupo: "Eventos especiales",
      items: [
        "Fedecámaras Barinas — Cena de Gala",
        "Decoceca",
        "Torneo de Pádel Rayocero",
        "Campeonato de Gimnasia",
        "Híper Hadassa",
      ],
    },
    {
      grupo: "Inauguraciones",
      items: ["KardiaCM", "Fibex Telecom", "Mundo Plast", "Grupo Nuevo Desafío"],
    },
    {
      grupo: "Aniversarios",
      items: [
        "Hogar La Orquídea",
        "MAG",
        "Centro Comercial Dorado",
        "LP Autoparts",
        "Clínica de Cejas",
      ],
    },
  ],
};

export const formacionAcademica = [
  { especialidad: "Arquitectura", institucion: "Politécnico Santiago Mariño" },
  {
    especialidad: "Máster en PNL",
    institucion: "Instituto para el Avance con la PNL",
    logo: "pnl",
  },
  {
    especialidad: "Coaching Internacional",
    institucion: "ACP Coaching Madrid / UCAB",
    logo: "acp",
  },
  {
    especialidad: "Coaching Deportivo",
    institucion: "ACI Academia Coaching Internacional",
    logo: "aci",
  },
  {
    especialidad: "Locución Profesional",
    institucion: "Voces de Marca / Voces Mágicas",
  },
];

export const habilidades = [
  "Locución comercial e identidad sonora",
  "Conducción de eventos y dominio escénico",
  "Narrativa visual e imagen de marca",
  "Coaching comunicacional y PNL aplicada",
  "Facilitación de equipos y liderazgo",
  "Diseño de programas formativos a medida",
];

/* ─────────────────────────────  Marcas  ──────────────────────────────── */

export const marcas = [
  { nombre: "Eurobuilding Express Barinas", logo: "eurobuilding" },
  { nombre: "FIAT", logo: "fiat" },
  { nombre: "Domosa Maquinarias", logo: "domosa" },
  { nombre: "XTC", logo: "xtc" },
  { nombre: "Universe of Science & Innovation", logo: "usi" },
  { nombre: "Super Oil Center", logo: "super-oil" },
  { nombre: "La Orquídea", logo: "la-orquidea" },
  { nombre: "Mágica 90.9 FM", logo: "magica" },
  { nombre: "Fedecámaras", logo: "fedecamaras" },
  { nombre: "TCT Racing Technologies", logo: "tct" },
  { nombre: "Farmacia Santa Rosa", logo: "farmacia-santa-rosa" },
  { nombre: "Bristol Restaurant", logo: "bristol" },
  { nombre: "Mundo Plast", logo: "mundo-plast" },
  { nombre: "MAG", logo: "mag" },
  { nombre: "Fibex Telecom", logo: "fibex" },
  { nombre: "Autorepuestos Yoyo", logo: "yoyo" },
];

/* ────────────────────────────  Newsletter  ───────────────────────────── */

export const newsletter = {
  eyebrow: "Boletín",
  titulo: "Tips de comunicación en tu correo",
  texto:
    "Una vez al mes: ejercicios de oratoria, recursos para hablar en público y las fechas de los próximos talleres abiertos. Sin relleno y te puedes dar de baja cuando quieras.",
  placeholder: "tucorreo@ejemplo.com",
  cta: "Quiero recibirlo",
  nota: "Tu correo solo se usa para este boletín. Nunca se comparte.",
};

/* ─────────────────────────────  Contacto  ────────────────────────────── */

export const contactoIntro = {
  titulo: "¿Listos para conectar?",
  texto:
    "Cuéntame qué necesitas y te respondo con una propuesta concreta. Alcance global: disponible para proyectos presenciales a nivel internacional y formaciones online.",
};

/**
 * Cada motivo precarga un mensaje distinto en WhatsApp. Se agrupan por las
 * dos ramas del sitio para que el visitante encuentre el suyo de un vistazo.
 */
export const motivosContacto = [
  {
    rama: "Publicidad",
    motivos: [
      {
        id: "campana",
        label: "Campaña o plan de publicidad",
        mensaje:
          "¡Hola Mariangi! Quiero información sobre tus planes de publicidad.",
      },
      {
        id: "evento",
        label: "Host para un evento",
        mensaje:
          "¡Hola Mariangi! Quiero consultar tu disponibilidad como host para un evento.",
      },
      {
        id: "locucion",
        label: "Locución o voz comercial",
        mensaje:
          "¡Hola Mariangi! Necesito una cotización de locución comercial.",
      },
    ],
  },
  {
    rama: "Capacitaciones",
    motivos: [
      {
        id: "personalizada",
        label: "Capacitación personalizada",
        mensaje: vip.mensaje,
      },
      {
        id: "in-company",
        label: "Capacitación para mi empresa o grupo",
        mensaje:
          "¡Hola Mariangi! Quiero información sobre capacitación In Company o grupal.",
      },
      {
        id: "conferencia",
        label: "Conferencia para un evento",
        mensaje:
          "¡Hola Mariangi! Quiero invitarte como conferencista a un evento.",
      },
    ],
  },
];
