// Certifikáty se spravují v Sanity (dokument `certificate`). Dokud v datasetu žádné nejsou,
// použijí se výchozí skeny níže — staženo z původního webu (sekce „Naše certifikáty").
import type { ImageMetadata } from 'astro';
import { sanityFetch } from '../lib/sanity';

import cemix from '../assets/certificates/certifikat-cemix-etics.jpg';
import ruukki from '../assets/certificates/certifikat-ruukki-strechy.jpg';
import rigipsSuchaVystavba from '../assets/certificates/certifikat-rigips-sucha-vystavba.jpg';
import dek from '../assets/certificates/certifikat-dek-mapeplan.jpg';
import stachema from '../assets/certificates/certifikat-stachema-protipozarni-natery.jpg';
import fatra1 from '../assets/certificates/certifikat-fatra-fatrafol-1.jpg';
import fatra2 from '../assets/certificates/certifikat-fatra-fatrafol-2.jpg';
import rigipsDrevostavby from '../assets/certificates/certifikat-rigips-drevostavby.jpg';
import porotherm from '../assets/certificates/certifikat-porotherm-zdivo.jpg';

export interface Certificate {
  /** Lokální sken (ImageMetadata), nebo URL obrázku ze Sanity CDN. */
  image: ImageMetadata | string;
  /** Rozměry obrázku ze Sanity (lokální skeny je mají v ImageMetadata). */
  width?: number;
  height?: number;
  brand: string;
  title: string;
  year: string;
  alt: string;
}

const defaults: Certificate[] = [
  {
    image: cemix,
    brand: 'Cemix',
    title: 'Zateplovací systémy ETICS',
    year: '2024',
    alt: 'Osvědčení LB Cemix o zaškolení k provádění zateplovacích systémů ETICS',
  },
  {
    image: ruukki,
    brand: 'Ruukki',
    title: 'Montáž střešních a okapových systémů',
    year: '2024',
    alt: 'Osvědčení Ruukki o proškolení v oblasti montáže střešních a okapových systémů a střešních bezpečnostních prvků',
  },
  {
    image: rigipsSuchaVystavba,
    brand: 'Rigips',
    title: 'Montáž konstrukcí suché výstavby',
    year: '2022',
    alt: 'Certifikát Rigips na montáž konstrukcí suché výstavby včetně protipožárních a bezpečnostních konstrukcí a podhledů Rigips a OWA',
  },
  {
    image: dek,
    brand: 'DEK',
    title: 'Hydroizolační systémy TPO fólie Mapeplan T',
    year: '2022',
    alt: 'Osvědčení Stavebniny DEK o absolvování školení Hydroizolační systémy TPO fólie Mapeplan T',
  },
  {
    image: stachema,
    brand: 'Stachema',
    title: 'Aplikace protipožárních nátěrů',
    year: '2022',
    alt: 'Osvědčení Stachema CZ o oprávnění k aplikaci protipožárních nátěrů Plamostop a Flamgard',
  },
  {
    image: fatra1,
    brand: 'Fatra',
    title: 'Montáž hydroizolačních fólií FATRAFOL',
    year: '2022',
    alt: 'Osvědčení Fatra o odborné způsobilosti k montáži hydroizolačních fóliových systémů FATRAFOL',
  },
  {
    image: fatra2,
    brand: 'Fatra',
    title: 'Montáž hydroizolačních fólií FATRAFOL',
    year: '2022',
    alt: 'Osvědčení Fatra o odborné způsobilosti k montáži hydroizolačních fóliových systémů FATRAFOL',
  },
  {
    image: rigipsDrevostavby,
    brand: 'Rigips',
    title: 'Konstrukce RigiStabil, Rigidur a SDK v dřevostavbách',
    year: '2021',
    alt: 'Certifikát Rigips na montáž konstrukcí z desek RigiStabil, Rigidur a SDK v dřevostavbách',
  },
  {
    image: porotherm,
    brand: 'Porotherm',
    title: 'Jednovrstvé zdivo a jeho správné provedení',
    year: '2020',
    alt: 'Certifikát Porotherm (Wienerberger) o absolvování školení Jednovrstvé zdivo a jeho správné provedení včetně finální povrchové úpravy',
  },
];

interface RawCertificate {
  image: string;
  width?: number;
  height?: number;
  brand: string;
  title: string;
  year: string;
  alt?: string;
}

const query = `*[_type == "certificate" && defined(image.asset)]
  | order(coalesce(order, 999) asc, year desc) {
  "image": image.asset->url,
  "width": image.asset->metadata.dimensions.width,
  "height": image.asset->metadata.dimensions.height,
  brand,
  title,
  year,
  alt
}`;

const fromSanity = await sanityFetch<RawCertificate[]>(query);

export const certificates: Certificate[] =
  fromSanity.length > 0
    ? fromSanity.map((c) => ({ ...c, alt: c.alt ?? `${c.brand} — ${c.title}` }))
    : defaults;
