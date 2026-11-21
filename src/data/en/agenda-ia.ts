// src/data/en/agenda-ia.ts
// English content for /en/ai-scheduling-agent/. Same exports and shape as
// src/data/agenda-ia.ts.
//
// CodiceAgents is a Spanish-language platform: the agent understands
// instructions in Spanish and voice dictation uses es-MX. That's why the
// simulator, the hero chat and the example commands stay in Spanish here,
// and the page explains it.
import { iaDemo as iaDemoEs, iaHero as iaHeroEs, iaPlanes as iaPlanesEs } from '../agenda-ia';
import type { IaIcon } from '../agenda-ia';
export type { IaIcon };

export const iaMeta = {
  title: 'AI Scheduling Agent for Businesses in Tijuana | VikingDev',
  description:
    'Book appointments, take payments and check your finances by chatting with an AI agent in Spanish. For barbershops, salons and spas. From $899 MXN a month, VAT included.',
  url: 'https://vikingdevtj.com/en/ai-scheduling-agent/',
  image: 'https://vikingdevtj.com/og-image.jpg',
};

export const iaLinks = {
  web: '/en/web-design-tijuana/',
  ads: '/en/google-meta-ads-tijuana/',
};

export const iaHero = {
  kicker: 'AI Scheduling · Powered by CodiceAgents',
  h1Main: 'An AI scheduling agent for your business:',
  h1Accent: 'organize your day just by asking',
  intro:
    'The booking app you run by chatting: an AI assistant for businesses that books appointments, records payments, keeps your finances and keeps your clients up to date. You write to it in Spanish, like you would to a person, and it gets it done. We set it up for your business in Tijuana.',
  chips: ['From $899 MXN a month, VAT included', '7-day free trial', 'Works with WhatsApp Business'],
  // La conversación decorativa se queda en español (el idioma del agente)
  chat: iaHeroEs.chat,
};

export const iaSubnav = [
  { id: 'demo', label: 'Try it' },
  { id: 'problema', label: 'Before & after' },
  { id: 'agentes', label: 'What it does' },
  { id: 'giros', label: 'Who it’s for' },
  { id: 'planes', label: 'Plans' },
  { id: 'proceso', label: 'Getting started' },
  { id: 'faq', label: 'FAQ' },
];

// Simulador: mismos datos y acciones (en español); solo cambia el encabezado
export const iaDemo = {
  ...iaDemoEs,
  label: 'Try it',
  h2: 'See how your AI assistant works',
  intro:
    'This is a sample barbershop. The agent works in Spanish, so the demo is in Spanish: pick one of the example instructions, type it or dictate it with the microphone, and watch the agent update the calendar and finances instantly.',
  note: 'Simulation with sample data. In your real account, the agent works with your calendar, your services and your clients.',
  voice: {
    ...iaDemoEs.voice,
    privacy: 'Voice dictation is processed by your browser and only turns on when you tap the microphone.',
  },
};

export const iaAntesDespues = {
  label: 'The problem',
  h2: 'If your business lives between WhatsApp, a notebook and screenshots, this is for you',
  intro: 'Running a small business shouldn’t feel like having two jobs.',
  antes: [
    'Appointments scattered across WhatsApp, calls and a notebook',
    'Deposits and balances you forget to collect',
    'Clients who don’t show up because nobody reminded them',
    'Daily totals done by hand at closing time',
    'Software you never finished setting up',
  ],
  despues: [
    'One calendar you manage by chatting with it',
    'Every deposit, payment and balance recorded on the spot',
    'Automatic WhatsApp reminders',
    'Your numbers for the day, just by asking',
    'Hours, team and services set up in minutes',
  ],
};

