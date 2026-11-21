// src/data/en/paginas-web.ts
// English content for /en/web-design-tijuana/. Same exports and shape as
// src/data/paginas-web.ts.
import type { PwIcon, PwBridge, PwPlan } from '../paginas-web';
export type { PwIcon, PwBridge, PwPlan };

export const pwMeta = {
  title: 'Web Design in Tijuana from $6,000 MXN | VikingDev',
  description:
    'Landing pages, full websites and online stores in Tijuana, with SEO and one year of hosting. Delivered in 5 to 10 business days. Get a free quote.',
  url: 'https://vikingdevtj.com/en/web-design-tijuana/',
  image: 'https://vikingdevtj.com/og-image.jpg',
};

export const pwLinks = {
  ads: '/en/google-meta-ads-tijuana/',
  crm: '/en/gohighlevel-crm-tijuana/',
};

export const pwHero = {
  h1Main: 'Websites in Tijuana',
  h1Accent: 'designed to sell',
  intro:
    'We specialize in web design in Tijuana: landing pages, full websites and online stores with custom design, SEO included and one year of hosting. We build fast websites designed so every visit ends in a WhatsApp message, a form submission or a sale.',
  chips: ['From $6,000 MXN + VAT', 'Delivered in 5 to 10 business days', '1 year of hosting included'],
  proof: 'More than 30 projects delivered · Reply in under 24 hrs',
};

export const pwSubnav = [
  { id: 'incluye', label: 'What’s included' },
  { id: 'landing', label: 'Landing page' },
  { id: 'pagina-completa', label: 'Full website' },
  { id: 'tienda-en-linea', label: 'Online store' },
  { id: 'seo', label: 'SEO & maintenance' },
  { id: 'proceso', label: 'Process' },
  { id: 'faq', label: 'FAQ' },
];

export const pwBeneficios: { icon: PwIcon; title: string; text: string }[] = [
  {
    icon: 'target',
    title: 'Designed to turn visitors into clients',
    text: 'Every section guides the visitor toward an action: messaging you on WhatsApp, filling out a form or buying. Custom design based on your brand, not generic templates.',
  },
  {
    icon: 'bolt',
    title: 'Loads in under 2 seconds',
    text: 'Optimized for Core Web Vitals. A slow website loses visitors and Google rankings.',
  },
  {
    icon: 'search',
    title: 'On-page SEO from day one',
    text: 'Titles, headings, structure and speed ready to rank on Google.',
  },
  {
    icon: 'phone',
    title: 'Mobile first',
    text: 'Most of your clients visit you from their phone. We design for mobile first.',
  },
  {
    icon: 'chat',
    title: 'WhatsApp and forms',
    text: 'Floating WhatsApp button and strategic forms so people can reach you in one click.',
  },
  {
    icon: 'chart',
    title: 'Google Analytics and Meta Pixel',
    text: 'Measure visits and conversions from day one and get your site ready for ad campaigns.',
  },
  {
    icon: 'server',
    title: 'One year of hosting included',
    text: 'Included in every website package, with no extra payments the first year.',
  },
];

export const pwPlanes: PwPlan[] = [
  {
    id: 'landing',
    label: 'Fast launch',
    h2: 'Landing pages in Tijuana',
    lead: 'A single page focused on one specific goal: getting messages, booking appointments or capturing leads from a campaign. Quick to launch and easy to measure.',
    ideal: 'entrepreneurs, freelancers, events, product launches and advertising campaigns.',
    price: '$6,000',
    priceValue: 6000,
    period: 'MXN + VAT · one-time payment',
    delivery: '5 to 7 business days',
    features: [
      'Custom design based on your brand',
      '1 smooth-scrolling page with 3 to 6 sections',
      'Responsive design for phone, tablet and desktop',
      'Contact form and floating WhatsApp button',
      'Blog with up to 2 posts',
      'Basic on-page SEO',
      'Google Analytics built in',
      '2 rounds of revisions',
      'One year of hosting included',
    ],
    bridge: {
      before: 'Planning to run ads? We design ',
      anchor: 'landing pages for your Google and Facebook campaigns',
      after: ' that turn every click into a lead.',
      href: pwLinks.ads,
    },
    cta: 'Get a landing page quote',
  },
  {
    id: 'pagina-completa',
    label: 'Most popular',
    h2: 'A full website for your business',
    lead: 'If you want a website that gives your business a complete professional presence, this is the package: 5 to 8 navigable pages, a blog and features like calendars, galleries or a chatbot.',
    ideal: 'established companies, clinics, firms and professional services.',
    price: '$7,000',
    priceValue: 7000,
    period: 'MXN + VAT · one-time payment',
    delivery: '5 to 7 business days',
    highlight: true,
    features: [
      'Custom design based on your brand',
      '5 to 8 navigable pages',
      'Responsive design for phone, tablet and desktop',
      'Forms on every page and WhatsApp',
      'Blog with up to 4 posts',
      'Optimized technical SEO',
      'Calendars, galleries, chatbot and more',
      'Google Analytics built in',
      '3 rounds of revisions',
      'One year of hosting included',
    ],
    bridge: {
      before: 'Every form can feed straight into your sales system: ',
      anchor: 'connect your forms to a CRM',
      after: ' and follow up with every lead automatically.',
      href: pwLinks.crm,
    },
    cta: 'Get a full website quote',
  },
  {
    id: 'tienda-en-linea',
    label: 'Sell online',
    h2: 'Online stores in Tijuana',
    lead: 'A website that sells your products 24/7: shopping cart, optimized checkout, multiple payment methods and automatic invoices.',
    ideal: 'shops, product brands and entrepreneurs who want to sell online.',
    price: '$10,000',
    priceValue: 10000,
    period: 'MXN + VAT · one-time payment',
    delivery: '7 to 10 business days',
    features: [
      'Custom store design',
      '5 to 8 navigable pages',
      'Shopping cart and optimized checkout',
      'Catalog of up to 50 products',
      'Multiple payment methods',
      'Automatic PDF invoices',
      'Technical SEO and Meta Pixel built in',
      'Google Analytics built in',
      '3 rounds of revisions',
      'One year of hosting included',
    ],
    bridge: {
      before: 'Includes Meta Pixel so you can launch ',
      anchor: 'Facebook and Instagram ads for your store',
      after: ' and show your products again to people who didn’t finish checking out.',
      href: pwLinks.ads,
    },
    cta: 'Get an online store quote',
  },
];

