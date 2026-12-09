import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        cennik: resolve(import.meta.dirname, 'cennik.html'),
      },
    },
  },
});