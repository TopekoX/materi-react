// Server statis kecil untuk mencoba hasil build (folder dist) seperti di lecture 407.
//   node server/spa-server.js <folder> [port]        -> hanya mengirim berkas yang ada (404 bila tidak ada)
//   SPA=1 node server/spa-server.js <folder> [port]  -> bila berkas tidak ada, kirim index.html
// SPA=1 setara dengan "configure as a single-page app" di Firebase Hosting (rewrite "**" -> /index.html).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve(process.argv[2] ?? 'dist');
const port = Number(process.argv[3] ?? 5180);
const SPA = process.env.SPA === '1';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };

http
  .createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    let file = path.join(dir, url === '/' ? 'index.html' : url);
    if (!file.startsWith(dir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      if (!SPA) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('404 Not Found: ' + url);
      }
      file = path.join(dir, 'index.html');
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  })
  .listen(port, () => console.log(`spa-server (${SPA ? 'SPA fallback' : 'statis biasa'}) ${dir} di http://localhost:${port}`));
