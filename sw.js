/* Derlemede SURUM ve DOSYALAR doldurulur (scripts/web.mjs). */
const SURUM = '5f3993757337';
const TABAN = '/aura/';
const DOSYALAR = ["_expo/static/js/web/[id]-aa6c1cff88b7631a03e57baaa23484d4.js","_expo/static/js/web/[id]-b04a62b036cc6b01c969f2d89fa54e28.js","_expo/static/js/web/[id]-ea2aa793a79f20f42579e814e5020b9e.js","_expo/static/js/web/__common-94267aa0948991ceff9840683db2be3a.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-541d0286fed15d5b7d2a960a2534042f.js","_expo/static/js/web/_layout-dd089b545c3585cc8bb5a8766c32cc08.js","_expo/static/js/web/ara-ff69402d03d00381afbffc9469e2bbaa.js","_expo/static/js/web/baslangic-66dbb9fc4c35de7b1e4a16e7629a34ef.js","_expo/static/js/web/catalog-cc55804fa2379918977f47c46470e2c8.js","_expo/static/js/web/dedektif-b77f4e645a88a3f0fc28c492c236117c.js","_expo/static/js/web/dolaba-ekle-e598eaa47c6cc31f3b457fd62051362f.js","_expo/static/js/web/duzenle-c9c71fe090f5da9b741b80e14112ac79.js","_expo/static/js/web/entry-b50198a9fccc27f297de5b55d62057f3.js","_expo/static/js/web/etiket-48431c3c86f327242b6880884e33d7a7.js","_expo/static/js/web/gizlilik-6a2675ad837f2181ff85ced6504dba74.js","_expo/static/js/web/hakkinda-31b2260320a99ef9ed655f046139adfd.js","_expo/static/js/web/hayvan-testi-434ae432c3d73f4bd5e53b90c3524dff.js","_expo/static/js/web/index-742c279a66a1647898222906474cd9fe.js","_expo/static/js/web/index-f15850afc710de2b4128d25e92ac1295.js","_expo/static/js/web/karsilastir-f10aa085a5037535aeefad911dccc71e.js","_expo/static/js/web/kur-c5265366d1b5cd93d5ef37986c57d9fe.js","_expo/static/js/web/orijinallik-12e4b4c9f91a7882eedc22b414267ea4.js","_expo/static/js/web/profil-910b9249708b27011603571d88cd0329.js","_expo/static/js/web/sozluk-82e5d4d37b171f7e2c218a76a6f85fb4.js","_expo/static/js/web/tara-ab7cb02e7511a10b58f4ea2a71ca994e.js","_expo/static/js/web/urunler-f50dbd5beefdcada5075878aa0a9767c.js","assets/node_modules/@expo-google-fonts/bricolage-grotesque/700Bold/BricolageGrotesque_700Bold.2f7de7a336f650f9cee5ed919cc3b003.ttf","assets/node_modules/@expo-google-fonts/figtree/400Regular/Figtree_400Regular.fde4a0ff6b61f88efd09f91f41c9a6da.ttf","assets/node_modules/@expo-google-fonts/figtree/600SemiBold/Figtree_600SemiBold.0aea8911a39371620ecd59ab2a49e642.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Feather.ca4b48e04dc1ce10bfbddb262c8b835f.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","index.html","manifest.webmanifest","simge/192.png","simge/512.png","simge/apple-touch-icon.png","simge/maskable-512.png","vendor/zxing_reader.wasm"];

// Aynı adreste başka uygulamalar da durabilir; yalnızca Aura'nın önbelleklerine dokunulur.
const KABUK = `aura-kabuk-${SURUM}`;
const OKUYUCU = 'aura-okuyucu-5e5c61560500';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(KABUK).then((c) => c.addAll(DOSYALAR.map((x) => new Request(TABAN + x, { cache: 'reload' })))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('aura-') && k !== KABUK && k !== OKUYUCU).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Yeni sürüm açık ekranın altından dosya çekmesin; uygulama bir sonraki açılışta çağırır.
self.addEventListener('message', (e) => {
  if (e.data === 'gec') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(TABAN)) return;
  if (e.request.mode === 'navigate') e.respondWith(shell(e.request));
  else if (url.pathname.startsWith(`${TABAN}vendor/ocr/`)) e.respondWith(cacheFirst(OKUYUCU, e.request));
  else e.respondWith(cacheFirst(KABUK, e.request));
});

async function shell(request) {
  const cache = await caches.open(KABUK);
  return (await cache.match(`${TABAN}index.html`)) ?? fetch(request);
}

async function cacheFirst(name, request) {
  const cache = await caches.open(name);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok && response.status === 200) await cache.put(request, response.clone()).catch(() => undefined);
  return response;
}
