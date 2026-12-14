import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ConsultationPayload {
  name: string;
  email: string;
  country: string;
  businessType: 'e-commerce' | 'IT services' | 'other';
  hasUsCompany: 'Yes' | 'No';
  helpNeeded: string;
}

const VALID_BUSINESS_TYPES = new Set(['e-commerce', 'IT services', 'other']);
const VALID_COMPANY_CHOICES = new Set(['Yes', 'No']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function createApp() {
  const app = express();
  app.use(express.json({limit: '32kb'}));
  app.use(express.urlencoded({extended: true, limit: '32kb'}));

  const dataDir = path.resolve(__dirname, 'data');
  const submissionsFile = path.join(dataDir, 'consultations.json');

  app.post('/api/consultation', (req, res) => {
    const body = req.body as Partial<ConsultationPayload>;

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const country = typeof body.country === 'string' ? body.country.trim() : '';
    const businessType =
      typeof body.businessType === 'string' ? body.businessType.trim() : '';
    const hasUsCompany =
      typeof body.hasUsCompany === 'string' ? body.hasUsCompany.trim() : '';
    const helpNeeded =
      typeof body.helpNeeded === 'string' ? body.helpNeeded.trim() : '';

    if (!name || name.length > 200) {
      res.status(400).json({error: 'Please enter your name.'});
      return;
    }
    if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
      res.status(400).json({error: 'Please enter a valid email address.'});
      return;
    }
    if (!country || country.length > 150) {
      res.status(400).json({error: 'Please enter your country of residence.'});
      return;
    }
    if (!VALID_BUSINESS_TYPES.has(businessType)) {
      res.status(400).json({error: 'Please select a valid business type.'});
      return;
    }
    if (!VALID_COMPANY_CHOICES.has(hasUsCompany)) {
      res.status(400).json({
        error: 'Please indicate whether you already have a U.S. company.',
      });
      return;
    }
    if (!helpNeeded || helpNeeded.length > 3000) {
      res.status(400).json({error: 'Please describe what you need help with.'});
      return;
    }

    try {
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, {recursive: true});
      }
      let existing: unknown[] = [];
      if (fs.existsSync(submissionsFile)) {
        const raw = fs.readFileSync(submissionsFile, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          existing = parsed;
        }
      }

      const record = {
        id: `nvr_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        submittedAt: new Date().toISOString(),
        name,
        email,
        country,
        businessType,
        hasUsCompany,
        helpNeeded,
      };

      existing.push(record);
      fs.writeFileSync(submissionsFile, JSON.stringify(existing, null, 2), 'utf-8');

      res.status(201).json({
        ok: true,
        id: record.id,
      });
    } catch {
      res.status(500).json({
        error: 'We could not record your consultation request right now. Please try again.',
      });
    }
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Novera Tax server running on http://0.0.0.0:${PORT}`);
  });
}

createApp();
