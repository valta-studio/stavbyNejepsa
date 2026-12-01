// Texty stránky /o-nas se spravují v Sanity (singleton `aboutPage`).
// Výchozí hodnoty níže se použijí, dokud pole není v CMS vyplněné.
import { sanityFetch, splitParagraphs } from '../lib/sanity';

export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutPage {
  heroTitle: string;
  heroText: string;
  profileHeading: string;
  profileParagraphs: string[];
  stats: AboutStat[];
}

const defaults: AboutPage = {
  heroTitle: 'Rodinná stavební firma',
  heroText:
    'Stavbu převezmeme kompletně na klíč, nebo jako subdodavatel s plnou odpovědností za svou část. Za každou zakázkou stojí konkrétní lidé — a výsledky si můžete prohlédnout v našich realizacích.',
  profileHeading: 'Jednatel společnosti',
  // TODO: skutečný medailonek a foto dodá klient
  profileParagraphs: [
    'Ke stavění mě přivedla rodina — a stejný přístup držíme dodnes. Každou stavbu vedeme tak, jako bychom ji stavěli pro sebe: poctivé detaily, prověřené materiály a slovo, které platí.',
    'Na stavbě potkáte naše kmenové lidi, ne anonymní subdodávky. Proto si za výsledkem stojíme jménem firmy i jménem rodiny.',
  ],
  // TODO: skutečná čísla potvrdí klient
  stats: [
    { value: '15+', label: 'let zkušeností na stavbách všeho druhu' },
    { value: '100+', label: 'dokončených zakázek — domy, střechy, fasády' },
    { value: '2', label: 'pobočky pro rychlý dojezd na stavbu' },
  ],
};

interface RawAboutPage {
  heroTitle?: string;
  heroText?: string;
  profileHeading?: string;
  profileText?: string;
  stats?: AboutStat[];
}

const cms = await sanityFetch<RawAboutPage | null>(
  `*[_id == "aboutPage"][0]{heroTitle, heroText, profileHeading, profileText, stats[]{value, label}}`,
);

export const aboutPage: AboutPage = {
  heroTitle: cms?.heroTitle ?? defaults.heroTitle,
  heroText: cms?.heroText ?? defaults.heroText,
  profileHeading: cms?.profileHeading ?? defaults.profileHeading,
  profileParagraphs: cms?.profileText ? splitParagraphs(cms.profileText) : defaults.profileParagraphs,
  stats: cms?.stats && cms.stats.length > 0 ? cms.stats : defaults.stats,
};
