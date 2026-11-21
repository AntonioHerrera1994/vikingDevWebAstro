// src/data/en/home.ts
// English content for the home page (/en/). Same shape as the Spanish data
// that lives inside each component.

export const enMeta = {
  title: 'Web Design & Digital Marketing in Tijuana | VikingDev',
  description:
    'Digital marketing agency in Tijuana: websites, Google and Meta Ads campaigns, and GoHighLevel CRM to automate your sales. Get a free quote.',
};

// ── Features (service cards + modal) ─────────────────────────
export const enFeatures = [
  {
    imageAlt: 'Website and online store design in Tijuana — VikingDev',
    tag: 'Development',
    title: 'Websites & Online Stores',
    tagline: 'Fast, modern websites designed to sell.',
    modalDesc:
      'We design and build websites in Tijuana from scratch, or redesign the one you already have. Every project is custom, optimized to rank on Google and built to turn visitors into real clients, from a landing page to a full online store.',
    features: [
      '100% custom design based on your brand',
      'Mobile-first responsive design (phone, tablet and desktop)',
      'Load time under 2 seconds (Core Web Vitals)',
      'Technical on-page SEO included from day one',
      'Self-managed content panel (CMS), no tech skills needed',
      'Forms, WhatsApp button and strategic CTAs',
      'Google Analytics and Meta Pixel built in',
      'Online store with cart, checkout and payment gateways',
      'Up to 3 rounds of revisions at no extra cost',
    ],
    cta: 'See website packages',
  },
  {
    imageAlt: 'Google Ads and Meta Ads campaigns for businesses in Tijuana — VikingDev',
    tag: 'Digital Advertising',
    title: 'Google Ads & Meta Ads',
    tagline: 'Ads that bring your ideal clients straight to your business.',
    modalDesc:
      'We manage advertising campaigns on Google, Facebook and Instagram with precise targeting and continuous optimization. Every peso of your budget is measured and adjusted to generate leads and sales, not just clicks.',
    features: [
      'Account setup and audit from scratch',
      'Google Ads campaigns: Search, Display, Shopping and YouTube',
      'Ads on Facebook, Instagram and Reels',
      'Targeting by location, interests and behavior',
      'Retargeting and custom audiences',
      'Creatives designed to convert',
      'A/B testing of ads and landing pages',
      'Monthly report with key metrics',
      'Monthly follow-up meeting included',
    ],
    cta: 'Request an Ads proposal',
  },
  {
    imageAlt: 'GoHighLevel CRM setup and sales automation in Tijuana — VikingDev',
    tag: 'CRM & Automation',
    title: 'GoHighLevel CRM',
    tagline: 'Leads, appointments and follow-up in one system, managed by us.',
    modalDesc:
      'We implement GoHighLevel in your business to bring leads, appointments and messages together in one place. We set up pipelines, automations and follow-up via WhatsApp, SMS and email, and our team manages it for you. The price includes the platform’s monthly subscription.',
    features: [
      'GoHighLevel subscription included',
      'Sales pipeline setup (Kanban)',
      'Automated lead and appointment follow-up',
      'Migration of your current contacts and data',
      'Sales funnels and landing pages',
      'Reputation management with automatic review requests',
      'Hands-on training for your team',
      'Priority support and ongoing adjustments',
    ],
    cta: 'Request a HighLevel demo',
  },
  {
    imageAlt: 'SEO consulting and website maintenance in Tijuana — VikingDev',
    tag: 'SEO & Support',
    title: 'SEO Consulting & Website Maintenance',
    tagline: 'Continuous improvement so your website keeps growing.',
    modalDesc:
      'We maintain and optimize your online presence month after month: SEO, site updates, DNS and hosting setup, and technical support. That way your website keeps improving, not just on launch day.',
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
    cta: 'Request a proposal',
  },
];

// ── Pricing ──────────────────────────────────────────────────
const WA = 'https://wa.link/wnb0m6';

