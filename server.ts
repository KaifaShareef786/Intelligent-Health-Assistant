import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import JSZip from 'jszip';
import { handleAgentHttpRequest } from './server/healthAgent.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'HealthSphere AI' });
  });

  app.get('/api/export/zip', async (_req, res) => {
    try {
      const rootDir = path.resolve(__dirname);
      const excludedDirs = new Set([
        'node_modules',
        'dist',
        'build',
        'coverage',
        '.git',
        '.vscode',
        '.idea',
        '__pycache__',
        '.venv',
      ]);

      const zip = new JSZip();
      const projectFolder = zip.folder('healthsphere-ai');
      if (!projectFolder) {
        return res.status(500).json({ error: 'Unable to initialize ZIP archive.' });
      }

      const addDirectory = (currentDir: string, relativeBase: string) => {
        const entries = fs.readdirSync(currentDir, { withFileTypes: true });
        for (const entry of entries) {
          if (entry.isSymbolicLink()) continue;
          const resolved = path.resolve(currentDir, entry.name);
          if (!resolved.startsWith(rootDir + path.sep)) continue;

          const relPath = relativeBase
            ? `${relativeBase}/${entry.name}`
            : entry.name;

          if (entry.isDirectory()) {
            if (excludedDirs.has(entry.name)) continue;
            addDirectory(resolved, relPath);
          } else if (entry.isFile()) {
            const isEnvSecret =
              entry.name === '.env' ||
              (entry.name.startsWith('.env.') && entry.name !== '.env.example');
            const isIgnoredArtifact =
              entry.name.endsWith('.log') ||
              entry.name.endsWith('.zip') ||
              entry.name === '.DS_Store' ||
              entry.name === 'Thumbs.db';
            if (isEnvSecret || isIgnoredArtifact) continue;

            const content = fs.readFileSync(resolved);
            projectFolder.file(relPath, content);
          }
        }
      };

      addDirectory(rootDir, '');
      const archiveBuffer = await zip.generateAsync({
        type: 'nodebuffer',
        compression: 'DEFLATE',
        compressionOptions: { level: 6 },
      });

      res.setHeader('Content-Type', 'application/zip');
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="healthsphere-ai.zip"'
      );
      return res.send(archiveBuffer);
    } catch {
      return res
        .status(500)
        .json({ error: 'Failed to generate project ZIP archive.' });
    }
  });

  app.post('/api/agent/respond', async (req, res) => {
    const result = await handleAgentHttpRequest(req.body);
    return res.status(result.status).json(result.body);
  });

  const distDir = path.resolve(__dirname, 'dist');
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    (process.env.npm_lifecycle_event === 'start' && fs.existsSync(distDir));

  if (isProduction) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`HealthSphere AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
