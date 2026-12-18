// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    site: 'https://portfolio-mu-blond-11.vercel.app',
    integrations: [sitemap()],
    markdown: {
        shikiConfig: {
        themes: { dracula: 'dracula', onedark: 'one-dark-pro' },
        defaultColor: false,
        },
    }
});