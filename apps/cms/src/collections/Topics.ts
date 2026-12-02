import type { CollectionConfig } from 'payload';
import { createRebuildWebhookHook } from '../hooks/triggerRebuild.js';

export const Topics: CollectionConfig = {
  slug: 'topics',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'siteTarget', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [createRebuildWebhookHook('topics')],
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
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'tldr',
      type: 'textarea',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'badge',
      type: 'text',
      required: true,
    },
    {
      name: 'apps',
      type: 'relationship',
      relationTo: 'apps',
      hasMany: true,
      required: true,
    },
    {
      name: 'editorNote',
      type: 'textarea',
      required: true,
    },
  ],
};
