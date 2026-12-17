// Backend tiruan untuk Bab 11 (tanpa dependensi). Endpoint mengikuti backend kursus:
// GET /places, GET /user-places, PUT /user-places. Data disimpan di memori.
import http from 'node:http';

const PORT = 3000;
const place = (id, title, src, lat, lon, color) => ({ id, title, image: { src, alt: title }, lat, lon, color });
const places = [
  place('p1', 'Forest Waterfall', 'forest-waterfall.svg', 44.5588, -80.344, '#2f6b4f'),
  place('p2', 'Sahara Desert Dunes', 'desert-dunes.svg', 25.0, 0.0, '#c58a3d'),
  place('p3', 'Himalayan Peaks', 'majestic-mountains.svg', 27.9881, 86.925, '#5a7fa8'),
  place('p4', 'Caribbean Beach', 'caribbean-beach.svg', 18.2208, -66.5901, '#1f9bb0'),
  place('p5', 'Grecian Ruins', 'ruins.svg', 37.9715, 23.7257, '#8c7b66'),
  place('p6', 'Parisian Streets', 'parisian-streets.svg', 48.8566, 2.3522, '#7a5c8e'),
];
let userPlaces = [];

const svg = (color) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"><rect width="200" height="100" fill="${color}"/>` +
  `<path d="M0 100 L60 40 L100 75 L140 30 L200 100Z" fill="#00000055"/><circle cx="170" cy="22" r="12" fill="#ffe9a8"/></svg>`;

http
  .createServer((req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const delay = Number(url.searchParams.get('delay')) || 0;

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, PUT');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    const json = (status, body) => {
      console.log(`${req.method} ${url.pathname} ${status}`);
      setTimeout(() => {
        res.writeHead(status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(body));
      }, delay);
    };

    if (req.method === 'OPTIONS') return res.writeHead(204).end();

    const image = places.find((p) => url.pathname === '/' + p.image.src);
    if (image) return res.writeHead(200, { 'Content-Type': 'image/svg+xml' }).end(svg(image.color));

    if (req.method === 'GET' && url.pathname === '/places') return json(200, { places });
    if (req.method === 'GET' && url.pathname === '/user-places') return json(200, { places: userPlaces });
    if (req.method === 'POST' && url.pathname === '/__reset') {
      userPlaces = [];
      return json(200, { message: 'reset' });
    }

    if (req.method === 'PUT' && url.pathname === '/user-places') {
      let body = '';
      req.on('data', (chunk) => (body += chunk));
      req.on('end', () => {
        const data = JSON.parse(body);
        if (!Array.isArray(data.places)) {
          // Backend kursus crash di sini; tiruan ini cukup memutus koneksi
          console.log('PUT /user-places: body tanpa "places", koneksi diputus');
          return req.socket.destroy();
        }
        userPlaces = data.places;
        json(200, { message: 'User places updated!' });
      });
      return;
    }

    return json(404, { message: '404 - Not Found' });
  })
  .listen(PORT, () => console.log(`Backend Bab 11 di http://localhost:${PORT}`));
