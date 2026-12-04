import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineField, defineType} from 'sanity'

export const certificate = defineType({
  name: 'certificate',
  title: 'Certifikát',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'image',
      title: 'Naskenovaný certifikát',
      type: 'image',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'brand',
      title: 'Výrobce / značka',
      description: 'Např. „Cemix“ nebo „Rigips“.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Název školení / osvědčení',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Rok',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'alt',
      title: 'Popis certifikátu (pro nevidomé)',
      description: 'Nepovinné — bez vyplnění se použije značka a název.',
      type: 'string',
    }),
    defineField({
      name: 'order',
      title: 'Pořadí',
      description: 'Menší číslo = výš v seznamu. Bez vyplnění se řadí od nejnovějšího roku.',
      type: 'number',
    }),
  ],
  orderings: [
    {title: 'Dle pořadí', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]},
    {title: 'Nejnovější', name: 'yearDesc', by: [{field: 'year', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'title', brand: 'brand', year: 'year', media: 'image'},
    prepare: ({title, brand, year, media}) => ({
      title,
      subtitle: [brand, year].filter(Boolean).join(' · '),
      media,
    }),
  },
})
