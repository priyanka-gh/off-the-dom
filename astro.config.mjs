import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Canonical URLs and the sitemap need the site's real address. Build with it once it is known:
// SITE_URL=https://the-real-address npm run build. Without it, both are left out.
const site = process.env.SITE_URL;

export default defineConfig({
  site,
  integrations: [mdx(), ...(site ? [sitemap({ filter: (page) => !page.endsWith('/kit/') })] : [])],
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
