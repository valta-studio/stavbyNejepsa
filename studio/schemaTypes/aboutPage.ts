import {UsersIcon} from '@sanity/icons/Users'
import {defineArrayMember, defineField, defineType} from 'sanity'

// Singleton — texty stránky /o-nas.
export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'O nás',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'heroTitle',
      title: 'Hlavní nadpis',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroText',
      title: 'Úvodní text',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'profileHeading',
      title: 'Medailonek — nadpis',
      description: 'Např. jméno nebo funkce: „Jednatel společnosti“.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'profileText',
      title: 'Medailonek — text',
      description: 'Odstavce oddělte prázdným řádkem.',
      type: 'text',
      rows: 8,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'stats',
      title: 'Čísla firmy',
      description: 'Karty v tmavém pásu, např. „15+ / let zkušeností…“.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'stat',
          title: 'Číslo',
          type: 'object',
          fields: [
            defineField({
              name: 'value',
              title: 'Hodnota',
              description: 'Např. „15+“ nebo „100+“.',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'label',
              title: 'Popisek',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'O nás'})},
})
