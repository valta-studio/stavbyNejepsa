import {PackageIcon} from '@sanity/icons/Package'
import {defineField, defineType} from 'sanity'

export const supplier = defineType({
  name: 'supplier',
  title: 'Dodavatel',
  type: 'document',
  icon: PackageIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Název firmy / značky',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      description:
        'Ideálně SVG nebo PNG s průhledným pozadím. Na webu se zobrazí v odstínech šedi, barevně po najetí myší. Bez loga se vypíše název.',
      type: 'image',
    }),
    defineField({
      name: 'url',
      title: 'Web dodavatele',
      description: 'Nepovinné — logo pak bude odkazem.',
      type: 'url',
    }),
    defineField({
      name: 'order',
      title: 'Pořadí',
      description: 'Menší číslo = dřív v seznamu. Bez vyplnění se řadí abecedně.',
      type: 'number',
    }),
  ],
  orderings: [
    {title: 'Dle pořadí', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]},
    {title: 'Abecedně', name: 'nameAsc', by: [{field: 'name', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'name', subtitle: 'url', media: 'logo'},
  },
})
