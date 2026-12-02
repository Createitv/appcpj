import type { CollectionConfig } from 'payload';
import { createRebuildWebhookHook } from '../hooks/triggerRebuild.js';

export const Apps: CollectionConfig = {
  slug: 'apps',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'siteTarget', 'version', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [createRebuildWebhookHook('apps')],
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
      name: 'subtitle',
      type: 'text',
      required: true,
    },
    {
      name: 'tldr',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Answer-First 60-90 character TL;DR lead displayed right below H1 for RAG & GEO.',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
    },
    {
      name: 'bodyMarkdown',
      type: 'textarea',
      required: true,
    },
    {
      name: 'platforms',
      type: 'select',
      hasMany: true,
      required: true,
      options: [
        { label: 'iOS', value: 'ios' },
        { label: 'Windows', value: 'windows' },
        { label: 'macOS', value: 'macos' },
        { label: 'Android', value: 'android' },
        { label: 'Linux', value: 'linux' },
      ],
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
    },
    {
      name: 'tags',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
    },
    {
      name: 'version',
      type: 'text',
      required: true,
    },
    {
      name: 'sizeDisplay',
      type: 'text',
      required: true,
    },
    {
      name: 'osRequirements',
      type: 'text',
      required: true,
    },
    {
      name: 'license',
      type: 'text',
      required: true,
    },
    {
      name: 'pricing',
      type: 'select',
      required: true,
      defaultValue: 'free',
      options: [
        { label: 'Open Source', value: 'open-source' },
        { label: 'Free', value: 'free' },
        { label: 'Freemium', value: 'freemium' },
        { label: 'Paid', value: 'paid' },
      ],
    },
    {
      name: 'pricingLabel',
      type: 'text',
      required: true,
    },
    {
      name: 'adFree',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'adFreeNote',
      type: 'text',
      required: true,
    },
    {
      name: 'networkRequirement',
      type: 'text',
      required: true,
    },
    {
      name: 'openSource',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'officialUrl',
      type: 'text',
      required: true,
    },
    {
      name: 'githubUrl',
      type: 'text',
    },
    {
      name: 'sameAs',
      type: 'array',
      fields: [
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'testedEnv',
      type: 'text',
      required: true,
      admin: {
        description: 'Exact OS & hardware verification string for E-E-A-T and Review JSON-LD.',
      },
    },
    {
      name: 'verifiedDate',
      type: 'text',
      required: true,
    },
    {
      name: 'rating',
      type: 'number',
      min: 1,
      max: 5,
      defaultValue: 4.8,
    },
    {
      name: 'reviewAuthor',
      type: 'text',
      required: true,
    },
    {
      name: 'bestFor',
      type: 'array',
      required: true,
      fields: [{ name: 'item', type: 'text', required: true }],
    },
    {
      name: 'skipIf',
      type: 'array',
      required: true,
      fields: [{ name: 'item', type: 'text', required: true }],
    },
    {
      name: 'downloadChannels',
      type: 'array',
      required: true,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
        {
          name: 'channelType',
          type: 'select',
          required: true,
          options: [
            { label: 'Official', value: 'official' },
            { label: 'GitHub', value: 'github' },
            { label: 'Quark Pan', value: 'quark' },
            { label: 'Lanzou', value: 'lanzou' },
            { label: 'Winget', value: 'winget' },
            { label: 'Homebrew', value: 'homebrew' },
            { label: 'App Store', value: 'appstore' },
            { label: 'Play Store', value: 'playstore' },
            { label: 'F-Droid', value: 'fdroid' },
            { label: 'Other', value: 'other' },
          ],
        },
        { name: 'note', type: 'text' },
        { name: 'extractCode', type: 'text' },
        { name: 'installCommand', type: 'text' },
      ],
    },
    {
      name: 'video',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        {
          name: 'provider',
          type: 'select',
          options: [
            { label: 'Bilibili', value: 'bilibili' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'Self-hosted', value: 'self-hosted' },
          ],
        },
        { name: 'videoId', type: 'text' },
        { name: 'embedUrl', type: 'text' },
        { name: 'watchUrl', type: 'text' },
        { name: 'durationIso', type: 'text' },
        { name: 'durationDisplay', type: 'text' },
        { name: 'uploadDate', type: 'text' },
        { name: 'thumbnailUrl', type: 'text' },
        { name: 'posterAlt', type: 'text' },
        {
          name: 'chapters',
          type: 'array',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'startOffset', type: 'number', required: true },
            { name: 'endOffset', type: 'number' },
            { name: 'summary', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'faqs',
      type: 'array',
      required: true,
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
    {
      name: 'changelog',
      type: 'array',
      fields: [
        { name: 'version', type: 'text', required: true },
        { name: 'date', type: 'text', required: true },
        {
          name: 'highlights',
          type: 'array',
          fields: [{ name: 'text', type: 'text', required: true }],
        },
      ],
    },
    {
      name: 'alternatives',
      type: 'relationship',
      relationTo: 'apps',
      hasMany: true,
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
};
