// Port tanpa dependensi dari backend kursus (Express, folder 24 React Query/*/backend) untuk demo bab18.
// Berkas data dan gambar disalin dari kursus ke server/bab18/{data,public}. Port 3000
// (bentrok dengan server:bab11 dan server:bab13). Data di memori: kembali ke awal saat di-restart
// (kursus: events.json ditulis ulang).
// Jeda bawaan kursus: GET /events/:id, PUT, dan DELETE menjawab setelah 1 detik.
// Tambahan buku ini: env EVENTS_DELAY=ms menunda GET /events dan GET /events/images
// (untuk melihat loading dan cache), env FAIL_IMAGES=1 membuat GET /events/images gagal.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'bab18');
const EVENTS_DELAY = Number(process.env.EVENTS_DELAY ?? 0);
const FAIL_IMAGES = process.env.FAIL_IMAGES === '1';

let events = JSON.parse(fs.readFileSync(path.join(root, 'data/events.json'), 'utf8'));
const images = JSON.parse(fs.readFileSync(path.join(root, 'data/images.json'), 'utf8'));

const invalid = (e) =>
  !e.title?.trim() || !e.description?.trim() || !e.date?.trim() ||
  !e.time?.trim() || !e.image?.trim() || !e.location?.trim();

http
  .createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
    if (req.method === 'OPTIONS') return res.writeHead(204).end();

    const url = new URL(req.url, 'http://localhost');
    const send = (code, body, delay = 0) =>
      setTimeout(() => {
        res.writeHead(code, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(body));
      }, delay);

    // berkas gambar statis (express.static('public') di kursus)
    const file = path.join(root, 'public', decodeURIComponent(url.pathname));
    if (req.method === 'GET' && url.pathname !== '/' && file.startsWith(path.join(root, 'public')) && fs.existsSync(file) && fs.statSync(file).isFile()) {
      res.writeHead(200, { 'Content-Type': 'image/jpeg' });
      return fs.createReadStream(file).pipe(res);
    }

    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => {
      const body = raw ? JSON.parse(raw) : {};
      const m = url.pathname.match(/^\/events(?:\/([^/]+))?$/);
      if (!m) return send(404, { message: 'Not found.' });
      const id = m[1];

      if (req.method === 'GET' && !id) {
        const search = url.searchParams.get('search');
        const max = url.searchParams.get('max');
        let list = events;
        if (search) {
          list = list.filter((e) =>
            `${e.title} ${e.description} ${e.location}`.toLowerCase().includes(search.toLowerCase())
          );
        }
        if (max) list = list.slice(list.length - max, list.length);
        return send(200, {
          events: list.map(({ id, title, image, date, location }) => ({ id, title, image, date, location })),
        }, EVENTS_DELAY);
      }
      if (req.method === 'GET' && id === 'images') {
        if (FAIL_IMAGES) return send(500, { message: 'Images failed.' }, EVENTS_DELAY);
        return send(200, { images }, EVENTS_DELAY);
      }
      if (req.method === 'GET') {
        const e = events.find((x) => x.id === id);
        return e
          ? send(200, { event: e }, 1000)
          : send(404, { message: `For the id ${id}, no event could be found.` });
      }
      if (req.method === 'POST' && !id) {
        if (!body.event) return send(400, { message: 'Event is required' });
        if (invalid(body.event)) return send(400, { message: 'Invalid data provided.' });
        const newEvent = { id: Math.round(Math.random() * 10000).toString(), ...body.event };
        events.push(newEvent);
        return send(200, { event: newEvent });
      }
      if (req.method === 'PUT' && id) {
        if (!body.event) return send(400, { message: 'Event is required' });
        if (invalid(body.event)) return send(400, { message: 'Invalid data provided.' });
        const i = events.findIndex((x) => x.id === id);
        if (i === -1) return send(404, { message: 'Event not found' });
        events[i] = { id, ...body.event };
        return send(200, { event: events[i] }, 1000);
      }
      if (req.method === 'DELETE' && id) {
        const i = events.findIndex((x) => x.id === id);
        if (i === -1) return send(404, { message: 'Event not found' });
        events.splice(i, 1);
        return send(200, { message: 'Event deleted' }, 1000);
      }
      send(405, { message: 'Method not allowed.' });
    });
  })
  .listen(3000, () => console.log('bab18 server di http://localhost:3000'));
