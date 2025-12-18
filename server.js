const http = require('http');
const { readFileSync, existsSync } = require('fs');
const { join, extname } = require('path');

const port = process.env.PORT || 3000;
const root = __dirname;

const mime = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};


const preloadFiles = ['index.html', 'script.js', 'styles.css'].reduce(
  (acc, file) => {
    const fullPath = join(root, file);
    if (existsSync(fullPath)) {
      acc[`/${file}`] = {
        data: readFileSync(fullPath),
        type: mime[extname(fullPath)] || 'application/octet-stream'
      };
    }
    return acc;
  },
  {}
);

const server = http.createServer((req, res) => {
  const path = req.url === '/' ? '/index.html' : req.url.split('?')[0];

  if (preloadFiles[path]) {
    res.writeHead(200, {
      'Content-Type': preloadFiles[path].type,
      'Cache-Control': 'no-cache'
    });
    res.end(preloadFiles[path].data);
    return;
  }

  const filePath = join(root, path);
  if (!existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
    return;
  }

  const ext = extname(filePath).toLowerCase();
  const contentType = mime[ext] || 'application/octet-stream';

  try {
    const data = readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-cache' });
    res.end(data);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Server error');
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