export const enWebPlans = [
  {
    id: 'landing',
    label: 'Landing Page',
    tag: 'Fast launch',
    price: '$6,000',
    currency: 'MXN + VAT',
    period: 'one-time payment',
    desc: 'Ideal for entrepreneurs, events, product launches and Ads campaigns.',
    highlight: false,
    cta: 'I want it!',
    ctaHref: WA,
    features: [
      'Custom design based on your brand',
      '1 smooth-scrolling page, 3–6 sections',
      'Responsive design (phone, tablet, desktop)',
      'Contact form + floating WhatsApp button',
      'Blog with up to 2 posts',
      'Basic on-page SEO',
      'Google Analytics built in',
      '2 rounds of revisions',
      'One year of hosting included',
      'Delivered in 5–7 business days',
    ],
  },
  {
    id: 'completa',
    label: 'Full Website',
    tag: 'Most popular',
    price: '$7,000',
    currency: 'MXN + VAT',
    period: 'one-time payment',
    desc: 'Ideal for established companies, professional services and consultancies.',
    highlight: true,
    cta: 'I want it!',
    ctaHref: WA,
    features: [
      'Custom design based on your brand',
      '5–8 navigable pages',
      'Responsive design (phone, tablet, desktop)',
      'Forms on every page + WhatsApp',
      'Blog with up to 4 posts',
      'Optimized technical SEO',
      'Calendars, galleries, chatbot and more',
      'Google Analytics built in',
      '3 rounds of revisions',
      'One year of hosting included',
      'Delivered in 5–7 business days',
    ],
  },
  {
    id: 'ecommerce',
    label: 'Online Store',
    tag: 'Sell online',
    price: '$10,000',
    currency: 'MXN + VAT',
    period: 'one-time payment',
    desc: 'Ideal for shops, product brands and entrepreneurs who want to sell online.',
    highlight: false,
    cta: 'I want it!',
    ctaHref: WA,
    features: [
      'Custom store design',
      '5–8 navigable pages',
      'Shopping cart + optimized checkout',
      'Catalog of up to 50 products',
      'Multiple payment methods',
      'Automatic PDF invoices',
      'Technical SEO + Meta Pixel built in',
      'Google Analytics built in',
      '3 rounds of revisions',
      'One year of hosting included',
      'Delivered in 7–10 business days',
    ],
  },
  {
    id: 'consultoria',
    label: 'Consulting & Maintenance',
    tag: 'Recurring service',
    price: '$2,000',
    currency: 'MXN + VAT',
    period: '/ month',
    desc: 'Continuous improvement for your site: SEO, updates, DNS, hosting and technical support.',
    highlight: false,
    cta: 'I want it!',
    ctaHref: WA,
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
  },
];

const AD_NOTE = 'Does not include your ad spend budget.';

export const enAdsPlans = [
  {
    id: 'meta',
    label: 'Meta Ads',
    tag: 'Facebook & Instagram',
    price: '$1,500',
    currency: 'MXN + VAT',
    period: '/ month',
    desc: 'Campaign management on Facebook and Instagram.',
    highlight: false,
    cta: 'I want it!',
    ctaHref: WA,
    features: [
      'Account setup and audit',
      'Campaigns on Facebook, Instagram and Reels',
      'Targeting by location and interests',
      'Retargeting and custom audiences',
      'Creatives designed to convert',
      'Monthly report with key metrics',
      'Monthly follow-up meeting',
    ],
    note: AD_NOTE,
  },
  {
    id: 'google',
    label: 'Google Ads',
    tag: 'Search & Display',
    price: '$1,500',
    currency: 'MXN + VAT',
    period: '/ month',
    desc: 'Campaign management on the Google Search Network.',
    highlight: false,
    cta: 'I want it!',
    ctaHref: WA,
    features: [
      'Account setup and audit',
      'Search, Display, Shopping and YouTube campaigns',
      'Keyword research and targeting',
      'Continuous bid optimization',
      'Ad extensions and remarketing',
      'Monthly report with key metrics',
      'Monthly follow-up meeting',
    ],
    note: AD_NOTE,
  },
  {
    id: 'ambos',
    label: 'Meta + Google',
    tag: 'Save vs. separately',
    price: '$2,500',
    currency: 'MXN + VAT',
    period: '/ month',
    desc: 'Combined management under one unified strategy.',
    highlight: true,
    cta: 'I want it!',
    ctaHref: WA,
    features: [
      'Everything in Meta Ads and Google Ads',
      'Unified cross-platform strategy',
      'Budget allocation by channel',
      'Cross-platform retargeting',
      'One consolidated monthly report',
      'Monthly follow-up meeting',
    ],
    note: AD_NOTE,
  },
];

