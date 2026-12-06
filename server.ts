import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const app = express();
app.use(express.json({ limit: '64kb' }));

const ALLOWED_SSB_TYPES = new Set(['ppdt', 'tat', 'wat', 'srt']);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/ssb/feedback', async (req, res) => {
  const { type, prompt, response } = req.body ?? {};

  if (typeof type !== 'string' || !ALLOWED_SSB_TYPES.has(type)) {
    res.status(400).json({ error: 'Invalid SSB exercise type. Expected ppdt, tat, wat, or srt.' });
    return;
  }
  if (typeof prompt !== 'string' || prompt.trim().length === 0 || prompt.length > 1000) {
    res.status(400).json({ error: 'Prompt must be a non-empty string under 1000 characters.' });
    return;
  }
  if (typeof response !== 'string' || response.trim().length < 5 || response.length > 4000) {
    res.status(400).json({ error: 'Please enter a response between 5 and 4000 characters for SSB assessment.' });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI SSB Assessor is unavailable because GEMINI_API_KEY is not configured in Settings > Secrets.',
    });
    return;
  }

  try {
    const systemInstruction = `You are a retired Indian Armed Forces Services Selection Board (SSB) Psychologist evaluating a candidate's ${type.toUpperCase()} response against the 15 Officer Like Qualities (OLQs): Effective Intelligence, Reasoning Ability, Organising Ability, Power of Expression, Social Adaptability, Cooperation, Sense of Responsibility, Initiative, Self Confidence, Speed of Decision, Ability to Influence the Group, Liveliness, Determination, Courage, and Stamina.
Keep feedback grounded, constructive, concise, and specific to the candidate's actual writing. Never invent numerical scores out of 100.`;

    const result = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Exercise Type: ${type.toUpperCase()}\nStimulus / Situation: ${prompt.trim()}\n\nCandidate Response:\n${response.trim()}`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            olqsDemonstrated: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2 to 4 Officer Like Qualities clearly visible in this response.',
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2 concrete strengths in thought clarity, action orientation, or realism.',
            },
            improvements: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2 actionable areas to strengthen for SSB psychological evaluation.',
            },
            modelTip: {
              type: Type.STRING,
              description: 'One practical sentence showing how an officer-like response frames the core action.',
            },
            summary: {
              type: Type.STRING,
              description: 'Concise 2-sentence overall assessment.',
            },
          },
          required: ['olqsDemonstrated', 'strengths', 'improvements', 'modelTip', 'summary'],
        },
      },
    });

    const text = result.text?.trim();
    if (!text) {
      res.status(502).json({ error: 'Empty response from AI SSB Assessor. Please try again.' });
      return;
    }

    const parsed = JSON.parse(text);
    res.json({ feedback: parsed });
  } catch (err) {
    const raw = err instanceof Error ? err.message : '';
    const isBusy =
      /503|429|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand|overloaded|rate limit/i.test(raw);
    if (isBusy) {
      res.status(503).json({
        error:
          'The AI SSB Assessor is temporarily busy. Please retry in a few seconds, or save your response to your practice log.',
      });
      return;
    }
    res.status(500).json({
      error: 'Unable to evaluate your SSB response right now. Please try again shortly.',
    });
  }
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      if (req.originalUrl.startsWith('/api/')) {
        next();
        return;
      }
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BRAVO FORGE server listening on http://localhost:${PORT}`);
  });
}

startServer();
