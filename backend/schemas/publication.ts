import { defineType, defineField } from 'sanity';

export const publication = defineType({
  name: 'publication',
  title: 'Publication (Press)',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'logo', title: 'Logo', type: 'image', options: { hotspot: true } }),
    defineField({ 
      name: 'type', 
      title: 'Type', 
      type: 'string',
      options: { list: ['magazine', 'award', 'feature'] }
    }),
    defineField({ name: 'url', title: 'URL', type: 'url' }),
    defineField({ name: 'year', title: 'Year', type: 'string' }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'type', media: 'logo' },
  },
});
