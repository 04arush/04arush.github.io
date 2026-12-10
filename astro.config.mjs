// @ts-check
import { defineConfig } from 'astro/config';

// When a custom domain is added (e.g. 04arush.com), change `site` and add public/CNAME.
export default defineConfig({
    site: 'https://04arush.github.io',
    trailingSlash: 'ignore',
    build: { inlineStylesheets: 'auto' }
});
