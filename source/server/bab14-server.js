// Backend tiruan pengganti Firebase untuk demo bab14b (Section 21).
// Tanpa dependensi. Jalankan: npm run server:bab14  (port 3001; DELAY=ms, default 800)
//
// Meniru dua perilaku Firebase Realtime Database yang dibahas di video:
//  - GET /cart.json  -> isi node `cart`, atau `null` bila belum pernah disimpan
//  - PUT /cart.json  -> MENIMPA seluruh node dengan body JSON
//  - Array kosong tidak disimpan (jadi key `items` hilang) -> kasus "items undefined" di lecture 339
// Path lain (mis. /cart tanpa .json) menjawab 404, meniru video saat ".json" sengaja dihapus.
import http from 'node:http';

const PORT = 3001;
const DELAY = Number(process.env.DELAY ?? 800);
let cart = null;

const strip = (v) => {
  if (Array.isArray(v)) return v.length ? v.map(strip) : undefined;
  if (v && typeof v === 'object') {
    const o = {};
    for (const [k, x] of Object.entries(v)) {
      const s = strip(x);
      if (s !== undefined) o[k] = s;
    }
    return Object.keys(o).length ? o : undefined;
  }
  return v;
};

http
  .createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,PUT,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') return res.writeHead(204).end();
    const send = (code, body) =>
      setTimeout(() => {
        res.writeHead(code, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(body));
      }, DELAY);
    if (req.url !== '/cart.json') return send(404, { error: 'Not found' });
    if (req.method === 'GET') return send(200, cart);
    if (req.method === 'PUT') {
      let data = '';
      req.on('data', (c) => (data += c));
      req.on('end', () => {
        cart = strip(JSON.parse(data || 'null')) ?? null;
        console.log('PUT /cart.json ->', JSON.stringify(cart));
        send(200, cart);
      });
      return;
    }
    send(405, { error: 'Method not allowed' });
  })
  .listen(PORT, () => console.log(`bab14 server di http://localhost:${PORT} (delay ${DELAY}ms)`));
