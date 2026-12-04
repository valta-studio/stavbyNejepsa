// Dodavatelé se spravují v Sanity (dokument `supplier`). Dokud v datasetu žádní nejsou,
// použije se výchozí seznam níže — značky, na které máme certifikace / které montujeme.
// Výchozí seznam nemá loga, vypisuje se název; loga se nahrávají v Studiu.
import { sanityFetch } from '../lib/sanity';

export interface Supplier {
  name: string;
  /** URL loga ze Sanity CDN. Bez loga se zobrazí název jako text. */
  logo?: string;
  url?: string;
}

const defaults: Supplier[] = [
  { name: 'Wienerberger', url: 'https://www.wienerberger.cz' },
  { name: 'Rigips', url: 'https://www.rigips.cz' },
  { name: 'Fatra', url: 'https://www.fatrafol.cz' },
  { name: 'DEK', url: 'https://www.dek.cz' },
  { name: 'Cemix', url: 'https://www.cemix.cz' },
  { name: 'Ruukki', url: 'https://www.ruukki.com/cze' },
  { name: 'Stachema', url: 'https://www.stachema.cz' },
  { name: 'LG', url: 'https://www.lg.com/cz' },
  { name: 'Somfy', url: 'https://www.somfy.cz' },
  { name: 'Climax', url: 'https://www.climax.cz' },
];

const query = `*[_type == "supplier" && defined(name)]
  | order(coalesce(order, 999) asc, name asc) {
  name,
  "logo": logo.asset->url,
  url
}`;

const fromSanity = await sanityFetch<Supplier[]>(query);

export const suppliers: Supplier[] = fromSanity.length > 0 ? fromSanity : defaults;
