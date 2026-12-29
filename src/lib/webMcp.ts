import { RouteState } from '@/types/platform';
import { PRELOADED_UNIVERSAL_CHAPTERS } from '@/data/universalChaptersData';

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface NavigatorWithModelContext extends Navigator {
  modelContext?: {
    registerTool?: (tool: WebMcpToolDefinition) => void;
    unregisterTool?: (name: string) => void;
  };
}

let registered = false;

/**
 * Registers SatyaRaj ONE WebMCP tools for in-browser AI agents on page load.
 * No-ops gracefully in browsers where navigator.modelContext is not yet exposed.
 */
export function registerWebMcpTools(opts: {
  navigate: (next: RouteState) => void;
  openSearch: (query?: string) => void;
}): void {
  if (typeof window === 'undefined' || registered) return;
  const nav = window.navigator as NavigatorWithModelContext;
  if (!nav.modelContext || typeof nav.modelContext.registerTool !== 'function') {
    return;
  }

  try {
    nav.modelContext.registerTool({
      name: 'search_satyarajone',
      description:
        'Search CBSE Classes 1-12, competitive exams (JEE, NEET, UPSC, SSC, CUET, CLAT), subjects, chapters, and study notes on SatyaRaj ONE.',
      inputSchema: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Class, exam, subject, or chapter keyword to search.',
          },
        },
        required: ['query'],
      },
      execute: (input) => {
        const query = typeof input.query === 'string' ? input.query.trim() : '';
        opts.openSearch(query);
        return { status: 'ok', action: 'opened_search', query };
      },
    });

    nav.modelContext.registerTool({
      name: 'open_chapter',
      description:
        'Open an interactive 7-tab bilingual chapter workspace (Overview, Mindmap, Smart Notes, Flashcards, PYQs, 15-MCQ Quiz, High-Yield Questions).',
      inputSchema: {
        type: 'object',
        properties: {
          chapterId: {
            type: 'string',
            enum: PRELOADED_UNIVERSAL_CHAPTERS.map((c) => c.id),
            description: 'ID of the pre-loaded 7-tab Universal Chapter to open.',
          },
        },
        required: ['chapterId'],
      },
      execute: (input) => {
        const chapterId = typeof input.chapterId === 'string' ? input.chapterId : PRELOADED_UNIVERSAL_CHAPTERS[0].id;
        opts.navigate({ page: 'universal-chapter', universalChapterId: chapterId });
        const found = PRELOADED_UNIVERSAL_CHAPTERS.find((c) => c.id === chapterId);
        return {
          status: 'ok',
          chapterId,
          title: found?.chapterTitle.en || chapterId,
          url: `https://satyarajone.in/chapter/${chapterId}`,
        };
      },
    });

    nav.modelContext.registerTool({
      name: 'get_platform_info',
      description:
        'Return structured SatyaRaj ONE contact details, parent organization, supported exams, and legal/support page URLs.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      execute: () => ({
        name: 'SatyaRaj ONE',
        tagline: 'One Nation. One Lakshya. One Future.',
        parentOrganization: 'AJS Group',
        website: 'https://satyarajone.in/',
        contactEmail: 'support@satyarajone.in',
        contactPhone: '+917307427221',
        social: {
          handle: 'satyarajone',
          instagram: 'https://instagram.com/satyarajone',
          youtube: 'https://youtube.com/@satyarajone',
          x: 'https://x.com/satyarajone',
          linkedin: 'https://linkedin.com/company/satyarajone',
          facebook: 'https://facebook.com/satyarajone',
          telegram: 'https://t.me/satyarajone',
        },
        languages: ['English', 'Hindi'],
        exams: ['CBSE (Classes 1-12)', 'JEE Main & Advanced', 'NEET UG', 'UPSC CSE', 'SSC CGL & CHSL', 'CUET UG', 'CLAT UG'],
        links: {
          about: 'https://satyarajone.in/about',
          contact: 'https://satyarajone.in/contact',
          faq: 'https://satyarajone.in/faq',
          privacy: 'https://satyarajone.in/privacy',
          terms: 'https://satyarajone.in/terms',
          disclaimer: 'https://satyarajone.in/disclaimer',
          copyright: 'https://satyarajone.in/copyright',
          llms: 'https://satyarajone.in/llms.txt',
          sitemap: 'https://satyarajone.in/sitemap.xml',
        },
      }),
    });

    registered = true;
  } catch {
    // ignore partial browser implementations
  }
}
