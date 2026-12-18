// Port tanpa dependensi dari backend-api kursus (Express + jsonwebtoken + bcryptjs, folder
// 22 Authentication/09-finished/backend) untuk demo bab16. Port 8080 (bentrok dengan server:bab15).
// Beda dari kursus: JWT HS256 dibuat dengan node:crypto (bukan paket jsonwebtoken), kata sandi
// di-hash dengan scrypt (bukan bcrypt), dan data disimpan di memori (kursus: events.json).
// Perilaku, endpoint, kode status, dan pesan galat meniru kursus:
//   POST /signup, POST /login -> { token }; GET /events dan GET /events/:id terbuka;
//   POST/PATCH/DELETE /events wajib header "Authorization: Bearer <token>"; token berlaku 1 jam.
// Tambahan buku ini: env TOKEN_TTL=detik untuk mempersingkat umur token di sisi server.
import http from 'node:http';
import crypto from 'node:crypto';

const KEY = 'supersecret';
const TTL = Number(process.env.TOKEN_TTL ?? 3600);

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const sign = (data) => crypto.createHmac('sha256', KEY).update(data).digest('base64url');
function createToken(email) {
  const now = Math.floor(Date.now() / 1000);
  const body = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ email, iat: now, exp: now + TTL })}`;
  return `${body}.${sign(body)}`;
}
function verifyToken(token) {
  const [h, p, s] = token.split('.');
  if (!s || sign(`${h}.${p}`) !== s) throw new Error('bad signature');
  const payload = JSON.parse(Buffer.from(p, 'base64url').toString());
  if (payload.exp < Date.now() / 1000) throw new Error('expired');
  return payload;
}
const hashPw = (pw) => {
  const salt = crypto.randomBytes(16).toString('hex');
  return `${salt}:${crypto.scryptSync(pw, salt, 32).toString('hex')}`;
};
const checkPw = (pw, stored) => {
  const [salt, hash] = stored.split(':');
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), crypto.scryptSync(pw, salt, 32));
};

const isValidText = (v, min = 1) => v && v.trim().length >= min;
const isValidDate = (v) => v && new Date(v) !== 'Invalid Date';
const isValidImageUrl = (v) => v && v.startsWith('http');
const isValidEmail = (v) => v && v.includes('@');

let users = [];
let events = [
  {
    id: 'e1',
    title: 'A dummy event',
    date: '2023-02-22',
    image: 'https://blog.hubspot.de/hubfs/Germany/Blog_images/Optimize_Marketing%20Events%20DACH%202021.jpg',
    description: 'Join this amazing event and connect with fellow developers.',
  },
];

function validateEvent(d, verb) {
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
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
    if (req.method === 'OPTIONS') return res.writeHead(204).end();

    const send = (code, body) => {
      res.writeHead(code, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(body));
    };

    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => {
      const body = raw ? JSON.parse(raw) : {};
      const path = req.url.split('?')[0].replace(/\/$/, '');

      if (req.method === 'POST' && path === '/signup') {
        const errors = {};
        if (!isValidEmail(body.email)) errors.email = 'Invalid email.';
        else if (users.find((u) => u.email === body.email)) errors.email = 'Email exists already.';
        if (!isValidText(body.password, 6))
          errors.password = 'Invalid password. Must be at least 6 characters long.';
        if (Object.keys(errors).length)
          return send(422, { message: 'User signup failed due to validation errors.', errors });
        users.push({ email: body.email, password: hashPw(body.password), id: crypto.randomUUID() });
        return send(201, { message: 'User created.', user: { email: body.email }, token: createToken(body.email) });
      }
      if (req.method === 'POST' && path === '/login') {
        const user = users.find((u) => u.email === body.email);
        if (!user) return send(401, { message: 'Authentication failed.' });
        if (!checkPw(body.password ?? '', user.password))
          return send(422, {
            message: 'Invalid credentials.',
            errors: { credentials: 'Invalid email or password entered.' },
          });
        return send(200, { token: createToken(body.email) });
      }

      const m = path.match(/^\/events(?:\/([^/]+))?$/);
      if (!m) return send(404, { message: 'Not found.' });
      const id = m[1];

      if (req.method === 'GET') {
        if (!id) return send(200, { events });
        const ev = events.find((e) => e.id === id);
        return ev ? send(200, { event: ev }) : send(404, { message: 'Could not find event for id ' + id });
      }

      // Semua method lain: seperti router.use(checkAuth) di kursus.
      const frag = (req.headers.authorization || '').split(' ');
      if (frag.length !== 2) return send(401, { message: 'Not authenticated.' });
      try {
        verifyToken(frag[1]);
      } catch {
        return send(401, { message: 'Not authenticated.' });
      }

      if (req.method === 'POST' && !id) {
        const errs = validateEvent(body, 'Adding');
        if (errs) return send(422, errs);
        events = [{ ...body, id: crypto.randomUUID() }, ...events];
        return send(201, { message: 'Event saved.', event: body });
      }
      if (req.method === 'PATCH' && id) {
        const errs = validateEvent(body, 'Updating');
        if (errs) return send(422, errs);
        if (!events.find((e) => e.id === id)) return send(404, { message: 'Could not find event for id ' + id });
        events = events.map((e) => (e.id === id ? { ...body, id } : e));
        return send(200, { message: 'Event updated.', event: body });
      }
      if (req.method === 'DELETE' && id) {
        events = events.filter((e) => e.id !== id);
        return send(200, { message: 'Event deleted.' });
      }
      send(405, { message: 'Method not allowed.' });
    });
  })
  .listen(8080, () => console.log('bab16 server di http://localhost:8080'));
