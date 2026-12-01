import type { APIRoute } from 'astro';

// Todo el sitio es rastreable, incluidos los bots de IA (OAI-SearchBot, ChatGPT-User,
// ClaudeBot, PerplexityBot, Google-Extended): sin acceso no pueden citar el sitio.
// No se bloquea /antonio-herrera-cv/: tiene noindex y Google necesita rastrearla para verlo.
const robotsTxt = `
User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${new URL('sitemap-index.xml', import.meta.env.SITE).href}
`.trim();

export const GET: APIRoute = () => {
  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
