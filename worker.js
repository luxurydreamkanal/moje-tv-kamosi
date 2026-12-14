// Cloudflare Worker — proxy pre HTTP streamy na HTTPS stranke.
// Deploy: dash.cloudflare.com → Workers & Pages → Create Worker → vlož
// tento kod → Deploy. Potom v index.html nastav WORKER = "https://<tvoj>.workers.dev".
export default {
  async fetch(request) {
    const url = new URL(request.url);
    // Ciel je v ceste po /proxy/, napr. /proxy/http://88.212.15.50/live/.../playlist.m3u8
    const target = url.pathname.replace('/proxy/', '');
    if (!target) return new Response('Chyba: chýba cieľová URL', { status: 400 });

    const resp = await fetch(target);
    const headers = new Headers(resp.headers);
    headers.set('Access-Control-Allow-Origin', '*');
    headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
    headers.set('Access-Control-Allow-Headers', '*');

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }
    return new Response(resp.body, { status: resp.status, headers });
  },
};
