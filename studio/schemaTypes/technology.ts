import {CubeIcon} from '@sanity/icons/Cube'
import {defineField, defineType} from 'sanity'

export const technology = defineType({
  name: 'technology',
  title: 'Technologie',
  type: 'document',
  icon: CubeIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Název',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Označení',
      description:
        'Vygenerujte tlačítkem z názvu. Tímto označením se na technologii odkazují realizace.',
      type: 'slug',
      options: {source: 'name'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Kategorie',
      type: 'string',
      options: {
        list: [
          {title: 'Technologie domu', value: 'technologie-domu'},
          {title: 'Materiály a systémy', value: 'materialy'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'partner',
      title: 'Partner / systém',
      description: 'Např. „LG — modely typu Split“. Zobrazuje se pod názvem.',
      type: 'string',
    }),
    defineField({
      name: 'usedFor',
      title: 'K čemu slouží',
      description: 'Krátké heslo, např. „Vytápění a ohřev vody“.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Popis',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Pořadí',
      description: 'Menší číslo = výš v seznamu.',
      type: 'number',
    }),
  ],
  orderings: [
    {title: 'Dle pořadí', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'name', subtitle: 'usedFor'},
  },
})
