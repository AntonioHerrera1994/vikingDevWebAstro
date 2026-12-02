// src/i18n/index.ts
// Idioma por URL: español en la raíz (sin prefijo) e inglés bajo /en/.
// Cada componente llama a getLang(Astro.url) y elige sus textos.

export type Lang = 'es' | 'en';

export const SITE = 'https://vikingdevtj.com';

export function getLang(url: URL): Lang {
  const p = url.pathname;
  return p === '/en' || p.startsWith('/en/') ? 'en' : 'es';
}

// Páginas que existen en ambos idiomas (slugs traducidos en inglés).
export const routes = {
  home: { es: '/', en: '/en/' },
  web: { es: '/paginas-web-tijuana/', en: '/en/web-design-tijuana/' },
  ads: { es: '/publicidad-google-meta-tijuana/', en: '/en/google-meta-ads-tijuana/' },
  crm: { es: '/crm-gohighlevel-tijuana/', en: '/en/gohighlevel-crm-tijuana/' },
  ia: { es: '/agenda-con-ia/', en: '/en/ai-scheduling-agent/' },
  blog: { es: '/blog/', en: '/en/blog/' },
  privacy: { es: '/aviso-de-privacidad/', en: '/en/privacy-notice/' },
  terms: { es: '/terminos-y-condiciones/', en: '/en/terms-and-conditions/' },
  about: { es: '/nosotros/', en: '/en/about-us/' },
} as const;

// Artículos del blog: slug en español → slug en inglés.
// Al publicar un artículo nuevo en ambos idiomas, agrégalo aquí.
export const blogSlugs: Record<string, string> = {
  'vikingdev-agencia-desarrollo-web-tijuana': 'meet-vikingdev-websites-ads-highlevel-tijuana',
  'bazar-en-linea-tijuana-el-bazar-de-angeles': 'online-bazaar-tijuana-el-bazar-de-angeles',
  'aslo-auctions-plataforma-subastas': 'aslo-auctions-online-industrial-auction-platform',
  'snitch-vikingdev-estrategia-y-desarrollo-tijuana': 'snitch-vikingdev-strategy-and-development-tijuana',
};

export type RouteKey = keyof typeof routes;

/** Ruta de una página en el idioma indicado. */
export function r(key: RouteKey, lang: Lang): string {
  return routes[key][lang];
}

function normalize(pathname: string): string {
  return pathname.replace(/\/?$/, '/');
}

/** Clave de la página actual, si existe en ambos idiomas. */
export function routeKeyOf(pathname: string): RouteKey | undefined {
  const p = normalize(pathname);
  return (Object.keys(routes) as RouteKey[]).find(
    (k) => routes[k].es === p || routes[k].en === p,
  );
}

/** Artículo del blog equivalente en el otro idioma, si existe. */
function blogAlternate(pathname: string, target: Lang): string | undefined {
  const p = normalize(pathname);
  const es = p.match(/^\/blog\/([^/]+)\/$/);
  if (es && blogSlugs[es[1]]) return target === 'es' ? p : `/en/blog/${blogSlugs[es[1]]}/`;
  const en = p.match(/^\/en\/blog\/([^/]+)\/$/);
  if (en) {
    const esSlug = Object.keys(blogSlugs).find((k) => blogSlugs[k] === en[1]);
    if (esSlug) return target === 'en' ? p : `/blog/${esSlug}/`;
  }
  return undefined;
}

/** URL equivalente en el otro idioma, o undefined si la página no está traducida. */
export function translatedPath(pathname: string, target: Lang): string | undefined {
  const key = routeKeyOf(pathname);
  return key ? routes[key][target] : blogAlternate(pathname, target);
}

/** URL equivalente en el otro idioma (o su home si la página no está traducida). */
export function alternatePath(pathname: string, target: Lang): string {
  return translatedPath(pathname, target) ?? routes.home[target];
}

/** Ruta de la home + ancla (p. ej. "#cotizador") en el idioma indicado. */
export function homeAnchor(anchor: string, lang: Lang): string {
  return `${routes.home[lang]}${anchor}`;
}
