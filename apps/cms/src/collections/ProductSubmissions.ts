import type { CollectionConfig } from 'payload';

export const ProductSubmissions: CollectionConfig = {
  slug: 'product-submissions',
  admin: {
    useAsTitle: 'appName',
    defaultColumns: [
      'appName',
      'submitterRole',
      'submitterNickname',
      'pricingModel',
      'status',
      'createdAt',
    ],
  },
  access: {
    // Allow authenticated WeChat users (via frontend form) to create pending submissions
    create: () => true,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'appName',
      type: 'text',
      required: true,
    },
    {
      name: 'tagline',
      type: 'text',
      required: true,
    },
    {
      name: 'officialUrl',
      type: 'text',
      required: true,
    },
    {
      name: 'submitterRole',
      type: 'select',
      required: true,
      defaultValue: 'user_recommend',
      options: [
        { label: 'User Recommendation (网友安利好软)', value: 'user_recommend' },
        { label: 'Official Developer (开发者自荐)', value: 'official_developer' },
      ],
    },
    {
      name: 'platforms',
      type: 'select',
      hasMany: true,
      required: true,
      options: [
        { label: 'Windows', value: 'windows' },
        { label: 'macOS', value: 'macos' },
        { label: 'iOS', value: 'ios' },
        { label: 'Android', value: 'android' },
        { label: 'Linux', value: 'linux' },
      ],
    },
    {
      name: 'categorySlug',
      type: 'text',
      required: true,
    },
    {
      name: 'pricingModel',
      type: 'select',
      required: true,
      defaultValue: 'open-source',
      options: [
        { label: 'Open Source (开源免费)', value: 'open-source' },
        { label: 'Free (免费无广)', value: 'free' },
        { label: 'Freemium (免费增值)', value: 'freemium' },
        { label: 'Paid (买断/订阅)', value: 'paid' },
      ],
    },
    {
      name: 'highlights',
      type: 'textarea',
      required: true,
    },
    {
      name: 'screenshotUrls',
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
      name: 'videoUrl',
      type: 'text',
    },
    {
      name: 'submitterWechatOpenId',
      type: 'text',
      required: true,
      index: true,
    },
    {
      name: 'submitterNickname',
      type: 'text',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending_review',
      index: true,
      options: [
        { label: 'Pending Review (待审核)', value: 'pending_review' },
        { label: 'Approved (已通过)', value: 'approved' },
        { label: 'Rejected (已驳回)', value: 'rejected' },
      ],
    },
  ],
};
