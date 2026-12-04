import {StarIcon} from '@sanity/icons/Star'
import {defineField, defineType} from 'sanity'

export const award = defineType({
  name: 'award',
  title: 'Ocenění',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Název ocenění',
      description: 'Např. „Stavba roku Středočeského kraje — 2. místo“.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'issuer',
      title: 'Kdo ocenění udělil',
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
      name: 'description',
      title: 'Krátký popis',
      description: 'Nepovinné — za jakou stavbu nebo práci ocenění je.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'image',
      title: 'Foto / diplom',
      description: 'Nepovinné — sken diplomu, foto plakety nebo logo soutěže.',
      type: 'image',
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
    select: {title: 'title', issuer: 'issuer', year: 'year', media: 'image'},
    prepare: ({title, issuer, year, media}) => ({
      title,
      subtitle: [issuer, year].filter(Boolean).join(' · '),
      media,
    }),
  },
})
