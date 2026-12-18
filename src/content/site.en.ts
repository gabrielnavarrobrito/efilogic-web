// English copy of the site. Same keys and shape as site.ts (Spanish), which is
// the reference; src/content/i18n.ts checks that nothing is missing.
//
// Not translated on purpose: project and hotel names, brand names, slugs (they
// are shared by both languages), place names, addresses, phone and email.
// Internal links ("to") stay as Spanish paths: the components turn them into
// the English URL (see src/lib/i18n.ts).
import type { CaseStudy, LegalSection, MenuLink, Resource } from "./site";
import { LEGAL_ENTITY, SEDE as SEDE_ES } from "./site";

export const TAGLINE = "Partners in Contract and Hospitality FF&E";

export const HERO_SUBTITLE =
  "Made to measure and brought to life without limits:\nthe vision and execution of your project.";

export const ENTITY =
  "Efilogic is a strategic FF&E and contract partner for hotel projects, based in Las Palmas de Gran Canaria, with more than 25 years of international experience.";

export const CTA_LABEL = "Let's talk about your project";

export const HOME_INTRO = {
  title: "More than 25 years of experience",
  paragraphs: [
    "At Efilogic, we turn the idea behind a project into reality. We adapt to the vision, the timeline and your imagination, and we equip everything from turnkey projects to individual pieces.",
  ],
};

export const SOLUTIONS = [
  {
    slug: "mobiliario-y-carpinteria",
    title: "Furniture and joinery",
    short:
      "Headboards, wardrobes, tables and bespoke joinery, made to the design studio's drawings.",
    points: ["Bespoke pieces", "Joinery", "Approved prototypes"],
  },
  {
    slug: "banos-y-equipamiento",
    title: "Bathroom fittings",
    short:
      "Washbasins, countertops, taps, mirrors and accessories chosen for the daily life of a hotel.",
    points: ["Washbasins and countertops", "Taps", "Mirrors and accessories"],
  },
  {
    slug: "iluminacion",
    title: "Technical and decorative lighting",
    short:
      "Pendants, wall lights and technical lighting that build the atmosphere the studio imagined.",
    points: ["Decorative lighting", "Wall lights", "Technical lighting"],
  },
  {
    slug: "textiles-y-descanso",
    title: "Textiles and sleep systems",
    short: "Beds, mattresses, curtains, upholstery and bed linen: what guests touch every night.",
    points: ["Beds and mattresses", "Curtains and blinds", "Upholstery"],
  },
  {
    slug: "solarium-y-exteriores",
    title: "Sun decks and outdoor areas",
    short: "Sun loungers, Bali beds and terrace furniture made for sun, salt and many seasons.",
    points: ["Sun loungers", "Bali beds", "Terraces"],
  },
  {
    slug: "restauracion",
    title: "Food and beverage",
    short:
      "Furniture and equipment for restaurants, bars and buffets, from the main dining room to the terrace.",
    points: ["Restaurants", "Bars", "Buffets"],
  },
];

const SOLUTIONS_MENU: MenuLink[] = SOLUTIONS.map((s) => ({
  label: s.title,
  to: "/servicios-ffe",
  hash: s.slug,
}));

export const MENU: { label: string; to: string; children?: MenuLink[] }[] = [
  { label: "Solutions", to: "/servicios-ffe", children: SOLUTIONS_MENU },
  { label: "Projects", to: "/proyectos" },
  {
    label: "About us",
    to: "/sobre-efilogic",
    children: [
      { label: "About Efilogic", to: "/sobre-efilogic" },
      { label: "How we work", to: "/sobre-efilogic", hash: "how-we-work" },
      { label: "Resources", to: "/recursos" },
    ],
  },
  { label: "Contact", to: "/contacto" },
];

export const SEARCH_PAGES = [
  { label: "Solutions", to: "/servicios-ffe" },
  { label: "Projects", to: "/proyectos" },
  { label: "About us", to: "/sobre-efilogic" },
  { label: "Resources", to: "/recursos" },
  { label: "Contact", to: "/contacto" },
];

