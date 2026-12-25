import { progressPlugin } from './server/progress.js';
import { defineConfig, loadEnv } from 'vite';
import { resolve } from 'node:path';

export default defineConfig(({ mode }) => ({
  plugins: [progressPlugin(loadEnv(mode, process.cwd(), 'MONGODB_'))],
  base: './',
  server: {
    watch: { ignored: ['**/.tmp-cdp-*/**'] },
    host: true,
    port: 5173
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        studio: resolve(__dirname, 'render-studio.html')
      }
    }
  }
}));
