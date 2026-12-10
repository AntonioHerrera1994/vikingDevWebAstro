import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { projects } from '../../data/projects';

export const prerender = false; // ahora corre en cada petición, no al compilar

// Una llave por cliente, separadas por coma: "define:abc123,snitch:xyz789"
const keys = (getSecret('PROJECTS_API_KEYS') ?? '')
  .split(',').map((k) => k.split(':')[1]).filter(Boolean);

export const GET: APIRoute = ({ request }) => {
  const key = request.headers.get('x-api-key');
  if (!key || !keys.includes(key)) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  }
  const data = projects.map((p) => ({ ...p, image: new URL(p.image, 'https://vikingdevtj.com').href }));
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'private, no-store' },
  });
};