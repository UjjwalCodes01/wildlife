import { defineType, defineField } from 'sanity';

export const photo = defineType({
  name: 'photo',
  title: 'Photo (Gallery)',
  type: 'document',
  fields: [
    defineField({ 
      name: 'image', 
      title: 'Image', 
      type: 'image', 
      options: { hotspot: true },
      validation: (r) => r.required()
    }),
    defineField({ name: 'caption', title: 'Caption', type: 'string' }),
    defineField({ name: 'species', title: 'Species', type: 'string' }),
    defineField({ name: 'location', title: 'Location', type: 'string' }),
    defineField({ name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'featured', title: 'Featured', type: 'boolean', initialValue: false }),
    defineField({ 
      name: 'orientation', 
      title: 'Orientation', 
      type: 'string', 
      options: { list: ['landscape', 'portrait', 'square'] },
      initialValue: 'landscape'
    }),
  ],
  preview: {
    select: { title: 'caption', subtitle: 'species', media: 'image' },
  },
});