export const enCrmPlan = {
  price: '$2,500',
  currency: 'MXN + VAT',
  period: '/ month',
  tag: 'Automation · All-inclusive',
  desc: 'We run your GoHighLevel CRM from start to finish: pipelines, automations, lead follow-up and reporting.',
  cta: 'I want it!',
  ctaHref: WA,
  note: 'The price already includes the monthly GoHighLevel subscription, no extra costs.',
  features: [
    'HighLevel subscription included',
    'Sales pipeline setup (Kanban)',
    'Workflow automation and lead follow-up',
    'Calendar with automatic reminders',
    'Lead capture from forms and landing pages',
    'Migration of your current contacts and data',
    'Funnel and landing page templates',
    'Reputation management (automatic Google reviews)',
    'Hands-on training for your team',
    'Priority support and ongoing adjustments',
    'Monthly performance reports',
  ],
};

// ── Testimonials (translated from the original Spanish) ──────
export const enTestimonials: Record<string, { role: string; quote: string }> = {
  bajabox: {
    role: 'CEO',
    quote:
      'We have seen a significant increase in the efficiency of our processes and an improvement in customer satisfaction. The VikingDev team understands exactly what a business needs to grow online. We highly recommend them!',
  },
  ppsolutions: {
    role: 'Managing Director',
    quote:
      'The site design is modern, elegant and conveys exactly the trust we were looking for. We are very happy with the result and have received very positive feedback from our clients since launch.',
  },
  integra: {
    role: 'Director',
    quote:
      'The website is clear, concise and easy to navigate. Since we launched the new site we have noticed a considerable increase in inquiries from potential clients. VikingDev delivered every detail on time.',
  },
  zactech: {
    role: 'Sales Manager',
    quote:
      'The website has been an invaluable tool for attracting new clients and improving our corporate image. The speed, design and SEO exceeded our expectations. We keep working together.',
  },
  favlash: {
    role: 'Founder',
    quote:
      'The design is vibrant and eye-catching, the photos of our work look amazing, and the online booking system is super easy to use. VikingDev got it perfectly from the very first brief.',
  },
};

// ── FAQ ──────────────────────────────────────────────────────
export const enFaqs = [
  {
    q: 'How much does a website cost in Tijuana?',
    a: 'Our packages start at $6,000 MXN + VAT for a landing page, $7,000 MXN + VAT for a full website and $10,000 MXN + VAT for an online store. All include custom design, on-page SEO and one year of hosting. See the details on <a href="/en/web-design-tijuana/">web design in Tijuana</a> or estimate your investment with the <a href="#cotizador">quote calculator</a>.',
  },
  {
    q: 'How long does it take to get my website ready?',
    a: 'A landing page or a full website is delivered in 5 to 7 business days, and an online store in 7 to 10 business days, starting from when we receive your content.',
  },
  {
    q: 'What is GoHighLevel and how does it help my business?',
    a: 'GoHighLevel is a CRM that brings your leads, appointments and WhatsApp, SMS and email messages together in one place. We set it up and manage it for you, with automations that follow up on every lead so none slip through the cracks. The service includes the platform’s monthly subscription.',
  },
  {
    q: 'What does Google Ads and Meta Ads management include?',
    a: 'We set up your accounts, create the campaigns and ads, target your ideal client and optimize every month with a results report. Management costs $1,500 MXN per month per platform or $2,500 MXN per month for both. Your ad spend is paid separately, directly to Google or Meta.',
  },
  {
    q: 'What is the process for working with VikingDev?',
    a: `<ol>
      <li><strong>Get a quote:</strong> select the services in our <a href="#cotizador">quote calculator</a> and get an instant estimate.</li>
      <li><strong>Send us a message:</strong> your quote goes straight to our WhatsApp and we reply within 24 hours.</li>
      <li><strong>Let’s talk:</strong> we schedule a call or a meeting in Tijuana to define the exact plan, free and with no commitment.</li>
      <li><strong>We get started:</strong> we kick off the project with updates at every stage and support after launch.</li>
    </ol>`,
  },
  {
    q: 'Do you manage social media?',
    a: 'We specialize in websites, paid advertising and automation. For branding and creative content we work with our partner <a href="https://snitchagency.com" target="_blank" rel="noopener noreferrer">Snitch Agency</a>.',
  },
  {
    q: 'Do you work with businesses outside Tijuana?',
    a: 'Yes. We are based in Tijuana and work with businesses across Baja California and Mexico. Meetings can be in person in Tijuana or online.',
  },
];
