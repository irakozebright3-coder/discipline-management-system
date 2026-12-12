import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  build: {
    // The 3D hero (three.js, ~460 kB) is one lazily loaded chunk that only the landing page uses; everything
    // else is far smaller. The limit sits just above it so only a NEW oversized file triggers the warning.
    chunkSizeWarningLimit: 520,
    rollupOptions: {
      output: {
        // Stable vendor code in its own files: browsers keep them cached across site updates.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('/three/')) return undefined;                       // already lazy via the 3D hero
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'vendor-react';
          if (/node_modules\/(react-router|react-router-dom|@remix-run)\//.test(id)) return 'vendor-router';
          if (id.includes('@supabase')) return 'vendor-supabase';
          return undefined;
        }
      }
    }
  },

  plugins: [react()]
});
