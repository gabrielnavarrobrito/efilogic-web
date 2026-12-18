// Todo el copy editable del sitio vive aquí.

// Dominio público del sitio (sitemap, canonical, Open Graph). Se puede
// sobrescribir en el build con VITE_SITE_URL.
export const SITE_URL = (import.meta.env["VITE_SITE_URL"] ?? "https://www.efilogic.com").replace(
  /\/+$/,
  "",
);

// Posicionamiento: título del hero, título de la portada en Google y lema del pie.
export const TAGLINE = "Partners en equipamiento Contract y Hospitality";

// El salto de línea separa las dos líneas del hero en pantallas medianas y grandes.
export const HERO_SUBTITLE =
  "Creamos a medida y hacemos realidad sin límites,\nla visión y ejecución de tu proyecto.";

export const ENTITY =
  "Efilogic es partner estratégico de FF&E y equipamiento contract para proyectos hoteleros, con sede en Las Palmas de Gran Canaria y más de 25 años de experiencia internacional.";

export const CTA_LABEL = "Hablemos de tu proyecto";

export const HOME_INTRO = {
  title: "Más de 25 años de experiencia",
  paragraphs: [
    "En Efilogic hacemos posible que la idea de un proyecto se haga realidad. Nos ajustamos a la visión, los tiempos y tu imaginación, y equipamos desde proyectos llave en mano hasta piezas específicas.",
  ],
};

export const NAV = [
  { to: "/servicios-ffe", label: "Soluciones" },
  { to: "/proyectos", label: "Proyectos" },
  { to: "/sobre-efilogic", label: "Nosotros" },
  { to: "/recursos", label: "Recursos" },
] as const;

export type MenuLink = { label: string; to: string; hash?: string };

// Soluciones: cada una tiene su bloque en /servicios-ffe (ancla = slug) y su
// foto en src/assets/images/servicios/<slug>.
export const SOLUTIONS = [
  {
    slug: "mobiliario-y-carpinteria",
    title: "Mobiliario y carpintería",
    short:
      "Cabeceros, armarios, mesas y carpintería a medida, fabricados según los planos del estudio.",
    points: ["Piezas a medida", "Carpintería", "Prototipos validados"],
  },
  {
    slug: "banos-y-equipamiento",
    title: "Equipamiento de baños",
    short:
      "Lavabos, encimeras, grifería, espejos y accesorios elegidos para el uso diario de un hotel.",
    points: ["Lavabos y encimeras", "Grifería", "Espejos y accesorios"],
  },
  {
    slug: "iluminacion",
    title: "Iluminación técnica y decorativa",
    short:
      "Lámparas, apliques e iluminación técnica que construyen la atmósfera que pensó el estudio.",
    points: ["Lámparas decorativas", "Apliques", "Iluminación técnica"],
  },
  {
    slug: "textiles-y-descanso",
    title: "Textiles y módulos de descanso",
    short:
      "Camas, colchones, cortinas, tapicerías y ropa de cama: lo que el huésped toca cada noche.",
    points: ["Camas y colchones", "Cortinas y estores", "Tapicerías"],
  },
  {
    slug: "solarium-y-exteriores",
    title: "Solárium y exteriores",
    short:
      "Tumbonas, camas balinesas y mobiliario de terraza preparados para el sol, la sal y muchas temporadas.",
    points: ["Tumbonas", "Camas balinesas", "Terrazas"],
  },
  {
    slug: "restauracion",
    title: "Restauración y hostelería",
    short:
      "Mobiliario y equipamiento para restaurantes, bares y buffets, del comedor principal a la terraza.",
    points: ["Restaurantes", "Bares", "Buffets"],
  },
];

const SOLUTIONS_MENU: MenuLink[] = SOLUTIONS.map((s) => ({
  label: s.title,
  to: "/servicios-ffe",
  hash: s.slug,
}));

type MenuItem = { label: string; to: string; children?: MenuLink[] };

export const MENU: MenuItem[] = [
  {
    label: "Soluciones",
    to: "/servicios-ffe",
    children: SOLUTIONS_MENU,
  },
  { label: "Proyectos", to: "/proyectos" },
  {
    label: "Nosotros",
    to: "/sobre-efilogic",
    children: [
      { label: "Sobre Efilogic", to: "/sobre-efilogic" },
      { label: "Cómo trabajamos", to: "/sobre-efilogic", hash: "como-trabajamos" },
      { label: "Recursos", to: "/recursos" },
    ],
  },
  { label: "Contacto", to: "/contacto" },
];

export const SEARCH_PAGES = [
  ...NAV.map((n) => ({ label: n.label, to: n.to as string })),
  { label: "Contacto", to: "/contacto" },
];

/** Etiquetas del selector de idioma (iguales en los dos idiomas). */
export const LANG_NAMES = { es: "Español", en: "English" } as const;

// Datos de contacto de la sede (pie de página).
export const SEDE = {
  phone: "928 26 62 01",
  phoneHref: "tel:+34928266201",
  email: "efilogic@efilogic.com",
  address: ["C. Nicolás Estévanez 53, Local Izquierdo", "35007 Las Palmas de Gran Canaria"],
};

// Sede en China (pie de página).
export const SEDE_CHINA = {
  address: [
    "Xin Yue Hao Ting 127, Shafu Avenue, 1.ª planta",
    "Longjiang, Shunde (Foshan), Guangdong, China",
  ],
};

// Datos legales del titular de la web.
export const LEGAL_ENTITY = {
  name: "Efilogic S.L.",
  nif: "B35719772",
  address: "C. Nicolás Estévanez 53, Local Izquierdo, 35007 Las Palmas de Gran Canaria, España",
};

export const LEGAL_LINKS = [
  { label: "Aviso legal", to: "/aviso-legal" },
  { label: "Política de privacidad", to: "/politica-de-privacidad" },
  { label: "Política de cookies", to: "/politica-de-cookies" },
];

