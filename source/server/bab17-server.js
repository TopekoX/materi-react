// API tiruan untuk demo bab17. Kursus memakai https://jsonplaceholder.typicode.com/posts;
// agar demo bisa dijalankan tanpa internet, buku ini menyajikan 10 post contoh buatan sendiri
// (BUKAN data jsonplaceholder) dengan bentuk yang sama: { userId, id, title, body }.
// Port 3002. Env DELAY=ms menunda jawaban.
import http from 'node:http';

const DELAY = Number(process.env.DELAY ?? 0);
const posts = Array.from({ length: 10 }, (_, i) => ({
  userId: 1,
  id: i + 1,
  title: `Post contoh nomor ${i + 1}`,
  body: `Ini isi post contoh nomor ${i + 1}. Data ini dibuat server tiruan buku, bukan dari jsonplaceholder.`,
}));

http
  .createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    const m = req.url.split('?')[0].match(/^\/posts(?:\/(\d+))?$/);
    const send = (code, body) =>
      setTimeout(() => {
        res.writeHead(code, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(body));
      }, DELAY);
    if (!m) return send(404, {});
    if (!m[1]) return send(200, posts);
    const p = posts.find((x) => x.id === Number(m[1]));
    return p ? send(200, p) : send(404, {});
  })
  .listen(3002, () => console.log('bab17 API di http://localhost:3002'));