export const SEDE = SEDE_ES;

export const SEDE_CHINA = {
  address: [
    "Xin Yue Hao Ting 127, Shafu Avenue, 1st Floor",
    "Longjiang, Shunde (Foshan), Guangdong, China",
  ],
};

export const LEGAL_LINKS = [
  { label: "Legal notice", to: "/aviso-legal" },
  { label: "Privacy policy", to: "/politica-de-privacidad" },
  { label: "Cookie policy", to: "/politica-de-cookies" },
];

const OWNER = `${LEGAL_ENTITY.name}, tax ID (NIF) ${LEGAL_ENTITY.nif}, registered at C. Nicolás Estévanez 53, Local Izquierdo, 35007 Las Palmas de Gran Canaria, Spain. Phone +34 ${SEDE_ES.phone}, email ${SEDE_ES.email}.`;

const SPANISH_PREVAILS =
  "This English version is provided for information. In case of discrepancy, the Spanish version prevails.";

export const LEGAL_PAGES: Record<
  "aviso-legal" | "politica-de-privacidad" | "politica-de-cookies",
  { title: string; description: string; updated: string; sections: LegalSection[] }
> = {
  "aviso-legal": {
    title: "Legal notice",
    description: "Legal information about the owner and the terms of use of the Efilogic website.",
    updated: "2026-11-22",
    sections: [
      {
        title: "Website owner",
        paragraphs: [
          `In accordance with Spanish Law 34/2002 on information society services and electronic commerce (LSSI-CE), the owner of efilogic.com is ${OWNER}`,
        ],
      },
      {
        title: "Terms of use",
        paragraphs: [
          "Access to this website is free of charge. Users agree to use it lawfully and not to harm its operation or that of the systems that host it.",
          "The information published describes Efilogic's services for information purposes only. It is not a binding offer; each project is governed by its own proposal and contract.",
        ],
      },
      {
        title: "Intellectual and industrial property",
        paragraphs: [
          "The texts, design, logo and other content of this website belong to Efilogic or are used with the authorisation of their owners. They may not be reproduced, distributed or altered without express permission.",
          "The hotel brands shown on this website belong to their respective owners and are mentioned only to identify projects in which Efilogic has taken part.",
        ],
      },
      {
        title: "Liability",
        paragraphs: [
          "Efilogic takes care to keep the information accurate and up to date, but is not liable for occasional errors or for service interruptions caused by technical issues beyond its control.",
          "Links to third-party websites, such as social networks, are provided for convenience. Efilogic does not control them and is not responsible for their content.",
        ],
      },
      {
        title: "Applicable law",
        paragraphs: [
          "This website is governed by Spanish law. For any dispute, the parties submit to the courts of Las Palmas de Gran Canaria, unless the law provides otherwise.",
          SPANISH_PREVAILS,
        ],
      },
    ],
  },
  "politica-de-privacidad": {
    title: "Privacy policy",
    description: "How Efilogic handles the personal data you send through its website.",
    updated: "2026-11-22",
    sections: [
      { title: "Data controller", paragraphs: [OWNER] },
      {
        title: "What data we process",
        paragraphs: [
          "Only the data you send us through the contact form: name, business email, company or studio, professional profile and the description of your project.",
          "To protect the form against abuse, we keep an encrypted fingerprint of your IP address for one hour. It cannot be used to identify you.",
        ],
      },
      {
        title: "What we use it for",
        paragraphs: [
          "To reply to your request and, if you ask us to, prepare a proposal for your project. We do not use it to send you advertising and we do not build profiles with it.",
        ],
      },
      {
        title: "Legal basis",
        paragraphs: [
          "Your consent when you send the form and the steps taken at your request before entering into a contract (Art. 6.1.a and 6.1.b of the General Data Protection Regulation).",
        ],
      },
      {
        title: "How long we keep it",
        paragraphs: [
          "For as long as the conversation about your project lasts and, afterwards, for the time needed to meet any legal obligations. If no business relationship follows, we delete it within 12 months at most.",
        ],
      },
      {
        title: "Who we share it with",
        paragraphs: [
          "We do not pass your data on to third parties. Two providers act as data processors so that the website can work: Dinahosting (website hosting, in Spain) and Resend (sending the email with your request). Resend may process data outside the European Economic Area with the safeguards set out in the GDPR, such as the European Commission's standard contractual clauses.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          `You can request access to, rectification, erasure, restriction and portability of your data, object to its processing and withdraw your consent by writing to ${SEDE_ES.email}.`,
          "If you feel we have not handled your request properly, you can file a complaint with the Spanish Data Protection Agency (www.aepd.es).",
          SPANISH_PREVAILS,
        ],
      },
    ],
  },
  "politica-de-cookies": {
    title: "Cookie policy",
    description: "Use of cookies on the Efilogic website.",
    updated: "2026-11-22",
    sections: [
      {
        title: "This website does not use cookies",
        paragraphs: [
          "The Efilogic website does not set its own or third-party cookies: it uses no analytics, advertising, embedded videos or social media buttons that track your visit. That is why we do not show you a banner to accept them.",
          "Fonts and images are served from our own server, without contacting external services.",
        ],
      },
      {
        title: "Links to other websites",
        paragraphs: [
          "If you follow a link to Instagram, LinkedIn or another website, that website may set its own cookies under its own policy, which we recommend you read.",
        ],
      },
      {
        title: "Changes",
        paragraphs: [
          "If we add a tool that uses cookies in the future, we will update this policy and ask for your consent where required.",
          SPANISH_PREVAILS,
        ],
      },
    ],
  },
};

