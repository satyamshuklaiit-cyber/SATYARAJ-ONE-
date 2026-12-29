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

  const publicDir = path.resolve(__dirname, 'public');
  const LINK_HEADER_VALUE =
    '</llms.txt>; rel="llms-txt"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown", </sitemap.xml>; rel="sitemap"; type="application/xml", </.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"';

  // RFC 8288 Link header & Accept: text/markdown negotiation for homepage
  app.use((req, res, next) => {
    if (req.method === 'GET' || req.method === 'HEAD') {
      if (req.path === '/' || req.path === '/index.html') {
        res.setHeader('Link', LINK_HEADER_VALUE);
        res.vary('Accept');
        const accept = String(req.headers.accept || '');
        if (accept.includes('text/markdown')) {
          const mdPath = path.join(publicDir, 'index.md');
          if (fs.existsSync(mdPath)) {
            res.type('text/markdown; charset=utf-8').sendFile(mdPath);
            return;
          }
        }
      }
    }
    next();
  });

  const servePublicFile = (relPath: string, contentType: string) => {
    app.get(`/${relPath}`, (_req, res) => {
      const fullPath = path.join(publicDir, relPath);
      if (!fs.existsSync(fullPath)) {
        res.status(404).send('Not found');
        return;
      }
      res.type(contentType).sendFile(fullPath);
    });
  };

  servePublicFile('robots.txt', 'text/plain; charset=utf-8');
  servePublicFile('sitemap.xml', 'application/xml; charset=utf-8');
  servePublicFile('llms.txt', 'text/plain; charset=utf-8');
  servePublicFile('index.md', 'text/markdown; charset=utf-8');
  servePublicFile('.well-known/mcp/server-card.json', 'application/json; charset=utf-8');

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      platform: 'SatyaRaj ONE',
      domain: 'satyarajone.in',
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

  const NcertSummaryRequestSchema = z.object({
    classLevel: z.number().int().min(6).max(12),
    subject: z.string().min(2).max(120),
    chapter: z.string().min(2).max(200),
    targetExam: z.enum(['CBSE', 'NEET', 'JEE', 'CUET', 'UPSC']).default('UPSC'),
  });

  const NcertPracticeRequestSchema = z.object({
    classLevel: z.number().int().min(6).max(12),
    subject: z.string().min(2).max(120),
    chapter: z.string().min(2).max(200),
    targetExam: z.enum(['CBSE', 'NEET', 'JEE', 'CUET', 'UPSC']).default('UPSC'),
    questionStyle: z.enum(['mixed', 'assertion_reason', 'statement_count']).default('mixed'),
    count: z.number().int().min(2).max(10).default(5),
    language: z.enum(['bilingual', 'en', 'hi']).default('bilingual'),
  });

  app.post('/api/ncert/summary', async (req, res) => {
    const parsed = NcertSummaryRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid NCERT summary parameters.',
        details: parsed.error.flatten(),
      });
      return;
    }

    if (!ai) {
      res.status(503).json({
        error:
          'Gemini API is not configured. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const { classLevel, subject, chapter, targetExam } = parsed.data;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: `You are a master NCERT educator and ${targetExam} faculty member for SatyaRaj ONE. Produce a crystal-clear, strictly NCERT-accurate bilingual (English + Devanagari Hindi) chapter mastery summary. Avoid filler and focus on high-yield facts, exact terminology, articles/dates/formulas, conceptual causal links, and subtle traps examiners frequently use in ${targetExam}, CBSE, NEET, JEE, and CUET. Include 5–7 structured sections and 4–6 razor-sharp "Exam Trap" warnings where words like "only", "all", "never", exceptions, units, or directional arrows commonly trick students. Every English field must have an equally accurate, scholarly Hindi (Devanagari) counterpart.`,
        input: `Create a bilingual NCERT Mastery Summary for:\nClass: ${classLevel}\nSubject: ${subject}\nChapter: ${chapter}\nPrimary Exam Focus: ${targetExam}`,
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              overviewEn: { type: 'string' },
              overviewHi: { type: 'string' },
              sections: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    headingEn: { type: 'string' },
                    headingHi: { type: 'string' },
                    pointsEn: { type: 'array', items: { type: 'string' } },
                    pointsHi: { type: 'array', items: { type: 'string' } },
                    examTrapEn: { type: 'string' },
                    examTrapHi: { type: 'string' },
                  },
                  required: ['headingEn', 'headingHi', 'pointsEn', 'pointsHi'],
                },
              },
              examTraps: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    titleEn: { type: 'string' },
                    titleHi: { type: 'string' },
                    trapEn: { type: 'string' },
                    trapHi: { type: 'string' },
                    correctionEn: { type: 'string' },
                    correctionHi: { type: 'string' },
                    examTag: { type: 'string' },
                  },
                  required: [
                    'titleEn',
                    'titleHi',
                    'trapEn',
                    'trapHi',
                    'correctionEn',
                    'correctionHi',
                    'examTag',
                  ],
                },
              },
              highYieldKeywords: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    termEn: { type: 'string' },
                    termHi: { type: 'string' },
                    meaningEn: { type: 'string' },
                    meaningHi: { type: 'string' },
                  },
                  required: ['termEn', 'termHi', 'meaningEn', 'meaningHi'],
                },
              },
            },
            required: ['overviewEn', 'overviewHi', 'sections', 'examTraps', 'highYieldKeywords'],
          },
        },
      });

      const raw = (interaction.output_text ?? '').trim();
      if (!raw) {
        res.status(502).json({ error: 'Received empty summary from Gemini API.' });
        return;
      }

      const summary = JSON.parse(raw);
      res.json({
        classLevel,
        subject,
        chapter,
        targetExam,
        summary,
        generatedAt: new Date().toISOString(),
        source: 'gemini',
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected summary generation error.';
      const status =
        message.includes('RESOURCE_EXHAUSTED') || message.includes('429')
          ? 429
          : message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
            ? 403
            : 500;
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/ncert/practice', async (req, res) => {
    const parsed = NcertPracticeRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid NCERT practice parameters.',
        details: parsed.error.flatten(),
      });
      return;
    }

    if (!ai) {
      res.status(503).json({
        error:
          'Gemini API is not configured. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const { classLevel, subject, chapter, targetExam, questionStyle, count, language } =
      parsed.data;

    const styleInstruction =
      questionStyle === 'assertion_reason'
        ? `Every single question MUST use type "assertion_reason". Each must include a rigorous Assertion (A) and Reason (R) based strictly on NCERT text, with standard 4 options:
0: "Both (A) and (R) are true and (R) is the correct explanation of (A)."
1: "Both (A) and (R) are true but (R) is NOT the correct explanation of (A)."
2: "(A) is true but (R) is false."
3: "(A) is false but (R) is true."
Provide accurate Devanagari Hindi equivalents for every option too.`
        : questionStyle === 'statement_count'
          ? `Every single question MUST use type "statement_count" (classic UPSC Prelims 2023–2025 pattern). Each question asks "Consider the following statements regarding ... How many of the above statements are correct?" with 3 or 4 crisp NCERT-grounded statements (no trivial errors—use realistic exam traps like swapped exceptions, incorrect articles, reversed causality, "only/all" overclaims). Options MUST be count-based:
For 3 statements: ["Only one", "Only two", "All three", "None"] (and Hindi: ["केवल एक", "केवल दो", "सभी तीन", "कोई नहीं"]).
For 4 statements: ["Only one", "Only two", "Only three", "All four"] (or include "None" if 0 are correct).
Double-check mathematically that correctIndex strictly matches the exact number of statements where isCorrect === true!`
          : `Mix both question types roughly evenly:
- Half "assertion_reason" (NEET/JEE/CUET/UPSC style with Assertion A, Reason R, and the 4 standard explanation options).
- Half "statement_count" (UPSC Prelims style "How many of the above statements are correct?" with 3 or 4 numbered statements and count-based options like "Only one", "Only two", "All three", "None").
Double-check mathematically that for every "statement_count" question, correctIndex matches the EXACT count of true statements in the "statements" array!`;

    const langGuide =
      language === 'hi'
        ? 'Focus primarily on scholarly Hindi (Devanagari) while still populating English fields accurately so bilingual toggle works seamlessly.'
        : language === 'en'
          ? 'Focus primarily on crisp NCERT English while still populating Hindi (Devanagari) fields accurately.'
          : 'Populate both English and scholarly Hindi (Devanagari) fields with equal academic rigor and exact NCERT terminology.';

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: `You are a senior ${targetExam} & NCERT question-paper setter for SatyaRaj ONE. Generate EXACTLY ${count} challenging, zero-filler, factually verified MCQs strictly anchored to NCERT Class ${classLevel} ${subject} — Chapter "${chapter}".
${styleInstruction}
${langGuide}
Critical quality rules:
1. Never invent false NCERT facts or ambiguous wording.
2. For every "assertion_reason" question, verify carefully whether R truly EXPLAINS A (cause-effect) versus merely being another true fact!
3. For every "statement_count" question, populate the "statements" array with 3 or 4 items, each having textEn, textHi, boolean isCorrect, and concise correction notes noteEn/noteHi. Verify the count of isCorrect===true matches the option label at correctIndex!
4. Include a crisp examTrapEn / examTrapHi note pointing out the subtle mistake students make on each question.`,
        input: `Generate ${count} ${targetExam}-level NCERT Mastery MCQs (${questionStyle}) for:\nClass: ${classLevel}\nSubject: ${subject}\nChapter: ${chapter}`,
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
                    id: { type: 'string' },
                    type: { type: 'string', enum: ['assertion_reason', 'statement_count'] },
                    examTag: { type: 'string' },
                    difficulty: { type: 'string', enum: ['medium', 'hard'] },
                    promptEn: { type: 'string' },
                    promptHi: { type: 'string' },
                    assertionEn: { type: 'string' },
                    assertionHi: { type: 'string' },
                    reasonEn: { type: 'string' },
                    reasonHi: { type: 'string' },
                    statements: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          textEn: { type: 'string' },
                          textHi: { type: 'string' },
                          isCorrect: { type: 'boolean' },
                          noteEn: { type: 'string' },
                          noteHi: { type: 'string' },
                        },
                        required: ['textEn', 'textHi', 'isCorrect', 'noteEn', 'noteHi'],
                      },
                    },
                    optionsEn: { type: 'array', items: { type: 'string' } },
                    optionsHi: { type: 'array', items: { type: 'string' } },
                    correctIndex: { type: 'integer' },
                    explanationEn: { type: 'string' },
                    explanationHi: { type: 'string' },
                    examTrapEn: { type: 'string' },
                    examTrapHi: { type: 'string' },
                  },
                  required: [
                    'id',
                    'type',
                    'examTag',
                    'difficulty',
                    'promptEn',
                    'promptHi',
                    'optionsEn',
                    'optionsHi',
                    'correctIndex',
                    'explanationEn',
                    'explanationHi',
                    'examTrapEn',
                    'examTrapHi',
                  ],
                },
              },
            },
            required: ['questions'],
          },
        },
      });

      const raw = (interaction.output_text ?? '').trim();
      if (!raw) {
        res.status(502).json({ error: 'Received empty MCQ set from Gemini API.' });
        return;
      }

      const data = JSON.parse(raw);
      const questions = Array.isArray(data.questions) ? data.questions : [];
      res.json({
        classLevel,
        subject,
        chapter,
        targetExam,
        questionStyle,
        questions,
        generatedAt: new Date().toISOString(),
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected MCQ generation error.';
      const status =
        message.includes('RESOURCE_EXHAUSTED') || message.includes('429')
          ? 429
          : message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
            ? 403
            : 500;
      res.status(status).json({ error: message });
    }
  });

  const CurrentAffairsGenerateSchema = z.object({
    topic: z.string().min(4).max(220),
    category: z.enum([
      'Polity & Governance',
      'Indian Economy',
      'Science & Tech',
      'Environment',
      'International Relations',
    ]),
  });

  app.post('/api/current-affairs/generate', async (req, res) => {
    const parsed = CurrentAffairsGenerateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Please enter a valid news topic (4–220 characters).',
        details: parsed.error.flatten(),
      });
      return;
    }

    if (!ai) {
      res.status(503).json({
        error:
          'Gemini API is not configured. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const { topic, category } = parsed.data;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: `You are a senior Indian Civil Services (UPSC CSE) and SSC Current Affairs faculty member for SatyaRaj ONE. Convert the user-supplied India-focused current affairs topic into a structured, exam-ready briefing containing:
1. A crisp headline and quick summary in BOTH English and scholarly Hindi (Devanagari).
2. Exact Static Syllabus Linkage: UPSC GS Paper (I/II/III/IV) + Prelims topic, SSC CGL/CHSL General Awareness topic, CUET/NCERT link, and 3–4 key Constitutional Articles, Acts, schemes, bodies, or scientific concepts.
3. EXACTLY 3 Prelims-level MCQs with 4 distinct options, accurate correctIndex (0–3), and concise bilingual explanations. Use realistic exam traps ("only", swapped bodies, wrong Articles, etc.).`,
        input: `Category: ${category}\nTopic / Headline: ${topic}`,
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              headlineEn: { type: 'string' },
              headlineHi: { type: 'string' },
              summaryEn: { type: 'array', items: { type: 'string' } },
              summaryHi: { type: 'array', items: { type: 'string' } },
              syllabusLink: {
                type: 'object',
                properties: {
                  upscGs: { type: 'string' },
                  upscTopic: { type: 'string' },
                  sscTopic: { type: 'string' },
                  ncertLink: { type: 'string' },
                  keyRefs: { type: 'array', items: { type: 'string' } },
                },
                required: ['upscGs', 'upscTopic', 'sscTopic', 'ncertLink', 'keyRefs'],
              },
              mcqs: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    promptEn: { type: 'string' },
                    promptHi: { type: 'string' },
                    optionsEn: { type: 'array', items: { type: 'string' } },
                    optionsHi: { type: 'array', items: { type: 'string' } },
                    correctIndex: { type: 'integer' },
                    explanationEn: { type: 'string' },
                    explanationHi: { type: 'string' },
                  },
                  required: [
                    'promptEn',
                    'promptHi',
                    'optionsEn',
                    'optionsHi',
                    'correctIndex',
                    'explanationEn',
                    'explanationHi',
                  ],
                },
              },
            },
            required: ['headlineEn', 'headlineHi', 'summaryEn', 'summaryHi', 'syllabusLink', 'mcqs'],
          },
        },
      });

      const raw = (interaction.output_text ?? '').trim();
      if (!raw) {
        res.status(502).json({ error: 'Received empty briefing from Gemini API.' });
        return;
      }

      const item = JSON.parse(raw);
      res.json({
        category,
        item,
        generatedAt: new Date().toISOString(),
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected briefing generation error.';
      const status =
        message.includes('RESOURCE_EXHAUSTED') || message.includes('429')
          ? 429
          : message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
            ? 403
            : 500;
      res.status(status).json({ error: message });
    }
  });

  const CbseChapterGenerateSchema = z.object({
    classLevel: z.number().int().min(1).max(12),
    stream: z.enum(['none', 'science', 'commerce', 'humanities']).default('none'),
    subjectName: z.string().min(2).max(120),
    chapterTitle: z.string().min(2).max(200),
    topics: z.array(z.string().min(1).max(200)).max(25).default([]),
    language: z.enum(['en', 'hi']).default('en'),
  });

  app.post('/api/cbse/chapter-generate', async (req, res) => {
    const parsed = CbseChapterGenerateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid chapter generation parameters.',
        details: parsed.error.flatten(),
      });
      return;
    }

    if (!ai) {
      res.status(503).json({
        error:
          'Gemini API is not configured. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const { classLevel, stream, subjectName, chapterTitle, topics, language } = parsed.data;
    const langGuide =
      language === 'hi'
        ? 'Write ALL educational content strictly in clear, scholarly Hindi (Devanagari script) using official NCERT Hindi terminology. Keep formulas, SI units, chemical symbols, and numbers standard.'
        : 'Write ALL educational content in crisp, student-friendly, NCERT-aligned CBSE academic English suitable for board exam clarity.';

    const streamNote =
      classLevel >= 11 && stream !== 'none' ? `Stream: ${stream}` : 'General CBSE Stage';
    const topicsList =
      topics.length > 0 ? topics.map((t, i) => `${i + 1}. ${t}`).join('\n') : 'Cover all core NCERT syllabus topics of this chapter.';

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: `You are a senior NCERT & CBSE curriculum specialist for SatyaRaj ONE. Follow the latest NCERT rationalized CBSE curriculum strictly for Class ${classLevel} (${streamNote}) ${subjectName}.
${langGuide}
Produce a complete, well-structured, zero-filler chapter learning package JSON containing:
1. "chapterOverview": 2–3 crisp sentences summarizing the chapter's big picture.
2. "topics": 4–6 structured topic cards covering the provided syllabus topics, each with "title", "simpleExplanation" (clear, relatable, easy to digest), "example" (concrete solved/real-world Indian example), and "keyPoint" (one-line exam takeaway).
3. "revisionSheet": crisp 1-page revision sheet with:
   - "formulasOrRules": 4–6 key formulas, theorems, grammar rules, or core frameworks
   - "definitions": 4–6 essential definitions ({ term, meaning })
   - "importantDatesOrFacts": 4–6 crucial dates, constants, exceptions, or board facts
   - "keyTakeaways": 4–6 quick bullet points for last-minute revision
4. "importantQuestions": CBSE board-pattern question bank with model answers:
   - "mcqs": 4 MCQs ({ question, options: [4], correctAnswer, explanation })
   - "assertionReason": 2 Assertion-Reason questions ({ assertion, reason, options: [4 standard A/R options], correctAnswer, explanation })
   - "caseBased": 1 Case-Based question ({ caseStudy, subQuestions: [3 items with question + modelAnswer] })
   - "shortAnswers": 2 Short Answer questions ({ marks: 3, question, modelAnswer })
   - "longAnswers": 1 Long Answer question ({ marks: 5, question, modelAnswer })
5. "practiceQuiz": EXACTLY 10 unique interactive MCQs ({ question, options: [4 distinct options], correctIndex: 0–3, difficulty: "easy"|"medium"|"hard", explanation }). Ensure every correctIndex accurately matches the right option!`,
        input: `CBSE Class: ${classLevel}\n${streamNote}\nSubject: ${subjectName}\nChapter: ${chapterTitle}\nLanguage: ${language === 'hi' ? 'Hindi (Devanagari)' : 'English'}\nTopics to cover:\n${topicsList}`,
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              chapterOverview: { type: 'string' },
              topics: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    simpleExplanation: { type: 'string' },
                    example: { type: 'string' },
                    keyPoint: { type: 'string' },
                  },
                  required: ['title', 'simpleExplanation', 'example', 'keyPoint'],
                },
              },
              revisionSheet: {
                type: 'object',
                properties: {
                  formulasOrRules: { type: 'array', items: { type: 'string' } },
                  definitions: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        term: { type: 'string' },
                        meaning: { type: 'string' },
                      },
                      required: ['term', 'meaning'],
                    },
                  },
                  importantDatesOrFacts: { type: 'array', items: { type: 'string' } },
                  keyTakeaways: { type: 'array', items: { type: 'string' } },
                },
                required: ['formulasOrRules', 'definitions', 'importantDatesOrFacts', 'keyTakeaways'],
              },
              importantQuestions: {
                type: 'object',
                properties: {
                  mcqs: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        question: { type: 'string' },
                        options: { type: 'array', items: { type: 'string' } },
                        correctAnswer: { type: 'string' },
                        explanation: { type: 'string' },
                      },
                      required: ['question', 'options', 'correctAnswer', 'explanation'],
                    },
                  },
                  assertionReason: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        assertion: { type: 'string' },
                        reason: { type: 'string' },
                        options: { type: 'array', items: { type: 'string' } },
                        correctAnswer: { type: 'string' },
                        explanation: { type: 'string' },
                      },
                      required: ['assertion', 'reason', 'options', 'correctAnswer', 'explanation'],
                    },
                  },
                  caseBased: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        caseStudy: { type: 'string' },
                        subQuestions: {
                          type: 'array',
                          items: {
                            type: 'object',
                            properties: {
                              question: { type: 'string' },
                              modelAnswer: { type: 'string' },
                            },
                            required: ['question', 'modelAnswer'],
                          },
                        },
                      },
                      required: ['caseStudy', 'subQuestions'],
                    },
                  },
                  shortAnswers: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        marks: { type: 'integer' },
                        question: { type: 'string' },
                        modelAnswer: { type: 'string' },
                      },
                      required: ['marks', 'question', 'modelAnswer'],
                    },
                  },
                  longAnswers: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        marks: { type: 'integer' },
                        question: { type: 'string' },
                        modelAnswer: { type: 'string' },
                      },
                      required: ['marks', 'question', 'modelAnswer'],
                    },
                  },
                },
                required: ['mcqs', 'assertionReason', 'caseBased', 'shortAnswers', 'longAnswers'],
              },
              practiceQuiz: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    question: { type: 'string' },
                    options: { type: 'array', items: { type: 'string' } },
                    correctIndex: { type: 'integer' },
                    difficulty: { type: 'string', enum: ['easy', 'medium', 'hard'] },
                    explanation: { type: 'string' },
                  },
                  required: ['question', 'options', 'correctIndex', 'difficulty', 'explanation'],
                },
              },
            },
            required: [
              'chapterOverview',
              'topics',
              'revisionSheet',
              'importantQuestions',
              'practiceQuiz',
            ],
          },
        },
      });

      const raw = (interaction.output_text ?? '').trim();
      if (!raw) {
        res.status(502).json({ error: 'Received empty chapter package from Gemini API.' });
        return;
      }

      const content = JSON.parse(raw);
      res.json({
        classLevel,
        stream,
        subjectName,
        chapterTitle,
        language,
        content,
        generatedAt: new Date().toISOString(),
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected chapter generation error.';
      const status =
        message.includes('RESOURCE_EXHAUSTED') || message.includes('429')
          ? 429
          : message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
            ? 403
            : 500;
      res.status(status).json({ error: message });
    }
  });

  const CbseFactorySyllabusSchema = z.object({
    classLevel: z.number().int().min(1).max(12),
    stream: z.enum(['none', 'science', 'commerce', 'humanities']).default('none'),
  });

  app.post('/api/cbse-factory/syllabus', async (req, res) => {
    const parsed = CbseFactorySyllabusSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid class or stream selection.', details: parsed.error.flatten() });
      return;
    }
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API is not configured. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const { classLevel, stream } = parsed.data;
    const streamDesc =
      classLevel >= 11
        ? `Stream: ${stream.toUpperCase()} (include core language + major stream subjects & popular electives like Applied Maths / PE / CS / IP where applicable)`
        : 'Include all core official NCERT/CBSE subjects for this class';

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: `You are an official NCERT & CBSE curriculum architect for SatyaRaj ONE. Return the COMPLETE, accurate list of official rationalized NCERT subjects and EVERY chapter in each subject for CBSE Class ${classLevel}.
${streamDesc}.
For every chapter, list its sequential number, official NCERT title, and 3–6 crisp sub-topics. Keep chapter titles strictly authentic to the latest NCERT rationalized textbooks (no invented chapters).`,
        input: `Fetch all official NCERT subjects and complete chapter lists for CBSE Class ${classLevel}${classLevel >= 11 ? ` (${stream} stream)` : ''}.`,
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              subjects: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    subjectCode: { type: 'string' },
                    subjectName: { type: 'string' },
                    subjectNameHi: { type: 'string' },
                    chapters: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          number: { type: 'integer' },
                          title: { type: 'string' },
                          topics: { type: 'array', items: { type: 'string' } },
                        },
                        required: ['number', 'title', 'topics'],
                      },
                    },
                  },
                  required: ['subjectCode', 'subjectName', 'subjectNameHi', 'chapters'],
                },
              },
            },
            required: ['subjects'],
          },
        },
      });

      const raw = (interaction.output_text ?? '').trim();
      if (!raw) {
        res.status(502).json({ error: 'Received empty syllabus from Gemini API.' });
        return;
      }
      const data = JSON.parse(raw);
      res.json({
        classLevel,
        stream: classLevel >= 11 ? stream : 'none',
        subjects: Array.isArray(data.subjects) ? data.subjects : [],
        fetchedAt: new Date().toISOString(),
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected syllabus fetch error.';
      const status =
        message.includes('RESOURCE_EXHAUSTED') || message.includes('429')
          ? 429
          : message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
            ? 403
            : 500;
      res.status(status).json({ error: message });
    }
  });

  const CbseFactoryChapterSchema = z.object({
    classLevel: z.number().int().min(1).max(12),
    stream: z.enum(['none', 'science', 'commerce', 'humanities']).default('none'),
    subjectName: z.string().min(2).max(120),
    chapterNumber: z.number().int().min(1).max(80),
    chapterTitle: z.string().min(2).max(200),
    subTopics: z.array(z.string().min(1).max(180)).max(25).default([]),
  });

  app.post('/api/cbse-factory/chapter', async (req, res) => {
    const parsed = CbseFactoryChapterSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid chapter parameters.', details: parsed.error.flatten() });
      return;
    }
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API is not configured. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const { classLevel, stream, subjectName, chapterNumber, chapterTitle, subTopics } = parsed.data;
    const topicHint =
      subTopics.length > 0
        ? `Sub-topics from syllabus:\n${subTopics.map((t, i) => `${i + 1}. ${t}`).join('\n')}`
        : 'List every official NCERT sub-topic covered inside this chapter.';

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: `You are a master NCERT & CBSE educator building bilingual (English + Devanagari Hindi) chapter study content for SatyaRaj ONE.
Write in simple, crystal-clear, engaging student-friendly language using relatable Indian daily-life examples.
EVERY field must include BOTH accurate English AND scholarly Devanagari Hindi counterparts.
Return clean structured JSON covering:
1. "topics": Complete list of sub-topics in the chapter (5–8 items, each with titleEn, titleHi).
2. "briefNotes": Step-by-step easy explanations with daily-life examples (4–6 cards, each with headingEn, headingHi, explanationEn, explanationHi, dailyExampleEn, dailyExampleHi).
3. "revisionNotes": Crisp 1-page revision sheet:
   - "definitions": 4–6 key definitions ({ termEn, termHi, meaningEn, meaningHi })
   - "formulas": 4–6 key formulas, theorems, rules, or core frameworks ({ labelEn, labelHi, expression })
   - "datesOrFacts": 4–6 crucial dates, constants, or board facts ({ factEn, factHi })
   - "examTraps": 3–5 common student mistakes / board exam traps ({ trapEn, trapHi, fixEn, fixHi })
4. "importantQuestions": CBSE Board pattern with full answers:
   - "mcqs": 4 MCQs ({ questionEn, questionHi, optionsEn: [4], optionsHi: [4], answerEn, answerHi, explanationEn, explanationHi })
   - "assertionReason": 2 Assertion-Reason questions ({ assertionEn, assertionHi, reasonEn, reasonHi, answerEn, answerHi, explanationEn, explanationHi })
   - "shortAnswers": 3 Short Answer questions (2–3 marks) ({ marks, questionEn, questionHi, answerEn, answerHi })
   - "longAnswers": 2 Long Answer questions (5 marks) ({ marks, questionEn, questionHi, answerEn, answerHi })`,
        input: `CBSE Class: ${classLevel}\nStream: ${stream}\nSubject: ${subjectName}\nChapter ${chapterNumber}: ${chapterTitle}\n${topicHint}`,
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              topics: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    titleEn: { type: 'string' },
                    titleHi: { type: 'string' },
                  },
                  required: ['titleEn', 'titleHi'],
                },
              },
              briefNotes: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    headingEn: { type: 'string' },
                    headingHi: { type: 'string' },
                    explanationEn: { type: 'string' },
                    explanationHi: { type: 'string' },
                    dailyExampleEn: { type: 'string' },
                    dailyExampleHi: { type: 'string' },
                  },
                  required: [
                    'headingEn',
                    'headingHi',
                    'explanationEn',
                    'explanationHi',
                    'dailyExampleEn',
                    'dailyExampleHi',
                  ],
                },
              },
              revisionNotes: {
                type: 'object',
                properties: {
                  definitions: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        termEn: { type: 'string' },
                        termHi: { type: 'string' },
                        meaningEn: { type: 'string' },
                        meaningHi: { type: 'string' },
                      },
                      required: ['termEn', 'termHi', 'meaningEn', 'meaningHi'],
                    },
                  },
                  formulas: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        labelEn: { type: 'string' },
                        labelHi: { type: 'string' },
                        expression: { type: 'string' },
                      },
                      required: ['labelEn', 'labelHi', 'expression'],
                    },
                  },
                  datesOrFacts: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        factEn: { type: 'string' },
                        factHi: { type: 'string' },
                      },
                      required: ['factEn', 'factHi'],
                    },
                  },
                  examTraps: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        trapEn: { type: 'string' },
                        trapHi: { type: 'string' },
                        fixEn: { type: 'string' },
                        fixHi: { type: 'string' },
                      },
                      required: ['trapEn', 'trapHi', 'fixEn', 'fixHi'],
                    },
                  },
                },
                required: ['definitions', 'formulas', 'datesOrFacts', 'examTraps'],
              },
              importantQuestions: {
                type: 'object',
                properties: {
                  mcqs: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        questionEn: { type: 'string' },
                        questionHi: { type: 'string' },
                        optionsEn: { type: 'array', items: { type: 'string' } },
                        optionsHi: { type: 'array', items: { type: 'string' } },
                        answerEn: { type: 'string' },
                        answerHi: { type: 'string' },
                        explanationEn: { type: 'string' },
                        explanationHi: { type: 'string' },
                      },
                      required: [
                        'questionEn',
                        'questionHi',
                        'optionsEn',
                        'optionsHi',
                        'answerEn',
                        'answerHi',
                        'explanationEn',
                        'explanationHi',
                      ],
                    },
                  },
                  assertionReason: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        assertionEn: { type: 'string' },
                        assertionHi: { type: 'string' },
                        reasonEn: { type: 'string' },
                        reasonHi: { type: 'string' },
                        answerEn: { type: 'string' },
                        answerHi: { type: 'string' },
                        explanationEn: { type: 'string' },
                        explanationHi: { type: 'string' },
                      },
                      required: [
                        'assertionEn',
                        'assertionHi',
                        'reasonEn',
                        'reasonHi',
                        'answerEn',
                        'answerHi',
                        'explanationEn',
                        'explanationHi',
                      ],
                    },
                  },
                  shortAnswers: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        marks: { type: 'integer' },
                        questionEn: { type: 'string' },
                        questionHi: { type: 'string' },
                        answerEn: { type: 'string' },
                        answerHi: { type: 'string' },
                      },
                      required: ['marks', 'questionEn', 'questionHi', 'answerEn', 'answerHi'],
                    },
                  },
                  longAnswers: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        marks: { type: 'integer' },
                        questionEn: { type: 'string' },
                        questionHi: { type: 'string' },
                        answerEn: { type: 'string' },
                        answerHi: { type: 'string' },
                      },
                      required: ['marks', 'questionEn', 'questionHi', 'answerEn', 'answerHi'],
                    },
                  },
                },
                required: ['mcqs', 'assertionReason', 'shortAnswers', 'longAnswers'],
              },
            },
            required: ['topics', 'briefNotes', 'revisionNotes', 'importantQuestions'],
          },
        },
      });

      const raw = (interaction.output_text ?? '').trim();
      if (!raw) {
        res.status(502).json({ error: 'Received empty chapter content from Gemini API.' });
        return;
      }
      const content = JSON.parse(raw);
      res.json({
        classLevel,
        stream,
        subjectName,
        chapterNumber,
        chapterTitle,
        content,
        generatedAt: new Date().toISOString(),
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected chapter generation error.';
      const status =
        message.includes('RESOURCE_EXHAUSTED') || message.includes('429')
          ? 429
          : message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
            ? 403
            : 500;
      res.status(status).json({ error: message });
    }
  });

  const CurriculumGenerateSchema = z.object({
    exam: z.enum([
      'CBSE',
      'UPSC',
      'SSC CGL',
      'SSC CHSL',
      'JEE Main',
      'JEE Advanced',
      'NEET',
      'CUET',
    ]),
    subject: z.string().min(2).max(120),
    chapterName: z.string().min(2).max(200),
    chapterNumber: z.number().int().min(1).max(100).default(1),
  });

  app.post('/api/curriculum/generate', async (req, res) => {
    const parsed = CurriculumGenerateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid curriculum generation parameters.', details: parsed.error.flatten() });
      return;
    }
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API is not configured. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const { exam, subject, chapterName, chapterNumber } = parsed.data;
    const examTailoring: Record<string, string> = {
      CBSE: 'NCERT alignment, Case-study, Assertion-Reason, and step-by-step board marking scheme.',
      'JEE Main': 'Formula derivations, multi-concept numericals, edge cases, and integer-type questions.',
      'JEE Advanced': 'Deep multi-concept derivations, rigorous edge cases, matrix/integer-type problems.',
      NEET: 'NCERT line-based facts, Assertion-Reason, biological/chemical exceptions, and diagram descriptions.',
      UPSC: 'Conceptual clarity, static-to-current linkage, elimination tricks, and Mains analytical prompts.',
      'SSC CGL': 'Fast calculation tricks, one-liner static facts, Tier I/II high-frequency patterns.',
      'SSC CHSL': 'Fast arithmetic/DI tricks, static GK one-liners, 10+2 high-frequency patterns.',
      CUET: 'Crisp NCERT Class 12 domain alignment, statement matching, and rapid CBT objective traps.',
    };

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: `You are an expert Indian Exam Curriculum Designer for CBSE (NCERT), UPSC, SSC, JEE Main/Advanced, NEET, and CUET.
Generate complete, exam-accurate study material in BOTH English and Hindi (Devanagari).

Rules:
1. Do NOT copy copyrighted NCERT/textbook text verbatim; rewrite concepts clearly in original, easy-to-understand language while preserving exact scientific/historical facts, formulas, and terminology.
2. Tailor depth and question style strictly to the target exam (${exam}): ${examTailoring[exam]}
3. For the Mindmap, output a hierarchical node structure: 1 central root, 4–6 main branches, max 3–4 keyword sub-branches per node, EVERY label strictly under 6 words in both EN and HI.
4. For every MCQ and PYQ, provide the correct option index (0-3), step-by-step solution, and a 1-line explanation of why the distractor options are wrong (both EN and HI).
5. Output strictly valid JSON matching the requested Firestore chapter schema.`,
        input: `Exam: ${exam}\nSubject: ${subject}\nChapter ${chapterNumber}: ${chapterName}`,
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              overview: {
                type: 'object',
                properties: { en: { type: 'string' }, hi: { type: 'string' } },
                required: ['en', 'hi'],
              },
              topics: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: { en: { type: 'string' }, hi: { type: 'string' } },
                  required: ['en', 'hi'],
                },
              },
              detailedNotes: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    headingEn: { type: 'string' },
                    headingHi: { type: 'string' },
                    explanationEn: { type: 'string' },
                    explanationHi: { type: 'string' },
                    formulaOrRule: { type: 'string' },
                    shortcutEn: { type: 'string' },
                    shortcutHi: { type: 'string' },
                    workedExampleEn: { type: 'string' },
                    workedExampleHi: { type: 'string' },
                  },
                  required: [
                    'headingEn',
                    'headingHi',
                    'explanationEn',
                    'explanationHi',
                    'shortcutEn',
                    'shortcutHi',
                    'workedExampleEn',
                    'workedExampleHi',
                  ],
                },
              },
              revisionSheet: {
                type: 'object',
                properties: {
                  fastTricksOrFormulas: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: { en: { type: 'string' }, hi: { type: 'string' } },
                      required: ['en', 'hi'],
                    },
                  },
                  keyFactsOrOneLiners: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: { factEn: { type: 'string' }, factHi: { type: 'string' } },
                      required: ['factEn', 'factHi'],
                    },
                  },
                  examTraps: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        trapEn: { type: 'string' },
                        trapHi: { type: 'string' },
                        fixEn: { type: 'string' },
                        fixHi: { type: 'string' },
                      },
                      required: ['trapEn', 'trapHi', 'fixEn', 'fixHi'],
                    },
                  },
                },
                required: ['fastTricksOrFormulas', 'keyFactsOrOneLiners', 'examTraps'],
              },
              mindmap: {
                type: 'object',
                properties: {
                  rootEn: { type: 'string' },
                  rootHi: { type: 'string' },
                  branches: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        id: { type: 'string' },
                        labelEn: { type: 'string' },
                        labelHi: { type: 'string' },
                        color: { type: 'string' },
                        subBranches: {
                          type: 'array',
                          items: {
                            type: 'object',
                            properties: {
                              id: { type: 'string' },
                              labelEn: { type: 'string' },
                              labelHi: { type: 'string' },
                            },
                            required: ['id', 'labelEn', 'labelHi'],
                          },
                        },
                      },
                      required: ['id', 'labelEn', 'labelHi', 'color', 'subBranches'],
                    },
                  },
                },
                required: ['rootEn', 'rootHi', 'branches'],
              },
              questions: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    tag: { type: 'string', enum: ['MCQ', 'PYQ'] },
                    yearOrPattern: { type: 'string' },
                    difficulty: { type: 'string', enum: ['Easy', 'Medium', 'Hard'] },
                    questionEn: { type: 'string' },
                    questionHi: { type: 'string' },
                    optionsEn: { type: 'array', items: { type: 'string' } },
                    optionsHi: { type: 'array', items: { type: 'string' } },
                    correctIndex: { type: 'integer' },
                    solutionStepsEn: { type: 'string' },
                    solutionStepsHi: { type: 'string' },
                    distractorExplanationEn: { type: 'string' },
                    distractorExplanationHi: { type: 'string' },
                  },
                  required: [
                    'id',
                    'tag',
                    'yearOrPattern',
                    'difficulty',
                    'questionEn',
                    'questionHi',
                    'optionsEn',
                    'optionsHi',
                    'correctIndex',
                    'solutionStepsEn',
                    'solutionStepsHi',
                    'distractorExplanationEn',
                    'distractorExplanationHi',
                  ],
                },
              },
            },
            required: ['overview', 'topics', 'detailedNotes', 'revisionSheet', 'mindmap', 'questions'],
          },
        },
      });

      const raw = (interaction.output_text ?? '').trim();
      if (!raw) {
        res.status(502).json({ error: 'Received empty curriculum JSON from Gemini API.' });
        return;
      }
      const generated = JSON.parse(raw);
      res.json({
        exam,
        subject,
        chapterName,
        chapterNumber,
        languageSupport: ['en', 'hi'],
        ...generated,
        updatedAtIso: new Date().toISOString(),
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected curriculum generation error.';
      const status =
        message.includes('RESOURCE_EXHAUSTED') || message.includes('429')
          ? 429
          : message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
            ? 403
            : 500;
      res.status(status).json({ error: message });
    }
  });

  const UniversalChapterGenerateSchema = z.object({
    exam: z.enum(['CBSE', 'UPSC', 'SSC', 'JEE Main', 'JEE Advanced', 'NEET', 'CUET']),
    stageOrClass: z.string().min(1).max(80),
    subject: z.string().min(2).max(120),
    chapterTitle: z.string().min(2).max(180),
    chapterNumber: z.number().int().min(1).max(80).default(1),
  });

  app.post('/api/universal/generate-chapter', async (req, res) => {
    const parsed = UniversalChapterGenerateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid chapter parameters.', details: parsed.error.flatten() });
      return;
    }
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API is not configured. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const { exam, stageOrClass, subject, chapterTitle, chapterNumber } = parsed.data;
    const marking =
      exam === 'JEE Main' || exam === 'JEE Advanced' || exam === 'NEET' || exam === 'CUET'
        ? { positive: 4, negative: 1, label: '+4 / -1' }
        : exam === 'UPSC'
          ? { positive: 2, negative: 0.66, label: '+2 / -0.66' }
          : exam === 'SSC'
            ? { positive: 2, negative: 0.5, label: '+2 / -0.5' }
            : { positive: 1, negative: 0, label: '+1 / 0' };

    const slug = `${exam}_${stageOrClass}_${subject}_${chapterTitle}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 72);

    const biSchema = {
      type: 'object',
      properties: { en: { type: 'string' }, hi: { type: 'string' } },
      required: ['en', 'hi'],
    };

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: `You are an expert Indian Exam Curriculum Designer for SatyaRaj ONE (${exam}). Generate complete, original, exam-accurate bilingual (English + Devanagari Hindi) study material for all 7 tabs of a Universal Chapter Module. Do NOT copy copyrighted NCERT/textbook sentences verbatim; rewrite clearly in original language while keeping exact facts, formulas (LaTeX with $...$ where helpful), dates, and terminology. Tailor style strictly to ${exam}: CBSE (board marking scheme & Assertion-Reason), JEE (derivations, multi-concept numericals, integer-type), NEET (NCERT facts, exceptions, Assertion-Reason), UPSC (conceptual clarity, elimination, Mains prompt), SSC (fast calculation tricks, one-liners), CUET (speed MCQs & NCERT clarity). Every mindmap label must be concise (under 6 words). Produce 4 detailed concept cards, 5 flashcards, 3 PYQs (with distractorNote explaining why wrong options fail), 15 practice quiz MCQs (mixed Easy/Medium/Hard, valid correctIndex 0..3), and 3 high-yield questions.`,
        input: `Exam: ${exam}\nStage/Class: ${stageOrClass}\nSubject: ${subject}\nChapter ${chapterNumber}: ${chapterTitle}\nGenerate all 7 bilingual tabs matching the strict JSON schema.`,
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              subjectHi: { type: 'string' },
              chapterTitle: biSchema,
              overview: {
                type: 'object',
                properties: {
                  hook: { type: 'array', items: biSchema },
                  weightageSummary: biSchema,
                  weightageTrend: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        year: { type: 'string' },
                        questionsOrMarks: { type: 'number' },
                      },
                      required: ['year', 'questionsOrMarks'],
                    },
                  },
                  prerequisites: { type: 'array', items: biSchema },
                },
                required: ['hook', 'weightageSummary', 'weightageTrend', 'prerequisites'],
              },
              mindmap: {
                type: 'object',
                properties: {
                  root: biSchema,
                  branches: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        id: { type: 'string' },
                        color: { type: 'string' },
                        label: biSchema,
                        children: {
                          type: 'array',
                          items: {
                            type: 'object',
                            properties: { id: { type: 'string' }, label: biSchema },
                            required: ['id', 'label'],
                          },
                        },
                      },
                      required: ['id', 'color', 'label', 'children'],
                    },
                  },
                },
                required: ['root', 'branches'],
              },
              smartNotes: {
                type: 'object',
                properties: {
                  detailedCards: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        id: { type: 'string' },
                        heading: biSchema,
                        body: biSchema,
                        equation: { type: 'string' },
                        example: biSchema,
                        tag: biSchema,
                      },
                      required: ['id', 'heading', 'body', 'example'],
                    },
                  },
                  onePageSheet: {
                    type: 'object',
                    properties: {
                      formulas: {
                        type: 'array',
                        items: {
                          type: 'object',
                          properties: { label: biSchema, expr: { type: 'string' } },
                          required: ['label', 'expr'],
                        },
                      },
                      exceptionsOrTraps: { type: 'array', items: biSchema },
                      datesOrConstants: { type: 'array', items: biSchema },
                      comparisonHeaders: { type: 'array', items: biSchema },
                      comparisonRows: {
                        type: 'array',
                        items: {
                          type: 'object',
                          properties: { label: biSchema, colA: biSchema, colB: biSchema },
                          required: ['label', 'colA', 'colB'],
                        },
                      },
                    },
                    required: [
                      'formulas',
                      'exceptionsOrTraps',
                      'datesOrConstants',
                      'comparisonHeaders',
                      'comparisonRows',
                    ],
                  },
                },
                required: ['detailedCards', 'onePageSheet'],
              },
              flashcards: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: { id: { type: 'string' }, front: biSchema, back: biSchema, tag: biSchema },
                  required: ['id', 'front', 'back', 'tag'],
                },
              },
              pyqs: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    examTag: { type: 'string' },
                    year: { type: 'integer' },
                    question: biSchema,
                    options: { type: 'array', items: biSchema },
                    correctIndex: { type: 'integer' },
                    solution: biSchema,
                    distractorNote: biSchema,
                  },
                  required: ['id', 'examTag', 'year', 'question', 'options', 'correctIndex', 'solution', 'distractorNote'],
                },
              },
              quiz: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    difficulty: { type: 'string', enum: ['Easy', 'Medium', 'Hard'] },
                    question: biSchema,
                    options: { type: 'array', items: biSchema },
                    correctIndex: { type: 'integer' },
                    explanation: biSchema,
                    topicTag: biSchema,
                  },
                  required: ['id', 'difficulty', 'question', 'options', 'correctIndex', 'explanation', 'topicTag'],
                },
              },
              highYield: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    format: {
                      type: 'string',
                      enum: ['Assertion-Reason', 'Integer-Type', 'Mains Prompt', 'Shortcut Trick', 'Case-Study'],
                    },
                    prompt: biSchema,
                    secondaryPrompt: biSchema,
                    answer: biSchema,
                    keyTakeaway: biSchema,
                  },
                  required: ['id', 'format', 'prompt', 'answer', 'keyTakeaway'],
                },
              },
            },
            required: ['subjectHi', 'chapterTitle', 'overview', 'mindmap', 'smartNotes', 'flashcards', 'pyqs', 'quiz', 'highYield'],
          },
        },
      });

      const raw = (interaction.output_text ?? '').trim();
      if (!raw) {
        res.status(502).json({ error: 'Received empty Universal Chapter from Gemini.' });
        return;
      }
      const data = JSON.parse(raw);
      const safeHook = Array.isArray(data.overview?.hook) && data.overview.hook.length >= 3
        ? data.overview.hook.slice(0, 3)
        : [
            { en: `${chapterTitle} is a core high-scoring unit in ${exam}.`, hi: `${chapterTitle} ${exam} का एक प्रमुख स्कोरिंग अध्याय है।` },
            { en: 'Master formulas, exceptions, and past trends systematically.', hi: 'सूत्रों, अपवादों और पिछले वर्षों के रुझानों का क्रमबद्ध अभ्यास करें।' },
            { en: 'Use Active Recall flashcards and the 15-MCQ quiz to lock retention.', hi: 'फ्लैशकार्ड और 15-प्रश्न क्विज़ से दीर्घकालिक स्मरण पक्का करें।' },
          ];

      const chapter = {
        id: `univ_${slug}`,
        exam,
        stageOrClass,
        subject,
        subjectHi: data.subjectHi || subject,
        chapterTitle: data.chapterTitle || { en: chapterTitle, hi: chapterTitle },
        chapterNumber,
        markingScheme: marking,
        overview: { ...data.overview, hook: safeHook },
        mindmap: data.mindmap,
        smartNotes: {
          ...data.smartNotes,
          onePageSheet: {
            ...data.smartNotes.onePageSheet,
            comparisonHeaders: (data.smartNotes.onePageSheet.comparisonHeaders || []).slice(0, 3),
          },
        },
        flashcards: data.flashcards || [],
        pyqs: (data.pyqs || []).map((p: Record<string, unknown>) => ({
          ...p,
          options: Array.isArray(p.options) ? p.options.slice(0, 4) : [],
          correctIndex: Math.min(3, Math.max(0, Number(p.correctIndex) || 0)),
        })),
        quiz: (data.quiz || []).map((q: Record<string, unknown>) => ({
          ...q,
          options: Array.isArray(q.options) ? q.options.slice(0, 4) : [],
          correctIndex: Math.min(3, Math.max(0, Number(q.correctIndex) || 0)),
        })),
        highYield: data.highYield || [],
        source: 'gemini',
        updatedAtIso: new Date().toISOString(),
      };

      res.json({ chapter });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to generate chapter.';
      const status =
        message.includes('RESOURCE_EXHAUSTED') || message.includes('429')
          ? 429
          : message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
            ? 403
            : 500;
      res.status(status).json({ error: message });
    }
  });

  const DoubtSolverSchema = z.object({
    question: z.string().min(3).max(600),
    chapterTitle: z.string().max(180).optional(),
    exam: z.string().max(60).optional(),
    language: z.enum(['en', 'hi', 'hinglish']).default('en'),
  });

  app.post('/api/doubt-solver', async (req, res) => {
    const parsed = DoubtSolverSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Please enter a valid doubt (3–600 characters).' });
      return;
    }
    if (!ai) {
      res.status(503).json({
        error: 'Doubt Solver is not configured yet. Please add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const { question, chapterTitle, exam, language } = parsed.data;
    const langGuide = languageInstruction(language);

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: `You are a warm, sharp Indian exam tutor for SatyaRaj ONE (${exam || 'CBSE/UPSC/SSC/JEE/NEET'}). ${langGuide} Answer the student's doubt clearly in under 170 words using: (1) Direct Concept Answer, (2) Short Formula / Rule or Example (use simple LaTeX $...$ if math/science), and (3) One Quick Exam Trap Tip.`,
        input: `${chapterTitle ? `Context Chapter: ${chapterTitle}\n` : ''}Student Doubt: ${question}`,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const answer = (interaction.output_text ?? '').trim();
      if (!answer) {
        res.status(502).json({ error: 'Received empty response from Doubt Solver.' });
        return;
      }
      res.json({ answer });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Doubt Solver error.';
      res.status(500).json({ error: message });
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
