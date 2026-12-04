import {WrenchIcon} from '@sanity/icons/Wrench'
import {defineArrayMember, defineField, defineType} from 'sanity'

// Singleton — obsah stránky /doplnkove-sluzby.
export const extraServicesPage = defineType({
  name: 'extraServicesPage',
  title: 'Doplňkové služby',
  type: 'document',
  icon: WrenchIcon,
  fields: [
    defineField({
      name: 'intro',
      title: 'Úvodní text',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'services',
      title: 'Služby',
      description: 'Číslují se automaticky podle pořadí.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'service',
          title: 'Služba',
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              title: 'Název',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'text',
              title: 'Popis',
              description: 'Odstavce oddělte prázdným řádkem.',
              type: 'text',
              rows: 8,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'steps',
              title: 'Kroky',
              description: 'Volitelné — např. postup u vyřízení stavebního povolení.',
              type: 'array',
              of: [
                defineArrayMember({
                  name: 'step',
                  title: 'Krok',
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'title',
                      title: 'Nadpis',
                      type: 'string',
                      validation: (rule) => rule.required(),
                    }),
                    defineField({
                      name: 'items',
                      title: 'Body',
                      type: 'array',
                      of: [defineArrayMember({type: 'string'})],
                    }),
                  ],
                  preview: {select: {title: 'title'}},
                }),
              ],
            }),
          ],
          preview: {select: {title: 'name'}},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Doplňkové služby'})},
})
