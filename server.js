const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const HOST = '0.0.0.0';
const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const capabilities = {
  service: 'TokView API',
  version: '0.2.0',
  hosting: 'Local Windows PC',
  network: 'LAN only (use your private Wi-Fi)',
  capabilities: {
    health: true,
    capabilities: true,
    officialTikTokCreatorEmbed: true,
    arbitraryPublicProfileLookup: false,
    reposts: false,
    stories: false,
    followerLists: false,
    followingLists: false
  },
  note: 'TikTok does not provide arbitrary public-profile lookup through its official Display API. No scraping or account-session access is used.'
};

function sendJson(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(JSON.stringify(body, null, 2));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  if (url.pathname === '/api/health') {
    return sendJson(res, 200, {
      ok: true,
      service: 'TokView API',
      version: '0.2.0',
      hosting: 'Local Windows PC',
      mode: 'home-network'
    });
  }

  if (url.pathname === '/api/capabilities') {
    return sendJson(res, 200, capabilities);
  }

  if (url.pathname.startsWith('/api/')) {
    return sendJson(res, 404, { error: 'API route not found' });
  }

  let requestedPath;
  try {
    requestedPath = decodeURIComponent(url.pathname);
  } catch {
    return sendJson(res, 400, { error: 'Invalid URL path' });
  }

  if (requestedPath === '/') requestedPath = '/index.html';
  const filePath = path.resolve(ROOT, '.' + requestedPath);

  if (!filePath.startsWith(ROOT + path.sep) || path.basename(filePath).startsWith('.')) {
    return sendJson(res, 403, { error: 'Forbidden' });
  }

  fs.stat(filePath, (statError, stat) => {
    if (statError || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found');
    }

    res.writeHead(200, {
      'Content-Type': types[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store'
    });

    if (req.method === 'HEAD') return res.end();
    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
      if (!res.headersSent) res.writeHead(500);
      res.end('Server error');
    });
    stream.pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log('TokView is running.');
  console.log('On this PC: http://localhost:' + PORT);
  console.log('On your home Wi-Fi: http://<this-PC-local-IP>:' + PORT);
  console.log('Keep this window open while using TokView.');
});
