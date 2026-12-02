// Datos del autor y fundador. Se usan en /nosotros/, en el bloque del home,
// en la firma de los artículos del blog y en los datos estructurados (Person).
// Fuente: CV de José Antonio Herrera Quintero (diciembre 2026).
import { SITE, type Lang } from '../i18n';

export const autor = {
  name: 'Antonio Herrera',
  displayName: 'Ing. Antonio Herrera',
  legalName: 'José Antonio Herrera Quintero',
  photo: '/assets/equipo/antonio-herrera.webp',
  photoJpg: '/assets/equipo/antonio-herrera.jpg',
  avatar: '/assets/equipo/antonio-herrera-avatar.webp',
  // Perfiles públicos: agrega aquí LinkedIn cuando lo tengas listo.
  sameAs: ['https://github.com/AntonioHerrera1994'],
  certUrl: '',
};

export const autorText = {
  es: {
    role: 'Fundador de VikingDev · Ingeniero en Sistemas Computacionales',
    short:
      'Fundador de VikingDev, agencia de desarrollo web y GoHighLevel en Tijuana desde 2020. Ingeniero en Sistemas Computacionales, certificado en Google Ads.',
    homeLabel: 'Quiénes somos',
    homeTitle: 'Una agencia de Tijuana que construye, no solo diseña',
    homeText:
      'Desde 2020 desarrollamos sitios web con SEO y sistemas de venta con GoHighLevel para negocios de Tijuana y Estados Unidos. Trabajamos en alianza con Snitch Agency en Tijuana y Define Creative Studio en California, y hablas directo con quien construye tu proyecto.',
    homeCta: 'Conoce a VikingDev',
    authorLabel: 'Escrito por',
    authorMore: 'Más sobre VikingDev',
    about: {
      title: 'Nosotros | VikingDev: web, SEO y GoHighLevel en Tijuana',
      description:
        'VikingDev, agencia de Tijuana desde 2020: desarrollo web, SEO y GoHighLevel, en alianza con Snitch Agency (Tijuana) y Define Creative Studio (California).',
      label: 'Nosotros',
      h1: 'VikingDev: desarrollo web, SEO y GoHighLevel en Tijuana desde 2020',
      intro:
        'Somos una agencia de Tijuana experta en desarrollo web, SEO y GoHighLevel. Construimos el sitio, lo posicionamos en Google y en las respuestas de IA, y lo conectamos con la publicidad y el CRM para que cada prospecto se pueda medir y atender a tiempo.',
      stats: [
        { value: '2020', label: 'año en que empezamos' },
        { value: '36+', label: 'proyectos publicados' },
        { value: '2', label: 'agencias aliadas' },
      ],
      storyTitle: 'Cómo empezamos',
      story: [
        'VikingDev nació en 2020 en Tijuana con una idea simple: que los negocios de la ciudad tuvieran sitios tan rápidos y bien hechos como los de cualquier empresa grande, sin pagar de más ni depender de plantillas.',
        'Con los años sumamos publicidad en Google y Meta, automatización y CRM, porque un buen sitio no basta si nadie da seguimiento a los prospectos. Hoy trabajamos con clínicas, inmobiliarias, industria, logística y servicios en México y Estados Unidos.',
      ],
      expertiseTitle: 'En qué somos fuertes',
      expertise: [
        {
          name: 'GoHighLevel en español',
          text: 'Implementamos y administramos HighLevel de punta a punta: pipelines, WhatsApp, automatizaciones de seguimiento, agenda, reseñas y reportes. Es nuestra especialidad y lo que más pide un negocio que ya recibe prospectos y los pierde.',
        },
        {
          name: 'Desarrollo web y SEO',
          text: 'Sitios en Astro, React y WordPress que cargan rápido y convierten, con SEO técnico y local desde el primer día: estructura, datos estructurados, perfil de Google Business y contenido para aparecer en Google y en las respuestas de IA. También plataformas a la medida, como marketplaces y subastas en línea.',
        },
      ],
      alliesTitle: 'Nuestras alianzas',
      alliesIntro: 'Para proyectos completos trabajamos con dos agencias aliadas. Ellas ponen la estrategia y la creatividad; nosotros, la tecnología.',
      allies: [
        { name: 'Snitch Agency', place: 'Tijuana', url: 'https://snitchagency.com/', logo: '/assets/aliados/snitch-agency.webp', text: 'Estrategia de marca, contenido y redes sociales.' },
        { name: 'Define Creative Studio', place: 'California', url: 'https://define-studio.mx/', logo: '/assets/aliados/define-creative-studio.webp', text: 'Branding, diseño y fotografía de producto para marcas en México y Estados Unidos.' },
      ],
      localTitle: 'Cómo impulsamos a los negocios de Tijuana',
      local: [
        'Atención directa, en español y en inglés, sin intermediarios ni call centers.',
        'Sitios y campañas pensados para el mercado local y para clientes de San Diego y el resto de Estados Unidos.',
        'Cada formulario, llamada y mensaje de WhatsApp termina en el CRM, para saber qué funciona y qué no.',
        'Diagnóstico gratis antes de cotizar: te decimos qué arreglar primero, aunque no nos contrates.',
      ],
      founderTitle: 'Quién dirige VikingDev',
      founderText:
        'Antonio Herrera es ingeniero en Sistemas Computacionales por el Instituto Tecnológico de Tijuana y tiene certificación de Google Ads. Fundó VikingDev y participa en cada proyecto.',
      projectsMore: 'Ver el portafolio',
      ctaTitle: '¿Quieres que revisemos tu proyecto?',
      ctaText: 'Te damos un diagnóstico gratis de tu sitio, tus anuncios o tu CRM, con recomendaciones concretas.',
      ctaBtn: 'Pedir diagnóstico gratis',
    },
  },
  en: {
    role: 'Founder of VikingDev · Computer Systems Engineer',
    short:
      'Founder of VikingDev, a web development and GoHighLevel agency in Tijuana since 2020. Computer Systems Engineer, Google Ads certified.',
    homeLabel: 'Who we are',
    homeTitle: 'A Tijuana agency that builds, not just designs',
    homeText:
      'Since 2020 we have built SEO-ready websites and GoHighLevel sales systems for businesses in Tijuana and the United States. We partner with Snitch Agency in Tijuana and Define Creative Studio in California, and you talk directly with the people who build your project.',
    homeCta: 'Meet VikingDev',
    authorLabel: 'Written by',
    authorMore: 'More about VikingDev',
    about: {
      title: 'About us | VikingDev: web, SEO and GoHighLevel in Tijuana',
      description:
        'VikingDev, a Tijuana agency since 2020: web development, SEO and GoHighLevel, partnering with Snitch Agency (Tijuana) and Define Creative Studio (California).',
      label: 'About us',
      h1: 'VikingDev: web development, SEO and GoHighLevel in Tijuana since 2020',
      intro:
        'We are a Tijuana agency specialized in web development, SEO and GoHighLevel. We build your website, help it rank on Google and in AI answers, and connect it to your ads and CRM so every lead can be measured and followed up on time.',
      stats: [
        { value: '2020', label: 'the year we started' },
        { value: '36+', label: 'projects launched' },
        { value: '2', label: 'partner agencies' },
      ],
      storyTitle: 'How we started',
      story: [
        'VikingDev was born in Tijuana in 2020 with a simple idea: local businesses deserve websites as fast and well built as any large company, without overpaying or relying on templates.',
        'Over the years we added Google and Meta advertising, automation and CRM, because a good website is not enough if nobody follows up on leads. Today we work with clinics, real estate, manufacturing, logistics and service businesses in Mexico and the United States.',
      ],
      expertiseTitle: 'What we do best',
      expertise: [
        {
          name: 'GoHighLevel in Spanish and English',
          text: 'We implement and manage HighLevel end to end: pipelines, WhatsApp, follow-up automations, scheduling, reviews and reporting. It is our specialty and what businesses that already get leads, but lose them, need most.',
        },
        {
          name: 'Web development and SEO',
          text: 'Websites in Astro, React and WordPress that load fast and convert, with technical and local SEO from day one: site structure, structured data, Google Business Profile and content to show up on Google and in AI answers. Also custom platforms such as marketplaces and online auctions.',
        },
      ],
      alliesTitle: 'Our partners',
      alliesIntro: 'For full projects we work with two partner agencies. They bring strategy and creativity; we bring the technology.',
      allies: [
        { name: 'Snitch Agency', place: 'Tijuana', url: 'https://snitchagency.com/', logo: '/assets/aliados/snitch-agency.webp', text: 'Brand strategy, content and social media.' },
        { name: 'Define Creative Studio', place: 'California', url: 'https://define-studio.mx/', logo: '/assets/aliados/define-creative-studio.webp', text: 'Branding, design and product photography for brands in Mexico and the U.S.' },
      ],
      localTitle: 'How we help Tijuana businesses grow',
      local: [
        'Direct service in Spanish and English, with no middlemen or call centers.',
        'Websites and campaigns built for the local market and for customers in San Diego and the rest of the U.S.',
        'Every form, call and WhatsApp message lands in the CRM, so you know what works and what does not.',
        'A free diagnosis before any quote: we tell you what to fix first, even if you do not hire us.',
      ],
      founderTitle: 'Who leads VikingDev',
      founderText:
        'Antonio Herrera is a Computer Systems Engineer from the Instituto Tecnológico de Tijuana and is Google Ads certified. He founded VikingDev and is involved in every project.',
      projectsMore: 'See our portfolio',
      ctaTitle: 'Want us to review your project?',
      ctaText: 'We will give you a free diagnosis of your website, ads or CRM, with concrete recommendations.',
      ctaBtn: 'Get a free diagnosis',
    },
  },
} satisfies Record<Lang, unknown>;

/** Datos estructurados Person del autor (para /nosotros/ y la firma de artículos). */
export function personSchema(lang: Lang, aboutPath: string) {
  const t = autorText[lang];
  return {
    '@type': 'Person',
    '@id': `${SITE}/nosotros/#antonio-herrera`,
    name: autor.name,
    alternateName: autor.legalName,
    honorificPrefix: 'Ing.',
    jobTitle: lang === 'en' ? 'Founder and Web Developer' : 'Fundador y desarrollador web',
    description: t.short,
    image: `${SITE}${autor.photoJpg}`,
    url: `${SITE}${aboutPath}`,
    worksFor: { '@type': 'Organization', name: 'VikingDev', url: `${SITE}/` },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Instituto Tecnológico de Tijuana' },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: 'Google Ads Search Certification',
      credentialCategory: 'certification',
      recognizedBy: { '@type': 'Organization', name: 'Google' },
    },
    knowsAbout: ['Desarrollo web', 'GoHighLevel', 'CRM', 'Astro', 'React', 'SEO', 'Google Ads', 'Meta Ads'],
    address: { '@type': 'PostalAddress', addressLocality: 'Tijuana', addressRegion: 'Baja California', addressCountry: 'MX' },
    sameAs: autor.sameAs,
  };
}
