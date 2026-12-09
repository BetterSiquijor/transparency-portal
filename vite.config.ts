import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import portal from './portal.config';
import { DEFAULT_API, shortNameOf } from './src/config';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Budget BetterSiquijor title, description, and canonical metadata in index.html. */
function portalHtml(api: string): Plugin {
  const siteName = `Budget ${portal.operator.name}`;
  const title = `${portal.name} · ${siteName}`;
  const description = `Every FY 2027 national budget project for ${shortNameOf(portal)} in the NEP and House Bill 10858, with source document pages, and enacted GAA budgets 2020–2026. Data from the BetterGov.ph Budget API.`;
  const url = portal.siteUrl
    ? `<link rel="canonical" href="${escape(portal.siteUrl)}" />\n    <meta property="og:url" content="${escape(portal.siteUrl)}" />`
    : '';
  return {
    name: 'portal-html',
    transformIndexHtml: (html) =>
      html
        .replaceAll('%PORTAL_TITLE%', escape(title))
        .replaceAll('%PORTAL_NAME%', escape(siteName))
        .replaceAll('%PORTAL_DESCRIPTION%', escape(description))
        .replaceAll('%PORTAL_API%', escape(api))
        .replaceAll('%PORTAL_URL_META%', url),
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const api = (env.VITE_API_BASE || portal.api || DEFAULT_API).replace(/\/+$/, '');
  return {
    plugins: [react(), portalHtml(api)],
    server: {
      host: '0.0.0.0',
      port: 5132,
      strictPort: true,
    },
    preview: { host: '0.0.0.0', port: 5132, strictPort: true },
  };
});
