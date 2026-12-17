import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';
import { MongoClient } from 'mongodb';
import type { Collection, Db } from 'mongodb';
import path from 'path';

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

type SubmissionSummaryProjection = Omit<StoredSubmission, 'answers' | 'responseId' | 'submissionDate'>;

const DB_NAME = process.env.MONGODB_DB_NAME?.trim() || 'health_env_club_douz';
const COLLECTION_NAME = 'footprint_submissions';

let mongoClient: MongoClient | null = null;
let mongoDb: Db | null = null;
let mongoCollection: Collection<StoredSubmission> | null = null;
let mongoConnecting: Promise<Collection<StoredSubmission> | null> | null = null;
let lastConnectFailureAt = 0;
let lastMongoDiagnostic: string | null = null;

const RECONNECT_COOLDOWN_MS = 10000;

const ALLOWED_ANSWER_OPTIONS: Record<string, Set<string>> = {
  primaryMode: new Set(['walk_bike', 'public_transit', 'carpool', 'motorcycle', 'private_car']),
  carFrequency: new Set(['never', 'rarely', 'weekly', 'daily']),
  transitFrequency: new Set(['daily', 'regularly', 'occasionally', 'never']),
  activeFrequency: new Set(['daily', 'often', 'occasionally', 'rarely']),
  dailyDistance: new Set(['under_5', '5_15', '15_35', 'over_35']),
  homeEnergySource: new Set(['solar_hybrid', 'grid_lpg', 'mainly_fossil_lpg']),
  acUsage: new Set(['never_rarely', 'moderate_summer', 'frequent_summer', 'year_round_heavy']),
  deviceHours: new Set(['under_2', '2_5', '5_8', 'over_8']),
  switchOffHabit: new Set(['always', 'usually', 'sometimes', 'rarely']),
  meatFrequency: new Set(['rarely_never', '1_2_week', '3_5_week', 'daily']),
  localFood: new Set(['always_often', 'sometimes', 'rarely']),
  seasonalFood: new Set(['always_often', 'sometimes', 'rarely']),
  foodWaste: new Set(['minimal', 'moderate', 'significant']),
  showerDuration: new Set(['under_5', '5_10', '10_15', 'over_15']),
  runningWater: new Set(['never', 'occasionally', 'often']),
  waterSavingHabits: new Set(['consistently', 'sometimes', 'rarely']),
  waterIntensive: new Set(['rarely', 'monthly', 'weekly']),
  newClothes: new Set(['rarely_secondhand', 'seasonal', 'monthly', 'frequent']),
  deviceReplacement: new Set(['over_4_years', '2_4_years', 'every_1_2_years']),
  recycleReuse: new Set(['always', 'often', 'sometimes', 'rarely']),
  streamingDigital: new Set(['light', 'moderate', 'heavy']),
  aiTools: new Set(['rarely', 'weekly', 'daily_moderate', 'daily_heavy']),
};

