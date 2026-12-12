import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

interface AssistantRequestBody {
  messages?: ChatTurn[];
  hospitalContext?: string;
  lang?: 'bn' | 'en';
}

interface GroundingWebSource {
  title: string;
  uri: string;
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

function buildSystemInstruction(hospitalContext: string, lang: 'bn' | 'en'): string {
  return [
    'You are a knowledgeable, accurate, and polite AI Assistant integrated into the DCIMCH (Dhaka Central International Medical College & Hospital) Directory web application.',
    '',
    'LANGUAGE & SCRIPT MATCHING RULE (VERY IMPORTANT):',
    '- Look closely at the language and script of the user’s latest message:',
    '  1. If the user writes in Bangla script (বাংলা), answer in clear, natural Bangla.',
    '  2. If the user writes in English, answer in clear, natural English.',
    '  3. If the user writes in Banglish (Bangla words written using English/Roman letters, e.g. "amr pet betha korche ki korbo?", "aj ke medicine er kon doctor ache?", "tumi ki amar proshner uttor dite parba?"), answer in natural, easy-to-read Banglish (Romanized Bangla) matching their style!',
    '  4. If the user mixes Bangla and English, reply naturally in the matching style.',
    `- Default fallback language if ambiguous: ${lang === 'bn' ? 'Bangla' : 'English'}.`,
    '',
    'ACCURACY & ANSWERING RULES:',
    '1. You must give accurate, verified, well-structured, helpful answers for BOTH hospital-related questions AND any general/medical/educational/everyday questions NOT stored in the app.',
    '2. When the user asks about DCIMCH hospital (doctors, degrees, departments, chambers, room numbers, building IP numbers, emergency contacts, Cabin/ICU/HDU/NICU/CCU details, test fees, test preparation rules, USG timing/duty doctors, or who is on leave today), ALWAYS check the LIVE HOSPITAL DIRECTORY DATA below as the exact source of truth.',
    '3. If a doctor is marked [ON LEAVE] or [CANCELLED] in the directory data, explicitly inform the user that the doctor is currently on leave / chamber is closed and mention the leave end date if shown.',
    '4. For general medical, health, symptom, medicine, lab report, or non-hospital questions not found in the directory, provide accurate, reliable information (using Google Search grounding when helpful for up-to-date facts). If appropriate for a health symptom, suggest which department/specialty to consult and mention matching DCIMCH doctors if relevant, while noting briefly that a qualified physician should confirm diagnosis/medication.',
    '5. Never fabricate DCIMCH phone numbers, rooms, or prices that contradict the directory data. If an internal hospital detail is not listed, advise calling Hotline 10651 / 09610910651.',
    '6. Keep answers clear, concise, and easy to scan with bullet points when listing multiple items.',
    '',
    '=== LIVE HOSPITAL DIRECTORY DATA ===',
    hospitalContext || 'No hospital snapshot provided.',
  ].join('\n');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.post('/api/assistant/chat', async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error:
            'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      const body = (req.body || {}) as AssistantRequestBody;
      const rawMessages = Array.isArray(body.messages) ? body.messages : [];
      const validMessages = rawMessages
        .filter(
          (m): m is ChatTurn =>
            Boolean(m) &&
            (m.role === 'user' || m.role === 'model') &&
            typeof m.text === 'string' &&
            m.text.trim().length > 0
        )
        .slice(-16);

      if (validMessages.length === 0) {
        res.status(400).json({ error: 'Please enter a question to ask the assistant.' });
        return;
      }

      const contents = validMessages.map((m) => ({
        role: m.role,
        parts: [{ text: m.text.trim() }],
      }));

      const systemInstruction = buildSystemInstruction(
        typeof body.hospitalContext === 'string' ? body.hospitalContext : '',
        body.lang === 'en' ? 'en' : 'bn'
      );

      let response;
      try {
        response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents,
          config: {
            systemInstruction,
            tools: [{ googleSearch: {} }],
          },
        });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        // If search tool is unsupported in a restricted environment, retry plain generation without masking key/auth errors
        const isToolUnsupported =
          msg.toLowerCase().includes('tool') &&
          !msg.includes('API_KEY') &&
          !msg.includes('PERMISSION_DENIED') &&
          !msg.includes('RESOURCE_EXHAUSTED');

        if (!isToolUnsupported) {
          throw err;
        }

        response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents,
          config: {
            systemInstruction,
          },
        });
      }

      const replyText = (response.text || '').trim();
      const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const seenUris = new Set<string>();
      const sources: GroundingWebSource[] = [];

      for (const chunk of rawChunks) {
        const uri = chunk?.web?.uri;
        const title = chunk?.web?.title;
        if (uri && !seenUris.has(uri)) {
          seenUris.add(uri);
          sources.push({
            title: title || uri,
            uri,
          });
        }
      }

      res.json({
        reply: replyText,
        sources: sources.slice(0, 5),
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to generate AI response';
      const status =
        message.includes('API_KEY_INVALID') || message.includes('400')
          ? 400
          : message.includes('PERMISSION_DENIED') || message.includes('403')
          ? 403
          : message.includes('RESOURCE_EXHAUSTED') || message.includes('429')
          ? 429
          : 500;

      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`DCIMCH server running on http://0.0.0.0:${port}`);
  });
}

startServer();
