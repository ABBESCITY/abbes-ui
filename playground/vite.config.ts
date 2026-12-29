import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': new URL('./src', import.meta.url).pathname,
      '@zidian-ui/react': new URL('../packages/react/src', import.meta.url).pathname,
    },
  },
  server: {
    host: '0.0.0.0',
    strictPort: false,
    allowedHosts: ['work.zidcn.com', 'localhost', '127.0.0.1'],
  },
});