export const iaAgentes = {
  label: 'What it does',
  h2: 'Four AI agents working for you',
  intro: 'Each agent specializes in one part of your business. You just tell it what you need. (Example commands are in Spanish, the language the agent understands.)',
  items: [
    {
      icon: 'calendar' as IaIcon,
      title: 'Appointment booking and payment tracking',
      text: 'Create, cancel and reschedule appointments; record deposits, payments and tips; mark no-shows and see which balances are still pending.',
      command: 'Agéndale a Laura mañana a las 5, dejó $100',
    },
    {
      icon: 'chart' as IaIcon,
      title: 'Small-business finances, without Excel',
      text: 'A summary of your day, week or month, payments by method and your most profitable services.',
      command: '¿Cuánto vendí esta semana?',
    },
    {
      icon: 'users' as IaIcon,
      title: 'Clients always up to date',
      text: 'Every client’s history, last visit and updated contact details, without spreadsheets.',
      command: '¿Cuándo vino Carlos por última vez?',
    },
    {
      icon: 'settings' as IaIcon,
      title: 'Set up in minutes',
      text: 'Hours, staff, services, prices and durations configured through a conversation.',
      command: 'Abro los sábados de 9 a 3',
    },
    {
      icon: 'whatsapp' as IaIcon,
      title: 'WhatsApp appointment reminders',
      text: 'Works alongside your WhatsApp Business: messages and reminders included depending on your plan.',
      command: 'Recuérdale su cita a Pedro',
    },
  ],
};

export const iaGiros = {
  label: 'Who it’s for',
  h2: 'Scheduling for barbershops, salons, spas and private practices',
  intro: 'Built for entrepreneurs and small businesses that work by appointment.',
  tabs: [
    {
      id: 'barberias',
      tab: 'Barbershops',
      title: 'Scheduling for barbershops',
      text: 'Keep track of each barber’s appointments, the day’s payments and tips without putting down the scissors.',
      bullets: [
        'Calendar per barber',
        'Cash and card payments tracked separately',
        'Tips recorded on the spot',
        'Reminders to reduce no-shows',
      ],
    },
    {
      id: 'esteticas',
      tab: 'Beauty salons',
      title: 'Scheduling for beauty salons',
      text: 'Services with different durations, deposits and regular clients, all in one place.',
      bullets: [
        'Services with their own duration and price',
        'Deposits and pending balances',
        'Every client’s history',
        'Your most profitable services of the month',
      ],
    },
    {
      id: 'spas',
      tab: 'Spas',
      title: 'Scheduling for spas and wellness centers',
      text: 'Organize treatment rooms, therapists and packages without losing control of your register.',
      bullets: [
        'Calendar per therapist',
        'Package and payment tracking',
        'WhatsApp reminders',
        'Weekly income summary',
      ],
    },
    {
      id: 'consultorios',
      tab: 'Private practices',
      title: 'Scheduling for small private practices',
      text: 'For nutritionists, psychologists, physical therapists and professionals who work by appointment.',
      bullets: [
        'Appointments and rescheduling in seconds',
        'Payments and balances per patient',
        'Visit history',
        'Reminders before every session',
      ],
    },
  ],
};

export const iaPlanes = {
  label: 'Plans',
  h2: 'AI scheduling plans, VAT included',
  intro: 'Prices in Mexican pesos, no long-term contracts. Try it free for 7 days and cancel anytime.',
  plans: [
    {
      ...iaPlanesEs.plans[0],
      tag: 'For entrepreneurs',
      features: ['1 staff member', '1,000 agent interactions', '800 WhatsApp messages', '50 reminders', 'WhatsApp and email support'],
    },
    {
      ...iaPlanesEs.plans[1],
      tag: 'Recommended',
      features: ['2 staff members', '2,500 agent interactions', '1,500 WhatsApp messages', '100 reminders', 'Roles and permissions', 'Priority support'],
    },
    {
      ...iaPlanesEs.plans[2],
      name: 'Business',
      tag: 'For teams',
      features: ['6 staff members', '4,000 agent interactions', '3,000 WhatsApp messages', '250 reminders', 'Roles and permissions', 'Priority support'],
    },
  ],
  period: 'MXN a month · VAT included',
  included: [
    'Calendar with an AI agent',
    'Client history and reconciliation',
    'Finances: income, balances and payment methods',
    'Works alongside WhatsApp Business',
    '1:1 onboarding',
    'Profile in the public directory',
  ],
  vikingdev: {
    title: 'With VikingDev in Tijuana',
    items: [
      'We help you sign up and handle the initial setup',
      'We load your services, hours and team',
      'We guide you through connecting WhatsApp Business',
      'Training in person in Tijuana or online',
    ],
  },
  trialNote: '7-day trial: a card is required, with no charge upfront. Pay annually and get 2 months free.',
  ctaTrial: 'Try free for 7 days',
  ctaHelp: 'I want help setting it up',
};

