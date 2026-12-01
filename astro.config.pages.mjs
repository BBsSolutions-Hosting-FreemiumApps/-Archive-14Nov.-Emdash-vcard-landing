import { defineConfig } from 'astro/config';

// Statische build specifiek voor GitHub Pages.
// Zonder server-adapter: de landingspagina wordt volledig vooraf gerenderd.
// Let op: het bestelformulier (/api/submit met D1-database) werkt alleen op Cloudflare Pages.
export default defineConfig({
  output: 'static',
  site: 'https://bbssolutions-hosting-freemiumapps.github.io',
  base: '/vcard-landing/',
});
