import { defineType, defineField } from 'sanity';

export const destination = defineType({
  name: 'destination',
  title: 'Destination (Terai Region)',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name', maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: 'region', title: 'Country', type: 'string', options: { list: ['India', 'Nepal', 'India & Nepal'] } }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    defineField({ name: 'heroImage', title: 'Hero Image', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', type: 'string', title: 'Alt Text' })] }),
    defineField({ name: 'gallery', title: 'Gallery', type: 'array', of: [{ type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', type: 'string', title: 'Alt Text' })] }] }),
    defineField({ name: 'summary', title: 'Summary', type: 'text' }),
    defineField({ name: 'body', title: 'Full Description', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'species', title: 'Key Species', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'bestSeason', title: 'Best Season', type: 'string', description: 'e.g. November – March' }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        defineField({ name: 'title', type: 'string', title: 'SEO Title' }),
        defineField({ name: 'description', type: 'text', title: 'Meta Description', rows: 3 }),
      ],
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'region', media: 'heroImage' },
  },
});