export const iaProceso = {
  label: 'Getting started',
  h2: 'Set up your appointment system for your business in Tijuana',
  intro: 'We guide you from start to finish to get your AI scheduling agent ready, in person in Tijuana or online.',
  steps: [
    { title: 'Let’s talk', text: 'Tell us how you book appointments today and we choose the right plan for your business.' },
    { title: 'Free trial', text: 'You activate your 7-day trial, with no charge upfront.' },
    { title: 'Setup', text: 'We load your services, hours, team and current clients.' },
    { title: 'WhatsApp', text: 'We connect your WhatsApp Business. Meta requires verifying your number and we guide you through it.' },
    { title: 'Get to work', text: 'We show you how to ask your agent for things and you start using it with your real clients.' },
  ],
  note: 'Most businesses start with the Solo or Pro plan and switch plans as they grow.',
};

export const iaFaq = {
  title: 'Frequently asked questions about the AI scheduling agent',
  subtitle: 'Pricing, WhatsApp and how to get started.',
  faqs: [
    {
      q: 'What is an AI scheduling agent?',
      a: 'It’s a digital calendar you manage by writing to it in Spanish, like you would to an assistant. You ask it "agéndale a Laura mañana a las 5" (book Laura tomorrow at 5) or "¿cuánto vendí hoy?" (how much did I sell today?) and the AI agent makes the change or gives you the answer. Besides appointments, it tracks your payments, your finances and your clients’ history.',
    },
    {
      q: 'How can I organize my business’s appointments and reduce no-shows?',
      a: 'The most effective approach is to keep every appointment in a single booking system instead of splitting them between WhatsApp and a notebook, and to send reminders before each appointment. With the AI scheduling agent you do both: you ask the agent to book, move or cancel, and it sends WhatsApp reminders. Try it in the <a href="#demo">simulator</a>.',
    },
    {
      q: 'Do I need to be tech-savvy to use it?',
      a: 'No. That’s the whole idea: instead of learning menus and settings, you tell the agent what you need. We help you get it ready and show you how to use it.',
    },
    {
      q: 'Does it work with my WhatsApp Business?',
      a: 'Yes, it works alongside WhatsApp Business and every plan includes messages and reminders. To connect it, Meta requires verifying your number; we guide you through that process.',
    },
    {
      q: 'Does the agent understand English?',
      a: 'CodiceAgents is designed to work in Spanish: you write to the agent in Spanish and voice dictation is set up for Mexican Spanish. If you need it to work in another language, ask us before signing up.',
    },
    {
      q: 'How much does it cost?',
      a: 'There are three plans, VAT included: Solo $899, Pro $1,299 and Business $2,699 MXN a month. You can try it free for 7 days, and with annual billing you get 2 months free. Compare them under <a href="#planes">plans</a>.',
    },
    {
      q: 'Which businesses does it work best for?',
      a: 'Small businesses that work by appointment: barbershops, beauty salons, spas and independent professional practices.',
    },
    {
      q: 'Can I cancel anytime?',
      a: 'Yes. It’s a monthly subscription with no long-term contract; you can cancel at any time from your customer portal.',
    },
    {
      q: 'Where can I get a booking app in Tijuana with local support?',
      a: 'Right here. VikingDev is a CodiceAgents provider in Tijuana: we help you pick a plan, set up your calendar, connect WhatsApp and train your team. If you also want to attract more clients, we can build <a href="/en/web-design-tijuana/">your business’s website</a>.',
    },
  ],
};
