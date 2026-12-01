import { defineConfig } from 'vite';

export default defineConfig({
  base: '/Weather-App/',
  test: {
    globals: true,
    environment: 'jsdom',
  },
});
