import { ExamClusterConfig } from '@/types/editorial';
import { UPSC_CLUSTER_PART_1 } from './upscClusterPart1';
import { UPSC_CLUSTER_PART_2 } from './upscClusterPart2';

export const UPSC_CLUSTER_CONFIG: ExamClusterConfig = {
  examKey: 'upsc',
  baseSlug: 'upsc-civil-services',
  shortName: 'UPSC CSE',
  clusterLabel: { en: 'UPSC CSE Knowledge Cluster', hi: 'UPSC CSE ज्ञान केंद्र' },
  officialDomain: 'upsc.gov.in',
  officialUrl: 'https://upsc.gov.in',
  articles: [...UPSC_CLUSTER_PART_1, ...UPSC_CLUSTER_PART_2].sort((a, b) => a.order - b.order),
  nextSteps: [
    { label: { en: 'Open UPSC Prelims & Mains Portal', hi: 'UPSC नोट्स व रणनीति पोर्टल खोलें' }, kind: 'portal', portalId: 'upsc' },
    { label: { en: 'Fundamental Rights 7-Tab Chapter', hi: 'मौलिक अधिकार 7-टैब इंटरैक्टिव अध्याय' }, kind: 'chapter', universalChapterId: 'univ_upsc_polity_fr' },
    { label: { en: 'Daily Bilingual Current Affairs', hi: 'दैनिक द्विभाषी करेंट अफेयर्स' }, kind: 'current-affairs' },
    { label: { en: 'Take Timed Mock Tests', hi: 'समयबद्ध मॉक टेस्ट केंद्र' }, kind: 'tests' },
    { label: { en: 'Review Weak Topics in Mistake Bank', hi: 'मिस्टेक बैंक में कमज़ोर विषय दोहराएँ' }, kind: 'mistake-bank' },
  ],
};
