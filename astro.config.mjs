import { defineConfig } from 'astro/config';
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import netlify from "@astrojs/netlify";
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

// Fecha de la última modificación real de una página, para <lastmod> en el sitemap.
// Artículos: campo updatedDate (o date) del frontmatter. Demás páginas: último commit
// que tocó su archivo o sus datos. Si no se puede saber, la URL va sin lastmod.
const pageSources = {
  '/': ['src/pages/index.astro', 'src/components'],
  '/en/': ['src/pages/en/index.astro', 'src/data/en/home.ts', 'src/components'],
  '/paginas-web-tijuana/': ['src/pages/paginas-web-tijuana.astro', 'src/data/paginas-web.ts', 'src/components/paginas-web'],
  '/en/web-design-tijuana/': ['src/pages/en/web-design-tijuana.astro', 'src/data/en/paginas-web.ts', 'src/components/paginas-web'],
  '/publicidad-google-meta-tijuana/': ['src/pages/publicidad-google-meta-tijuana.astro', 'src/data/publicidad.ts', 'src/components/campanas'],
  '/en/google-meta-ads-tijuana/': ['src/pages/en/google-meta-ads-tijuana.astro', 'src/data/en/publicidad.ts', 'src/components/campanas'],
  '/crm-gohighlevel-tijuana/': ['src/pages/crm-gohighlevel-tijuana.astro', 'src/data/crm-gohighlevel.ts', 'src/components/gohighlevel'],
  '/en/gohighlevel-crm-tijuana/': ['src/pages/en/gohighlevel-crm-tijuana.astro', 'src/data/en/crm-gohighlevel.ts', 'src/components/gohighlevel'],
  '/agenda-con-ia/': ['src/pages/agenda-con-ia.astro', 'src/data/agenda-ia.ts', 'src/components/agenda-ia'],
  '/en/ai-scheduling-agent/': ['src/pages/en/ai-scheduling-agent.astro', 'src/data/en/agenda-ia.ts', 'src/components/agenda-ia'],
  '/nosotros/': ['src/pages/nosotros.astro', 'src/components/Nosotros.astro', 'src/components/MapaAlianza.astro', 'src/data/autor.ts', 'public/assets/aliados'],
  '/en/about-us/': ['src/pages/en/about-us.astro', 'src/components/Nosotros.astro', 'src/components/MapaAlianza.astro', 'src/data/autor.ts', 'public/assets/aliados'],
  '/blog/': ['src/pages/blog', 'src/content/blog'],
  '/en/blog/': ['src/pages/en/blog', 'src/content/blog-en'],
  '/aviso-de-privacidad/': ['src/pages/aviso-de-privacidad.astro'],
  '/terminos-y-condiciones/': ['src/pages/terminos-y-condiciones.astro'],
  '/en/privacy-notice/': ['src/pages/en/privacy-notice.astro'],
  '/en/terms-and-conditions/': ['src/pages/en/terms-and-conditions.astro'],
};

function gitDate(paths) {
  try {
    const out = execSync(`git log -1 --format=%cI -- ${paths.map((p) => `"${p}"`).join(' ')}`, {
      stdio: ['ignore', 'pipe', 'ignore'],
    }).toString().trim();
    return out || undefined;
  } catch {
    return undefined;
  }
}

function postDate(file) {
  if (!existsSync(file)) return undefined;
  const fm = readFileSync(file, 'utf-8').split('---')[1] ?? '';
  const m = fm.match(/^updatedDate:\s*["']?([\d-]+)/m) ?? fm.match(/^date:\s*["']?([\d-]+)/m);
  return m ? new Date(m[1]).toISOString() : undefined;
}

function lastmodFor(pathname) {
  const post = pathname.match(/^\/(en\/)?blog\/([^/]+)\/$/);
  if (post) return postDate(`src/content/${post[1] ? 'blog-en' : 'blog'}/${post[2]}.md`);
  const sources = pageSources[pathname];
  return sources ? gitDate(sources) : undefined;
}

// https://astro.build/config
export default defineConfig({
  site: 'https://vikingdevtj.com',
  trailingSlash: 'always',
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !page.includes('/antonio-herrera-cv') &&
        !page.includes('/api/') &&
        !page.includes('/404'),
      serialize(item) {
        const lastmod = lastmodFor(new URL(item.url).pathname);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
  adapter: netlify({
    devFeatures: {
      edgeFunctions: false,
    },
  }),
});
