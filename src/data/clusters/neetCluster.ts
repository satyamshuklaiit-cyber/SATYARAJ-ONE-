import { ExamClusterConfig } from '@/types/editorial';
import { NEET_CLUSTER_PART_1 } from './neetClusterPart1';
import { NEET_CLUSTER_PART_2 } from './neetClusterPart2';

export const NEET_CLUSTER_CONFIG: ExamClusterConfig = {
  examKey: 'neet',
  baseSlug: 'neet-ug',
  shortName: 'NEET UG',
  clusterLabel: { en: 'NEET UG Knowledge Cluster', hi: 'NEET UG ज्ञान केंद्र' },
  officialDomain: 'neet.nta.nic.in',
  officialUrl: 'https://neet.nta.nic.in',
  articles: [...NEET_CLUSTER_PART_1, ...NEET_CLUSTER_PART_2].sort((a, b) => a.order - b.order),
  nextSteps: [
    { label: { en: 'Open NEET UG Study Portal', hi: 'NEET नोट्स व NCERT पोर्टल खोलें' }, kind: 'portal', portalId: 'neet' },
    { label: { en: 'Human Reproduction 7-Tab Chapter', hi: 'मानव जनन 7-टैब इंटरैक्टिव अध्याय' }, kind: 'chapter', universalChapterId: 'univ_neet_bio_human_repro' },
    { label: { en: 'Take Timed Mock Tests', hi: 'समयबद्ध मॉक टेस्ट केंद्र' }, kind: 'tests' },
    { label: { en: 'Review Weak Topics in Mistake Bank', hi: 'मिस्टेक बैंक में त्रुटियाँ सुधारें' }, kind: 'mistake-bank' },
  ],
};
