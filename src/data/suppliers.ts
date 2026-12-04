// Dodavatelé se spravují v Sanity (dokument `supplier`). Dokud v datasetu žádní nejsou,
// použije se výchozí seznam níže — značky, na které máme certifikace / které montujeme.
// Výchozí loga (src/assets/suppliers) jsou oficiální loga z webů výrobců, ořezaná na obsah.
import type { ImageMetadata } from 'astro';
import { sanityFetch } from '../lib/sanity';

import wienerberger from '../assets/suppliers/wienerberger.svg';
import rigips from '../assets/suppliers/rigips.svg';
import fatra from '../assets/suppliers/fatra.svg';
import dek from '../assets/suppliers/dek.svg';
import cemix from '../assets/suppliers/cemix.svg';
import ruukki from '../assets/suppliers/ruukki.svg';
import stachema from '../assets/suppliers/stachema.svg';
import lg from '../assets/suppliers/lg.svg';
import somfy from '../assets/suppliers/somfy.svg';
import climax from '../assets/suppliers/climax.svg';

export interface SupplierLogo {
  src: string;
  width: number;
  height: number;
}

export interface Supplier {
  name: string;
  /** Bez loga se zobrazí název jako text. */
  logo?: SupplierLogo;
  url?: string;
}

const local = (img: ImageMetadata): SupplierLogo => ({ src: img.src, width: img.width, height: img.height });

const defaults: Supplier[] = [
  { name: 'Wienerberger', logo: local(wienerberger), url: 'https://www.wienerberger.cz' },
  { name: 'Rigips', logo: local(rigips), url: 'https://www.rigips.cz' },
  { name: 'Fatra', logo: local(fatra), url: 'https://www.fatrafol.cz' },
  { name: 'DEK', logo: local(dek), url: 'https://www.dek.cz' },
  { name: 'Cemix', logo: local(cemix), url: 'https://www.cemix.cz' },
  { name: 'Ruukki', logo: local(ruukki), url: 'https://www.ruukki.com/cze' },
  { name: 'Stachema', logo: local(stachema), url: 'https://www.stachema.cz' },
  { name: 'LG', logo: local(lg), url: 'https://www.lg.com/cz' },
  { name: 'Somfy', logo: local(somfy), url: 'https://www.somfy.cz' },
  { name: 'Climax', logo: local(climax), url: 'https://www.climax.cz' },
];

interface RawSupplier {
  name: string;
  logo?: string | null;
  width?: number | null;
  height?: number | null;
  url?: string | null;
}

const query = `*[_type == "supplier" && defined(name)]
  | order(coalesce(order, 999) asc, name asc) {
  name,
  "logo": logo.asset->url,
  "width": logo.asset->metadata.dimensions.width,
  "height": logo.asset->metadata.dimensions.height,
  url
}`;

const fromSanity = await sanityFetch<RawSupplier[]>(query);

export const suppliers: Supplier[] =
  fromSanity.length > 0
    ? fromSanity.map((s) => ({
        name: s.name,
        url: s.url ?? undefined,
        logo: s.logo ? { src: s.logo, width: s.width ?? 3, height: s.height ?? 1 } : undefined,
      }))
    : defaults;