export const SERVICES_INTRO = {
  eyebrow: "Integrated FF&E management",
  title: "Our solutions",
  lead: "Furniture, bathrooms, lighting, textiles, outdoor areas and F&B: everything your hotel needs, with a single point of contact.",
};

export const PROCESS_INTRO = {
  title: "From the factory to your last room",
  lead: "Production, logistics and installation under one method, with no intermediaries.",
};

export const PROCESS = [
  {
    title: "Study and specification",
    anchor: "estudio-previo",
    text: "Detailed technical sheets for every piece, before anything is made.",
  },
  {
    title: "Prototyping and manufacturing",
    anchor: "prototipado",
    text: "Every prototype is approved before series production begins.",
  },
  {
    title: "Quality control",
    anchor: "control-calidad",
    text: "Factory testing and certification, before anything ships.",
  },
  {
    title: "Logistics and consolidation",
    anchor: "logistica",
    text: "Full traceability with WMS and RFID, in step with the works.",
  },
  {
    title: "Installation",
    anchor: "instalacion",
    text: "On-site installation and supervision until final handover.",
  },
];

export const PROJECTS: CaseStudy[] = [
  {
    slug: "melia-trinidad-peninsula",
    name: "Meliá Trinidad Península",
    location: "Sancti Spíritus, Cuba",
    type: "5* hotel",
    status: "Completed",
    summary:
      "A five-star hotel facing the Caribbean, with the Escambray mountains behind it: rooms, restaurants, bars, event spaces and wellness areas furnished and fitted out by Efilogic.",
    story: [
      "Facing the Caribbean, with the Escambray mountains in the background, Meliá Trinidad Península welcomes families, couples, weddings and business travellers. All of them had to feel at home in a five-star hotel that never gives up on elegance.",
      "The project began in the rooms, with furniture chosen piece by piece, and went on to take in the rest of the hotel: restaurants, bars, celebration spaces and wellness areas. That is why the intent born in the room is the same one that reaches the restaurant open to the sea.",
    ],
    figures: [
      { value: "5*", label: "facing the Caribbean Sea" },
      {
        value: "5",
        label: "types of space fitted out: rooms, restaurants, bars, events and wellness",
      },
    ],
    photoAlts: {
      "01-restaurante-mediterraneo-con-paredes-de-ondas":
        "Mediterranean restaurant with wave-relief walls",
      "04-restaurante-japones": "Japanese restaurant with long wooden tables",
      "05-lobby-bar-con-celosia": "lobby bar with a geometric screen and chesterfield sofas",
      "06-comedor-privado-biblioteca": "private dining room lined with bookshelves",
      "07-camas-balinesas-en-la-playa": "Bali beds facing the sea",
      "08-celosia-de-laton-del-restaurante": "brass screen dividing the restaurant",
    },
  },
  {
    slug: "sercotel-canteras",
    name: "Sercotel Canteras",
    location: "Las Palmas de Gran Canaria",
    year: "2023",
    type: "4* hotel",
    status: "Completed",
    summary:
      "Full refurbishment of 125 rooms and suites on the seafront of Las Canteras beach, a short walk from the Alfredo Kraus Auditorium.",
    story: [
      "Few hotels have Las Canteras beach on the other side of the window. Refurbishing its 125 rooms and suites called for a contemporary language that would not break that bond with the sea.",
      "The answer came from the coast itself: greys and blues of stone and marble, curved wooden headboards with integrated lighting, and screens that filter the Atlantic light in the restaurant. Since reopening in 2023, most rooms look straight out to the ocean.",
    ],
    figures: [
      { value: "125", label: "rooms and suites" },
      { value: "4*", label: "on the beachfront" },
      { value: "2023", label: "year of refurbishment" },
    ],
    photoAlts: {
      "05-rincon-de-lectura-junto-a-la-ventana": "reading corner by the window",
      "06-habitacion-con-panel-de-madera": "room with an arched wooden panel",
      "07-espejo-redondo-y-sofa-cama": "round mirror reflecting the sofa bed",
    },
  },
  {
    slug: "valentin-somni",
    name: "Valentin Somni",
    location: "Paguera, Mallorca",
    type: "4* adults-only hotel",
    summary:
      "An adults-only four-star hotel in Paguera, in south-west Mallorca, designed for slowing down among pine trees, gardens and the pool.",
    story: [
      "In Paguera, among pines and gardens, Valentin Somni is designed so that guests slow down the moment they arrive. As an adults-only hotel, every space had to hold that calm.",
      "A palette of sand and linen, natural materials and simple, clean-lined pieces run through the interior and out to the pool without changing tone. From suite to sun lounger, the hotel conveys the same serenity.",
    ],
    figures: [
      { value: "4*", label: "adults only, in south-west Mallorca" },
      { value: "16+", label: "guests aged 16 and over: a hotel designed for rest" },
    ],
    photoAlts: {
      "01-piscina-en-la-azotea": "rooftop pool with timber decking and sunbeds",
      "02-camas-balinesas-con-vistas-a-la-sierra": "Bali beds with mountain views",
      "03-tumbonas-bajo-las-buganvillas": "sun loungers by the pool, under the bougainvillea",
      "04-piscina-y-fachada-con-arcos": "pool in front of the white arched façade",
      "05-lobby-con-sofa-curvo": "lobby with a curved sofa and metal shelving",
      "06-lobby-con-patio-de-olivo": "lobby with armchairs around a patio with an olive tree",
      "07-espejo-redondo-y-celosia": "round mirror on a wooden slatted panel",
      "08-butacas-frente-a-recepcion": "armchairs facing the reception desk",
      "09-columnas-con-apliques-lineales":
        "columns with linear wall lights and upholstered armchairs",
      "10-restaurante-con-botellero-de-pared": "restaurant with a floor-to-ceiling wine wall",
      "11-zona-de-estar-con-sofas-de-madera":
        "lounge with timber-framed sofas and rush-seat chairs",
      "12-lobby-con-iluminacion-indirecta": "lobby with indirect lighting on ceilings and columns",
      "13-habitacion-con-lamparas-de-fibra": "bedroom with woven pendant lights and a ceiling fan",
    },
  },
  {
    slug: "valentin-grand-park",
    name: "Valentin Grand Park",
    location: "Paguera, Mallorca",
    type: "Family holiday resort",
    summary:
      "A family resort in Paguera, surrounded by gardens and a few minutes' walk from the beaches and the promenade.",
    story: [
      "At Valentin Grand Park, holidays are about family and the outdoors. A resort like this is used hard every day, and every piece had to stand up to it without losing its warmth.",
      "We chose durable, easy-to-maintain furniture, with natural fibres and light tones, and treated indoors and outdoors with the same approach. The room, the garden and the pool form a single landscape.",
    ],
    figures: [
      { value: "Families", label: "a resort designed for all ages" },
      { value: "Paguera", label: "a few minutes' walk from the beach and the promenade" },
    ],
    photoAlts: {
      "01-lavabo-con-azulejo-tropical": "washbasin open to the room, with tropical leaf tiles",
      "02-lavabo-y-armario-abierto": "ceramic washbasin and open wardrobe in wood and metal",
      "03-terraza-con-vistas-a-la-piscina": "room terrace overlooking the pool",
      "04-habitacion-con-salida-a-la-terraza": "room opening onto the terrace",
      "05-terraza-entre-palmeras": "terrace with wooden slats among palm trees",
      "06-ducha-junto-al-dormitorio": "shower with copper fittings next to the bedroom",
      "07-lamparas-sobre-techo-de-listones": "pendant lights under a slatted ceiling",
    },
  },
  {
    slug: "arguineguin-park",
    name: "Arguineguín Park",
    location: "Mogán, Gran Canaria",
    type: "Holiday complex",
    status: "Completed",
    summary:
      "263 holiday homes in 14 buildings, a ten-minute walk from Arguineguín beach, fully fitted out: from mattress to light fitting, from living room to terrace.",
    story: [
      "263 holiday homes in 14 buildings, each with a terrace and kitchen, and a very tight deadline. The challenge was to furnish them all in one go and make every one of them feel like a home.",
      "Together with the owner and the interior designer, we combined catalogue items with exclusively made furniture, and more than 10 suppliers from 3 countries worked in a single flow. Over 12,000 items were installed home by home, in time for the first guests.",
    ],
    figures: [
      { value: "263", label: "homes in 14 buildings" },
      { value: "12,000+", label: "items supplied and installed" },
      { value: "10+", label: "suppliers from 3 countries in a single flow" },
    ],
    photoAlts: {
      "01-salon-con-cocina-abierta": "living room with open-plan kitchen",
      "02-salon-con-terraza": "living room opening onto the terrace",
      "04-pasillo-con-azulejo-hidraulico": "hallway with encaustic tiles",
    },
  },
  {
    slug: "hd-lobos-natura",
    name: "HD Lobos Natura",
    location: "Corralejo, Fuerteventura",
    type: "4* resort",
    summary:
      "A 4-star holiday resort in Corralejo, in the north of Fuerteventura, with the island of Lobos on the horizon. Efilogic delivered its interior and exterior lighting.",
    story: [
      "In the north of Fuerteventura, with the island of Lobos on the horizon, the light changes the resort throughout the day. At HD Lobos Natura, Efilogic delivered the interior and exterior lighting.",
      "Inside, warm light follows the timber of the lobby, the natural fibres and the sand tones of the lounges, bathrooms and restaurant. Outside, the lighting was designed for a coastal climate: sun, wind and salt air, season after season.",
    ],
    figures: [
      { value: "4*", label: "holiday resort in Corralejo, Fuerteventura" },
      { value: "Lighting", label: "interior and exterior" },
    ],
    photoAlts: {
      "01-salon-con-sofa-azul": "lounge with a blue velvet sofa and a woven floor lamp",
      "02-bano-con-azulejo-rosado":
        "bathroom with a pink-tiled shower and an organic-shaped mirror",
      "03-buffet-con-lamparas-de-cuerda": "buffet with rope pendant lights and exposed bulbs",
      "04-tumbona-doble-junto-a-la-piscina": "double sun lounger by the pool",
      "05-tumbona-doble-entre-palmeras": "double sun lounger facing the pool, among palm trees",
    },
  },
  {
    slug: "melia-turquesa-hicacos",
    name: "Meliá Turquesa Hicacos",
    location: "Varadero, Cuba",
    type: "4* all-inclusive hotel",
    summary:
      "A 4-star all-inclusive hotel on the beachfront in Varadero, on the Hicacos peninsula. Its guest room was built in full at the factory before series production.",
    story: [
      "On the Hicacos peninsula, with direct access to Varadero beach, the Meliá Turquesa Hicacos welcomes European and Canadian travellers who come for the sun and the sea.",
      "Before series production, the guest room was built in full at the factory: bed with headboard and full-width shelf, solid wood bedside tables, open wardrobe in timber and steel, and a slatted divider with desk. Every piece was reviewed at full scale, alongside the others, before it travelled to Cuba.",
    ],
    figures: [
      { value: "4*", label: "all-inclusive, on the beachfront" },
      { value: "Varadero", label: "Hicacos peninsula, Cuba" },
    ],
    photoAlts: {
      "01-mesilla-de-madera-maciza-y-lampara": "solid wood bedside table with a reading lamp",
      "04-separador-de-listones-con-escritorio": "slatted timber divider with a desk",
      "05-cama-con-cabecero-y-balda-corrida": "bed with a timber headboard and full-width shelf",
    },
  },
  {
    slug: "pierre-vacances-puerto-de-la-luz",
    name: "Pierre & Vacances Puerto de La Luz",
    location: "Las Palmas de Gran Canaria",
    type: "3* hotel",
    summary:
      "A 3-star city hotel in La Isleta, facing the Port of La Luz and a few minutes from Las Canteras beach. A turnkey project by Efilogic.",
    story: [
      "Facing the Port of La Luz and Las Nieves, the hotel moves to the rhythm of the ships: cruise passengers, crews and business travellers, a short walk from Las Canteras beach.",
      "Efilogic delivered it turnkey: guest rooms with upholstered headboards, slatted panels and integrated warm lighting; matt black bathrooms with backlit mirrors; desks and terraces open to the port. One point of contact for all the FF&E, from specification to installation.",
    ],
    figures: [
      { value: "3*", label: "city hotel facing the Port of La Luz" },
      { value: "Turnkey", label: "full FF&E, from specification to installation" },
    ],
    photoAlts: {
      "01-habitacion-con-paneles-de-listones":
        "guest room with an upholstered headboard, slatted panels and port views",
      "02-bano-negro-con-espejo-retroiluminado": "matt black bathroom with a round backlit mirror",
      "03-escritorio-con-espejo-redondo": "black desk with a round mirror and reading lamp",
      "04-habitacion-con-techo-geometrico-y-lampara-de-aro":
        "guest room with a geometric ceiling, gold hoop pendant and work area",
      "05-cabecero-con-paneles-negros-y-apliques":
        "bed framed by black slatted panels, a geometric ceiling and globe wall lights",
    },
  },
];

