import type { CollectionConfig } from 'payload';
import { createRebuildWebhookHook } from '../hooks/triggerRebuild.js';

export const TutorialSeries: CollectionConfig = {
  slug: 'tutorial-series',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'siteTarget', 'status', 'difficulty', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [createRebuildWebhookHook('tutorial-series')],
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
      name: 'subtitle',
      type: 'text',
      required: true,
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
    },
    {
      name: 'coverTheme',
      type: 'text',
      defaultValue: 'obsidian-nebula',
    },
    {
      name: 'accentColor',
      type: 'text',
      defaultValue: '#7C3AED',
    },
    {
      name: 'difficulty',
      type: 'select',
      required: true,
      defaultValue: 'beginner',
      options: [
        { label: 'Beginner', value: 'beginner' },
        { label: 'Intermediate', value: 'intermediate' },
        { label: 'Advanced', value: 'advanced' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'ongoing',
      options: [
        { label: 'Ongoing (连载中)', value: 'ongoing' },
        { label: 'Completed (已完结)', value: 'completed' },
      ],
    },
    {
      name: 'instructor',
      type: 'text',
      required: true,
      defaultValue: '林澈 · 软件测评君编辑部',
    },
    {
      name: 'relatedApps',
      type: 'relationship',
      relationTo: 'apps',
      hasMany: true,
    },
    {
      name: 'episodes',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'episodeNumber',
          type: 'number',
          required: true,
          min: 1,
        },
        {
          name: 'slug',
          type: 'text',
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'duration',
          type: 'text',
          required: true,
        },
        {
          name: 'durationSeconds',
          type: 'number',
          required: true,
          min: 1,
        },
        {
          name: 'summary',
          type: 'textarea',
          required: true,
        },
        {
          name: 'videoProvider',
          type: 'select',
          required: true,
          defaultValue: 'bilibili',
          options: [
            { label: 'Bilibili', value: 'bilibili' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'Direct HLS / Self-Hosted', value: 'direct-hls' },
          ],
        },
        {
          name: 'videoId',
          type: 'text',
          required: true,
        },
        {
          name: 'embedUrl',
          type: 'text',
          required: true,
        },
        {
          name: 'watchUrl',
          type: 'text',
        },
        {
          name: 'keyTakeaways',
          type: 'array',
          fields: [
            {
              name: 'item',
              type: 'text',
              required: true,
            },
          ],
        },
        {
          name: 'notesMarkdown',
          type: 'textarea',
          required: true,
        },
        {
          name: 'timestamps',
          type: 'array',
          fields: [
            { name: 'time', type: 'text', required: true },
            { name: 'seconds', type: 'number', required: true, min: 0 },
            { name: 'label', type: 'text', required: true },
          ],
        },
        {
          name: 'freePreview',
          type: 'checkbox',
          defaultValue: true,
        },
      ],
    },
  ],
};
