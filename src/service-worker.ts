import { clientsClaim } from 'workbox-core';
import {
  cleanupOutdatedCaches,
  matchPrecache,
  precacheAndRoute,
  type PrecacheEntry,
} from 'workbox-precaching';
import { NavigationRoute, registerRoute, setCatchHandler } from 'workbox-routing';
import { CacheFirst } from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheableResponsePlugin } from 'workbox-cacheable-response';

declare global {
  interface Window {
    __WB_MANIFEST: Array<PrecacheEntry | string>;
    skipWaiting: () => Promise<void>;
  }
}

const INLINE_OFFLINE_HTML = `<!doctype html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#113A22" />
  <title>অফলাইন সংযোগ — সিতেশ দাশ ডায়েরি</title>
  <style>
    :root { --bg:#FAF6EE; --card:#FFFFFF; --border:rgba(17,58,34,.14); --text:#142219; --muted:#4B5D52; --accent:#113A22; --accent-hover:#0B2918; --accent-text:#FAF6EE; --icon-bg:#EBF1EC; --crimson:#A81B18; }
    @media (prefers-color-scheme: dark) {
      :root { --bg:#0D1511; --card:#14201A; --border:rgba(255,255,255,.12); --text:#EDE8DC; --muted:#A6B9AD; --accent:#2F7D4F; --accent-hover:#256740; --accent-text:#FFFFFF; --icon-bg:#1C2D24; --crimson:#F07D79; }
    }
    * { box-sizing:border-box; }
    html,body { margin:0; padding:0; width:100%; max-width:100%; min-height:100%; overflow-x:hidden; background:#FAF6EE; background:var(--bg); color:#142219; color:var(--text); font-family:"Hind Siliguri","Noto Sans Bengali",sans-serif; -webkit-text-size-adjust:100%; text-size-adjust:100%; }
    main { min-height:100vh; display:flex; align-items:center; justify-content:center; padding:20px; padding-top:max(20px, env(safe-area-inset-top, 0px)); padding-bottom:max(20px, env(safe-area-inset-bottom, 0px)); padding-left:max(20px, env(safe-area-inset-left, 0px)); padding-right:max(20px, env(safe-area-inset-right, 0px)); }
    .card { width:100%; max-width:440px; background:var(--card); border:1px solid var(--border); border-radius:24px; padding:32px 24px; text-align:center; box-shadow:0 12px 32px rgba(17,58,34,.08); }
    .icon-wrap { width:64px; height:64px; margin:0 auto 18px; border-radius:18px; background:var(--icon-bg); color:var(--accent); display:flex; align-items:center; justify-content:center; }
    .eyebrow { margin:0 0 6px; font-size:13px; font-weight:600; color:var(--crimson); }
    h1 { margin:0; font-family:"Noto Serif Bengali",Georgia,serif; font-size:26px; line-height:1.3; font-weight:700; }
    .message { margin:16px 0 0; font-size:16px; line-height:1.7; color:var(--muted); }
    .hint { margin:12px 0 0; font-size:13px; line-height:1.6; color:var(--muted); opacity:.9; }
    .retry-btn { margin-top:24px; width:100%; min-height:48px; border:none; border-radius:14px; background:var(--accent); color:var(--accent-text); font-family:inherit; font-size:16px; font-weight:600; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; gap:8px; }
    .retry-btn:hover { background:var(--accent-hover); }
  </style>
</head>
<body>
  <main>
    <section class="card" role="alert" aria-live="polite">
      <div class="icon-wrap" aria-hidden="true">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="2" y1="2" x2="22" y2="22" />
          <path d="M8.5 16.5a5 5 0 0 1 7 0" />
          <path d="M2 8.82a15 15 0 0 1 4.17-2.65" />
          <path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76" />
          <path d="M16.85 11.25a10 10 0 0 1 2.22 1.68" />
          <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
      </div>
      <p class="eyebrow">সিতেশ দাশ ডায়েরি</p>
      <h1>ইন্টারনেট সংযোগ প্রয়োজন</h1>
      <p class="message">প্রথমবার সব গান ডাউনলোড ও সংরক্ষণের জন্য অনুগ্রহ করে ইন্টারনেট সংযোগ চালু করে পুনরায় চেষ্টা করুন</p>
      <p class="hint">একবার সংরক্ষিত হয়ে গেলে পরবর্তীতে ইন্টারনেট ছাড়াই সব গান পড়তে পারবেন।</p>
      <button type="button" class="retry-btn" onclick="window.location.reload()">পুনরায় চেষ্টা করুন</button>
    </section>
  </main>
  <script>window.addEventListener('online', function(){ window.location.reload(); });</script>
</body>
</html>`;

async function getOfflineFallbackResponse(): Promise<Response> {
  const cachedOfflinePage =
    (await matchPrecache('offline.html')) ||
    (await matchPrecache('/offline.html'));

  if (cachedOfflinePage) {
    return cachedOfflinePage;
  }

  return new Response(INLINE_OFFLINE_HTML, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

self.skipWaiting();
clientsClaim();

// Precache all built JS/CSS/HTML (including all 320 songs), icons, portrait, offline.html, and category artworks
precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();

// Navigation requests: serve cached app shell immediately, or fall back cleanly to Bengali offline card
const navigationRoute = new NavigationRoute(
  async ({ request }) => {
    const cachedAppShell =
      (await matchPrecache('index.html')) ||
      (await matchPrecache('/index.html'));

    if (cachedAppShell) {
      return cachedAppShell;
    }

    try {
      const networkResponse = await fetch(request);
      if (networkResponse && networkResponse.ok) {
        return networkResponse;
      }
      return getOfflineFallbackResponse();
    } catch {
      return getOfflineFallbackResponse();
    }
  },
  {
    denylist: [/^\/api\//, /^\/\.well-known\//],
  }
);
registerRoute(navigationRoute);

// Runtime CacheFirst for category artwork images
registerRoute(
  /\/src\/assets\/images\/.*\.(?:jpg|jpeg|png|webp|svg)$/i,
  new CacheFirst({
    cacheName: 'category-artwork-cache',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 30,
        maxAgeSeconds: 60 * 60 * 24 * 365,
      }),
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
    ],
  })
);

// Runtime CacheFirst for lyricist portrait assets
registerRoute(
  /\/assets\/aistudio\/.*\.(?:png|jpg|jpeg|webp)$/i,
  new CacheFirst({
    cacheName: 'lyricist-assets-cache',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 10,
        maxAgeSeconds: 60 * 60 * 24 * 365,
      }),
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
    ],
  })
);

// Runtime CacheFirst for Google Fonts stylesheets & font files
registerRoute(
  /^https:\/\/fonts\.googleapis\.com\/.*/i,
  new CacheFirst({
    cacheName: 'google-fonts-cache',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 10,
        maxAgeSeconds: 60 * 60 * 24 * 365,
      }),
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
    ],
  })
);

registerRoute(
  /^https:\/\/fonts\.gstatic\.com\/.*/i,
  new CacheFirst({
    cacheName: 'gstatic-fonts-cache',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 10,
        maxAgeSeconds: 60 * 60 * 24 * 365,
      }),
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
    ],
  })
);

// Safety net: any uncaught navigation error returns the custom Bengali offline fallback page
setCatchHandler(async ({ request }) => {
  if (request.mode === 'navigate' || request.destination === 'document') {
    return getOfflineFallbackResponse();
  }
  return Response.error();
});
