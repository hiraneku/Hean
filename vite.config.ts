import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
  // Gate of Babylon math ships as a clean pure module; expose its tests through
  // `npm test` without pulling a test framework into the runtime bundle.
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2022',
  },
});
