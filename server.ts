import express from 'express';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = import.meta.dirname;
const distDir = path.resolve(rootDir, 'dist');
const distIndex = path.join(distDir, 'index.html');
const port = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();

  app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  app.get('/healthz', (_req, res) => {
    res.status(200).send('ok');
  });

  if (fs.existsSync(distIndex)) {
    app.use(express.static(distDir, { index: 'index.html', maxAge: '1h' }));
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      res.sendFile(distIndex);
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
