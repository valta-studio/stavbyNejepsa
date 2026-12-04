// Fotky generované přes Higgsfield (dočasné vizuály — nahradí je skutečné fotky klienta).
// Po napojení Sanity se tento modul nahradí Sanity CDN transformacemi.
import type { ImageMetadata } from 'astro';

const modules = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.png', {
  eager: true,
});

export function getPhoto(name: string): ImageMetadata | undefined {
  const entry = Object.entries(modules).find(([path]) => path.endsWith(`/${name}.png`));
  return entry?.[1].default;
}

// LQIP (rozmazaný náhled) pro hero fotky: drobná verze fotky vložená přímo do HTML jako data URI.
// Hero se tak hned při prvním vykreslení ukáže v barvách fotky, ne jako šedý box, a ostrá fotka
// se do něj dokreslí. Build běží z kořene projektu (lokálně i na Netlify), proto cesta od cwd.
const lqipCache = new Map<string, Promise<string | undefined>>();

export function getPhotoLqip(name: string): Promise<string | undefined> {
  let cached = lqipCache.get(name);
  if (!cached) {
    cached = (async () => {
      try {
        const [{ default: sharp }, { join }] = await Promise.all([import('sharp'), import('node:path')]);
        const file = join(process.cwd(), 'src/assets/photos', `${name}.png`);
        const buf = await sharp(file).resize(32).webp({ quality: 50 }).toBuffer();
        return `data:image/webp;base64,${buf.toString('base64')}`;
      } catch {
        return undefined; // bez náhledu zůstane jen tmavé pozadí
      }
    })();
    lqipCache.set(name, cached);
  }
  return cached;
}
