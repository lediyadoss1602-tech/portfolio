import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(__dirname, '.data');
const MESSAGES_FILE = path.join(DATA_DIR, 'contact-messages.json');

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

interface StoredContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

async function saveContactMessage(entry: StoredContactMessage): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let existing: StoredContactMessage[] = [];
  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf8');
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed as StoredContactMessage[];
    }
  } catch {
    existing = [];
  }
  existing.unshift(entry);
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(existing.slice(0, 200), null, 2), 'utf8');
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as ContactPayload;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    const errors: Record<string, string> = {};
    if (name.length < 2 || name.length > 100) {
      errors.name = 'Please enter your name (2–100 characters).';
    }
    if (!isValidEmail(email) || email.length > 160) {
      errors.email = 'Please enter a valid email address.';
    }
    if (subject.length < 2 || subject.length > 140) {
      errors.subject = 'Please enter a short subject (2–140 characters).';
    }
    if (message.length < 10 || message.length > 2000) {
      errors.message = 'Please enter a message (10–2000 characters).';
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please check the highlighted fields.',
        errors,
      });
      return;
    }

    const entry: StoredContactMessage = {
      id: crypto.randomUUID(),
      name,
      email,
      subject,
      message,
      receivedAt: new Date().toISOString(),
    };

    try {
      await saveContactMessage(entry);
      res.status(201).json({
        ok: true,
        id: entry.id,
        receivedAt: entry.receivedAt,
        message: 'Inquiry validated and saved on the portfolio server.',
      });
    } catch {
      res.status(500).json({
        ok: false,
        error: 'Unable to save your message right now. Please email lediyadoss1602@gmail.com directly.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err: unknown) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
