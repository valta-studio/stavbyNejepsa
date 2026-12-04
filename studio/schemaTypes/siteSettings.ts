import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {defineArrayMember, defineField, defineType} from 'sanity'

// Singleton — kontaktní údaje firmy (stránka /kontakt, patička, CTA sekce).
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Kontakty a firma',
  type: 'document',
  icon: EnvelopeIcon,
  fields: [
    defineField({
      name: 'phone',
      title: 'Hlavní telefon',
      description: 'Zobrazuje se u tlačítek poptávky a v CTA sekcích.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Hlavní e-mail',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'contacts',
      title: 'Kontaktní osoby',
      description: 'Zobrazují se na stránce Kontakt a v patičce.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'contact',
          title: 'Osoba',
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              title: 'Jméno',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'role', title: 'Pozice', type: 'string'}),
            defineField({
              name: 'phone',
              title: 'Telefon',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'email',
              title: 'E-mail',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {select: {title: 'name', subtitle: 'phone'}},
        }),
      ],
    }),
    defineField({
      name: 'address',
      title: 'Sídlo firmy',
      type: 'object',
      fields: [
        defineField({
          name: 'street',
          title: 'Ulice a číslo',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'city',
          title: 'Obec',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'zip',
          title: 'PSČ',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({name: 'ico', title: 'IČO', type: 'string'}),
    defineField({name: 'dic', title: 'DIČ', type: 'string'}),
    defineField({name: 'facebookUrl', title: 'Facebook — odkaz', type: 'url'}),
    defineField({name: 'instagramUrl', title: 'Instagram — odkaz', type: 'url'}),
  ],
  preview: {prepare: () => ({title: 'Kontakty a firma'})},
})