export type LegalSection = { title: string; paragraphs: string[] };

const TITULAR = `${LEGAL_ENTITY.name}, con NIF ${LEGAL_ENTITY.nif} y domicilio en ${LEGAL_ENTITY.address}. Teléfono ${SEDE.phone}, email ${SEDE.email}.`;

export const LEGAL_PAGES: Record<
  "aviso-legal" | "politica-de-privacidad" | "politica-de-cookies",
  { title: string; description: string; updated: string; sections: LegalSection[] }
> = {
  "aviso-legal": {
    title: "Aviso legal",
    description:
      "Información legal sobre el titular y las condiciones de uso de la web de Efilogic.",
    updated: "2026-11-22",
    sections: [
      {
        title: "Titular de la web",
        paragraphs: [
          `En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), el titular de efilogic.com es ${TITULAR}`,
        ],
      },
      {
        title: "Condiciones de uso",
        paragraphs: [
          "El acceso a esta web es libre y gratuito. Quien la utiliza se compromete a hacerlo de forma lícita y a no dañar su funcionamiento ni el de los sistemas que la alojan.",
          "La información publicada describe los servicios de Efilogic con carácter informativo. No constituye una oferta vinculante; cada proyecto se rige por su propuesta y contrato.",
        ],
      },
      {
        title: "Propiedad intelectual e industrial",
        paragraphs: [
          "Los textos, el diseño, el logotipo y el resto de contenidos de esta web pertenecen a Efilogic o se usan con autorización de sus titulares. No se pueden reproducir, distribuir ni transformar sin permiso expreso.",
          "Las marcas hoteleras que aparecen en la web pertenecen a sus respectivos titulares y se citan solo para identificar proyectos en los que Efilogic ha participado.",
        ],
      },
      {
        title: "Responsabilidad",
        paragraphs: [
          "Efilogic cuida que la información sea correcta y esté actualizada, pero no responde de errores puntuales ni de las interrupciones del servicio por causas técnicas ajenas a su control.",
          "Los enlaces a webs de terceros, como las redes sociales, se ofrecen por comodidad. Efilogic no controla ni responde de su contenido.",
        ],
      },
      {
        title: "Legislación aplicable",
        paragraphs: [
          "Esta web se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales de Las Palmas de Gran Canaria, salvo que la ley disponga otro fuero.",
        ],
      },
    ],
  },
  "politica-de-privacidad": {
    title: "Política de privacidad",
    description: "Cómo trata Efilogic los datos personales que envías a través de su web.",
    updated: "2026-11-22",
    sections: [
      {
        title: "Responsable del tratamiento",
        paragraphs: [TITULAR],
      },
      {
        title: "Qué datos tratamos",
        paragraphs: [
          "Solo los que nos envías en el formulario de contacto: nombre, email profesional, empresa o estudio, perfil profesional y la descripción de tu proyecto.",
          "Para proteger el formulario frente a envíos abusivos guardamos durante una hora una huella cifrada de tu dirección IP, que no permite identificarte.",
        ],
      },
      {
        title: "Para qué los usamos",
        paragraphs: [
          "Para responder a tu solicitud y, si lo pides, preparar una propuesta para tu proyecto. No los usamos para enviarte publicidad ni elaboramos perfiles con ellos.",
        ],
      },
      {
        title: "Base legal",
        paragraphs: [
          "Tu consentimiento al enviar el formulario y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b del Reglamento General de Protección de Datos).",
        ],
      },
      {
        title: "Cuánto tiempo los conservamos",
        paragraphs: [
          "Mientras dure la conversación sobre tu proyecto y, después, el tiempo necesario para atender posibles responsabilidades legales. Si no llega a haber relación comercial, los eliminamos en un plazo máximo de 12 meses.",
        ],
      },
      {
        title: "Con quién los compartimos",
        paragraphs: [
          "No cedemos tus datos a terceros. Para que la web funcione intervienen dos proveedores que actúan como encargados del tratamiento: Dinahosting (alojamiento de la web, en España) y Resend (envío del email con tu solicitud). Resend puede tratar datos fuera del Espacio Económico Europeo con las garantías previstas en el RGPD, como las cláusulas contractuales tipo de la Comisión Europea.",
        ],
      },
      {
        title: "Tus derechos",
        paragraphs: [
          `Puedes pedir acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad de tus datos, y retirar tu consentimiento, escribiendo a ${SEDE.email}.`,
          "Si consideras que no hemos atendido bien tu petición, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).",
        ],
      },
    ],
  },
  "politica-de-cookies": {
    title: "Política de cookies",
    description: "Uso de cookies en la web de Efilogic.",
    updated: "2026-11-22",
    sections: [
      {
        title: "Esta web no usa cookies",
        paragraphs: [
          "La web de Efilogic no instala cookies propias ni de terceros: no usa analítica, publicidad, vídeos incrustados ni botones de redes sociales que rastreen tu visita. Por eso no te mostramos un aviso para aceptarlas.",
          "Las tipografías e imágenes se sirven desde nuestro propio servidor, sin contactar con servicios externos.",
        ],
      },
      {
        title: "Enlaces a otras webs",
        paragraphs: [
          "Si sigues un enlace a Instagram, LinkedIn u otra web, esa web puede instalar sus propias cookies según su política, que te recomendamos consultar.",
        ],
      },
      {
        title: "Cambios",
        paragraphs: [
          "Si en el futuro incorporamos alguna herramienta que use cookies, actualizaremos esta política y te pediremos el consentimiento cuando sea necesario.",
        ],
      },
    ],
  },
};

