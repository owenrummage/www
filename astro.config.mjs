import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rummage.cc',
  server: {
    host: '127.0.0.1',
    port: 4321,
  },
  devToolbar: { enabled: false },
});
