/* Derlemede SURUM ve DOSYALAR doldurulur (scripts/web.mjs). */
const SURUM = '266f0051af3b';
const TABAN = '/aura/';
const DOSYALAR = ["_expo/static/js/web/[id]-155c85ebb8de482045f2728dfcbdbaaa.js","_expo/static/js/web/[id]-7469e73baf153effc0dac15889d9ee30.js","_expo/static/js/web/[id]-f913f02ca4f415841d78e17644adcdf0.js","_expo/static/js/web/__common-8788c6f7bd4971f231915c6148a8f4c2.js","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","_expo/static/js/web/_layout-051744acbb28d094e67aa2330c1631ee.js","_expo/static/js/web/_layout-1459a325cc4c9567ab07ea7d03d9aee2.js","_expo/static/js/web/ara-13d0ef9daf59db06e3997c41f6517a5e.js","_expo/static/js/web/baslangic-2a4450024ad20e6613d17bb43caf7a28.js","_expo/static/js/web/catalog-85555488bfc18216be5249fce16b35e5.js","_expo/static/js/web/dedektif-1a69087bc13d5760fe8c3df422fdbc6b.js","_expo/static/js/web/dolaba-ekle-a154372cf84fce212f54ad93793ce991.js","_expo/static/js/web/duzenle-ea8e1b950487d84632b73a692ba31bfd.js","_expo/static/js/web/entry-e69289e7685bfad93ad86e672feb0316.js","_expo/static/js/web/etiket-353d278e70c26d3f3fec62fd450f7202.js","_expo/static/js/web/gizlilik-87f9345861a383bd4fb41b60c5450ce2.js","_expo/static/js/web/hakkinda-5ea513eb006632c1b485e3842ceb47ae.js","_expo/static/js/web/index-51abc9887de639410a0949e5e1eb681e.js","_expo/static/js/web/index-d7e81d36a05f0749ab029d34d599dd07.js","_expo/static/js/web/karsilastir-1d37ceb2099c07bab99c4a401e1b669c.js","_expo/static/js/web/kur-6b4c4003014cf2780ee644b915d6fc90.js","_expo/static/js/web/orijinallik-893c0149fafb66058bc8f642873379c4.js","_expo/static/js/web/profil-daccee9f8ce6db25e8171d5361e99d15.js","_expo/static/js/web/sozluk-9483a1b1f9dc8f45d11bd3abf887f7cf.js","_expo/static/js/web/tara-3716982d278b2d25db0fdd90c8e38f83.js","_expo/static/js/web/urunler-09e633a95a93259c9fe7b4ece1f723b4.js","assets/node_modules/@expo-google-fonts/bricolage-grotesque/700Bold/BricolageGrotesque_700Bold.2f7de7a336f650f9cee5ed919cc3b003.ttf","assets/node_modules/@expo-google-fonts/figtree/400Regular/Figtree_400Regular.fde4a0ff6b61f88efd09f91f41c9a6da.ttf","assets/node_modules/@expo-google-fonts/figtree/600SemiBold/Figtree_600SemiBold.0aea8911a39371620ecd59ab2a49e642.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Feather.ca4b48e04dc1ce10bfbddb262c8b835f.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","index.html","manifest.webmanifest","simge/192.png","simge/512.png","simge/apple-touch-icon.png","simge/maskable-512.png","vendor/zxing_reader.wasm"];

// Aynı adreste başka uygulamalar da durabilir; yalnızca Aura'nın önbelleklerine dokunulur.
const KABUK = `aura-kabuk-${SURUM}`;
const OKUYUCU = 'aura-okuyucu-0870b778f2eb';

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
