// src/pages/api/proyectos.json.ts
import type { APIRoute } from 'astro';
import { projects } from '../../data/projects';

const SITE = 'https://vikingdevtj.com';

export const GET: APIRoute = () => {
  // Las imágenes locales (/assets/...) se devuelven como URL absoluta
  // para que otros sitios (p. ej. Define Creative Studio) puedan usarlas.
  const data = projects.map((p) => ({
    ...p,
    image: new URL(p.image, SITE).href,
  }));
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