export const RESOURCES: Resource[] = [
  {
    slug: "guia-ffe-hotelero",
    kind: "Guide",
    title: "Hotel FF&E guide: what it covers and how it is managed",
    excerpt: "Definition, scope and phases of a hotel FF&E project, explained step by step.",
    date: "2026-09-15",
    body: [
      "FF&E (Furniture, Fixtures & Equipment) covers all of a hotel's loose equipment: furniture, decorative lighting, textiles, accessories and the fit-out of rooms and public areas. It differs from OS&E (Operating Supplies & Equipment), which covers tableware and operating supplies.",
      "An FF&E project runs in six phases: briefing, procurement, manufacturing, consolidation, delivery and installation. The key is not each phase on its own, but having a single party bring them together without losing information or design intent.",
      "For an owner, the value of an FF&E partner comes down to three things: fidelity to the approved design, budget control and meeting the opening date.",
    ],
  },
  {
    slug: "calendario-ffe-aperturas",
    kind: "Timeline",
    title: "FF&E timeline for hotel openings",
    excerpt: "When to start each phase so that every room is ready on opening day.",
    date: "2026-07-02",
    body: [
      "An FF&E timeline for an opening is built backwards. Your opening has a date; our plan starts there.",
      "As a guide, a hotel of 150 to 250 rooms with bespoke pieces needs 9 to 12 months: 2 months of specification and procurement, 4 to 6 months of manufacturing with a model room, 1 to 2 months of consolidation and customs, and 4 to 8 weeks of installation.",
      "The model room is the milestone that protects the schedule most: approving it on time avoids repeated corrections during manufacturing.",
    ],
  },
  {
    slug: "embalaje-a-medida-piezas-singulares",
    kind: "Technical article",
    title: "Custom packaging for one-of-a-kind pieces",
    excerpt: "How we protect delicate finishes and signature pieces from the factory to the room.",
    date: "2026-04-20",
    body: [
      "A one-of-a-kind piece, such as a hand-upholstered headboard, a blown-glass pendant or a natural stone table, needs packaging designed for it. Generic packaging is the leading cause of avoidable damage in contract projects.",
      "We measure each piece, define support points and protective materials according to the finish, and label by floor and room so that unpacking happens where the piece will live.",
      "Precision is invisible when everything goes right.",
    ],
  },
];

