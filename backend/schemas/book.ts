import { defineType, defineField } from 'sanity';

export const book = defineType({
  name: 'book',
  title: 'Book',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: 'subtitle', title: 'Subtitle', type: 'string' }),
    defineField({ name: 'coverImage', title: 'Cover Image', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', type: 'string', title: 'Alt Text' })] }),
    defineField({ name: 'year', title: 'Publication Year', type: 'string' }),
    defineField({ name: 'synopsis', title: 'Synopsis', type: 'text' }),
    defineField({ name: 'excerpt', title: 'Excerpt', type: 'text', description: 'A short excerpt shown in the excerpt modal on the website.' }),
    defineField({
      name: 'buyLinks',
      title: 'Buy Links',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'label', title: 'Label', type: 'string', description: 'e.g. Amazon India' }),
          defineField({ name: 'url', title: 'URL', type: 'url' }),
        ],
      }],
    }),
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
    select: { title: 'title', subtitle: 'year', media: 'coverImage' },
  },
});
