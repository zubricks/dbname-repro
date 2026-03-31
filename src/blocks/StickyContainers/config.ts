import type { Block } from 'payload'

export const StickyContainers: Block = {
  slug: 'stickyContainers',
  dbName: 'block_sc1',
  interfaceName: 'IStickyContainers',
  fields: [
    {
      name: 'list',
      type: 'array',
      fields: [
        {
          name: 'image',
          type: 'array',
          fields: [
            {
              name: 'sticker',
              type: 'array',
              fields: [
                {
                  name: 'animation',
                  type: 'array',
                  fields: [
                    {
                      name: 'viewport',
                      type: 'text',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
