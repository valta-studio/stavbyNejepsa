import {HomeIcon} from '@sanity/icons/Home'
import {defineArrayMember, defineField, defineType} from 'sanity'

// Singleton — editovatelné sekce úvodní stránky.
export const homePage = defineType({
  name: 'homePage',
  title: 'Úvodní stránka',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'whyUs',
      title: 'Proč si vybrat naši firmu',
      description: 'Karty v tmavé sekci „Proč my“. Číslují se automaticky podle pořadí.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'item',
          title: 'Karta',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Nadpis',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'text'}},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Úvodní stránka'})},
})
