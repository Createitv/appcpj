import type { CollectionConfig } from 'payload';

export const Tags: CollectionConfig = {
  slug: 'tags',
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
  ],
};
