import { createListProperties } from "@/modules/properties/application/list-properties";
import { MockPropertyRepository } from "@/modules/properties/infrastructure/propertyRepository";

export type PublicRoute = {
  href: "/" | "/properties" | "/collate" | "/contact";
  label: string;
  searchLabel: string;
};

export type RoutePlaceholder = {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
};

export type ContactChannel = {
  title: string;
  value: string;
  note: string;
};

export type ContactServiceLane = {
  eyebrow: string;
  title: string;
  description: string;
  outcome: string;
};

export type ContactOffice = {
  city: string;
  scope: string;
  schedule: string;
};

export type ContactExperience = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: string[];
    primaryActionLabel: string;
    secondaryActionLabel: string;
    helperText: string;
  };
  channels: ContactChannel[];
  trust: {
    eyebrow: string;
    title: string;
    description: string;
    points: string[];
  };
  serviceLanes: ContactServiceLane[];
  leadForm: {
    title: string;
    description: string;
    primaryActionLabel: string;
    secondaryActionLabel: string;
    disclaimer: string;
  };
  offices: ContactOffice[];
  commitment: {
    eyebrow: string;
    title: string;
    description: string;
    actionLabel: string;
    helperText: string;
  };
};

export type AppServices = {
  shell: {
    publicRoutes: PublicRoute[];
    tagline: string;
    footerMessage: string;
    searchPlaceholder: string;
    searchTypePlaceholder: string;
    searchActionLabel: string;
    searchHelperText: string;
    footerColumns: Array<{
      title: string;
      items: string[];
    }>;
  };
  placeholders: {
    home: RoutePlaceholder;
    properties: RoutePlaceholder;
    contact: RoutePlaceholder;
  };
  properties: {
    listCatalog: ReturnType<typeof createListProperties>;
  };
  contact: ContactExperience;
};

const publicRoutes: PublicRoute[] = [
  { href: "/", label: "Inicio", searchLabel: "Buscar en inicio" },
  { href: "/properties", label: "Propiedades", searchLabel: "Buscar propiedades" },
  { href: "/collate", label: "Collate", searchLabel: "Comparar propiedades" },
  { href: "/contact", label: "Contacto", searchLabel: "Ir a contacto" },
];

