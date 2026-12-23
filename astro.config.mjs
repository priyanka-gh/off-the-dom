import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Replace with the real domain before deploying: canonical URLs and the sitemap use it.
export default defineConfig({
  site: 'https://example.com',
  integrations: [mdx(), sitemap({ filter: (page) => !page.endsWith('/kit/') })],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'one-dark-pro' },
      defaultColor: false,
      // A complete React Native sample written as ```tsx run gets an "open it in Expo Snack" link.
      transformers: [
        {
          pre(node) {
            if ((this.options.lang === 'tsx' || this.options.lang === 'jsx') && /\brun\b/.test(this.options.meta?.__raw ?? '')) {
              node.properties['data-run'] = encodeURIComponent(this.source);
            }
          },
        },
      ],
    },
  },
});
