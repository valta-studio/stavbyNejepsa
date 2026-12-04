import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {csCZLocale} from '@sanity/locale-cs-cz'
import {schemaTypes, singletons} from './schemaTypes'

const singletonTypes = new Set<string>(singletons.map((s) => s.type))

export default defineConfig({
  name: 'default',
  title: 'Stavby Nejepsa',

  projectId: 'xpi92g7z',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Obsah')
          .items([
            S.documentTypeListItem('project').title('Realizace'),
            S.documentTypeListItem('technology').title('Technologie'),
            S.documentTypeListItem('certificate').title('Certifikáty'),
            S.documentTypeListItem('supplier').title('Dodavatelé'),
            S.documentTypeListItem('award').title('Ocenění'),
            S.divider(),
            // Singletony — dokument má pevné ID shodné s názvem typu.
            ...singletons.map((s) =>
              S.listItem()
                .id(s.type)
                .title(s.title)
                .icon(schemaTypes.find((t) => t.name === s.type)?.icon)
                .child(S.document().schemaType(s.type).documentId(s.type)),
            ),
          ]),
    }),
    csCZLocale(),
  ],

  schema: {
    types: schemaTypes,
    // Singletony nejdou zakládat přes tlačítko „Nový dokument“.
    templates: (templates) => templates.filter((t) => !singletonTypes.has(t.schemaType)),
  },

  document: {
    // U singletonů nenabízet smazání ani duplikaci.
    actions: (actions, {schemaType}) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : actions,
  },
})
