// Kontakty a firemní údaje se spravují v Sanity (singleton `siteSettings`).
// Výchozí hodnoty níže se použijí, dokud pole není v CMS vyplněné.
import { sanityFetch } from '../lib/sanity';

export interface Contact {
  name: string;
  role?: string;
  phone: string;
  email: string;
}

// Kontaktní údaje převzaty z https://www.stavbynejepsa.cz/kontakt
const defaults = {
  name: 'Stavby Nejepsa s.r.o.',
  shortName: 'Stavby Nejepsa',
  claim: 'Kompletní realizace staveb, rekonstrukce a střechy',
  phone: '+420 604 482 935',
  email: 'nejepsa@stavbynejepsa.cz',
  instagramUrl: 'https://www.instagram.com/stavby_nejepsa_sro/',
  facebookUrl: 'https://www.facebook.com/StavbyNejepsa',
  // Google vyhledávání firmy s otevřeným panelem recenzí (#sv). Osobní/sledovací
  // parametry (sxsrf, ved, biw…) odstraněny. Až bude Place ID, nahradit trvalým
  // odkazem https://search.google.com/local/reviews?placeid=…
  googleProfileUrl:
    'https://www.google.com/search?q=Stavby+Nejepsa+s.r.o&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c_dhLsOMWta8x6RBoz-_fXunRYQyExDth7FxfIFqsoPPnB_3GKCiMWCzOmgfK2fdLHyr6tc%3D&uds=AE2AFgabgnR72XAObCw-mUrB6FwyJPhBwImk25crlR8PJ-H9LYaBf4eZLw9iQF7TrhRhlQOKMy_bFd5_vsZutG-4xpmFHfMqKgWH0jPKnUwDio0K1DeTpFS4VCmGeHAaNx7_vPmuyXlv#sv=CAESzQEKuQEStgEKd0FERGJXZWFyVUlkR0VqcW54cjRvSlJnZjVPOVhQWnZwY1B4ZDEwRlZyX3BSb3pmeFJDeEdJTnh5WnFOT2tvb2ttOUdYYkU2WlFieHlMUktiT2pOZWtOdDBSaG5acVdNd1lOM3ZkUWJJc1dqZ0I1TVRTSFVFRnNNEhdERkFEYV9tSkU5Sy13UEFQOFplLXFRNBoiQUhOMEU3RzFzUnZmRW5XdmRIQlZWdTNSSmxYdlI4c29yZxIEODA1MRoBMyoAMAA4AUAAGAAg1LPQvQhKAhAB',
  ico: '18013392',
  dic: 'CZ18013392',
  address: {
    street: 'Ke Strouze 118',
    city: 'Vonoklasy',
    zip: '252 28',
  },
};

const defaultContacts: Contact[] = [
  {
    name: 'Jaroslav Nejepsa',
    role: 'Jednatel',
    phone: '+420 604 482 935',
    email: 'nejepsa@stavbynejepsa.cz',
  },
  {
    name: 'Marek Beňo',
    // TODO: doplnit pozici (na původním webu neuvedena)
    phone: '+420 605 033 627',
    email: 'marekbeno@stavbynejepsa.cz',
  },
];

interface SiteSettings {
  phone?: string;
  email?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  ico?: string;
  dic?: string;
  address?: { street?: string; city?: string; zip?: string };
  contacts?: { name: string; role?: string; phone: string; email: string }[];
}

const cms = await sanityFetch<SiteSettings | null>(
  `*[_id == "siteSettings"][0]{phone, email, instagramUrl, facebookUrl, ico, dic, address{street, city, zip}, contacts[]{name, role, phone, email}}`,
);

export const site = {
  ...defaults,
  phone: cms?.phone ?? defaults.phone,
  email: cms?.email ?? defaults.email,
  instagramUrl: cms?.instagramUrl ?? defaults.instagramUrl,
  facebookUrl: cms?.facebookUrl ?? defaults.facebookUrl,
  ico: cms?.ico ?? defaults.ico,
  dic: cms?.dic ?? defaults.dic,
  address: {
    street: cms?.address?.street ?? defaults.address.street,
    city: cms?.address?.city ?? defaults.address.city,
    zip: cms?.address?.zip ?? defaults.address.zip,
  },
};

export const contacts: Contact[] =
  cms?.contacts && cms.contacts.length > 0
    ? cms.contacts.map((c) => ({ ...c, role: c.role ?? undefined }))
    : defaultContacts;

export const tel = (phone: string) => `tel:${phone.replace(/\s/g, '')}`;
