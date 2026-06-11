import { defineType, defineField } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'brandName', title: 'Brand Name', type: 'string' }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    defineField({ name: 'contactEmail', title: 'Contact Email', type: 'string' }),
    defineField({ name: 'phone', title: 'Phone Number', type: 'string' }),
    defineField({
      name: 'socials',
      title: 'Social Links',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'platform', title: 'Platform', type: 'string' }),
          defineField({ name: 'url', title: 'URL', type: 'url' }),
        ],
      }],
    }),
    defineField({ name: 'heroVideo', title: 'Hero Video URL', type: 'url', description: 'URL for the homepage hero video (e.g. Vimeo/Mux or S3)' }),
    defineField({
      name: 'pressList',
      title: 'Featured Press',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'publication' }] }],
    }),
  ],
  preview: {
    select: { title: 'brandName' },
    prepare({ title }) {
      return { title: title || 'Site Settings' };
    }
  },
});
