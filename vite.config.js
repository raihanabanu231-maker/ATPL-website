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
        '/customers',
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
        '/resources',
        '/login',
        '/admin'
      ];
      const pathname = req.url ? req.url.split('?')[0].replace(/\/+$/, '') : '';
      if (spaRoutes.includes(pathname) || pathname.startsWith('/insights/')) {
        req.url = '/index.html';
      }
      next();
    });
  }
});

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), spaFallbackPlugin()],
  server: {
    port: 5180,
    strictPort: true,
    open: false,
    host: true,
    watch: {
      ignored: ['**/.agents/**', '**/.git/**', '**/dist/**', '**/*.zip']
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
    minify: isSsrBuild ? false : 'terser',
    terserOptions: isSsrBuild ? undefined : {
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
    rollupOptions: isSsrBuild ? {} : {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-icons': ['lucide-react'],
          'vendor-motion': ['framer-motion']
        }
      }
    }
  }
}));
