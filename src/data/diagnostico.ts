// src/data/diagnostico.ts
// Diagnóstico gratuito: la oferta de entrada que aparece en el home, en cada
// página de servicio, en el héroe y en el footer. Edita los textos aquí.

// ── Cómo se agenda ─────────────────────────────────────────────
// Si tienes un calendario de reservas (por ejemplo, un calendario de
// GoHighLevel), pega aquí su URL y todos los botones lo usarán.
// Mientras esté vacío, los botones abren WhatsApp con un mensaje ya escrito.
export const agendaUrl = '';

const WHATSAPP = '526632477816';

export function bookingHref(message: string): string {
  if (agendaUrl) return agendaUrl;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export type DiagVariant = 'general' | 'web' | 'ads' | 'crm' | 'ia';

interface DiagContent {
  label: string;
  h2: string;
  intro: string;
  checksTitle: string;
  checks: string[];
  deliverableTitle: string;
  deliverable: string;
  cta: string;
  fine: string;
  message: string;
  heroLink: string; // enlace corto bajo los botones del héroe
}

export const diagnostico: Record<'es' | 'en', Record<DiagVariant, DiagContent>> = {
  es: {
    general: {
      label: 'Diagnóstico digital gratis',
      h2: '¿No sabes por dónde empezar? Revisamos tu negocio gratis',
      intro:
        'En una videollamada de 30 minutos analizamos tu presencia digital y te decimos qué conviene mejorar primero, nos contrates o no.',
      checksTitle: 'Qué revisamos',
      checks: [
        'Tu página web: velocidad, SEO y si convierte visitas en mensajes',
        'Tus campañas de Google y Meta, si ya inviertes en anuncios',
        'Cómo das seguimiento a los prospectos que llegan por WhatsApp',
        'Si apareces cuando le preguntan a ChatGPT o a Google por tu servicio',
      ],
      deliverableTitle: 'Lo que te llevas',
      deliverable: 'Un plan de acción por escrito con las 3 prioridades para tu negocio.',
      cta: 'Agenda tu diagnóstico gratis',
      fine: 'Sin costo ni compromiso · Por videollamada o en Tijuana',
      message: 'Hola VikingDev! Me gustaría agendar el diagnóstico digital gratuito para mi negocio.',
      heroLink: '¿No sabes qué necesitas? Agenda un diagnóstico gratis',
    },
    web: {
      label: 'Auditoría web gratis',
      h2: '¿Ya tienes página? Te decimos qué le falta para vender',
      intro:
        'Revisamos tu sitio actual en 30 minutos y te entregamos un reporte con lo que conviene mejorar y lo que conviene rehacer.',
      checksTitle: 'Qué revisamos',
      checks: [
        'Velocidad y Core Web Vitals en celular',
        'SEO local: si apareces en Google cuando buscan tu servicio en Tijuana',
        'Botones de WhatsApp, formularios y llamadas a la acción',
        'Si tu sitio está listo para que lo recomienden ChatGPT y Google AI',
      ],
      deliverableTitle: 'Lo que te llevas',
      deliverable: 'Un reporte con prioridades y un estimado de inversión, aunque decidas no trabajar con nosotros.',
      cta: 'Solicita tu auditoría web gratis',
      fine: 'Sin costo ni compromiso · Respuesta en menos de 24 hrs',
      message: 'Hola VikingDev! Me gustaría solicitar la auditoría gratuita de mi página web.',
      heroLink: '¿Ya tienes página? Pide una auditoría gratis',
    },
    ads: {
      label: 'Auditoría de campañas gratis',
      h2: '¿Ya inviertes en anuncios? Revisamos tus campañas sin costo',
      intro:
        'Analizamos tus cuentas de Google Ads y Meta Ads y te mostramos dónde se está yendo tu presupuesto. Si aún no anuncias, te ayudamos a definir el presupuesto inicial.',
      checksTitle: 'Qué revisamos',
      checks: [
        'Segmentación, audiencias y palabras clave',
        'Medición de conversiones: Meta Pixel, Google Analytics y etiquetas',
        'Tus anuncios y las páginas a las que llevan',
        'Tu costo por resultado comparado con tu industria',
      ],
      deliverableTitle: 'Lo que te llevas',
      deliverable: 'Una lista de ajustes concretos que puedes aplicar tú mismo o con nosotros.',
      cta: 'Solicita tu auditoría de campañas',
      fine: 'Sin costo ni compromiso · Por videollamada',
      message: 'Hola VikingDev! Me gustaría solicitar la auditoría gratuita de mis campañas de Google y Meta Ads.',
      heroLink: '¿Ya anuncias? Pide una auditoría gratis de tus campañas',
    },
    crm: {
      label: 'Demo y diagnóstico gratis',
      h2: 'Te mostramos cuántos prospectos estás perdiendo',
      intro:
        'En 30 minutos mapeamos cómo das seguimiento hoy y te mostramos HighLevel configurado para un negocio como el tuyo.',
      checksTitle: 'Qué revisamos',
      checks: [
        'Cuánto tardas en responder a un prospecto nuevo',
        'En qué paso de tu proceso se pierden las ventas',
        'Qué tareas repetitivas se pueden automatizar',
        'Demo en vivo de HighLevel con WhatsApp y recordatorios',
      ],
      deliverableTitle: 'Lo que te llevas',
      deliverable: 'Un mapa de tu proceso de ventas con las automatizaciones que te convienen.',
      cta: 'Agenda tu demo gratis',
      fine: 'Sin costo ni compromiso · Por videollamada o en Tijuana',
      message: 'Hola VikingDev! Me gustaría agendar la demo y el diagnóstico gratuito de GoHighLevel para mi negocio.',
      heroLink: '¿Quieres verlo funcionando? Agenda una demo gratis',
    },
    ia: {
      label: 'Configuración guiada gratis',
      h2: 'Te ayudamos a probarla con tu negocio real',
      intro:
        'En una llamada de 20 minutos revisamos cómo agendas hoy y te mostramos el agente funcionando con tus servicios y tus horarios.',
      checksTitle: 'Qué revisamos',
      checks: [
        'Cómo llevas hoy tus citas y tus cobros',
        'Qué plan te conviene según tu equipo',
        'Cómo conectar tu WhatsApp Business',
        'Demo del agente con tus servicios',
      ],
      deliverableTitle: 'Lo que te llevas',
      deliverable: 'Tu prueba gratis de 7 días lista para usar con tus datos reales.',
      cta: 'Agenda tu configuración gratis',
      fine: 'Sin costo ni compromiso · Por videollamada o en Tijuana',
      message: 'Hola VikingDev! Me gustaría agendar la configuración guiada gratuita de la agenda con IA.',
      heroLink: '¿Prefieres que te guiemos? Agenda una llamada gratis',
    },
  },
  en: {
    general: {
      label: 'Free digital assessment',
      h2: 'Not sure where to start? We review your business for free',
      intro:
        'On a 30-minute video call we analyze your online presence and tell you what to improve first, whether you hire us or not.',
      checksTitle: 'What we review',
      checks: [
        'Your website: speed, SEO and whether it turns visitors into messages',
        'Your Google and Meta campaigns, if you already advertise',
        'How you follow up on the leads that reach you on WhatsApp',
        'Whether you show up when people ask ChatGPT or Google for your service',
      ],
      deliverableTitle: 'What you get',
      deliverable: 'A written action plan with the top 3 priorities for your business.',
      cta: 'Book your free assessment',
      fine: 'Free, no commitment · Video call or in person in Tijuana',
      message: 'Hi VikingDev! I would like to book the free digital assessment for my business.',
      heroLink: 'Not sure what you need? Book a free assessment',
    },
    web: {
      label: 'Free website audit',
      h2: 'Already have a website? We’ll tell you what it needs to sell',
      intro:
        'We review your current site in 30 minutes and send you a report with what is worth improving and what is worth rebuilding.',
      checksTitle: 'What we review',
      checks: [
        'Speed and Core Web Vitals on mobile',
        'Local SEO: whether you show up on Google when people search for your service',
        'WhatsApp buttons, forms and calls to action',
        'Whether your site is ready to be recommended by ChatGPT and Google AI',
      ],
      deliverableTitle: 'What you get',
      deliverable: 'A report with priorities and an investment estimate, even if you decide not to work with us.',
      cta: 'Request your free website audit',
      fine: 'Free, no commitment · Reply in under 24 hrs',
      message: 'Hi VikingDev! I would like to request the free audit of my website.',
      heroLink: 'Already have a website? Get a free audit',
    },
    ads: {
      label: 'Free campaign audit',
      h2: 'Already running ads? We’ll review your campaigns for free',
      intro:
        'We analyze your Google Ads and Meta Ads accounts and show you where your budget is going. If you don’t advertise yet, we help you set your starting budget.',
      checksTitle: 'What we review',
      checks: [
        'Targeting, audiences and keywords',
        'Conversion tracking: Meta Pixel, Google Analytics and tags',
        'Your ads and the pages they lead to',
        'Your cost per result compared with your industry',
      ],
      deliverableTitle: 'What you get',
      deliverable: 'A list of concrete fixes you can apply yourself or with us.',
      cta: 'Request your campaign audit',
      fine: 'Free, no commitment · Video call',
      message: 'Hi VikingDev! I would like to request the free audit of my Google and Meta Ads campaigns.',
      heroLink: 'Already advertising? Get a free campaign audit',
    },
    crm: {
      label: 'Free demo & assessment',
      h2: 'We’ll show you how many leads you’re losing',
      intro:
        'In 30 minutes we map how you follow up today and show you HighLevel set up for a business like yours.',
      checksTitle: 'What we review',
      checks: [
        'How long it takes you to reply to a new lead',
        'Which step of your process loses the most sales',
        'Which repetitive tasks can be automated',
        'A live HighLevel demo with WhatsApp and reminders',
      ],
      deliverableTitle: 'What you get',
      deliverable: 'A map of your sales process with the automations that make sense for you.',
      cta: 'Book your free demo',
      fine: 'Free, no commitment · Video call or in person in Tijuana',
      message: 'Hi VikingDev! I would like to book the free GoHighLevel demo and assessment for my business.',
      heroLink: 'Want to see it in action? Book a free demo',
    },
    ia: {
      label: 'Free guided setup',
      h2: 'We’ll help you try it with your real business',
      intro:
        'On a 20-minute call we review how you book appointments today and show you the agent working with your services and your hours.',
      checksTitle: 'What we review',
      checks: [
        'How you handle appointments and payments today',
        'Which plan fits your team',
        'How to connect your WhatsApp Business',
        'A demo of the agent with your services',
      ],
      deliverableTitle: 'What you get',
      deliverable: 'Your 7-day free trial ready to use with your real data.',
      cta: 'Book your free setup call',
      fine: 'Free, no commitment · Video call or in person in Tijuana',
      message: 'Hi VikingDev! I would like to book the free guided setup for the AI scheduling agent.',
      heroLink: 'Prefer a guided start? Book a free call',
    },
  },
};
