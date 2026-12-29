export interface SupportedExam {
  id: string;
  name: string;
  shortName: string;
  category:
    | 'Engineering'
    | 'Medical'
    | 'University Entrance'
    | 'Civil Services'
    | 'Government Jobs'
    | 'Law'
    | 'Commerce'
    | 'Defence'
    | 'Scholarship';
  conductingBody: string;
  alignedClasses: string;
  mode: string;
  durationSummary: string;
  sections: string[];
  optionalSubjects?: string[];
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
    optionalSubjects: ['B.Arch Drawing & Aptitude (Paper 2A)', 'B.Planning (Paper 2B)'],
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
    optionalSubjects: ['Biotechnology (supporting board elective)', 'Psychology (allied health)'],
    linkedSubjectIds: ['c12-phy', 'c12-chem', 'c12-bio'],
    overview:
      'Single-window national entrance test for MBBS, BDS, AYUSH, and allied medical programmes anchored deeply in line-by-line NCERT Biology, Chemistry, and Physics.',
  },
  {
    id: 'upsc-cse',
    name: 'UPSC Civil Services (CSE)',
    shortName: 'UPSC',
    category: 'Civil Services',
    conductingBody: 'Union Public Service Commission (UPSC)',
    alignedClasses: 'NCERT Classes 6–12 + Graduation',
    mode: 'Prelims (OMR) + Mains (Descriptive) + Interview',
    durationSummary: 'GS I–IV · Essay · 1 Optional Subject (2 Papers)',
    sections: ['History', 'Polity & IR', 'Geography', 'Indian Economy', 'Environment & S&T', 'Ethics (GS IV)'],
    optionalSubjects: ['Sociology', 'PSIR', 'Geography', 'History', 'Anthropology', 'Economics', 'Public Admin', 'Mathematics'],
    linkedSubjectIds: ['c12-hist', 'c12-polsci', 'c12-geo', 'c12-eco', 'c12-soc'],
    overview:
      'India’s premier civil services examination built upon strong NCERT foundations (Classes 6–12), current affairs integration, GS depth, and one chosen Optional subject.',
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
    sections: ['Languages (English / Hindi)', 'Core Domain Subjects', 'General Test (optional)'],
    optionalSubjects: ['Computer Science / IP', 'Physical Education', 'Legal Studies', 'Psychology', 'Sociology', 'Fine Arts', 'Entrepreneurship'],
    linkedSubjectIds: ['c12-eng-core', 'c12-acc', 'c12-eco', 'c12-polsci', 'c12-app-math', 'c12-pe'],
    overview:
      'Central University Entrance Test mapping directly to the Class 12 CBSE board syllabus across Science, Commerce, Humanities, Applied Mathematics, and optional electives.',
  },
  {
    id: 'ssc-cgl',
    name: 'SSC CGL & CHSL',
    shortName: 'SSC',
    category: 'Government Jobs',
    conductingBody: 'Staff Selection Commission (SSC)',
    alignedClasses: 'CBSE Classes 10–12 Quant & English',
    mode: 'Computer Based Test (TCS iON)',
    durationSummary: 'Tier I (60 min) + Tier II (Paper I & optional Papers II/III)',
    sections: ['Quantitative Aptitude', 'General Intelligence & Reasoning', 'English Comprehension', 'General Awareness'],
    optionalSubjects: ['Statistics (JSO — Paper II)', 'Finance & Economics (AAO — Paper III)', 'Computer Proficiency'],
    linkedSubjectIds: ['c12-app-math', 'c12-eng-core', 'c10-math'],
    overview:
      'Major central government recruitment examination emphasizing speed and accuracy in arithmetic, algebra, reasoning, English, and current affairs.',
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
    optionalSubjects: ['Legal Studies (Board elective)', 'Political Science (Constitution foundation)'],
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
    optionalSubjects: ['Applied Mathematics', 'Entrepreneurship'],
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
    optionalSubjects: ['Physics & Chemistry (Air Force / Navy preference)'],
    linkedSubjectIds: ['c12-math', 'c12-phy', 'c12-eng-core', 'c12-hist', 'c12-geo'],
    overview:
      'Gateway to the Indian Army, Navy, and Air Force academies combining rigorous higher-secondary mathematics with broad science and humanities literacy.',
  },
];