export const FAQ = [
  {
    q: "What is FF&E in a hotel project?",
    a: "FF&E (Furniture, Fixtures & Equipment) is the furniture, decorative lighting, textiles and loose equipment that turn a finished building into a hotel ready to open.",
  },
  {
    q: "How is Efilogic different from a furniture supplier?",
    a: "We do not sell a catalogue. We act as the conductor of your FF&E: procurement, manufacturing, consolidation, customs, delivery and installation brought together under a single party, with the design studio's specification as the reference.",
  },
  {
    q: "Do you work with pieces designed by the interior design studio?",
    a: "Yes. Most of our projects combine bespoke pieces and catalogue items. We approve prototypes with the studio before series production.",
  },
  {
    q: "How far in advance should we start?",
    a: "For an opening with bespoke pieces, 9 to 12 months before the planned date. If the timeframe is shorter, we review it with you and set a realistic plan from the first briefing.",
  },
];

export const PERFILES = [
  { value: "arquitectura", label: "Architecture / Interior design" },
  { value: "compras", label: "Procurement" },
  { value: "pm", label: "Project management / Expansion" },
  { value: "propiedad", label: "Owner / Hotel group" },
  { value: "otro", label: "Other" },
];

export const ABOUT = {
  title: "About us",
  imageAlt: "Finished hotel restaurant in natural light",
  heading: "How we work with you",
  paragraphs: [
    "Since 2002 we have worked across four continents with direct control over every phase, and no intermediaries between origin and site. We were born mastering the global supply chain and grew into Contract and Hospitality FF&E.",
    "We know where to make each piece, how to move it and who installs it. We do not rely on third parties to guarantee it. That is why we can commit to dates, protect budgets and deliver exactly what the project needs, with no approximate versions and no surprises on site.",
    "Our philosophy is simple: everything made to measure, and the vision for your project made real.",
  ],
  howWeWorkTag: "How we work",
  howWeWorkAnchor: "how-we-work",
};

