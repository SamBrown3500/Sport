import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { site } from './src/site';
import { robotsTxt, sitemapXml } from './src/lib/pages';

// Builds one self-contained index.html, so the preview can be hosted anywhere.
export default defineConfig({
  plugins: [
    react(),
    viteSingleFile(),
    // Fills %SITE_NAME%, %SITE_DESCRIPTION% and %SITE_DOMAIN% in index.html from src/site.ts.
    { name: 'site-name', transformIndexHtml: (html) => html.replaceAll('%SITE_NAME%', site.name).replaceAll('%SITE_DESCRIPTION%', site.description).replaceAll('%SITE_DOMAIN%', site.domain) },
    // Writes dist/sitemap.xml (every season, team, player, narrative and trade page) and dist/robots.txt for search engines.
    {
      name: 'sitemap',
      apply: 'build',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml() });
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt() });
      },
    },
  ],
});
