import {project} from './project'
import {technology} from './technology'
import {certificate} from './certificate'
import {supplier} from './supplier'
import {award} from './award'
import {homePage} from './homePage'
import {aboutPage} from './aboutPage'
import {extraServicesPage} from './extraServicesPage'
import {siteSettings} from './siteSettings'

export const schemaTypes = [
  project,
  technology,
  certificate,
  supplier,
  award,
  homePage,
  aboutPage,
  extraServicesPage,
  siteSettings,
]

// Singletony — jediný dokument s pevným ID, editují se přes vlastní strukturu v sanity.config.ts.
export const singletons = [
  {type: 'homePage', title: 'Úvodní stránka'},
  {type: 'aboutPage', title: 'O nás'},
  {type: 'extraServicesPage', title: 'Doplňkové služby'},
  {type: 'siteSettings', title: 'Kontakty a firma'},
] as const
