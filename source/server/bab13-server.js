// Backend tiruan untuk Bab 13 (OpinionBoard), tanpa dependensi. Endpoint mengikuti backend kursus:
// GET /opinions, POST /opinions, POST /opinions/:id/upvote, POST /opinions/:id/downvote.
// Data disimpan di memori (bukan db.json) dan ada jeda 1 detik pada POST, seperti backend aslinya.
// Tambahkan ?fail=1 pada URL upvote untuk memaksa balasan 500.
import http from 'node:http';

const PORT = 3000;
// Jeda POST bisa diubah: DELAY=4000 npm run server:bab13 (default 1000 ms, seperti backend kursus).
const DELAY = Number(process.env.DELAY) || 1000;
const opinions = [
  { id: 1, userName: 'Maximilian Schwarzmüller', title: 'Do yourself a favor and learn React!', body: "React is an amazing JavaScript library!\n\nDespite all it's shortcomings.", votes: 0 },
  { id: 2, userName: 'Maximilian Schwarzmüller', title: 'React has more depth than you might first think!', body: "React is a great library to learn, but it's not just about the basics. Dive deeper!\nFor example with this course!", votes: 0 },
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    const json = (status, body) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(body));
    };
    if (req.method === 'OPTIONS') return json(204, {});

    if (req.method === 'GET' && url.pathname === '/opinions') return json(200, opinions);

    if (req.method === 'POST' && url.pathname === '/opinions') {
      let raw = '';
      for await (const chunk of req) raw += chunk;
      const { userName, title, body } = JSON.parse(raw || '{}');
      await sleep(DELAY);
      if (!userName || !title || !body) return json(400, { error: 'User name, title and opinion body are required.' });
      const opinion = { id: Date.now(), votes: 0, userName, title, body };
      opinions.unshift(opinion);
      return json(201, opinion);
    }

    const vote = url.pathname.match(/^\/opinions\/(\d+)\/(upvote|downvote)$/);
    if (req.method === 'POST' && vote) {
      await sleep(DELAY);
      if (url.searchParams.has('fail')) return json(500, { error: 'Error upvoting opinion.' });
      const opinion = opinions.find((o) => o.id === Number(vote[1]));
      if (!opinion) return json(404, { error: 'Opinion not found.' });
      opinion.votes += vote[2] === 'upvote' ? 1 : -1;
      return json(200, opinion);
    }

    json(404, { error: 'Not found' });
  })
  .listen(PORT, () => console.log(`Backend Bab 13 di http://localhost:${PORT}`));
