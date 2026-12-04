// Ocenění se spravují v Sanity (dokument `award`). Dokud v datasetu žádná nejsou,
// použijí se výchozí položky níže.
// TODO: výchozí položky jsou ZÁSTUPNÉ — skutečná ocenění dodá klient (vložit do Studia).
import type { ImageMetadata } from 'astro';
import { sanityFetch } from '../lib/sanity';

// Zástupné obrázky pro výchozí položky (ať jde vyzkoušet zobrazení diplomu v modalu).
import placeholder1 from '../assets/certificates/certifikat-ruukki-strechy.jpg';
import placeholder2 from '../assets/certificates/certifikat-rigips-drevostavby.jpg';
import placeholder3 from '../assets/certificates/certifikat-porotherm-zdivo.jpg';

export interface Award {
  title: string;
  issuer: string;
  year: string;
  description?: string;
  /** Diplom / plaketa: lokální obrázek (ImageMetadata), nebo URL ze Sanity CDN. */
  image?: ImageMetadata | string;
  /** Rozměry obrázku ze Sanity (lokální obrázky je mají v ImageMetadata). */
  width?: number;
  height?: number;
}

const defaults: Award[] = [
  {
    title: 'Zástupné ocenění — doplní klient',
    issuer: 'Pořadatel soutěže',
    year: '2025',
    description: 'Krátký popis: za jakou stavbu nebo práci bylo ocenění uděleno.',
    image: placeholder1,
  },
  {
    title: 'Zástupné ocenění — doplní klient',
    issuer: 'Pořadatel soutěže',
    year: '2024',
    description: 'Krátký popis: za jakou stavbu nebo práci bylo ocenění uděleno.',
    image: placeholder2,
  },
  {
    title: 'Zástupné ocenění — doplní klient',
    issuer: 'Pořadatel soutěže',
    year: '2023',
    image: placeholder3,
  },
];

const query = `*[_type == "award" && defined(title)]
  | order(coalesce(order, 999) asc, year desc) {
  title,
  issuer,
  year,
  description,
  "image": image.asset->url,
  "width": image.asset->metadata.dimensions.width,
  "height": image.asset->metadata.dimensions.height
}`;

const fromSanity = await sanityFetch<(Omit<Award, 'image' | 'width' | 'height'> & { image?: string | null; width?: number | null; height?: number | null })[]>(query);

export const awards: Award[] =
  fromSanity.length > 0
    ? fromSanity.map((a) => ({
        ...a,
        description: a.description ?? undefined,
        image: a.image ?? undefined,
        width: a.width ?? undefined,
        height: a.height ?? undefined,
      }))
    : defaults;
