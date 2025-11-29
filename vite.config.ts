import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { VitePWA } from "vite-plugin-pwa";
import legacy from "@vitejs/plugin-legacy";
import { createWriteStream } from "node:fs";
import path from "path";
import viteCompression from 'vite-plugin-compression';

// Gera o sitemap após o build
function generateSitemap() {
  return {
    name: 'generate-sitemap',
    closeBundle: async () => {
      try {
        const { SitemapStream } = await import('sitemap');
        const sitemap = new SitemapStream({
          hostname: 'https://seu-dominio.com',
        });
        
        const writeStream = createWriteStream('./dist/sitemap.xml');
        sitemap.pipe(writeStream);
        
        // Adicione suas rotas aqui
        const routes = ['/', '/sobre', '/contato'];
        routes.forEach(route => sitemap.write(route));
        
        sitemap.end();
        await new Promise<void>((resolve) => {
          writeStream.on('finish', () => resolve());
        });
      } catch (error) {
        console.warn('Erro ao gerar sitemap:', error);
      }
    }
  };
}

export default defineConfig({
  plugins: [
    react(), // Fast Refresh já está habilitado por padrão no modo de desenvolvimento
    // Geração de arquivos .gz e .br
    viteCompression({
      verbose: true,
      disable: false,
      threshold: 10240,
      algorithm: 'gzip',
      ext: '.gz',
    }),
    viteCompression({
      verbose: true,
      disable: false,
      threshold: 10240,
      algorithm: 'brotliCompress',
      ext: '.br',
    }),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'robots.txt', 'apple-touch-icon.png'],
      manifest: {
        name: 'Gestão',
        short_name: 'Gestão',
        description: 'Aplicação de Gestão',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
    legacy({
      targets: ['defaults', 'not IE 11'],
    }),
    generateSitemap(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    sourcemap: false, // Desativa sourcemaps em produção
    minify: 'terser',
    cssMinify: true,
    target: 'esnext',
    modulePreload: true,
    reportCompressedSize: true,
    chunkSizeWarningLimit: 1000, // 1MB
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info'],
        passes: 2,
      },
      format: {
        comments: false,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
              return 'vendor';
            }
            if (id.includes('@radix-ui')) {
              return 'ui';
            }
            return 'vendor-other';
          }
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const name = assetInfo.name || 'asset';
          const info = name.split('.');
          const ext = info.length > 1 ? info[info.length - 1] : 'other';
          
          if (/\.(png|jpe?g|svg|gif|tiff|bmp|ico|webp)$/i.test(name)) {
            return `assets/images/[name]-[hash][extname]`;
          }
          if (/\.(woff|woff2|eot|ttf|otf)$/i.test(name)) {
            return `assets/fonts/[name]-[hash][extname]`;
          }
          if (/\.(css)$/i.test(name)) {
            return `assets/css/[name]-[hash][extname]`;
          }
          return `assets/${ext}/[name]-[hash][extname]`;
        },
      },
    },
  },
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
  },
});
