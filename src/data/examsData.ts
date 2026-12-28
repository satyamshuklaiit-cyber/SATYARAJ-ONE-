export interface SupportedExam {
  id: string;
  name: string;
  shortName: string;
  category: 'Engineering' | 'Medical' | 'University Entrance' | 'Law' | 'Commerce' | 'Defence' | 'Scholarship';
  conductingBody: string;
  alignedClasses: string;
  mode: string;
  durationSummary: string;
  sections: string[];
  linkedSubjectIds: string[];
  overview: string;
}

export const SUPPORTED_EXAMS: SupportedExam[] = [
  {
    id: 'jee-main',
    name: 'JEE Main & Advanced',
    shortName: 'JEE',
    category: 'Engineering',
    conductingBody: 'National Testing Agency (NTA) / IITs',
    alignedClasses: 'CBSE Classes 11–12 Science (PCM)',
    mode: 'Computer Based Test (CBT)',
    durationSummary: '180 min · 75 questions (Paper 1)',
    sections: ['Physics', 'Chemistry', 'Mathematics'],
    linkedSubjectIds: ['c12-phy', 'c12-chem', 'c12-math'],
    overview:
      'National undergraduate engineering entrance examination tightly aligned with NCERT and CBSE Class 11–12 Physics, Chemistry, and Mathematics syllabi.',
  },
  {
    id: 'neet-ug',
    name: 'NEET UG',
    shortName: 'NEET',
    category: 'Medical',
    conductingBody: 'National Testing Agency (NTA)',
    alignedClasses: 'CBSE Classes 11–12 Science (PCB)',
    mode: 'Pen & Paper (OMR)',
    durationSummary: '180 min · 180 compulsory questions',
    sections: ['Physics', 'Chemistry', 'Botany', 'Zoology'],
    linkedSubjectIds: ['c12-phy', 'c12-chem', 'c12-bio'],
    overview:
      'Single-window national entrance test for MBBS, BDS, AYUSH, and allied medical programmes anchored deeply in line-by-line NCERT Biology, Chemistry, and Physics.',
  },
  {
    id: 'cuet-ug',
    name: 'CUET UG',
    shortName: 'CUET',
    category: 'University Entrance',
    conductingBody: 'National Testing Agency (NTA)',
    alignedClasses: 'CBSE Class 12 (All Streams)',
    mode: 'Computer Based Test (CBT)',
    durationSummary: '60 min per domain subject',
    sections: ['Languages', 'Domain Subjects (Science / Commerce / Humanities)', 'General Test'],
    linkedSubjectIds: ['c12-eng-core', 'c12-acc', 'c12-eco', 'c12-polsci', 'c12-app-math', 'c12-pe'],
    overview:
      'Central University Entrance Test mapping directly to the Class 12 CBSE board syllabus across Science, Commerce, Humanities, Applied Mathematics, and skill electives.',
  },
  {
    id: 'clat',
    name: 'CLAT UG',
    shortName: 'CLAT',
    category: 'Law',
    conductingBody: 'Consortium of National Law Universities',
    alignedClasses: 'CBSE Classes 11–12 (Legal Studies & English)',
    mode: 'Pen & Paper',
    durationSummary: '120 min · 120 passage-based questions',
    sections: ['English Language', 'Current Affairs', 'Legal Reasoning', 'Logical Reasoning', 'Quantitative Techniques'],
    linkedSubjectIds: ['c12-legal', 'c12-eng-core', 'c12-polsci'],
    overview:
      'Premier entrance examination for India’s National Law Universities emphasizing reading comprehension, constitutional reasoning, and legal principles.',
  },
  {
    id: 'ca-foundation',
    name: 'CA Foundation',
    shortName: 'CA',
    category: 'Commerce',
    conductingBody: 'ICAI',
    alignedClasses: 'CBSE Classes 11–12 Commerce',
    mode: 'Descriptive + Objective',
    durationSummary: '4 papers · 100 marks each',
    sections: ['Accounting', 'Business Laws', 'Quantitative Aptitude', 'Business Economics'],
    linkedSubjectIds: ['c12-acc', 'c12-bst', 'c12-eco', 'c12-app-math'],
    overview:
      'Entry-level examination for Chartered Accountancy connecting directly with Class 11–12 Accountancy, Business Studies, Economics, and Applied Mathematics.',
  },
  {
    id: 'nda',
    name: 'NDA & NA Examination',
    shortName: 'NDA',
    category: 'Defence',
    conductingBody: 'Union Public Service Commission (UPSC)',
    alignedClasses: 'CBSE Classes 11–12',
    mode: 'Pen & Paper (OMR)',
    durationSummary: 'Mathematics (150 min) + GAT (150 min)',
    sections: ['Mathematics', 'English', 'General Knowledge & Science'],
    linkedSubjectIds: ['c12-math', 'c12-phy', 'c12-eng-core', 'c12-hist', 'c12-geo'],
    overview:
      'Gateway to the Indian Army, Navy, and Air Force academies combining rigorous higher-secondary mathematics with broad science and humanities literacy.',
  },
  {
    id: 'olympiads',
    name: 'School Olympiads & NTSE Prep',
    shortName: 'Olympiads',
    category: 'Scholarship',
    conductingBody: 'HBCSE / National Academic Bodies',
    alignedClasses: 'CBSE Classes 6–12',
    mode: 'Written / CBT',
    durationSummary: '60–180 min depending on stage',
    sections: ['Mental Ability', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Social Sciences'],
    linkedSubjectIds: ['c10-math', 'c10-sci', 'c12-phy', 'c12-math'],
    overview:
      'Conceptual enrichment tracks building analytical depth, proof writing, and multi-step scientific problem-solving from middle school onward.',
  },
];
