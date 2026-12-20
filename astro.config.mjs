import { defineConfig } from 'astro/config';

const preview = process.env.PUBLIC_PREVIEW === '1';

export default defineConfig({
  site: 'https://rabbitholeresearch.in',
  build: { format: preview ? 'file' : 'directory', assets: 'assets' },
  trailingSlash: preview ? 'ignore' : 'always',
});
