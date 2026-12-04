import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  site: 'https://ntools.us.ci',
  integrations: [react(), keystatic()],
  adapter: node({ mode: 'standalone' }),
  output: 'static',
});
