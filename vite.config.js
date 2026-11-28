import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/countries-api': {
        target: 'https://countries.dev',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/countries-api/, ''),
      },
    },
  },
});
