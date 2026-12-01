// Sekce „Proč si vybrat naši firmu" se spravuje v Sanity (singleton `homePage`).
// Výchozí karty níže se použijí, dokud sekce není v CMS vyplněná.
import { sanityFetch } from '../lib/sanity';

export interface WhyUsItem {
  title: string;
  text: string;
}

const defaults: WhyUsItem[] = [
  {
    title: 'Rodinná firma',
    text: 'Stavbu vede majitel, ne anonymní dispečink. Jste v kontaktu s člověkem, který za dílo ručí jménem.',
  },
  {
    title: 'Vlastní lidé',
    text: 'Tesaři, zedníci i pokrývači jsou naši kmenoví pracovníci. Nepřeprodáváme zakázky dál.',
  },
  {
    title: 'Spolupráce s architekty',
    text: 'Úzce spolupracujeme s architekty a projektanty. Jejich návrh dotáhneme do detailu a technická řešení s nimi ladíme ještě před začátkem stavby.',
  },
  {
    title: 'Proškolení na technologie',
    text: 'Používáme jen technologie, na které máme školení a certifikace od výrobců. Každý systém montujeme přesně podle jeho technologického předpisu.',
  },
  {
    title: 'Prověřené materiály',
    text: 'Stavíme ze systémů renomovaných výrobců. Jako certifikovaní aplikátoři na vás přenášíme jejich systémové záruky.',
  },
  {
    title: 'Jeden stavbyvedoucí',
    text: 'Celou zakázku má na starosti jeden člověk, který koordinuje všechny profese. Máte jeden kontakt od zahájení až po předání.',
  },
  {
    title: 'Rozpočet předem',
    text: 'Položkový rozpočet a harmonogram dostanete před podpisem smlouvy. Vícepráce jen po odsouhlasení.',
  },
  {
    title: 'Záruka a servis',
    text: 'Za svou prací stojíme i po předání. Na případné reklamace reagujeme rychle a ke stavbě se rádi vrátíme i po letech.',
  },
];

const cms = await sanityFetch<{ whyUs?: WhyUsItem[] } | null>(
  `*[_id == "homePage"][0]{whyUs[]{title, text}}`,
);

export const whyUs: WhyUsItem[] = cms?.whyUs && cms.whyUs.length > 0 ? cms.whyUs : defaults;
