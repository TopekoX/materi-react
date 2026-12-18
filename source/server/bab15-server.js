// Port tanpa dependensi dari backend-api kursus (Express, folder 12-adv-starting-project/backend)
// untuk demo bab15b. Endpoint sama: GET/POST /events, GET/PATCH/DELETE /events/:id (port 8080).
// Data disimpan di memori (kursus: events.json) dan kembali ke awal bila server di-restart.
//
// Tambahan buku ini (menggantikan mengedit kode backend seperti di video):
//   DELAY=ms       jeda untuk GET /events   (lecture 364, 380)
//   POST_DELAY=ms  jeda untuk POST /events  (lecture 376)
//   FAIL=1         GET /events menjawab 500 (pengganti URL yang sengaja salah, lecture 368)
import http from 'node:http';
import { randomUUID } from 'node:crypto';

const DELAY = Number(process.env.DELAY ?? 0);
const POST_DELAY = Number(process.env.POST_DELAY ?? 0);
const FAIL = process.env.FAIL === '1';

let events = [
  {
    id: 'e1',
    title: 'A dummy event',
    date: '2023-02-22',
    image: 'https://blog.hubspot.de/hubfs/Germany/Blog_images/Optimize_Marketing%20Events%20DACH%202021.jpg',
    description: 'Join this amazing event and connect with fellow developers.',
  },
];

// Validasi sama dengan util/validation.js kursus (termasuk isValidDate yang longgar).
const isValidText = (v) => v && v.trim().length > 0;
const isValidDate = (v) => v && new Date(v) !== 'Invalid Date';
const isValidImageUrl = (v) => v && v.startsWith('http');

function validate(d, verb) {
  const errors = {};
  if (!isValidText(d.title)) errors.title = 'Invalid title.';
  if (!isValidText(d.description)) errors.description = 'Invalid description.';
  if (!isValidDate(d.date)) errors.date = 'Invalid date.';
  if (!isValidImageUrl(d.image)) errors.image = 'Invalid image.';
  return Object.keys(errors).length
    ? { message: `${verb} the event failed due to validation errors.`, errors }
    : null;
}

http
  .createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') return res.writeHead(204).end();

    const send = (code, body, delay = 0) =>
      setTimeout(() => {
        res.writeHead(code, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(body));
      }, delay);

    const m = req.url.match(/^\/events(?:\/([^/?]+))?\/?$/);
    if (!m) return send(404, { message: 'Not found.' });
    const id = m[1];

    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => {
      const body = raw ? JSON.parse(raw) : {};
      if (!id && req.method === 'GET') {
        if (FAIL) return send(500, { message: 'Something went wrong.' });
        return send(200, { events }, DELAY);
      }
      if (!id && req.method === 'POST') {
        const errs = validate(body, 'Adding');
        if (errs) return send(422, errs);
        events = [{ ...body, id: randomUUID() }, ...events];
        return send(201, { message: 'Event saved.', event: body }, POST_DELAY);
      }
      const event = events.find((e) => e.id === id);
      if (req.method === 'GET') {
        return event
          ? send(200, { event })
          : send(404, { message: 'Could not find event for id ' + id });
      }
      if (req.method === 'PATCH') {
        const errs = validate(body, 'Updating');
        if (errs) return send(422, errs);
        if (!event) return send(404, { message: 'Could not find event for id ' + id });
        events = events.map((e) => (e.id === id ? { ...body, id } : e));
        return send(200, { message: 'Event updated.', event: body });
      }
      if (req.method === 'DELETE') {
        events = events.filter((e) => e.id !== id);
        return send(200, { message: 'Event deleted.' });
      }
      send(405, { message: 'Method not allowed.' });
    });
  })
  .listen(8080, () => console.log('bab15 server di http://localhost:8080'));
