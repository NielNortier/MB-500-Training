import { defineConfig } from 'vite';

// Two builds from one source:
//   npm run build           -> dist/           Power Apps code app (pa app push)
//   npm run build:artifact  -> dist-artifact/  claude.ai artifact (index.html + assets + content)
export default defineConfig(({ mode }) => ({
  base: './',
  server: { port: 3000, strictPort: true },
  // Escape non-ASCII in JS output: some library code contains raw U+FFFD, which the artifact host refuses.
  esbuild: { charset: 'ascii' },
  build: {
    target: 'es2022',
    outDir: mode === 'artifact' ? 'dist-artifact' : 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 4000,
  },
}));
