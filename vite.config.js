import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import seoPages from './seo-pages.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    base: env.VITE_BASE || '/',
    plugins: [react(), seoPages()],
  };
});