// Sustituir "#" por las URLs reales de cada red.
export const SOCIALS = [
  { key: "whatsapp", label: "WhatsApp", href: "https://wa.me/34928266201" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/efilogiccontract/" },
  { key: "linkedin", label: "LinkedIn", href: "#" },
] as const;

export const SERVICES_INTRO = {
  eyebrow: "Gestión integral FF&E",
  title: "Nuestras soluciones",
  lead: "Mobiliario, baños, iluminación, textiles, exteriores y restauración: todo el equipamiento de tu hotel, bajo un único interlocutor.",
};

export const PROCESS_INTRO = {
  title: "De la fábrica a tu última habitación",
  lead: "Producción, logística y montaje bajo un mismo método, sin intermediarios.",
};

export const PROCESS = [
  {
    title: "Estudio y especificación",
    anchor: "estudio-previo",
    text: "Fichas técnicas detalladas para cada pieza, antes de fabricar.",
  },
  {
    title: "Prototipado y fabricación",
    anchor: "prototipado",
    text: "Validamos cada prototipo antes de pasar a producción en serie.",
  },
  {
    title: "Control de calidad",
    anchor: "control-calidad",
    text: "Pruebas y certificación en fábrica, antes del tránsito.",
  },
  {
    title: "Logística y consolidación",
    anchor: "logistica",
    text: "Trazabilidad total con WMS y RFID, al ritmo de la obra.",
  },
  {
    title: "Instalación y montaje",
    anchor: "instalacion",
    text: "Montaje y supervisión en el hotel hasta la entrega final.",
  },
];

export type CaseStudy = {
  slug: string;
  name: string;
  location: string;
  /** Año de apertura o renovación (opcional). */
  year?: string;
  type: string;
  /** Estado del proyecto, p. ej. "Terminado" o "En curso". */
  status?: string;
  summary: string;
  /** Relato del proyecto en párrafos: de dónde partía, qué se hizo y cómo quedó. */
  story: string[];
  figures: { value: string; label: string }[];
  /**
   * Texto alternativo de las fotos de galeria/, por nombre de archivo sin
   * extensión. Si falta, se usa el propio nombre (sin tildes).
   */
  photoAlts?: Record<string, string>;
};

/** "Ubicación · año" del proyecto, omitiendo lo que no se conozca. */
export function projectMeta(c: Pick<CaseStudy, "location" | "year">) {
  return [c.location, c.year].filter(Boolean).join(" · ");
}

export const PROJECTS: CaseStudy[] = [
  {
    slug: "melia-trinidad-peninsula",
    name: "Meliá Trinidad Península",
    location: "Sancti Spíritus, Cuba",
    type: "Hotel 5*",
    status: "Terminado",
    summary:
      "Un 5 estrellas frente al Caribe, con la sierra del Escambray al fondo: habitaciones, restaurantes, bares, espacios para eventos y zonas de bienestar con mobiliario e interiorismo de Efilogic.",
    story: [
      "Frente al Caribe, con la sierra del Escambray al fondo, el Meliá Trinidad Península recibe a familias, parejas, bodas y viajeros de negocios. Todos tenían que sentirse en casa en un 5 estrellas que no renuncia a la elegancia.",
      "El proyecto empezó en las habitaciones, con un mobiliario elegido pieza a pieza, y fue ganando el resto del hotel: restaurantes, bares, espacios de celebración y zonas de bienestar. Por eso la intención que nace en la habitación es la misma que llega al restaurante abierto al mar.",
    ],
    figures: [
      { value: "5*", label: "frente al mar Caribe" },
      {
        value: "5",
        label: "tipos de espacio equipados: habitaciones, restauración, bares, eventos y bienestar",
      },
    ],
    photoAlts: {
      "01-restaurante-mediterraneo-con-paredes-de-ondas":
        "restaurante mediterráneo con paredes en relieve de ondas",
      "04-restaurante-japones": "restaurante japonés con mesas corridas de madera",
      "05-lobby-bar-con-celosia": "lobby bar con celosía geométrica y sofás capitoné",
      "06-comedor-privado-biblioteca": "comedor privado rodeado de librerías",
      "07-camas-balinesas-en-la-playa": "camas balinesas frente al mar",
      "08-celosia-de-laton-del-restaurante": "celosía de latón que separa el restaurante",
    },
  },
  {
    slug: "sercotel-canteras",
    name: "Sercotel Canteras",
    location: "Las Palmas de Gran Canaria",
    year: "2023",
    type: "Hotel 4*",
    status: "Terminado",
    summary:
      "Renovación integral de 125 habitaciones y suites en primera línea de la playa de Las Canteras, a pocos pasos del Auditorio Alfredo Kraus.",
    story: [
      "Pocos hoteles tienen la playa de Las Canteras al otro lado de la ventana. Renovar sus 125 habitaciones y suites pedía un lenguaje contemporáneo sin romper esa relación con el mar.",
      "La respuesta salió de la propia costa: grises y azules de piedra y mármol, cabeceros curvos de madera con la luz integrada y celosías que filtran la luz del Atlántico en el restaurante. Desde su reapertura en 2023, la mayoría de las habitaciones miran directamente al océano.",
    ],
    figures: [
      { value: "125", label: "habitaciones y suites" },
      { value: "4*", label: "en primera línea de playa" },
      { value: "2023", label: "año de renovación" },
    ],
    photoAlts: {
      "05-rincon-de-lectura-junto-a-la-ventana": "rincón de lectura junto a la ventana",
      "06-habitacion-con-panel-de-madera": "habitación con panel de madera en arco",
      "07-espejo-redondo-y-sofa-cama": "espejo redondo que refleja el sofá cama",
    },
  },
  {
    slug: "valentin-somni",
    name: "Valentin Somni",
    location: "Paguera, Mallorca",
    type: "Hotel 4* solo adultos",
    summary:
      "Un 4 estrellas solo para adultos en Paguera, al suroeste de Mallorca, pensado para bajar el ritmo entre pinos, jardín y piscina.",
    story: [
      "En Paguera, entre pinos y jardín, el Valentin Somni está pensado para que quien llega baje el ritmo. Al ser solo para adultos, cada espacio tenía que sostener esa calma.",
      "Una paleta de arena y lino, materiales naturales y piezas de líneas sencillas recorren el interior y salen a la piscina sin cambiar de tono. De la suite a la tumbona, el hotel transmite la misma serenidad.",
    ],
    figures: [
      { value: "4*", label: "solo adultos, en el suroeste de Mallorca" },
      { value: "+16", label: "años: un hotel pensado para el descanso" },
    ],
    photoAlts: {
      "01-piscina-en-la-azotea": "piscina de la azotea con tarima de madera y camas de sol",
      "02-camas-balinesas-con-vistas-a-la-sierra": "camas balinesas con vistas a la sierra",
      "03-tumbonas-bajo-las-buganvillas": "tumbonas junto a la piscina, bajo las buganvillas",
      "04-piscina-y-fachada-con-arcos": "piscina frente a la fachada blanca con arcos",
      "05-lobby-con-sofa-curvo": "lobby con sofá curvo y estanterías de metal",
      "06-lobby-con-patio-de-olivo": "lobby con butacas alrededor de un patio con olivo",
      "07-espejo-redondo-y-celosia": "espejo redondo sobre panel de listones de madera",
      "08-butacas-frente-a-recepcion": "butacas frente al mostrador de recepción",
      "09-columnas-con-apliques-lineales": "columnas con apliques lineales y butacas tapizadas",
      "10-restaurante-con-botellero-de-pared":
        "restaurante con botellero de pared de suelo a techo",
      "11-zona-de-estar-con-sofas-de-madera": "zona de estar con sofás de madera y sillas de enea",
      "12-lobby-con-iluminacion-indirecta": "lobby con iluminación indirecta en techos y columnas",
      "13-habitacion-con-lamparas-de-fibra":
        "habitación con lámparas de fibra y ventilador de techo",
    },
  },
  {
    slug: "valentin-grand-park",
    name: "Valentin Grand Park",
    location: "Paguera, Mallorca",
    type: "Complejo vacacional familiar",
    summary:
      "Un complejo para familias en Paguera, rodeado de jardines y a pocos minutos a pie de las playas y el bulevar.",
    story: [
      "En el Valentin Grand Park las vacaciones se viven en familia y al aire libre. Un complejo así se usa a fondo cada día, y cada pieza tenía que resistirlo sin perder calidez.",
      "Elegimos mobiliario resistente y fácil de mantener, con fibras naturales y tonos claros, y resolvimos dentro y fuera con el mismo criterio. Así, la habitación, el jardín y la piscina forman un mismo paisaje.",
    ],
    figures: [
      { value: "Familias", label: "un complejo pensado para todas las edades" },
      { value: "Paguera", label: "a pocos minutos a pie de la playa y el bulevar" },
    ],
    photoAlts: {
      "01-lavabo-con-azulejo-tropical":
        "lavabo abierto a la habitación, con azulejo de hojas tropicales",
      "02-lavabo-y-armario-abierto": "lavabo de cerámica y armario abierto de madera y metal",
      "03-terraza-con-vistas-a-la-piscina": "terraza de la habitación con vistas a la piscina",
      "04-habitacion-con-salida-a-la-terraza": "habitación con salida a la terraza",
      "05-terraza-entre-palmeras": "terraza con listones de madera entre palmeras",
      "06-ducha-junto-al-dormitorio": "ducha con grifería de cobre junto al dormitorio",
      "07-lamparas-sobre-techo-de-listones": "lámparas colgantes bajo un techo de listones",
    },
  },
  {
    slug: "arguineguin-park",
    name: "Arguineguín Park",
    location: "Mogán, Gran Canaria",
    type: "Complejo turístico",
    status: "Terminado",
    summary:
      "263 viviendas vacacionales en 14 edificios, a diez minutos a pie de la playa de Arguineguín, equipadas por completo: del colchón a la luminaria y del salón a la terraza.",
    story: [
      "263 viviendas vacacionales en 14 edificios, todas con terraza y cocina, y un plazo muy ajustado. El reto era amueblarlas de una vez y que cada una se sintiera una casa.",
      "Junto a la propiedad y la decoradora, combinamos catálogo con mobiliario fabricado en exclusiva, y más de 10 proveedores de 3 países trabajaron en un único flujo. Más de 12.000 artículos quedaron instalados vivienda a vivienda, a tiempo para los primeros huéspedes.",
    ],
    figures: [
      { value: "263", label: "viviendas en 14 edificios" },
      { value: "+12.000", label: "artículos suministrados e instalados" },
      { value: "+10", label: "proveedores de 3 países en un único flujo" },
    ],
    photoAlts: {
      "01-salon-con-cocina-abierta": "salón con cocina abierta",
      "02-salon-con-terraza": "salón con salida a la terraza",
      "04-pasillo-con-azulejo-hidraulico": "pasillo con azulejo hidráulico",
    },
  },
  {
    slug: "hd-lobos-natura",
    name: "HD Lobos Natura",
    location: "Corralejo, Fuerteventura",
    type: "Resort 4*",
    summary:
      "Un resort vacacional de 4 estrellas en Corralejo, al norte de Fuerteventura, con la isla de Lobos en el horizonte. Efilogic se encargó de su iluminación interior y exterior.",
    story: [
      "En el norte de Fuerteventura, con la isla de Lobos en el horizonte, la luz cambia el resort a lo largo del día. En el HD Lobos Natura, Efilogic se encargó de la iluminación interior y exterior.",
      "Dentro, una luz cálida acompaña la madera del lobby, las fibras naturales y los tonos arena de salones, baños y restaurante. Fuera, la iluminación se pensó para el clima de costa: sol, viento y salitre, temporada tras temporada.",
    ],
    figures: [
      { value: "4*", label: "resort vacacional en Corralejo, Fuerteventura" },
      { value: "Iluminación", label: "interior y exterior" },
    ],
    photoAlts: {
      "01-salon-con-sofa-azul": "salón con sofá azul de terciopelo y lámpara de pie de fibra",
      "02-bano-con-azulejo-rosado": "baño con ducha de azulejo rosado y espejo de forma orgánica",
      "03-buffet-con-lamparas-de-cuerda":
        "buffet con lámparas colgantes de cuerda y bombilla vista",
      "04-tumbona-doble-junto-a-la-piscina": "tumbona doble junto a la piscina",
      "05-tumbona-doble-entre-palmeras": "tumbona doble frente a la piscina, entre palmeras",
    },
  },
  {
    slug: "melia-turquesa-hicacos",
    name: "Meliá Turquesa Hicacos",
    location: "Varadero, Cuba",
    type: "Hotel 4* todo incluido",
    summary:
      "Un 4 estrellas todo incluido en primera línea de la playa de Varadero, en la península de Hicacos. Su habitación se montó completa en fábrica antes de producir la serie.",
    story: [
      "En la península de Hicacos, con acceso directo a la playa de Varadero, el Meliá Turquesa Hicacos recibe a viajeros europeos y canadienses que vienen a por sol y mar.",
      "Antes de fabricar la serie, la habitación se levantó completa en fábrica: cama con cabecero y balda corrida, mesillas de madera maciza, armario abierto de madera y acero, y separador de listones con escritorio. Cada pieza se revisó a escala real, junto a las demás, antes de viajar a Cuba.",
    ],
    figures: [
      { value: "4*", label: "todo incluido, en primera línea de playa" },
      { value: "Varadero", label: "península de Hicacos, Cuba" },
    ],
    photoAlts: {
      "01-mesilla-de-madera-maciza-y-lampara":
        "mesilla de madera maciza con lámpara de lectura junto a la cama",
      "04-separador-de-listones-con-escritorio": "separador de listones de madera con escritorio",
      "05-cama-con-cabecero-y-balda-corrida": "cama con cabecero de madera y balda corrida",
    },
  },
  {
    slug: "pierre-vacances-puerto-de-la-luz",
    name: "Pierre & Vacances Puerto de La Luz",
    location: "Las Palmas de Gran Canaria",
    type: "Hotel 3*",
    summary:
      "Un hotel urbano de 3 estrellas en La Isleta, frente al Puerto de La Luz y a pocos minutos de la playa de Las Canteras. Un proyecto llave en mano de Efilogic.",
    story: [
      "Frente al Puerto de La Luz y de Las Nieves, el hotel vive al ritmo de los barcos: pasajeros de crucero, tripulaciones y viajeros de negocios, a un paseo de la playa de Las Canteras.",
      "Efilogic lo equipó llave en mano: habitaciones con cabecero tapizado, paneles de listones y luz cálida integrada; baños en negro mate con espejos retroiluminados; escritorios y terrazas abiertas al puerto. Un solo interlocutor para todo el equipamiento, de la especificación al montaje.",
    ],
    figures: [
      { value: "3*", label: "hotel urbano frente al Puerto de La Luz" },
      { value: "Llave en mano", label: "equipamiento completo, de la especificación al montaje" },
    ],
    photoAlts: {
      "01-habitacion-con-paneles-de-listones":
        "habitación con cabecero tapizado, paneles de listones y vistas al puerto",
      "02-bano-negro-con-espejo-retroiluminado":
        "baño en negro mate con espejo redondo retroiluminado",
      "03-escritorio-con-espejo-redondo":
        "escritorio negro con espejo redondo y lámpara de lectura",
      "04-habitacion-con-techo-geometrico-y-lampara-de-aro":
        "habitación con techo geométrico, lámpara de aro dorado y zona de trabajo",
      "05-cabecero-con-paneles-negros-y-apliques":
        "cama con paneles negros de listones, techo geométrico y apliques de globo",
    },
  },
];

// Proyectos apartados hasta tener fotos reales: no se publican (ni ficha, ni
// menú, ni listado, ni sitemap). Para reactivar uno, añade sus fotos en
// src/assets/images/proyectos/<slug>/ y mueve su ficha a PROJECTS.
// HD Sensarena tiene además datos por confirmar (habitaciones, semanas, sustituciones).
export const PROJECTS_PENDIENTES: CaseStudy[] = [
  {
    slug: "melia-habana",
    name: "Meliá Habana",
    location: "La Habana, Cuba",
    type: "Hotel 5*",
    summary:
      "Un 5 estrellas de Meliá en Miramar, el barrio empresarial de La Habana: 397 habitaciones pensadas para el viaje de negocios, los congresos y el lujo corporativo.",
    story: [
      "En Miramar, el barrio de negocios de La Habana, el Meliá Habana recibe en sus 397 habitaciones a directivos, congresistas y viajeros que esperan el mismo nivel en la reunión de la mañana que en la cena.",
      "Restaurantes, piscina, centro de negocios y salas de eventos: cada espacio tiene su uso, pero todos transmiten la misma solvencia.",
    ],
    figures: [
      { value: "5*", label: "en Miramar, La Habana" },
      { value: "397", label: "habitaciones" },
      { value: "MICE", label: "congresos, eventos y lujo corporativo" },
    ],
  },
  {
    slug: "hd-sensarena",
    name: "HD Sensarena",
    location: "Gran Canaria",
    year: "2025",
    type: "Resort 5*",
    summary:
      "Renovación integral de 214 habitaciones y zonas comunes con piezas bespoke de cuatro países.",
    story: [
      "Renovar 214 habitaciones en once semanas de cierre, con piezas de autor de cuatro fabricantes en tres continentes, deja poco margen.",
      "El plan se construyó desde la fecha de reapertura, con una consolidación por planta y el inventario controlado habitación a habitación. El hotel reabrió en fecha, sin una sola sustitución de diseño.",
    ],
    figures: [
      { value: "214", label: "habitaciones" },
      { value: "11", label: "semanas" },
      { value: "0", label: "sustituciones de diseño" },
    ],
  },
  {
    slug: "beatriz-costa-teguise",
    name: "Beatriz Costa Teguise & Spa",
    location: "Costa Teguise, Lanzarote",
    type: "Hotel 4* con spa",
    summary:
      "Un 4 estrellas con spa de Beatriz Hotels en Costa Teguise, uno de los enclaves turísticos más consolidados de Lanzarote.",
    story: [
      "En Costa Teguise, el Beatriz Costa Teguise & Spa recibe a familias, parejas y grupos que llegan para reuniones y eventos.",
      "Perfiles tan distintos piden espacios que cambien de ritmo sin perder coherencia: de la piscina familiar al silencio del spa.",
    ],
    figures: [
      { value: "4*", label: "con spa, en Costa Teguise" },
      { value: "Spa", label: "vacaciones premium, reuniones y eventos" },
    ],
  },
  {
    slug: "hl-rondo",
    name: "HL Rondo",
    location: "Playa del Inglés, Gran Canaria",
    type: "Hotel 3*",
    summary:
      "Un 3 estrellas de HL Hotels en pleno Playa del Inglés, el corazón turístico del sur de Gran Canaria.",
    story: [
      "En pleno Playa del Inglés, el HL Rondo es la base del viajero europeo que busca sol y comodidad en el sur de Gran Canaria.",
      "Con tanta rotación, el equipamiento tiene que aguantar temporada tras temporada y seguir viéndose cuidado.",
    ],
    figures: [{ value: "3*", label: "en el corazón turístico del sur de Gran Canaria" }],
  },
  {
    slug: "hd-parque-cristobal",
    name: "HD Parque Cristóbal Gran Canaria",
    location: "Playa del Inglés, Gran Canaria",
    type: "Hotel 4*",
    summary:
      "Un 4 estrellas de HD Hotels en Playa del Inglés pensado para familias, con amplias zonas comunes, piscinas y animación.",
    story: [
      "El HD Parque Cristóbal es un hotel familiar: amplias zonas comunes, piscinas y un ambiente para que niños y adultos disfruten a la vez.",
      "Aquí el mobiliario se usa de la mañana a la noche, y tiene que resistir ese ritmo sin perder la calidez que hace que una familia quiera repetir.",
    ],
    figures: [
      { value: "4*", label: "en Playa del Inglés" },
      { value: "Familias", label: "zonas comunes, piscinas y animación" },
    ],
  },
  {
    slug: "don-gregory-by-dunas",
    name: "Don Gregory by Dunas",
    location: "San Agustín, Gran Canaria",
    type: "Hotel 4* solo adultos",
    summary:
      "Un 4 estrellas solo para adultos de Dunas Hotels & Resorts en San Agustín, uno de los más valorados del grupo.",
    story: [
      "En San Agustín, el Don Gregory by Dunas es un hotel solo para adultos que se apoya en la calma y en el detalle.",
      "El diseño se percibe en lo pequeño: un tejido, una luz, la forma de una butaca junto a la piscina.",
    ],
    figures: [{ value: "4*", label: "solo adultos, en San Agustín" }],
  },
  {
    slug: "suites-villas-by-dunas",
    name: "Suites & Villas by Dunas",
    location: "Maspalomas, Gran Canaria",
    type: "Suites y villas",
    summary:
      "Suites y villas de Dunas en Sonnenland, Maspalomas: un producto distinto dentro del grupo, con más privacidad y más espacio por unidad.",
    story: [
      "En Sonnenland, Maspalomas, Suites & Villas by Dunas ofrece más privacidad y más espacio que una habitación de hotel.",
      "Equipar cada villa se parece más a amueblar una casa: salón, dormitorio y exterior resueltos como un conjunto.",
    ],
    figures: [{ value: "Villas", label: "más privacidad y más espacio por unidad" }],
  },
  {
    slug: "mirador-maspalomas-by-dunas",
    name: "Mirador Maspalomas by Dunas",
    location: "Maspalomas, Gran Canaria",
    type: "Hotel 4*",
    summary:
      "Un 4 estrellas de Dunas Hotels con vistas a las dunas de Maspalomas, un clásico vacacional del sur de Gran Canaria.",
    story: [
      "Con las dunas de Maspalomas a la vista, el Mirador Maspalomas by Dunas es un clásico del sur de Gran Canaria.",
      "Su valor está en el paisaje, y el interior lo acompaña con espacios luminosos pensados para el clima de costa.",
    ],
    figures: [{ value: "4*", label: "con vistas a las dunas de Maspalomas" }],
  },
];

export type Resource = {
  slug: string;
  kind: string;
  title: string;
  excerpt: string;
  date: string;
  body: string[];
};

export const RESOURCES: Resource[] = [
  {
    slug: "guia-ffe-hotelero",
    kind: "Guía",
    title: "Guía FF&E hotelero: qué incluye y cómo se gestiona",
    excerpt: "Definición, alcance y fases de un proyecto FF&E para hoteles, explicado paso a paso.",
    date: "2026-09-15",
    body: [
      "FF&E (Furniture, Fixtures & Equipment) agrupa todo el equipamiento móvil de un hotel: mobiliario, iluminación decorativa, textiles, accesorios y equipamiento de habitaciones y zonas comunes. Se diferencia del OS&E (Operating Supplies & Equipment), que incluye menaje y suministros operativos.",
      "Un proyecto FF&E se desarrolla en seis fases: briefing, compra, fabricación, consolidación, entrega e instalación. La clave no está en cada fase por separado, sino en que un único responsable las integre sin pérdida de información ni de diseño.",
      "Para la propiedad, el valor de un partner FF&E se mide en tres variables: fidelidad al diseño aprobado, control del presupuesto y cumplimiento de la fecha de apertura.",
    ],
  },
  {
    slug: "calendario-ffe-aperturas",
    kind: "Calendario",
    title: "Calendario FF&E para aperturas hoteleras",
    excerpt:
      "Cuándo empezar cada fase para llegar a tu apertura con todas las habitaciones listas.",
    date: "2026-07-02",
    body: [
      "El calendario FF&E de una apertura se construye hacia atrás. Tu apertura tiene fecha; nuestro plan empieza en ella.",
      "Como referencia, un hotel de 150 a 250 habitaciones con piezas bespoke necesita entre 9 y 12 meses: 2 meses de especificación y compra, 4 a 6 de fabricación con habitación modelo, 1 a 2 de consolidación y aduana, y 4 a 8 semanas de instalación.",
      "La habitación modelo es el hito que más protege el cronograma: aprobarla a tiempo evita correcciones en serie durante la fabricación.",
    ],
  },
  {
    slug: "embalaje-a-medida-piezas-singulares",
    kind: "Artículo técnico",
    title: "Embalaje a medida para piezas singulares",
    excerpt:
      "Cómo protegemos acabados delicados y piezas de autor desde la fábrica hasta la habitación.",
    date: "2026-04-20",
    body: [
      "Una pieza singular —un cabecero tapizado a mano, una lámpara de vidrio soplado, una mesa de piedra natural— exige un embalaje diseñado para ella. El embalaje genérico es la primera causa de daños evitables en proyectos contract.",
      "Medimos cada pieza, definimos puntos de apoyo y materiales de protección según el acabado, y etiquetamos por planta y habitación para que el desembalaje ocurra donde la pieza va a vivir.",
      "La precisión es invisible cuando todo sale bien.",
    ],
  },
];

export const FAQ = [
  {
    q: "¿Qué es FF&E en un proyecto hotelero?",
    a: "FF&E (Furniture, Fixtures & Equipment) es el mobiliario, la iluminación decorativa, los textiles y el equipamiento móvil que convierten una obra terminada en un hotel listo para abrir.",
  },
  {
    q: "¿En qué se diferencia Efilogic de un proveedor de mobiliario?",
    a: "No vendemos un catálogo. Actuamos como director de orquesta FF&E: integramos compra, fabricación, consolidación, aduana, entrega e instalación bajo un único responsable, con la especificación del estudio como referencia.",
  },
  {
    q: "¿Trabajáis con piezas diseñadas por el estudio de interiorismo?",
    a: "Sí. La mayoría de nuestros proyectos combinan piezas bespoke y referencias de catálogo. Validamos prototipos con el estudio antes de fabricar en serie.",
  },
  {
    q: "¿Con cuánta antelación conviene empezar?",
    a: "Para una apertura con piezas bespoke, entre 9 y 12 meses antes de la fecha prevista. Si el plazo es menor, lo analizamos contigo y definimos un plan realista desde el primer briefing.",
  },
];

// Cadenas y grupos hoteleros con los que Efilogic ha trabajado.
// Para añadir una marca más, sigue las instrucciones de
// src/assets/logos/README.md y añádela aquí con el mismo slug que el archivo.
// Solo se listan marcas con logo real subido: si no hay logo, no aparecen.
export const TRUSTED_BRANDS: { slug: string; name: string; suffix?: string }[] = [
  { slug: "valentin", name: "Valentin", suffix: "Hotels & Resorts" },
  { slug: "radisson", name: "Radisson" },
  { slug: "melia", name: "Meliá", suffix: "Hotels & Resorts" },
  { slug: "dunas", name: "Dunas", suffix: "Hotels & Resorts" },
  { slug: "hd-hotels", name: "HD", suffix: "hotels" },
  { slug: "lopesan", name: "Lopesan", suffix: "Hotels & Resorts" },
];

export const PERFILES = [
  { value: "arquitectura", label: "Arquitectura / Interiorismo" },
  { value: "compras", label: "Compras" },
  { value: "pm", label: "Project management / Expansión" },
  { value: "propiedad", label: "Propiedad / Cadena hotelera" },
  { value: "otro", label: "Otro" },
];

// --- Textos de la página Nosotros ---------------------------------------------
export const ABOUT = {
  title: "Nosotros",
  imageAlt: "Restaurante de hotel terminado con luz natural",
  heading: "Así trabajamos contigo",
  paragraphs: [
    "Desde 2002 operamos en cuatro continentes con control directo en cada fase, sin intermediarios entre el origen y la obra. Nacimos dominando la cadena de suministro global y evolucionamos hacia el equipamiento Contract y Hospitality.",
    "Sabemos dónde fabricar cada pieza, cómo moverla y quién la instala. No dependemos de terceros para garantizarlo. Por eso podemos comprometer fechas, proteger presupuestos y entregar exactamente lo que el proyecto necesita, sin versiones aproximadas ni sorpresas en obra.",
    "Nuestra filosofía es simple: crear a medida y hacer realidad la visión de tu proyecto.",
  ],
  howWeWorkTag: "Cómo trabajamos",
  /** Ancla de la sección Cómo trabajamos (el menú enlaza a ella). */
  howWeWorkAnchor: "como-trabajamos",
};

// --- Títulos y descripciones para Google (SEO) ---------------------------------
export const PAGE_META = {
  home: {
    title: `Efilogic · ${TAGLINE}`,
    description: `${TAGLINE}. ${HERO_SUBTITLE.replace("\n", " ")} ${ENTITY}`,
  },
  solutions: {
    title: "Soluciones · FF&E y equipamiento hotelero a medida | Efilogic",
    crumb: "Soluciones",
    serviceType: "FF&E hotelero",
  },
  projects: {
    title: "Proyectos · Hoteles equipados por Efilogic",
    description:
      "Proyectos de FF&E para aperturas y renovaciones hoteleras: cómo se equipó cada hotel, del primer plano a la llegada del primer huésped.",
    crumb: "Proyectos",
    projectTitle: (name: string) => `${name} · Caso FF&E | Efilogic`,
    notFound: "Proyecto no disponible | Efilogic",
  },
  about: {
    title: "Nosotros · Efilogic, partner FF&E en Las Palmas de Gran Canaria",
    crumb: "Sobre Efilogic",
  },
  resources: {
    title: "Recursos FF&E hotelero · Guías y calendario | Efilogic",
    description:
      "Guías, calendario FF&E para aperturas y artículos técnicos sobre equipamiento contract e instalación de mobiliario hotelero.",
    crumb: "Recursos",
    notFound: "Recurso no disponible | Efilogic",
  },
  contact: {
    title: "Contacto · Proyectos FF&E hoteleros | Efilogic",
    description:
      "Cuéntanos tu proyecto y tu fecha de apertura. Efilogic, partner FF&E con sede en Las Palmas de Gran Canaria.",
    crumb: "Contacto",
  },
  notFound: "Página no encontrada · Efilogic",
};

// --- Textos de la interfaz (botones, etiquetas, formularios…) -------------------
export const UI = {
  // Cabecera
  skipToContent: "Saltar al contenido",
  homeLabel: "Efilogic, inicio",
  mainNav: "Principal",
  mobileNav: "Menú móvil",
  openMenu: "Abrir menú",
  closeMenu: "Cerrar menú",
  search: "Buscar",
  searchLabel: "Buscar en Efilogic",
  searchPlaceholder: "Soluciones, proyectos, recursos…",
  noResults: "Sin resultados.",
  language: "Idioma: español",
  // Pie
  footerNav: "Pie de página",
  hqGranCanaria: "Sede Gran Canaria",
  hqChina: "Sede China",
  phonePrefix: "T.",
  contactImageAlt: "Lobby del Valentin Somni con iluminación indirecta en techos y columnas",
  socials: "Redes sociales",
  legalInfo: "Información legal",
  copyright: "© 2027 Efilogic. Todos los derechos reservados.",
  // Portada
  aboutLink: "Sobre nosotros",
  solutionsTitle: "Nuestras soluciones",
  projectsTitle: "Proyectos",
  allProjects: "Ver todos los proyectos",
  viewProject: "Ver este proyecto",
  carousel: "carrusel",
  slide: "diapositiva",
  slideOf: (i: number, n: number) => `${i} de ${n}`,
  prevProject: "Proyecto anterior",
  nextProject: "Proyecto siguiente",
  projectAlt: (name: string, location: string) => `Proyecto ${name} en ${location}`,
  trustedTitle: "La confianza de líderes del sector",
  contactTag: "Contacto",
  contactTitle: "Cuéntanos tu proyecto",
  country: "España",
  // Formulario
  form: {
    name: "Nombre",
    email: "Email profesional",
    company: "Empresa / estudio",
    profile: "Perfil",
    profilePlaceholder: "Selecciona",
    description: "Descripción del proyecto",
    descriptionPlaceholder: "Tipo de proyecto, ubicación, alcance y fecha prevista",
    privacyBefore: "He leído y acepto la",
    privacyLink: "política de privacidad",
    honeypot: "No rellenar",
    sending: "Enviando…",
    sendError: "No hemos podido enviar tu solicitud. Inténtalo de nuevo en unos minutos.",
    sentEyebrow: "Solicitud recibida",
    sentTitle: "Gracias. Tu proyecto ya está en buenas manos.",
    sentText:
      "Te responderemos personalmente en un plazo de dos días laborables para conocer tu visión y tu fecha de apertura.",
    errors: {
      nombre: "Indica tu nombre.",
      email: "Indica un email profesional válido.",
      empresa: "Indica tu empresa o estudio.",
      perfil: "Selecciona tu perfil.",
      descripcion: "Cuéntanos algo más sobre tu proyecto.",
      privacidad: "Debes aceptar la política de privacidad.",
    },
  },
  // Páginas interiores
  faqTitle: "Preguntas frecuentes",
  solutionAlt: (title: string) => `${title} en un hotel terminado`,
  phaseAlt: (title: string) => `Fase de ${title.toLowerCase()} en un proyecto FF&E hotelero`,
  phase: (n: number) => `Fase ${n}: `,
  projectCardAlt: (name: string, location: string) => `Interior terminado de ${name}, ${location}`,
  projectHeroAlt: (name: string, location: string) => `Vista general de ${name}, ${location}`,
  gallery: "Galería",
  galleryLabels: {
    habitacion: "Habitación",
    detalle: "Detalle de materiales",
    zonaComun: "Zona común",
    restaurante: "Restaurante",
  },
  photoOf: (label: string, name: string) => `${label} de ${name}`,
  moreProjects: "Más proyectos",
  resourcesTitle: "Conocimiento para tu próxima apertura",
  resourceAlt: (title: string) => `Imagen editorial: ${title}`,
  read: "Leer",
  moreResources: "Más recursos",
  imagePlaceholder: "Imagen de proyecto · sustituir",
  lastUpdated: "Última actualización:",
  dateLocale: "es-ES",
  notFound: {
    eyebrow: "Error 404",
    title: "Esta página no existe",
    text: "Puede que se haya movido. Vuelve al inicio para seguir explorando.",
    back: "Volver al inicio",
  },
};