export const PAGE_META = {
  home: {
    title: `Efilogic · ${TAGLINE}`,
    description: `${TAGLINE}. ${HERO_SUBTITLE.replace("\n", " ")} ${ENTITY}`,
  },
  solutions: {
    title: "Solutions · Bespoke hotel FF&E and fit-out | Efilogic",
    crumb: "Solutions",
    serviceType: "Hotel FF&E",
  },
  projects: {
    title: "Projects · Hotels fitted out by Efilogic",
    description:
      "FF&E projects for hotel openings and refurbishments: how each hotel was fitted out, from the first drawing to the first guest.",
    crumb: "Projects",
    projectTitle: (name: string) => `${name} · FF&E case study | Efilogic`,
    notFound: "Project not available | Efilogic",
  },
  about: {
    title: "About us · Efilogic, FF&E partner in Las Palmas de Gran Canaria",
    crumb: "About Efilogic",
  },
  resources: {
    title: "Hotel FF&E resources · Guides and timeline | Efilogic",
    description:
      "Guides, an FF&E timeline for openings and technical articles on contract furnishing and hotel furniture installation.",
    crumb: "Resources",
    notFound: "Resource not available | Efilogic",
  },
  contact: {
    title: "Contact · Hotel FF&E projects | Efilogic",
    description:
      "Tell us about your project and your opening date. Efilogic, FF&E partner based in Las Palmas de Gran Canaria.",
    crumb: "Contact",
  },
  notFound: "Page not found · Efilogic",
};

