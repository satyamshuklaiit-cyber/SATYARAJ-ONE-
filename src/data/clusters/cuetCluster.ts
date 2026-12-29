import { ExamClusterConfig } from '@/types/editorial';
import { CUET_CLUSTER_PART_1 } from './cuetClusterPart1';
import { CUET_CLUSTER_PART_2 } from './cuetClusterPart2';

export const CUET_CLUSTER_CONFIG: ExamClusterConfig = {
  examKey: 'cuet',
  baseSlug: 'cuet-ug',
  shortName: 'CUET UG',
  clusterLabel: { en: 'CUET UG Knowledge Cluster', hi: 'CUET UG ज्ञान केंद्र' },
  officialDomain: 'cuet.nta.nic.in',
  officialUrl: 'https://cuet.nta.nic.in',
  articles: [...CUET_CLUSTER_PART_1, ...CUET_CLUSTER_PART_2].sort((a, b) => a.order - b.order),
  nextSteps: [
    { label: { en: 'Open CUET UG Study Portal', hi: 'CUET नोट्स व NCERT पोर्टल खोलें' }, kind: 'portal', portalId: 'cuet' },
    { label: { en: 'Class 12 Physics 7-Tab Chapter', hi: 'भौतिकी 7-टैब इंटरैक्टिव अध्याय' }, kind: 'chapter', universalChapterId: 'univ_cbse_c12_physics_ch1' },
    { label: { en: 'Take Timed CBT Mock Tests', hi: 'समयबद्ध CBT मॉक टेस्ट दें' }, kind: 'tests' },
    { label: { en: 'Review Weak Topics in Mistake Bank', hi: 'मिस्टेक बैंक में त्रुटियाँ सुधारें' }, kind: 'mistake-bank' },
  ],
};
