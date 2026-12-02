import type { CollectionConfig } from 'payload';

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
  },
  fields: [
    {
      name: 'displayName',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'editor',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Community Member', value: 'member' },
      ],
    },
    {
      name: 'wechatOpenId',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        description: 'WeChat Open Platform / Service Account OpenID',
      },
    },
    {
      name: 'wechatUnionId',
      type: 'text',
      index: true,
    },
    {
      name: 'wechatAvatarUrl',
      type: 'text',
    },
  ],
};
