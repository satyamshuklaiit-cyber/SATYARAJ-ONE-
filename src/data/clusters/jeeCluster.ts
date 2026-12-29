import { ExamClusterConfig } from '@/types/editorial';
import { JEE_CLUSTER_PART_1 } from './jeeClusterPart1';
import { JEE_CLUSTER_PART_2 } from './jeeClusterPart2';

export const JEE_CLUSTER_CONFIG: ExamClusterConfig = {
  examKey: 'jee',
  baseSlug: 'jee-main',
  shortName: 'JEE Main',
  clusterLabel: { en: 'JEE Main Knowledge Cluster', hi: 'JEE Main ज्ञान केंद्र' },
  officialDomain: 'jeemain.nta.nic.in',
  officialUrl: 'https://jeemain.nta.nic.in',
  articles: [...JEE_CLUSTER_PART_1, ...JEE_CLUSTER_PART_2].sort((a, b) => a.order - b.order),
  nextSteps: [
    { label: { en: 'Open JEE Main & Adv Study Portal', hi: 'JEE नोट्स व माइंडमैप पोर्टल खोलें' }, kind: 'portal', portalId: 'jee' },
    { label: { en: 'Class 12 Physics 7-Tab Chapter', hi: 'भौतिकी 7-टैब इंटरैक्टिव अध्याय' }, kind: 'chapter', universalChapterId: 'univ_cbse_c12_physics_ch1' },
    { label: { en: 'Take Timed CBT Mock Tests', hi: 'समयबद्ध CBT मॉक टेस्ट दें' }, kind: 'tests' },
    { label: { en: 'Review Errors in Mistake Bank', hi: 'मिस्टेक बैंक में त्रुटियाँ सुधारें' }, kind: 'mistake-bank' },
  ],
};
