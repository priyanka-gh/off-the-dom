// A small API for "fetch, offline and flaky networks". No CORS headers on purpose.
// The emulator reaches the Mac's 127.0.0.1 as 10.0.2.2.
import http from 'node:http';
const t0 = Date.now();
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  console.log(`${Date.now() - t0} ms  ${req.method} ${url.pathname}${url.search}  cookie: ${req.headers.cookie ?? '-'}`);
  if (url.pathname === '/hello') return res.end(JSON.stringify({ hello: 'world' }));
  if (url.pathname === '/500') { res.statusCode = 500; return res.end('server error'); }
  if (url.pathname === '/setcookie') { res.setHeader('Set-Cookie', 'session=abc; Path=/'); return res.end('set'); }
  if (url.pathname === '/echo-cookie') return res.end(req.headers.cookie ?? '(none)');
  if (url.pathname === '/slow') return setTimeout(() => res.end('finally'), Number(url.searchParams.get('ms') ?? 30000));
  res.statusCode = 404; res.end('not found');
}).listen(8090, '127.0.0.1', () => console.log('listening on 127.0.0.1:8090'));

// A second origin for the Chrome run: the page lives on 127.0.0.1:8091.
http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.end(req.url === '/' ? '<p>app</p>' : 'relative ok');
}).listen(8091, '127.0.0.1');
