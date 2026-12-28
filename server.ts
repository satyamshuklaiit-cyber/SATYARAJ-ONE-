import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const GenerateRequestSchema = z.object({
  classLevel: z.number().int().min(1).max(12),
  subjectName: z.string().min(2).max(120),
  chapterTitle: z.string().min(2).max(180),
  topicTitle: z.string().min(2).max(180),
  language: z.enum(['en', 'hi', 'hinglish']).default('en'),
  section: z.enum(['detailed', 'revision', 'mindmap', 'questions']),
  questionCount: z.number().int().min(3).max(15).optional(),
});

function countWords(text: string): number {
  return text
    .replace(/[#*`>|_~-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function languageInstruction(lang: 'en' | 'hi' | 'hinglish'): string {
  if (lang === 'hi') {
    return 'Write the entire educational output in clear, scholarly Hindi (Devanagari script) using standard NCERT/CBSE Hindi academic terminology, keeping mathematical formulas and SI units standard.';
  }
  if (lang === 'hinglish') {
    return 'Write in natural, respectful, high-clarity Hinglish (Hindi written in Roman script blended accurately with standard CBSE English academic terms, definitions, formulas, and exam vocabulary) maintaining full academic depth.';
  }
  return 'Write in crisp, authoritative, textbook-grade CBSE academic English suitable for deep conceptual mastery and board examination excellence.';
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      platform: 'SatyaRaj ONE',
      domain: 'www.satyarajone.in',
      aiConfigured: Boolean(ai),
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/seo/robots.txt', (_req, res) => {
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Allow: /cbse',
        'Allow: /exams',
        'Allow: /about',
        'Allow: /ajs-group',
        'Allow: /contact',
        'Allow: /privacy',
        'Allow: /terms',
        'Disallow: /dashboard',
        'Disallow: /admin',
        'Disallow: /profile',
        'Disallow: /tests/session',
        'Disallow: /api/',
        'Sitemap: https://www.satyarajone.in/api/seo/sitemap.xml',
      ].join('\n'),
    );
  });

  app.get('/api/seo/sitemap.xml', (_req, res) => {
    const base = 'https://www.satyarajone.in';
    const routes = [
      '/',
      '/cbse',
      '/exams',
      '/about',
      '/ajs-group',
      '/contact',
      '/privacy',
      '/terms',
    ];
    const urls = routes
      .map(
        (route) =>
          `  <url><loc>${base}${route}</loc><changefreq>weekly</changefreq><priority>${route === '/' ? '1.0' : '0.8'}</priority></url>`,
      )
      .join('\n');
    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
      );
  });

  app.post('/api/content/generate', async (req, res) => {
    const parsed = GenerateRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid request parameters.',
        details: parsed.error.flatten(),
      });
      return;
    }

    if (!ai) {
      res.status(503).json({
        error:
          'Content generation service is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const { classLevel, subjectName, chapterTitle, topicTitle, language, section, questionCount } =
      parsed.data;
    const langGuide = languageInstruction(language);

    try {
      if (section === 'detailed') {
        const interaction = await ai.interactions.create({
          model: 'gemini-helium',
          system_instruction: `You are a senior CBSE curriculum author for SatyaRaj ONE (AJS Group). ${langGuide} Produce publication-grade Detailed Study Notes strictly exceeding 1,150 meaningful words with zero filler or repetition. Structure cleanly with Markdown headings (##, ###), definitions, conceptual derivations or principles, formulas/rules, real-world applications, comparison tables, 3 step-by-step solved examples, common exam misconceptions, and board-style practice prompts.`,
          input: `Author complete Detailed Study Notes (minimum 1,150 meaningful words) for:\nCBSE Class: ${classLevel}\nSubject: ${subjectName}\nChapter: ${chapterTitle}\nTopic: ${topicTitle}\nLanguage: ${language}`,
          generation_config: { thinking_level: 'low' },
          store: false,
        });

        const markdown = (interaction.output_text ?? '').trim();
        if (!markdown) {
          res.status(502).json({ error: 'Received empty response from content generator.' });
          return;
        }
        const wordCount = countWords(markdown);
        res.json({
          section,
          language,
          markdown,
          wordCount,
          meetsStandard: wordCount >= 1000,
        });
        return;
      }

      if (section === 'revision') {
        const interaction = await ai.interactions.create({
          model: 'gemini-helium',
          system_instruction: `You are a senior CBSE revision guide editor for SatyaRaj ONE. ${langGuide} Produce comprehensive, high-yield Revision Notes strictly exceeding 1,050 meaningful words with zero repetition. Include: rapid concept map summary, core definitions table, formula/fact/date bank, key comparisons, memory frameworks & mnemonics, step-by-step exam answer writing structure (1/2/3/5 mark strategy), likely viva/MCQ traps, and a final self-audit checklist.`,
          input: `Author complete Revision Notes (minimum 1,050 meaningful words) for:\nCBSE Class: ${classLevel}\nSubject: ${subjectName}\nChapter: ${chapterTitle}\nTopic: ${topicTitle}\nLanguage: ${language}`,
          generation_config: { thinking_level: 'low' },
          store: false,
        });

        const markdown = (interaction.output_text ?? '').trim();
        if (!markdown) {
          res.status(502).json({ error: 'Received empty response from content generator.' });
          return;
        }
        const wordCount = countWords(markdown);
        res.json({
          section,
          language,
          markdown,
          wordCount,
          meetsStandard: wordCount >= 1000,
        });
        return;
      }

      if (section === 'mindmap') {
        const interaction = await ai.interactions.create({
          model: 'gemini-helium',
          system_instruction: `You are a visual curriculum architect for SatyaRaj ONE. ${langGuide} Return a valid JSON Mind Map hierarchy with at least 6 major branches, each containing 3 detailed sub-nodes. Each branch and sub-node MUST contain rich explanatory notes (50–90 words per explanatory panel) so the combined educational content across the hierarchy and panels strictly exceeds 1,050 meaningful words.`,
          input: `Create a complete Mind Map JSON for CBSE Class ${classLevel}, Subject: ${subjectName}, Chapter: ${chapterTitle}, Topic: ${topicTitle}.`,
          generation_config: { thinking_level: 'low' },
          store: false,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: {
              type: 'object',
              properties: {
                centralTitle: { type: 'string' },
                overview: { type: 'string' },
                branches: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'string' },
                      title: { type: 'string' },
                      summary: { type: 'string' },
                      children: {
                        type: 'array',
                        items: {
                          type: 'object',
                          properties: {
                            id: { type: 'string' },
                            label: { type: 'string' },
                            explanation: { type: 'string' },
                            examTip: { type: 'string' },
                          },
                          required: ['id', 'label', 'explanation', 'examTip'],
                        },
                      },
                    },
                    required: ['id', 'title', 'summary', 'children'],
                  },
                },
              },
              required: ['centralTitle', 'overview', 'branches'],
            },
          },
        });

        const raw = (interaction.output_text ?? '').trim();
        const mindMap = JSON.parse(raw);
        const textPool = [
          mindMap.centralTitle || '',
          mindMap.overview || '',
          ...(mindMap.branches || []).flatMap(
            (b: {
              title?: string;
              summary?: string;
              children?: Array<{ label?: string; explanation?: string; examTip?: string }>;
            }) => [
              b.title || '',
              b.summary || '',
              ...(b.children || []).flatMap((c) => [
                c.label || '',
                c.explanation || '',
                c.examTip || '',
              ]),
            ],
          ),
        ].join(' ');
        const wordCount = countWords(textPool);
        res.json({
          section,
          language,
          mindMap,
          wordCount,
          meetsStandard: wordCount >= 1000,
        });
        return;
      }

      if (section === 'questions') {
        const count = questionCount ?? 8;
        const interaction = await ai.interactions.create({
          model: 'gemini-helium',
          system_instruction: `You are a CBSE examination paper setter for SatyaRaj ONE. ${langGuide} Generate ${count} unique, non-repetitive, syllabus-accurate multiple-choice questions with exactly 4 distinct options, a verified correctIndex (0–3), difficulty level, and a thorough step-by-step explanation.`,
          input: `Generate ${count} verified-style MCQs for CBSE Class ${classLevel}, Subject: ${subjectName}, Chapter: ${chapterTitle}, Topic: ${topicTitle}.`,
          generation_config: { thinking_level: 'low' },
          store: false,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: {
              type: 'object',
              properties: {
                questions: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      prompt: { type: 'string' },
                      options: { type: 'array', items: { type: 'string' } },
                      correctIndex: { type: 'integer' },
                      difficulty: { type: 'string' },
                      explanation: { type: 'string' },
                    },
                    required: ['prompt', 'options', 'correctIndex', 'difficulty', 'explanation'],
                  },
                },
              },
              required: ['questions'],
            },
          },
        });

        const parsedJson = JSON.parse((interaction.output_text ?? '{}').trim());
        res.json({
          section,
          language,
          questions: Array.isArray(parsedJson.questions) ? parsedJson.questions : [],
        });
        return;
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected generation error.';
      const status =
        message.includes('RESOURCE_EXHAUSTED') || message.includes('429')
          ? 429
          : message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
            ? 403
            : 500;
      res.status(status).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (req, res) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ error: 'API route not found' });
          return;
        }
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SatyaRaj ONE server running on http://localhost:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start SatyaRaj ONE server:', err);
  process.exit(1);
});
