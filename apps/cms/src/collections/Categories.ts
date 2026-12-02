import type { CollectionConfig } from 'payload';

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'siteTarget'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'siteTarget',
      type: 'select',
      required: true,
      defaultValue: 'cn',
      index: true,
      options: [
        { label: 'China (cn)', value: 'cn' },
        { label: 'Global (global)', value: 'global' },
      ],
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      index: true,
    },
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'seoDescription',
      type: 'textarea',
      required: true,
    },
  ],
};
