import { getAssetFromKV } from '@cloudflare/kv-asset-handler';

addEventListener('fetch', event => {
  event.respondWith(handleEvent(event));
});

async function handleEvent(event) {
  const url = new URL(event.request.url);
  const pathname = url.pathname;

  if (pathname === '/' || pathname === '') {
    url.pathname = '/index.html';
  } else if (!pathname.includes('.') && !pathname.startsWith('/public/')) {
    url.pathname = `/public${pathname}.html`;
  }
  
  try {
    return await getAssetFromKV(event, {
      mapRequestToAsset: req => new Request(url.toString(), req)
    });
  } catch (e) {
    return new Response('Page not found', { status: 404 });
  }
}

