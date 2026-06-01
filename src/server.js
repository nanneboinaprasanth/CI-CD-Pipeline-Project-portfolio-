const http = require('http');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');
const port = Number(process.env.PORT || 3000);

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function send(res, statusCode, body, headers = {}) {
  res.writeHead(statusCode, {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers
  });
  res.end(body);
}

function resolvePublicFile(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split('?')[0]);
  const requestedPath = cleanPath === '/' ? '/index.html' : cleanPath;
  const filePath = path.normalize(path.join(publicDir, requestedPath));

  if (!filePath.startsWith(publicDir)) {
    return null;
  }

  return filePath;
}

function createServer() {
  return http.createServer((req, res) => {
    if (req.url === '/healthz') {
      return send(
        res,
        200,
        JSON.stringify({
          status: 'ok',
          service: 'prasanth-devops-portfolio',
          uptime: Math.round(process.uptime())
        }),
        { 'Content-Type': 'application/json; charset=utf-8' }
      );
    }

    const filePath = resolvePublicFile(req.url || '/');
    if (!filePath) {
      return send(res, 403, 'Forbidden', { 'Content-Type': 'text/plain; charset=utf-8' });
    }

    fs.readFile(filePath, (error, data) => {
      if (error) {
        return send(res, 404, 'Not found', { 'Content-Type': 'text/plain; charset=utf-8' });
      }

      const ext = path.extname(filePath).toLowerCase();
      return send(res, 200, data, { 'Content-Type': contentTypes[ext] || 'application/octet-stream' });
    });
  });
}

if (require.main === module) {
  createServer().listen(port, () => {
    console.log(`Portfolio app listening on http://localhost:${port}`);
  });
}

module.exports = { createServer };