export const UI = {
  skipToContent: "Skip to content",
  homeLabel: "Efilogic, home",
  mainNav: "Main",
  mobileNav: "Mobile menu",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  search: "Search",
  searchLabel: "Search Efilogic",
  searchPlaceholder: "Solutions, projects, resources…",
  noResults: "No results.",
  language: "Language: English",
  footerNav: "Footer",
  hqGranCanaria: "Gran Canaria office",
  hqChina: "China office",
  phonePrefix: "T.",
  contactImageAlt: "Valentin Somni lobby with indirect lighting on ceilings and columns",
  socials: "Social media",
  legalInfo: "Legal information",
  copyright: "© 2027 Efilogic. All rights reserved.",
  aboutLink: "About us",
  solutionsTitle: "Our solutions",
  projectsTitle: "Projects",
  allProjects: "See all projects",
  viewProject: "View this project",
  carousel: "carousel",
  slide: "slide",
  slideOf: (i: number, n: number) => `${i} of ${n}`,
  prevProject: "Previous project",
  nextProject: "Next project",
  projectAlt: (name: string, location: string) => `${name} project in ${location}`,
  trustedTitle: "Trusted by industry leaders",
  contactTag: "Contact",
  contactTitle: "Tell us about your project",
  country: "Spain",
  form: {
    name: "Name",
    email: "Business email",
    company: "Company / studio",
    profile: "Profile",
    profilePlaceholder: "Select",
    description: "Project description",
    descriptionPlaceholder: "Type of project, location, scope and expected date",
    privacyBefore: "I have read and accept the",
    privacyLink: "privacy policy",
    honeypot: "Do not fill in",
    sending: "Sending…",
    sendError: "We could not send your request. Please try again in a few minutes.",
    sentEyebrow: "Request received",
    sentTitle: "Thank you. Your project is in good hands.",
    sentText:
      "We will get back to you personally within two working days to learn about your vision and your opening date.",
    errors: {
      nombre: "Please enter your name.",
      email: "Please enter a valid business email.",
      empresa: "Please enter your company or studio.",
      perfil: "Please select your profile.",
      descripcion: "Tell us a little more about your project.",
      privacidad: "You must accept the privacy policy.",
    },
  },
  faqTitle: "Frequently asked questions",
  solutionAlt: (title: string) => `${title} in a finished hotel`,
  phaseAlt: (title: string) => `${title} phase in a hotel FF&E project`,
  phase: (n: number) => `Phase ${n}: `,
  projectCardAlt: (name: string, location: string) => `Finished interior at ${name}, ${location}`,
  projectHeroAlt: (name: string, location: string) => `Overview of ${name}, ${location}`,
  gallery: "Gallery",
  galleryLabels: {
    habitacion: "Room",
    detalle: "Material detail",
    zonaComun: "Public area",
    restaurante: "Restaurant",
  },
  photoOf: (label: string, name: string) => `${label} at ${name}`,
  moreProjects: "More projects",
  resourcesTitle: "Knowledge for your next opening",
  resourceAlt: (title: string) => `Editorial image: ${title}`,
  read: "Read",
  moreResources: "More resources",
  imagePlaceholder: "Project image · replace",
  lastUpdated: "Last updated:",
  dateLocale: "en-GB",
  notFound: {
    eyebrow: "Error 404",
    title: "This page does not exist",
    text: "It may have moved. Go back to the home page to keep exploring.",
    back: "Back to home",
  },
};
