import { defineType, defineField } from 'sanity';

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({ name: 'quote', title: 'Quote', type: 'text', validation: (r) => r.required() }),
    defineField({ name: 'authorName', title: 'Author Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'authorLocation', title: 'Author Location', type: 'string' }),
    defineField({ 
      name: 'expedition', 
      title: 'Expedition', 
      type: 'reference', 
      to: [{ type: 'expedition' }],
      description: 'Optional: Which expedition did they attend?'
    }),
    defineField({ name: 'rating', title: 'Rating', type: 'number', initialValue: 5, validation: (r) => r.min(1).max(5) }),
  ],
  preview: {
    select: { title: 'authorName', subtitle: 'quote' },
  },
});
