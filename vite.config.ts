import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { site } from './src/site';
import { robotsTxt, sitemapXml } from './src/lib/pages';
import { llmsTxt } from './src/lib/llms';

// `vite build` makes the live site: index.html plus one shared script, then
// scripts/prerender.tsx writes a ready-made page for every address (npm run build).
// `vite build --mode preview` makes one self-contained dist-preview/index.html for
// the hosted preview, which can live anywhere (npm run build:preview).
// The live build keeps every photo as its own file (assetsInlineLimit 0) so the
// ready-made pages can point at it.
export default defineConfig(({ mode }) => ({
  build: { chunkSizeWarningLimit: 4000, ...(mode === 'preview' ? { outDir: 'dist-preview' } : { assetsInlineLimit: 0 }) },
  plugins: [
    react(),
    ...(mode === 'preview' ? [viteSingleFile()] : []),
    // Fills %SITE_NAME%, %SITE_DESCRIPTION% and %SITE_DOMAIN% in index.html from src/site.ts.
    { name: 'site-name', transformIndexHtml: (html) => html.replaceAll('%SITE_NAME%', site.name).replaceAll('%SITE_DESCRIPTION%', site.description).replaceAll('%SITE_DOMAIN%', site.domain) },
    // Writes dist/sitemap.xml (every season, team, player, narrative and trade page), dist/robots.txt for search engines and dist/llms.txt for AI assistants.
    {
      name: 'sitemap',
      apply: 'build',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml() });
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt() });
        if (mode !== 'preview') this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() });
      },
    },
  ],
}));
