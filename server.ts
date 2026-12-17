import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';

dotenv.config();

interface StoredSubmission {
  responseId: string;
  submissionDate: string;
  language: 'ar' | 'en' | 'fr';
  answers: Record<string, string>;
  transportationScore: number;
  energyScore: number;
  foodScore: number;
  waterScore: number;
  consumptionScore: number;
  digitalScore: number;
  estimatedCarbonKg: number;
  ecologicalFootprintGha: number;
  waterLitersDay: number;
  overallImpactScore: number;
  overallResult: 'low' | 'moderate' | 'high';
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const RESPONSES_JSON_PATH = path.resolve(DATA_DIR, 'responses.json');

const ALLOWED_ANSWER_KEYS = new Set([
  'primaryMode',
  'carFrequency',
  'transitFrequency',
  'activeFrequency',
  'dailyDistance',
  'homeEnergySource',
  'acUsage',
  'deviceHours',
  'switchOffHabit',
  'meatFrequency',
  'localFood',
  'seasonalFood',
  'foodWaste',
  'showerDuration',
  'runningWater',
  'waterSavingHabits',
  'waterIntensive',
  'newClothes',
  'deviceReplacement',
  'recycleReuse',
  'streamingDigital',
  'aiTools',
]);

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readStoredSubmissions(): StoredSubmission[] {
  ensureDataDir();
  if (!fs.existsSync(RESPONSES_JSON_PATH)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(RESPONSES_JSON_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredSubmission[]) : [];
  } catch {
    return [];
  }
}

function writeStoredSubmissions(items: StoredSubmission[]): void {
  ensureDataDir();
  fs.writeFileSync(RESPONSES_JSON_PATH, JSON.stringify(items, null, 2), 'utf-8');
}

function validateNumber(val: unknown, min: number, max: number): number | null {
  if (typeof val !== 'number' || !Number.isFinite(val)) return null;
  if (val < min || val > max) return null;
  return Number(val.toFixed(2));
}

function sanitizeAnswers(raw: unknown): Record<string, string> | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const input = raw as Record<string, unknown>;
  const cleaned: Record<string, string> = {};
  for (const key of ALLOWED_ANSWER_KEYS) {
    const val = input[key];
    if (typeof val !== 'string' || val.length === 0 || val.length > 40) {
      return null;
    }
    cleaned[key] = val;
  }
  return cleaned;
}

function computeSummaryStats(submissions: StoredSubmission[]) {
  const count = submissions.length;
  const avg = (fn: (s: StoredSubmission) => number) =>
    count === 0 ? 0 : Math.round(submissions.reduce((acc, s) => acc + fn(s), 0) / count);

  const categoryAverages = {
    transportation: avg((s) => s.transportationScore),
    energy: avg((s) => s.energyScore),
    food: avg((s) => s.foodScore),
    water: avg((s) => s.waterScore),
    consumption: avg((s) => s.consumptionScore),
    digital: avg((s) => s.digitalScore),
  };

  const mostImpactfulCategory =
    count === 0
      ? ''
      : Object.entries(categoryAverages).sort((a, b) => b[1] - a[1])[0][0];

  const averageImpactScore =
    count === 0
      ? 0
      : Math.round(
          categoryAverages.transportation * 0.24 +
            categoryAverages.energy * 0.22 +
            categoryAverages.food * 0.24 +
            categoryAverages.water * 0.14 +
            categoryAverages.consumption * 0.1 +
            categoryAverages.digital * 0.06
        );

  const averageGha =
    count === 0
      ? 0
      : Number(
          (
            submissions.reduce((acc, s) => acc + s.ecologicalFootprintGha, 0) / count
          ).toFixed(2)
        );

  return {
    totalSubmissions: count,
    averageImpactScore,
    averageCarbonKg: avg((s) => s.estimatedCarbonKg),
    averageGha,
    averageWaterLiters: avg((s) => s.waterLitersDay || 0),
    mostImpactfulCategory,
    categoryAverages,
    distribution: {
      low: submissions.filter((s) => s.overallResult === 'low').length,
      moderate: submissions.filter((s) => s.overallResult === 'moderate').length,
      high: submissions.filter((s) => s.overallResult === 'high').length,
    },
    languageCounts: {
      ar: submissions.filter((s) => s.language === 'ar').length,
      en: submissions.filter((s) => s.language === 'en').length,
      fr: submissions.filter((s) => s.language === 'fr').length,
    },
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/stats', (_req: Request, res: Response) => {
    const submissions = readStoredSubmissions();
    res.json(computeSummaryStats(submissions));
  });

  app.post('/api/submissions', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;

    const lang = body.language;
    if (lang !== 'ar' && lang !== 'en' && lang !== 'fr') {
      res.status(400).json({ error: 'Invalid language selection.' });
      return;
    }

    const overall = body.overallResult;
    if (overall !== 'low' && overall !== 'moderate' && overall !== 'high') {
      res.status(400).json({ error: 'Invalid overall result classification.' });
      return;
    }

    const answers = sanitizeAnswers(body.answers);
    if (!answers) {
      res.status(400).json({ error: 'All questionnaire answers must be provided.' });
      return;
    }

    const transportationScore = validateNumber(body.transportationScore, 0, 100);
    const energyScore = validateNumber(body.energyScore, 0, 100);
    const foodScore = validateNumber(body.foodScore, 0, 100);
    const waterScore = validateNumber(body.waterScore, 0, 100);
    const consumptionScore = validateNumber(body.consumptionScore, 0, 100);
    const digitalScore = validateNumber(body.digitalScore, 0, 100);
    const estimatedCarbonKg = validateNumber(body.estimatedCarbonKg, 0, 100000);
    const ecologicalFootprintGha = validateNumber(body.ecologicalFootprintGha, 0, 50);
    const waterLitersDay = validateNumber(body.waterLitersDay, 0, 5000);
    const overallImpactScore = validateNumber(body.overallImpactScore, 0, 100);

    if (
      transportationScore === null ||
      energyScore === null ||
      foodScore === null ||
      waterScore === null ||
      consumptionScore === null ||
      digitalScore === null ||
      estimatedCarbonKg === null ||
      ecologicalFootprintGha === null ||
      waterLitersDay === null ||
      overallImpactScore === null
    ) {
      res.status(400).json({ error: 'Invalid numeric footprint payload.' });
      return;
    }

    const now = new Date();
    const responseId = `HSE-${now.getFullYear()}${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

    const record: StoredSubmission = {
      responseId,
      submissionDate: now.toISOString(),
      language: lang,
      answers,
      transportationScore,
      energyScore,
      foodScore,
      waterScore,
      consumptionScore,
      digitalScore,
      estimatedCarbonKg,
      ecologicalFootprintGha,
      waterLitersDay,
      overallImpactScore,
      overallResult: overall,
    };

    try {
      const existing = readStoredSubmissions();
      const updated = [...existing, record];
      writeStoredSubmissions(updated);

      res.status(201).json({
        ok: true,
        responseId: record.responseId,
        submissionDate: record.submissionDate,
      });
    } catch (err) {
      console.error('Submission save error:', err);
      res.status(500).json({ error: 'Unable to save assessment result.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
