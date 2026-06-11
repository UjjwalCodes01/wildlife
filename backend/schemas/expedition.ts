import { defineType, defineField } from 'sanity';

export const expedition = defineType({
  name: 'expedition',
  title: 'Expedition',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: 'season', title: 'Season', type: 'string', description: 'e.g. Winter 2026' }),
    defineField({
      name: 'destination',
      title: 'Destination',
      type: 'reference',
      to: [{ type: 'destination' }],
    }),
    defineField({ name: 'heroImage', title: 'Hero Image', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', type: 'string', title: 'Alt Text' })] }),
    defineField({ name: 'gallery', title: 'Gallery', type: 'array', of: [{ type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', type: 'string', title: 'Alt Text' })] }] }),
    defineField({ name: 'startDate', title: 'Start Date', type: 'date' }),
    defineField({ name: 'endDate', title: 'End Date', type: 'date' }),
    defineField({ name: 'seatsTotal', title: 'Total Seats', type: 'number', initialValue: 6 }),
    defineField({ name: 'seatsLeft', title: 'Seats Remaining', type: 'number' }),
    defineField({ name: 'priceNote', title: 'Price Note', type: 'string', description: 'e.g. Price on request' }),
    defineField({ name: 'duration', title: 'Duration', type: 'string', description: 'e.g. 6 Days / 5 Nights' }),
    defineField({ name: 'difficulty', title: 'Difficulty', type: 'string', options: { list: ['Easy', 'Easy – Moderate', 'Moderate', 'Challenging'] } }),
    defineField({
      name: 'itinerary',
      title: 'Itinerary',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'day', title: 'Day Number', type: 'number' }),
          defineField({ name: 'title', title: 'Day Title', type: 'string' }),
          defineField({ name: 'body', title: 'Description', type: 'text' }),
        ],
      }],
    }),
    defineField({ name: 'inclusions', title: "What's Included", type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'description', title: 'Overview Description', type: 'text' }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'SEO Title', type: 'string' }),
        defineField({ name: 'description', title: 'Meta Description', type: 'text', rows: 3 }),
      ],
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'season', media: 'heroImage' },
  },
});
