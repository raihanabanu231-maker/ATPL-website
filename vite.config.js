import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const spaFallbackPlugin = () => ({
  name: 'spa-fallback',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const spaRoutes = [
        '/hardware',
        '/software',
        '/solutions',
        '/partners',
        '/why-atpl',
        '/customers',
        '/about',
        '/contact',
        '/services',
        '/demos',
        '/insights',
        '/privacy',
        '/terms',
        '/factory-tour',
        '/resources'
      ];
      const pathname = req.url ? req.url.split('?')[0].replace(/\/+$/, '') : '';
      if (spaRoutes.includes(pathname) || pathname.startsWith('/insights/')) {
        req.url = '/index.html';
      }
      next();
    });
  }
});

export default defineConfig({
  plugins: [react(), spaFallbackPlugin()],
  server: {
    port: 5180,
    strictPort: true,
    open: false,
    host: true,
    watch: {
      ignored: ['**/.agents/**', '**/.git/**', '**/dist/**']
    },
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false
      }
    }
  },
  build: {
    target: 'esnext',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info'],
        passes: 2
      },
      format: {
        comments: false
      }
    },
    cssMinify: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-icons': ['lucide-react'],
          'vendor-charts': ['recharts'],
          'vendor-motion': ['framer-motion'],
          'vendor-three': ['three', '@react-three/fiber', '@react-three/drei']
        }
      }
    }
  }
});
