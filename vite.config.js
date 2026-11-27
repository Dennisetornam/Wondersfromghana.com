import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    // Restrict dev server file serving to project root (mitigates esbuild dev-only CVE)
    fs: { strict: true },
  },
  build: {
    // Wipe dist/ before each build so no orphan files from previous builds linger
    emptyOutDir: true,
    // Modern browser baseline — smaller, faster bundles
    target: 'es2020',
    // Built-in minifier — small + fast
    minify: 'esbuild',
    // Inline tiny assets (<4kb) directly into JS/CSS to cut request count
    assetsInlineLimit: 4096,
    // Compress CSS aggressively
    cssMinify: 'esbuild',
    // Split bundles by vendor + animation library for better caching + parallel loading
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('gsap')) return 'gsap';
          if (id.includes('framer-motion') || id.includes('motion-utils') || id.includes('motion-dom')) {
            return 'framer-motion';
          }
          if (id.includes('lenis')) return 'lenis';
          if (id.includes('react-icons')) return 'icons';
          if (id.includes('react') || id.includes('scheduler')) return 'react-vendor';
          return 'vendor';
        },
        // Human-readable chunk filenames in dist/assets/
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
    // Raise the warning threshold — with chunks split, individual chunks should now be small
    chunkSizeWarningLimit: 600,
    // Generate sourcemaps for production debugging without bloating served files
    sourcemap: false,
    // Report compressed sizes in the build log
    reportCompressedSize: true,
  },
});
