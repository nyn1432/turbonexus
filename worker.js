import { getAssetFromKV } from '@cloudflare/kv-asset-handler';

addEventListener('fetch', event => {
  event.respondWith(handleEvent(event));
});

async function handleEvent(event) {
  const url = new URL(event.request.url);
  const pathname = url.pathname;

  // Serve main HTML pages by rewriting paths to educenter-bootstrap-main/source
  if (pathname === '/' || pathname === '') {
    url.pathname = './public/index.html';
  } else if (!pathname.includes('.') && !pathname.startsWith('./public/')) {
    // If no file extension and not requesting assets folder,
    // rewrite to source folder + .html
    url.pathname = `./public${pathname}.html`;
  }
  
  try {
    return await getAssetFromKV(event, {
      mapRequestToAsset: req => new Request(url.toString(), req)
    });
  } catch (e) {
    return new Response('Page not found', { status: 404 });
  }
}