async function connectMongo(force = false): Promise<Collection<StoredSubmission> | null> {
  if (mongoCollection) {
    return mongoCollection;
  }

  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    return null;
  }

  if (mongoConnecting) {
    return mongoConnecting;
  }

  if (!force && lastConnectFailureAt > 0 && Date.now() - lastConnectFailureAt < RECONNECT_COOLDOWN_MS) {
    return null;
  }

  mongoConnecting = (async () => {
    try {
      const client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 5000,
      });
      await client.connect();
      const db = client.db(DB_NAME);
      const collection = db.collection<StoredSubmission>(COLLECTION_NAME);
      await collection.createIndex({ responseId: 1 }, { unique: true });
      await collection.createIndex({ submissionDate: -1 });
      mongoClient = client;
      mongoDb = db;
      mongoCollection = collection;
      lastConnectFailureAt = 0;
      lastMongoDiagnostic = null;
      console.log(`Connected to MongoDB Atlas database "${DB_NAME}"`);
      return collection;
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : String(err);
      const safeMsg = rawMsg.replace(/mongodb(\+srv)?:\/\/[^\s@]+@/gi, 'mongodb$1://***:***@');
      const errCode =
        err && typeof err === 'object' && 'code' in err ? String((err as { code?: unknown }).code) : undefined;
      if (safeMsg.includes('tlsv1 alert internal error') || safeMsg.includes('ERR_SSL_TLSV1_ALERT_INTERNAL_ERROR')) {
        lastMongoDiagnostic =
          'MongoDB Atlas rejected the TLS handshake. Add 0.0.0.0/0 under Atlas Network Access -> IP Access List.';
        console.warn(`MongoDB Atlas connection warning: ${lastMongoDiagnostic}`);
      } else {
        lastMongoDiagnostic = 'MongoDB Atlas connection failed. Verify Network Access (0.0.0.0/0) and MONGODB_URI.';
        console.warn('MongoDB Atlas connection warning:', errCode ? `[${errCode}] ${safeMsg}` : safeMsg);
      }
      lastConnectFailureAt = Date.now();
      mongoClient = null;
      mongoDb = null;
      mongoCollection = null;
      return null;
    } finally {
      mongoConnecting = null;
    }
  })();

  return mongoConnecting;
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
  for (const [key, allowedValues] of Object.entries(ALLOWED_ANSWER_OPTIONS)) {
    const val = input[key];
    if (typeof val !== 'string' || !allowedValues.has(val)) {
      return null;
    }
    cleaned[key] = val;
  }
  return cleaned;
}

function computeSummaryStats(submissions: SubmissionSummaryProjection[]) {
  const count = submissions.length;
  const avg = (fn: (s: SubmissionSummaryProjection) => number) =>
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
  await connectMongo();
  if (!mongoCollection) {
    console.warn(
      'MONGODB_URI is not configured or unreachable. Set MONGODB_URI to enable database persistence.'
    );
  }

  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', async (_req: Request, res: Response) => {
    const collection = await connectMongo();
    if (!collection || !mongoDb) {
      res.status(503).json({
        status: 'error',
        database: process.env.MONGODB_URI?.trim() ? 'disconnected' : 'not_configured',
        ...(lastMongoDiagnostic ? { hint: lastMongoDiagnostic } : {}),
      });
      return;
    }

    try {
      await mongoDb.command({ ping: 1 });
      res.status(200).json({
        status: 'ok',
        database: 'mongodb',
      });
    } catch {
      mongoClient = null;
      mongoDb = null;
      mongoCollection = null;
      res.status(503).json({
        status: 'error',
        database: 'disconnected',
      });
    }
  });

  app.get('/api/stats', async (_req: Request, res: Response) => {
    const collection = await connectMongo();
    if (!collection) {
      res.status(503).json({
        error: 'MongoDB database is not configured or unavailable.',
      });
      return;
    }

    try {
      const submissions = await collection
        .find(
          {},
          {
            projection: {
              _id: 0,
              language: 1,
              transportationScore: 1,
              energyScore: 1,
              foodScore: 1,
              waterScore: 1,
              consumptionScore: 1,
              digitalScore: 1,
              estimatedCarbonKg: 1,
              ecologicalFootprintGha: 1,
              waterLitersDay: 1,
              overallImpactScore: 1,
              overallResult: 1,
            },
          }
        )
        .toArray();
      res.json(computeSummaryStats(submissions));
    } catch (err) {
      console.error('MongoDB stats read error:', err);
      res.status(500).json({ error: 'Unable to load statistics from MongoDB.' });
    }
  });

  app.post('/api/submissions', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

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

    const collection = await connectMongo();
    if (!collection) {
      res.status(503).json({
        error: 'MongoDB database is not configured or unavailable.',
      });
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
      await collection.insertOne({ ...record });

      res.status(201).json({
        ok: true,
        responseId: record.responseId,
        submissionDate: record.submissionDate,
      });
    } catch (err) {
      console.error('MongoDB submission save error:', err);
      res.status(500).json({ error: 'Unable to save assessment result to MongoDB.' });
    }
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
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

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });

  const shutdown = async () => {
    if (mongoClient) {
      await mongoClient.close();
    }
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

startServer();