export const pwSeo = {
  label: 'Consulting & SEO',
  h2: 'SEO in Tijuana and website maintenance',
  lead: 'A website doesn’t end on launch day. As an SEO agency in Tijuana, we work on your local SEO, improve your Google rankings and keep your site secure and up to date month after month.',
  pillars: [
    {
      title: 'Technical SEO',
      text: 'Speed, Core Web Vitals, structure and schema so Google understands and prioritizes your site.',
    },
    {
      title: 'Local SEO in Tijuana',
      text: 'We optimize your site to show up when your clients search for your service in Tijuana.',
    },
    {
      title: 'Website maintenance',
      text: 'Updates, backups, security monitoring, DNS and hosting, so you don’t have to worry.',
    },
  ],
  price: '$2,000',
  priceValue: 2000,
  period: 'MXN + VAT per month',
  features: [
    'Technical SEO audit and optimization',
    'Site updates and maintenance',
    'DNS setup and management',
    'Hosting setup and migration',
    'Security monitoring and regular backups',
    'Performance audits (Core Web Vitals)',
    'Monthly progress report',
    'Ongoing technical support',
  ],
  bridge: {
    before: 'Reviews help you rank too: turn on ',
    anchor: 'automatic Google reviews',
    after: ' and strengthen your local SEO.',
    href: pwLinks.crm,
  } as PwBridge,
  cta: 'Get an SEO plan quote',
};

export const pwProceso = {
  h2: 'How our web development in Tijuana works',
  intro: 'A clear process, with progress at every stage and no weeks of back-and-forth.',
  steps: [
    {
      title: 'Get a quote and let’s talk',
      text: 'Use the quote calculator or message us on WhatsApp. On a call or in a meeting in Tijuana we define goals, sections and content.',
    },
    {
      title: 'Custom design',
      text: 'We create the design based on your brand and refine it with you over 2 or 3 rounds of revisions, depending on your package.',
    },
    {
      title: 'Development and SEO',
      text: 'We build your website, optimize it for speed and set up SEO, Analytics, WhatsApp and forms.',
    },
    {
      title: 'Launch and support',
      text: 'We publish your site with hosting included and stay with you after launch.',
    },
  ],
  note: 'Delivered in 5 to 7 business days (online store: 7 to 10) from when we receive your content.',
};

export const pwPortafolio = {
  label: 'Portfolio',
  h2: 'Websites we have built for businesses like yours',
  intro:
    'A sample of our web design projects for service businesses, real estate, industry and e-commerce.',
  featured: ['favlash', 'altive', 'zactech', 'globalrecruiters', 'madeiras', 'gruascervantes'],
};

export const pwFaq = {
  title: 'Frequently asked questions about websites in Tijuana',
  subtitle: 'Pricing, delivery times and what each package includes.',
  faqs: [
    {
      q: 'How much does a website cost in Tijuana?',
      a: 'It depends on the type of site: a landing page costs $6,000 MXN + VAT, a full website $7,000 MXN + VAT and an online store $10,000 MXN + VAT, as a one-time payment. Every package includes custom design, on-page SEO and one year of hosting. Estimate your investment with the <a href="#cotizador">quote calculator</a>.',
    },
    {
      q: 'How long does it take to get my website ready?',
      a: 'A landing page or a full website is ready in 5 to 7 business days, and an online store in 7 to 10 business days, from when we receive your content.',
    },
    {
      q: 'What is the difference between a landing page and a full website?',
      a: 'A landing page is a single page with one specific goal, like getting messages from an ad campaign. A full website has 5 to 8 navigable sections and works better for presenting a business with several services.',
    },
    {
      q: 'Will my website show up on Google?',
      a: 'They all include on-page SEO from day one: titles, headings, speed and structure so Google can index it. Reaching the top spots for competitive searches takes time and ongoing work; that’s what our <a href="#seo">SEO consulting and maintenance</a> plan is for.',
    },
    {
      q: 'Can I update my website myself?',
      a: 'Yes, we can include a self-managed panel so you can edit text and images without technical knowledge. If you’d rather not do it yourself, the maintenance plan covers updates.',
    },
    {
      q: 'How do I receive messages from my clients?',
      a: 'Every site includes a floating WhatsApp button and contact forms. If you want automatic follow-up for every lead, you can <a href="/en/gohighlevel-crm-tijuana/">connect your forms to GoHighLevel</a>.',
    },
  ],
};