export function createAppServices(): AppServices {
  const propertyRepository = new MockPropertyRepository();

  return {
    shell: {
      publicRoutes,
      tagline: "Encuentra oportunidades inmobiliarias, crédito y construcción en un mismo ecosistema.",
      footerMessage:
        "Marketplace visual para explorar vivienda, inversión y desarrollo en Ecuador con una visión de ecosistema.",
      searchPlaceholder: "Ciudad, sector, corredor o nombre del proyecto",
      searchTypePlaceholder: "Tipo de inmueble",
      searchActionLabel: "Buscar",
      searchHelperText:
        "Búsqueda visual únicamente: esta slice no aplica filtros reales ni redirige a resultados.",
      footerColumns: [
        {
          title: "Explorar",
          items: ["Inicio", "Propiedades", "Collate", "Contacto"],
        },
        {
          title: "Ecosistema",
          items: ["NEXUS Créditos", "IDEC Construcción", "Atlas Territorial"],
        },
        {
          title: "Cobertura",
          items: ["Quito", "Guayaquil", "Cuenca", "Manta"],
        },
      ],
    },
    placeholders: {
      home: {
        eyebrow: "Slice 1 · Foundation",
        title: "Inicio en preparación",
        description:
          "Esta ruta conserva la estructura inicial mientras se implementa la experiencia inspirada en Plusvalía para Urbaterra.",
        bullets: [
          "Navbar y footer comunes ya conectados.",
          "Tokens de marca listos para las siguientes slices.",
          "La búsqueda se mantiene visual en esta base.",
        ],
      },
      properties: {
        eyebrow: "Slice 1 · Foundation",
        title: "Catálogo en construcción",
        description:
          "La composición base de /properties está lista para recibir filtros, mock data de Ecuador y el flujo de modal.",
        bullets: [
          "Se reservaron módulos screaming-first para dominio y presentación.",
          "La composición root ya expone solo las rutas públicas aprobadas.",
          "No hay catálogo funcional todavía en esta slice.",
        ],
      },
      contact: {
        eyebrow: "Slice 1 · Foundation",
        title: "Contacto en preparación",
        description:
          "La ruta /contact queda creada como placeholder mínimo para habilitar build y futuras secciones de confianza y captura.",
        bullets: [
          "Copy de producto en español.",
          "Sin formulario final ni automatizaciones en esta slice.",
          "Lista para wiring posterior desde módulos dedicados.",
        ],
      },
    },
    properties: {
      listCatalog: createListProperties(propertyRepository),
    },
    contact: {
      hero: {
        eyebrow: "Conversa con el equipo Urbaterra",
        title: "Abramos la ruta correcta para tu compra, proyecto o estrategia comercial.",
        description:
          "La página de contacto funciona como una sala de descubrimiento: capta leads, aclara el siguiente paso y presenta a Urbaterra como puente entre inventario, crédito y construcción en Ecuador.",
        highlights: ["Atención comercial en español", "Cobertura Quito · Guayaquil · Cuenca", "NEXUS e IDEC como rutas promocionales"],
        primaryActionLabel: "Quiero que me contacten",
        secondaryActionLabel: "Agendar llamada exploratoria",
        helperText:
          "Esta captura es demostrativa para el MVP: no conecta con CRM ni automatiza envíos reales.",
      },
      channels: [
        {
          title: "WhatsApp comercial",
          value: "+593 98 400 1200",
          note: "Ideal para consultas rápidas sobre propiedades, inversión guiada o validación inicial.",
        },
        {
          title: "Correo consultivo",
          value: "hola@urbaterra.ec",
          note: "Para compartir contexto, ticket estimado, tipo de activo o necesidades de preventa.",
        },
        {
          title: "Mesa de alianzas",
          value: "partners@urbaterra.ec",
          note: "Constructoras, brokers y equipos comerciales pueden abrir conversaciones de colaboración.",
        },
      ],
      trust: {
        eyebrow: "Confianza y claridad",
        title: "Mostramos cómo se ve el acompañamiento antes de prometer una operación completa.",
        description:
          "Urbaterra presenta señales de servicio realistas para que el lead entienda quién responde, qué información conviene traer y cómo se ordena la conversación comercial.",
        points: [
          "Orientación inicial según objetivo: comprar, vender, estructurar preventa o revisar financiamiento.",
          "Contexto Ecuador: lenguaje, ciudades y referencias pensadas para el mercado local.",
          "Promesas honestas: no hay aprobaciones, simulaciones bancarias ni integraciones activas en esta slice.",
        ],
      },
      serviceLanes: [
        {
          eyebrow: "Compra y renta",
          title: "Descubrir inventario con mejor encaje",
          description:
            "Revisamos ticket, ubicación, horizonte de uso y velocidad esperada para acercarte al catálogo correcto.",
          outcome: "Salida esperada: shortlist, siguiente visita o profundización en /properties.",
        },
        {
          eyebrow: "NEXUS créditos",
          title: "Preparar la conversación financiera",
          description:
            "NEXUS aparece como una ruta promocional para precalificación y acompañamiento, sin simular aprobación real.",
          outcome: "Salida esperada: documentación sugerida y expectativas claras para el siguiente contacto.",
        },
        {
          eyebrow: "IDEC construcción",
          title: "Explorar lotes, preventa y ejecución",
          description:
            "IDEC se muestra como el brazo constructor del ecosistema para discutir visión, no para abrir un flujo operativo vivo.",
          outcome: "Salida esperada: brief inicial del proyecto y ruta comercial de seguimiento.",
        },
      ],
      leadForm: {
        title: "Déjanos contexto y te devolvemos una ruta comercial sugerida.",
        description:
          "El formulario es visual y route-owned: muestra cómo capturaríamos intención, ticket y necesidad sin activar integraciones reales en este MVP.",
        primaryActionLabel: "Enviar solicitud demostrativa",
        secondaryActionLabel: "Solicitar devolución por WhatsApp",
        disclaimer:
          "Demo de UX: los datos no se envían a CRM, correo ni sistemas externos. Sirve para representar captura de lead y priorización consultiva.",
      },
      offices: [
        {
          city: "Quito",
          scope: "Cobertura para corredor urbano, Cumbayá, Tumbaco y proyectos residenciales.",
          schedule: "Lunes a viernes · 09:00 a 18:00",
        },
        {
          city: "Guayaquil",
          scope: "Atención para Samborondón, Vía a la Costa, Daule y activos comerciales.",
          schedule: "Lunes a viernes · 09:00 a 18:00",
        },
        {
          city: "Cuenca y costa",
          scope: "Seguimiento consultivo para Cuenca, Manta y oportunidades de segunda residencia.",
          schedule: "Agenda remota coordinada",
        },
      ],
      commitment: {
        eyebrow: "Siguiente paso sugerido",
        title: "Si venís desde catálogo, crédito o construcción, la promesa es la misma: ordenar la conversación antes de venderte humo.",
        description:
          "El contacto cierra la narrativa del MVP con una propuesta clara de acompañamiento comercial, sin inventar integraciones ni módulos fuera de NEXUS e IDEC.",
        actionLabel: "Solicitar acompañamiento inicial",
        helperText:
          "CTA visual del MVP. Mantiene la intención de contacto, pero no dispara automatizaciones reales.",
      },
    },
  };
}
