// Obsah stránky /doplnkove-sluzby se spravuje v Sanity (singleton `extraServicesPage`).
// Výchozí obsah níže se použije, dokud stránka není v CMS vyplněná.
import { sanityFetch, splitParagraphs } from '../lib/sanity';

export interface ExtraServiceStep {
  title: string;
  items: string[];
}

export interface ExtraService {
  name: string;
  paragraphs: string[];
  steps?: ExtraServiceStep[];
}

const defaultIntro =
  'Jsme hrdí na to, že můžeme nabídnout další služby, které nám umožňují dosáhnout pro naše klienty těch nejlepších výsledků.';

const defaults: ExtraService[] = [
  {
    name: 'Projektování',
    paragraphs: [
      'Kompletní stavební a montážní práce zajišťujeme „na klíč“, popřípadě formou dokončení, kterou si určí sám investor. Prioritou je pro nás spokojenost zákazníka ve všech oblastech stavby.',
      'Cenovou úroveň a kvalitu práce zajišťujeme pomocí úzké spolupráce s dodavateli materiálů. Do té spadají školení a přednášky, a to například při použití moderních stavebních technologií. I díky tomu vám můžeme garantovat 100% spokojenost s veškerou naší prací.',
      'Na trhu působíme už více než 20 let. Za tu dobu jsme nasbírali zkušenosti v oblastech rekonstrukcí rodinných domů a bytových jednotek, výstavby rodinných domů, SDK konstrukcí, výroby a montáže dřevostaveb, projektové činnosti a financování.',
    ],
  },
  {
    name: 'Vyřízení Nová zelená úsporám',
    paragraphs: [
      'Zprostředkujeme vám dotaci z programu Nová zelená úsporám, a to včetně odborného posudku, projektové dokumentace a energetického posudku.',
      'Poskytneme vám energeticko-ekonomické studie, projektové dokumentace, energetické audity a jednání se Státním fondem životního prostředí. Dále i projekční a poradenskou činnost, analýzy, kontroly a vyhotovení všech potřebných dokumentů.',
    ],
  },
  {
    name: 'Stavební povolení',
    paragraphs: [
      'Při cestě za vlastním bydlením vám chceme být co největší oporou. Proto vám ulehčíme i běhání po úřadech při zajišťování stavebního povolení či ohlášení stavby.',
      'Vyřízení povolení stavby svěřte nám, vy svůj čas věnujte důležitějším věcem. Služba Vyřízení povolení stavby v sobě kombinuje tyto kroky:',
    ],
    steps: [
      {
        title: 'Příprava',
        items: [
          'prověříme, zda je na daném pozemku možné stavět',
          'projednáme stavební záměr s úřady',
          'prověříme regulativy a možnosti výstavby pro daný pozemek',
          'zajistíme podklady pro projektanta ke zpracování koordinační situace (nezahrnuje geodetické podklady)',
          'zjistíme úřady požadovaný rozsah dokumentace a případných doplňkových projektů dle dostupných informací',
          'zjistíme rozsah potřebných vyjádření, dokladů, souhlasů a stanovisek požadovaných stavebním (nebo jiným) úřadem k příslušnému druhu řízení',
        ],
      },
      {
        title: 'Vyřízení povolení stavby',
        items: [
          'podáme žádosti nezbytné k povolení stavby',
          'obstaráme doklady, vyjádření a závazná stanoviska dle příkazní smlouvy',
          'zajistíme výpis z katastru (doklad o vlastnictví), snímek pozemkové mapy, seznam vlastníků sousedních parcel a staveb na nich',
          'sjednáme napojení domu a pozemku na inženýrské sítě',
          'předáme vám všechny dokumenty včetně cedule „Stavba povolena“',
        ],
      },
    ],
  },
  {
    name: 'Financování',
    paragraphs: [
      'Nabízíme vám komplexní řešení financování od A do Z.',
      'Díky spolupráci s experty na trhu hypoték vám zajistíme nejvýhodnější financování přesně na míru. Kromě samotné výstavby rodinného domu do něj zahrneme i pozemek a vybavení. Hypoteční úvěr si můžete sjednat u různých bank.',
    ],
  },
];

interface RawExtraServicesPage {
  intro?: string;
  services?: {
    name: string;
    text?: string;
    steps?: { title: string; items?: string[] }[];
  }[];
}

const cms = await sanityFetch<RawExtraServicesPage | null>(
  `*[_id == "extraServicesPage"][0]{intro, services[]{name, text, steps[]{title, items}}}`,
);

export const extraServicesIntro = cms?.intro ?? defaultIntro;

export const extraServices: ExtraService[] =
  cms?.services && cms.services.length > 0
    ? cms.services.map((s) => ({
        name: s.name,
        paragraphs: s.text ? splitParagraphs(s.text) : [],
        steps: s.steps?.map((step) => ({ title: step.title, items: step.items ?? [] })),
      }))
    : defaults;
