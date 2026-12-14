import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

const CATEGORY_ARTWORK_URLS = [
  '/src/assets/images/baba_lokenath_portrait_1797229050297.jpg',
  '/src/assets/images/cat_kirtan_gurubandana_1797228374526.jpg',
  '/src/assets/images/cat_dhamail_folk_1797228375169.jpg',
  '/src/assets/images/cat_bicched_separation_1797228376803.jpg',
  '/src/assets/images/cat_sanyas_nimai_1797228377370.jpg',
  '/src/assets/images/cat_regional_sylhet_1797228376469.jpg',
];

function getFileRevision(publicUrl: string): string {
  const filePath = path.resolve(__dirname, publicUrl.replace(/^\//, ''));
  if (!fs.existsSync(filePath)) return 'v1';
  const hash = crypto.createHash('md5').update(fs.readFileSync(filePath)).digest('hex');
  return hash.slice(0, 12);
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        strategies: 'generateSW',
        registerType: 'autoUpdate',
        injectRegister: 'auto',
        filename: 'service-worker.js',
        manifestFilename: 'manifest.json',
        includeAssets: [],
        includeManifestIcons: false,
        manifest: {
          id: '/',
          name: 'সিতেশ দাশ ডায়েরি',
          short_name: 'সিতেশ ডায়েরি',
          description:
            'গীতিকার সিতেশ চন্দ্র দাশ-এর বাংলা গানের সম্পূর্ণ অফলাইন গীতিকথা সংকলন।',
          lang: 'bn',
          theme_color: '#113A22',
          background_color: '#FAF6EE',
          display: 'standalone',
          orientation: 'portrait-primary',
          start_url: '/',
          scope: '/',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,json,woff2}'],
          globIgnores: [
            '**/assets/aistudio/sitesh_das_all_song_*',
            '**/assets/aistudio/Screenshot_*',
            '**/assets/aistudio/file_*',
            '**/manifest.json',
            '**/.well-known/**',
          ],
          additionalManifestEntries: CATEGORY_ARTWORK_URLS.map((url) => ({
            url,
            revision: getFileRevision(url),
          })),
          navigateFallback: 'index.html',
          navigateFallbackDenylist: [/^\/api\//, /^\/\.well-known\//],
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          runtimeCaching: [
            {
              urlPattern: /\/src\/assets\/images\/.*\.(?:jpg|jpeg|png|webp|svg)$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'category-artwork-cache',
                expiration: {
                  maxEntries: 30,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /\/assets\/aistudio\/.*\.(?:png|jpg|jpeg|webp)$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'lyricist-assets-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
