import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Canonical URLs and the sitemap need the site's real address. Netlify and Vercel
// give it to the build; SITE_URL overrides them. Without any, both are left out.
const { SITE_URL, NETLIFY, URL: netlifyUrl, VERCEL_PROJECT_PRODUCTION_URL: vercelHost } = process.env;
const site = SITE_URL || (NETLIFY && netlifyUrl) || (vercelHost && `https://${vercelHost}`) || undefined;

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
