import { NcertExamTag } from '@/types/platform';

export interface NcertSummarySection {
  headingEn: string;
  headingHi: string;
  pointsEn: string[];
  pointsHi: string[];
  examTrapEn?: string;
  examTrapHi?: string;
}

export interface NcertExamTrap {
  titleEn: string;
  titleHi: string;
  trapEn: string;
  trapHi: string;
  correctionEn: string;
  correctionHi: string;
  examTag: string;
}

export interface NcertKeyword {
  termEn: string;
  termHi: string;
  meaningEn: string;
  meaningHi: string;
}

export interface NcertSummaryData {
  overviewEn: string;
  overviewHi: string;
  sections: NcertSummarySection[];
  examTraps: NcertExamTrap[];
  highYieldKeywords: NcertKeyword[];
}

export interface NcertPracticeStatement {
  textEn: string;
  textHi: string;
  isCorrect: boolean;
  noteEn: string;
  noteHi: string;
}

export interface NcertPracticeQuestion {
  id: string;
  type: 'assertion_reason' | 'statement_count';
  examTag: string;
  difficulty: 'medium' | 'hard';
  promptEn: string;
  promptHi: string;
  assertionEn?: string;
  assertionHi?: string;
  reasonEn?: string;
  reasonHi?: string;
  statements?: NcertPracticeStatement[];
  optionsEn: string[];
  optionsHi: string[];
  correctIndex: number;
  explanationEn: string;
  explanationHi: string;
  examTrapEn: string;
  examTrapHi: string;
}

export interface NcertChapterItem {
  id: string;
  number: number;
  title: string;
  exams: NcertExamTag[];
}

export interface NcertSubjectCatalog {
  name: string;
  exams: NcertExamTag[];
  isOptional?: boolean;
  chapters: NcertChapterItem[];
}

export const NCERT_CATALOG: Record<number, NcertSubjectCatalog[]> = {
  6: [
    {
      name: 'Science',
      exams: ['CBSE', 'UPSC'],
      chapters: [
        { id: 'c6-sci-1', number: 1, title: 'Components of Food', exams: ['CBSE', 'UPSC'] },
        { id: 'c6-sci-2', number: 2, title: 'Sorting Materials into Groups', exams: ['CBSE'] },
        { id: 'c6-sci-3', number: 3, title: 'Separation of Substances', exams: ['CBSE', 'UPSC'] },
        { id: 'c6-sci-4', number: 4, title: 'Getting to Know Plants', exams: ['CBSE', 'NEET', 'UPSC'] },
        { id: 'c6-sci-5', number: 5, title: 'Body Movements', exams: ['CBSE', 'NEET'] },
        { id: 'c6-sci-6', number: 6, title: 'Light, Shadows and Reflections', exams: ['CBSE', 'UPSC'] },
      ],
    },
    {
      name: 'History (Our Pasts I)',
      exams: ['CBSE', 'UPSC', 'CUET'],
      chapters: [
        { id: 'c6-his-1', number: 1, title: 'In the Earliest Cities (Harappan Civilisation)', exams: ['CBSE', 'UPSC', 'CUET'] },
        { id: 'c6-his-2', number: 2, title: 'Kingdoms, Kings and an Early Republic', exams: ['CBSE', 'UPSC'] },
        { id: 'c6-his-3', number: 3, title: 'From a Kingdom to an Empire (Ashoka)', exams: ['CBSE', 'UPSC'] },
        { id: 'c6-his-4', number: 4, title: 'New Questions and Ideas (Buddhism & Jainism)', exams: ['CBSE', 'UPSC'] },
      ],
    },
    {
      name: 'Geography (The Earth Our Habitat)',
      exams: ['CBSE', 'UPSC'],
      chapters: [
        { id: 'c6-geo-1', number: 1, title: 'The Earth in the Solar System', exams: ['CBSE', 'UPSC'] },
        { id: 'c6-geo-2', number: 2, title: 'Globe: Latitudes and Longitudes', exams: ['CBSE', 'UPSC'] },
        { id: 'c6-geo-3', number: 3, title: 'Motions of the Earth', exams: ['CBSE', 'UPSC'] },
        { id: 'c6-geo-4', number: 4, title: 'Major Domains of the Earth', exams: ['CBSE', 'UPSC'] },
      ],
    },
    {
      name: 'Social and Political Life I',
      exams: ['CBSE', 'UPSC'],
      chapters: [
        { id: 'c6-pol-1', number: 1, title: 'Diversity and Discrimination', exams: ['CBSE', 'UPSC'] },
        { id: 'c6-pol-2', number: 2, title: 'Panchayati Raj', exams: ['CBSE', 'UPSC'] },
        { id: 'c6-pol-3', number: 3, title: 'Urban Administration', exams: ['CBSE', 'UPSC'] },
      ],
    },
  ],
  7: [
    {
      name: 'Science',
      exams: ['CBSE', 'UPSC', 'NEET'],
      chapters: [
        { id: 'c7-sci-1', number: 1, title: 'Nutrition in Plants', exams: ['CBSE', 'NEET', 'UPSC'] },
        { id: 'c7-sci-2', number: 2, title: 'Acids, Bases and Salts', exams: ['CBSE', 'UPSC'] },
        { id: 'c7-sci-3', number: 3, title: 'Physical and Chemical Changes', exams: ['CBSE', 'UPSC'] },
        { id: 'c7-sci-4', number: 4, title: 'Respiration in Organisms', exams: ['CBSE', 'NEET'] },
        { id: 'c7-sci-5', number: 5, title: 'Transportation in Animals and Plants', exams: ['CBSE', 'NEET'] },
      ],
    },
    {
      name: 'History (Our Pasts II)',
      exams: ['CBSE', 'UPSC'],
      chapters: [
        { id: 'c7-his-1', number: 1, title: 'Kings and Kingdoms (Cholas & Rashtrakutas)', exams: ['CBSE', 'UPSC'] },
        { id: 'c7-his-2', number: 2, title: 'Delhi: 12th to 15th Century', exams: ['CBSE', 'UPSC'] },
        { id: 'c7-his-3', number: 3, title: 'The Mughals (16th to 17th Century)', exams: ['CBSE', 'UPSC'] },
        { id: 'c7-his-4', number: 4, title: 'Devotional Paths to the Divine (Bhakti & Sufi)', exams: ['CBSE', 'UPSC'] },
      ],
    },
    {
      name: 'Geography (Our Environment)',
      exams: ['CBSE', 'UPSC'],
      chapters: [
        { id: 'c7-geo-1', number: 1, title: 'Inside Our Earth', exams: ['CBSE', 'UPSC'] },
        { id: 'c7-geo-2', number: 2, title: 'Air (Structure of Atmosphere)', exams: ['CBSE', 'UPSC'] },
        { id: 'c7-geo-3', number: 3, title: 'Water (Ocean Currents & Tides)', exams: ['CBSE', 'UPSC'] },
      ],
    },
  ],
  8: [
    {
      name: 'Science',
      exams: ['CBSE', 'UPSC', 'NEET', 'JEE'],
      chapters: [
        { id: 'c8-sci-1', number: 1, title: 'Crop Production and Management', exams: ['CBSE', 'UPSC'] },
        { id: 'c8-sci-2', number: 2, title: 'Microorganisms: Friend and Foe', exams: ['CBSE', 'NEET', 'UPSC'] },
        { id: 'c8-sci-3', number: 3, title: 'Coal and Petroleum', exams: ['CBSE', 'UPSC'] },
        { id: 'c8-sci-4', number: 4, title: 'Force and Pressure', exams: ['CBSE', 'JEE'] },
        { id: 'c8-sci-5', number: 5, title: 'Chemical Effects of Electric Current', exams: ['CBSE', 'JEE'] },
      ],
    },
    {
      name: 'History (Our Pasts III)',
      exams: ['CBSE', 'UPSC'],
      chapters: [
        { id: 'c8-his-1', number: 1, title: 'From Trade to Territory', exams: ['CBSE', 'UPSC'] },
        { id: 'c8-his-2', number: 2, title: 'Ruling the Countryside (Permanent Settlement)', exams: ['CBSE', 'UPSC'] },
        { id: 'c8-his-3', number: 3, title: 'When People Rebel: 1857 and After', exams: ['CBSE', 'UPSC'] },
        { id: 'c8-his-4', number: 4, title: 'The Making of the National Movement: 1870s–1947', exams: ['CBSE', 'UPSC'] },
      ],
    },
    {
      name: 'Geography (Resources and Development)',
      exams: ['CBSE', 'UPSC'],
      chapters: [
        { id: 'c8-geo-1', number: 1, title: 'Land, Soil, Water, Natural Vegetation and Wildlife', exams: ['CBSE', 'UPSC'] },
        { id: 'c8-geo-2', number: 2, title: 'Agriculture', exams: ['CBSE', 'UPSC'] },
        { id: 'c8-geo-3', number: 3, title: 'Industries', exams: ['CBSE', 'UPSC'] },
      ],
    },
  ],
  9: [
    {
      name: 'Science',
      exams: ['CBSE', 'NEET', 'JEE', 'UPSC'],
      chapters: [
        { id: 'c9-sci-1', number: 1, title: 'Matter in Our Surroundings', exams: ['CBSE', 'JEE'] },
        { id: 'c9-sci-2', number: 2, title: 'Atoms and Molecules', exams: ['CBSE', 'JEE', 'NEET'] },
        { id: 'c9-sci-3', number: 3, title: 'The Fundamental Unit of Life (Cell)', exams: ['CBSE', 'NEET', 'UPSC'] },
        { id: 'c9-sci-4', number: 4, title: 'Tissues', exams: ['CBSE', 'NEET'] },
        { id: 'c9-sci-5', number: 5, title: 'Laws of Motion and Force', exams: ['CBSE', 'JEE', 'NEET'] },
        { id: 'c9-sci-6', number: 6, title: 'Gravitation', exams: ['CBSE', 'JEE', 'NEET'] },
      ],
    },
    {
      name: 'Geography (Contemporary India I)',
      exams: ['CBSE', 'UPSC'],
      chapters: [
        { id: 'c9-geo-1', number: 1, title: 'India – Size and Location', exams: ['CBSE', 'UPSC'] },
        { id: 'c9-geo-2', number: 2, title: 'Physical Features of India', exams: ['CBSE', 'UPSC'] },
        { id: 'c9-geo-3', number: 3, title: 'Drainage (Himalayan & Peninsular Rivers)', exams: ['CBSE', 'UPSC'] },
        { id: 'c9-geo-4', number: 4, title: 'Climate (Indian Monsoon)', exams: ['CBSE', 'UPSC'] },
      ],
    },
    {
      name: 'Economics',
      exams: ['CBSE', 'UPSC'],
      chapters: [
        { id: 'c9-eco-1', number: 1, title: 'People as Resource', exams: ['CBSE', 'UPSC'] },
        { id: 'c9-eco-2', number: 2, title: 'Poverty as a Challenge', exams: ['CBSE', 'UPSC'] },
        { id: 'c9-eco-3', number: 3, title: 'Food Security in India', exams: ['CBSE', 'UPSC'] },
      ],
    },
    {
      name: 'Political Science (Democratic Politics I)',
      exams: ['CBSE', 'UPSC'],
      chapters: [
        { id: 'c9-pol-1', number: 1, title: 'Constitutional Design', exams: ['CBSE', 'UPSC'] },
        { id: 'c9-pol-2', number: 2, title: 'Electoral Politics', exams: ['CBSE', 'UPSC'] },
        { id: 'c9-pol-3', number: 3, title: 'Working of Institutions', exams: ['CBSE', 'UPSC'] },
        { id: 'c9-pol-4', number: 4, title: 'Democratic Rights', exams: ['CBSE', 'UPSC'] },
      ],
    },
  ],
  10: [
    {
      name: 'Science',
      exams: ['CBSE', 'NEET', 'JEE', 'UPSC'],
      chapters: [
        { id: 'c10-sci-1', number: 1, title: 'Chemical Reactions and Equations', exams: ['CBSE', 'JEE', 'NEET'] },
        { id: 'c10-sci-2', number: 2, title: 'Acids, Bases and Salts', exams: ['CBSE', 'UPSC', 'JEE'] },
        { id: 'c10-sci-3', number: 3, title: 'Life Processes', exams: ['CBSE', 'NEET', 'UPSC'] },
        { id: 'c10-sci-4', number: 4, title: 'Heredity', exams: ['CBSE', 'NEET'] },
        { id: 'c10-sci-5', number: 5, title: 'Light – Reflection and Refraction', exams: ['CBSE', 'JEE', 'NEET'] },
        { id: 'c10-sci-6', number: 6, title: 'Electricity & Magnetic Effects', exams: ['CBSE', 'JEE', 'NEET'] },
      ],
    },
    {
      name: 'History (India and the Contemporary World II)',
      exams: ['CBSE', 'UPSC', 'CUET'],
      chapters: [
        { id: 'c10-his-1', number: 1, title: 'The Rise of Nationalism in Europe', exams: ['CBSE', 'CUET'] },
        { id: 'c10-his-2', number: 2, title: 'Nationalism in India', exams: ['CBSE', 'UPSC', 'CUET'] },
        { id: 'c10-his-3', number: 3, title: 'Print Culture and the Modern World', exams: ['CBSE', 'UPSC'] },
      ],
    },
    {
      name: 'Geography (Contemporary India II)',
      exams: ['CBSE', 'UPSC'],
      chapters: [
        { id: 'c10-geo-1', number: 1, title: 'Resources and Development (Soils)', exams: ['CBSE', 'UPSC'] },
        { id: 'c10-geo-2', number: 2, title: 'Forest and Wildlife Resources', exams: ['CBSE', 'UPSC'] },
        { id: 'c10-geo-3', number: 3, title: 'Minerals and Energy Resources', exams: ['CBSE', 'UPSC'] },
      ],
    },
    {
      name: 'Economics (Understanding Economic Development)',
      exams: ['CBSE', 'UPSC'],
      chapters: [
        { id: 'c10-eco-1', number: 1, title: 'Sectors of the Indian Economy', exams: ['CBSE', 'UPSC'] },
        { id: 'c10-eco-2', number: 2, title: 'Money and Credit', exams: ['CBSE', 'UPSC'] },
        { id: 'c10-eco-3', number: 3, title: 'Globalisation and the Indian Economy', exams: ['CBSE', 'UPSC'] },
      ],
    },
  ],
  11: [
    {
      name: 'Political Science',
      exams: ['UPSC', 'CUET', 'CBSE'],
      chapters: [
        { id: 'c11-pol-1', number: 1, title: 'Constitution: Why and How?', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c11-pol-2', number: 2, title: 'Rights in the Indian Constitution', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c11-pol-3', number: 3, title: 'Election and Representation', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c11-pol-4', number: 4, title: 'Federalism', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c11-pol-5', number: 5, title: 'Judiciary', exams: ['UPSC', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Geography (Physical Geography)',
      exams: ['UPSC', 'CUET', 'CBSE'],
      chapters: [
        { id: 'c11-geo-1', number: 1, title: 'Interior of the Earth', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c11-geo-2', number: 2, title: 'Geomorphic Processes', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c11-geo-3', number: 3, title: 'Composition and Structure of Atmosphere', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c11-geo-4', number: 4, title: 'Atmospheric Circulation and Weather Systems', exams: ['UPSC', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Economics (Indian Economic Development)',
      exams: ['UPSC', 'CUET', 'CBSE'],
      chapters: [
        { id: 'c11-eco-1', number: 1, title: 'Indian Economy on the Eve of Independence', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c11-eco-2', number: 2, title: 'Economic Reforms Since 1991 (LPG)', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c11-eco-3', number: 3, title: 'Human Capital Formation in India', exams: ['UPSC', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Biology',
      exams: ['NEET', 'CUET', 'CBSE'],
      chapters: [
        { id: 'c11-bio-1', number: 1, title: 'Biological Classification', exams: ['NEET', 'CUET', 'CBSE'] },
        { id: 'c11-bio-2', number: 2, title: 'Cell: The Unit of Life', exams: ['NEET', 'CUET', 'CBSE'] },
        { id: 'c11-bio-3', number: 3, title: 'Cell Cycle and Cell Division', exams: ['NEET', 'CUET', 'CBSE'] },
        { id: 'c11-bio-4', number: 4, title: 'Photosynthesis in Higher Plants', exams: ['NEET', 'CUET', 'CBSE'] },
        { id: 'c11-bio-5', number: 5, title: 'Neural Control and Coordination', exams: ['NEET', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Physics',
      exams: ['JEE', 'NEET', 'CUET', 'CBSE'],
      chapters: [
        { id: 'c11-phy-1', number: 1, title: 'Laws of Motion', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
        { id: 'c11-phy-2', number: 2, title: 'Work, Energy and Power', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
        { id: 'c11-phy-3', number: 3, title: 'System of Particles and Rotational Motion', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
        { id: 'c11-phy-4', number: 4, title: 'Thermodynamics', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Chemistry',
      exams: ['JEE', 'NEET', 'CUET', 'CBSE'],
      chapters: [
        { id: 'c11-che-1', number: 1, title: 'Structure of Atom', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
        { id: 'c11-che-2', number: 2, title: 'Chemical Bonding and Molecular Structure', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
        { id: 'c11-che-3', number: 3, title: 'Equilibrium', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
        { id: 'c11-che-4', number: 4, title: 'Redox Reactions', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'History (Themes in World History)',
      exams: ['UPSC', 'CUET', 'CBSE'],
      chapters: [
        { id: 'c11-his-1', number: 1, title: 'Writing and City Life (Mesopotamia)', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c11-his-2', number: 2, title: 'An Empire Across Three Continents', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c11-his-3', number: 3, title: 'Changing Cultural Traditions (Renaissance)', exams: ['UPSC', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Sociology (Introducing Sociology)',
      exams: ['UPSC', 'CUET', 'CBSE'],
      isOptional: true,
      chapters: [
        { id: 'c11-soc-1', number: 1, title: 'Sociology and Society', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c11-soc-2', number: 2, title: 'Social Institutions & Culture', exams: ['UPSC', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Psychology',
      exams: ['CUET', 'CBSE', 'UPSC'],
      isOptional: true,
      chapters: [
        { id: 'c11-psy-1', number: 1, title: 'What is Psychology & Methods of Enquiry', exams: ['CUET', 'CBSE'] },
        { id: 'c11-psy-2', number: 2, title: 'Human Memory & Learning', exams: ['CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Computer Science (Python)',
      exams: ['CBSE', 'CUET'],
      isOptional: true,
      chapters: [
        { id: 'c11-cs-1', number: 1, title: 'Computer Systems & Python Fundamentals', exams: ['CBSE', 'CUET'] },
        { id: 'c11-cs-2', number: 2, title: 'Lists, Tuples, Dictionaries & Flow of Control', exams: ['CBSE', 'CUET'] },
      ],
    },
    {
      name: 'Physical Education',
      exams: ['CBSE', 'CUET'],
      isOptional: true,
      chapters: [
        { id: 'c11-pe-1', number: 1, title: 'Changing Trends & Olympism', exams: ['CBSE', 'CUET'] },
        { id: 'c11-pe-2', number: 2, title: 'Yoga, Wellness & Sports Training', exams: ['CBSE', 'CUET'] },
      ],
    },
  ],
  12: [
    {
      name: 'Biology',
      exams: ['NEET', 'CUET', 'CBSE', 'UPSC'],
      chapters: [
        { id: 'c12-bio-1', number: 1, title: 'Principles of Inheritance and Variation', exams: ['NEET', 'CUET', 'CBSE'] },
        { id: 'c12-bio-2', number: 2, title: 'Molecular Basis of Inheritance', exams: ['NEET', 'CUET', 'CBSE'] },
        { id: 'c12-bio-3', number: 3, title: 'Biotechnology: Principles and Processes', exams: ['NEET', 'CUET', 'CBSE', 'UPSC'] },
        { id: 'c12-bio-4', number: 4, title: 'Ecosystem', exams: ['NEET', 'CUET', 'CBSE', 'UPSC'] },
        { id: 'c12-bio-5', number: 5, title: 'Biodiversity and Conservation', exams: ['NEET', 'CUET', 'CBSE', 'UPSC'] },
      ],
    },
    {
      name: 'Physics',
      exams: ['JEE', 'NEET', 'CUET', 'CBSE'],
      chapters: [
        { id: 'c12-phy-1', number: 1, title: 'Electric Charges and Fields', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
        { id: 'c12-phy-2', number: 2, title: 'Electrostatic Potential and Capacitance', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
        { id: 'c12-phy-3', number: 3, title: 'Moving Charges and Magnetism', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
        { id: 'c12-phy-4', number: 4, title: 'Ray Optics and Optical Instruments', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
        { id: 'c12-phy-5', number: 5, title: 'Semiconductor Electronics', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Chemistry',
      exams: ['JEE', 'NEET', 'CUET', 'CBSE'],
      chapters: [
        { id: 'c12-che-1', number: 1, title: 'Electrochemistry', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
        { id: 'c12-che-2', number: 2, title: 'Chemical Kinetics', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
        { id: 'c12-che-3', number: 3, title: 'Coordination Compounds', exams: ['JEE', 'NEET', 'CUET', 'CBSE'] },
        { id: 'c12-che-4', number: 4, title: 'Biomolecules', exams: ['NEET', 'JEE', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'History (Themes in Indian History)',
      exams: ['UPSC', 'CUET', 'CBSE'],
      chapters: [
        { id: 'c12-his-1', number: 1, title: 'Bricks, Beads and Bones (Harappan)', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c12-his-2', number: 2, title: 'Kings, Farmers and Towns', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c12-his-3', number: 3, title: 'Bhakti-Sufi Traditions', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c12-his-4', number: 4, title: 'Mahatma Gandhi and the Nationalist Movement', exams: ['UPSC', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Economics (Macroeconomics)',
      exams: ['UPSC', 'CUET', 'CBSE'],
      chapters: [
        { id: 'c12-eco-1', number: 1, title: 'National Income Accounting', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c12-eco-2', number: 2, title: 'Money and Banking (RBI & Monetary Policy)', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c12-eco-3', number: 3, title: 'Government Budget and the Economy', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c12-eco-4', number: 4, title: 'Open Economy Macroeconomics (BoP)', exams: ['UPSC', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Mathematics',
      exams: ['JEE', 'CUET', 'CBSE'],
      chapters: [
        { id: 'c12-mat-1', number: 1, title: 'Relations and Functions', exams: ['JEE', 'CUET', 'CBSE'] },
        { id: 'c12-mat-2', number: 2, title: 'Matrices and Determinants', exams: ['JEE', 'CUET', 'CBSE'] },
        { id: 'c12-mat-3', number: 3, title: 'Continuity and Differentiability', exams: ['JEE', 'CUET', 'CBSE'] },
        { id: 'c12-mat-4', number: 4, title: 'Integrals', exams: ['JEE', 'CUET', 'CBSE'] },
        { id: 'c12-mat-5', number: 5, title: 'Probability', exams: ['JEE', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Accountancy',
      exams: ['CUET', 'CBSE'],
      chapters: [
        { id: 'c12-acc-1', number: 1, title: 'Accounting for Partnership Firms', exams: ['CUET', 'CBSE'] },
        { id: 'c12-acc-2', number: 2, title: 'Issue of Shares & Debentures', exams: ['CUET', 'CBSE'] },
        { id: 'c12-acc-3', number: 3, title: 'Cash Flow Statement & Ratios', exams: ['CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Business Studies',
      exams: ['CUET', 'CBSE'],
      chapters: [
        { id: 'c12-bst-1', number: 1, title: 'Principles of Management (Fayol & Taylor)', exams: ['CUET', 'CBSE'] },
        { id: 'c12-bst-2', number: 2, title: 'Financial Management & Marketing Mix', exams: ['CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Political Science',
      exams: ['UPSC', 'CUET', 'CBSE'],
      chapters: [
        { id: 'c12-pol-1', number: 1, title: 'The End of Bipolarity', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c12-pol-2', number: 2, title: 'Contemporary Centres of Power & UN', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c12-pol-3', number: 3, title: 'Challenges of Nation Building & Emergency', exams: ['UPSC', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Geography (Human Geography)',
      exams: ['UPSC', 'CUET', 'CBSE'],
      isOptional: true,
      chapters: [
        { id: 'c12-geo-1', number: 1, title: 'Population Distribution & Demographic Transition', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c12-geo-2', number: 2, title: 'Human Development & Economic Activities', exams: ['UPSC', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Sociology (Indian Society)',
      exams: ['UPSC', 'CUET', 'CBSE'],
      isOptional: true,
      chapters: [
        { id: 'c12-soc-1', number: 1, title: 'Demographic Structure & Social Institutions', exams: ['UPSC', 'CUET', 'CBSE'] },
        { id: 'c12-soc-2', number: 2, title: 'Patterns of Social Inequality & Change', exams: ['UPSC', 'CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Legal Studies',
      exams: ['CUET', 'CBSE'],
      isOptional: true,
      chapters: [
        { id: 'c12-leg-1', number: 1, title: 'Indian Judiciary, Judicial Review & Writs', exams: ['CUET', 'CBSE'] },
        { id: 'c12-leg-2', number: 2, title: 'Arbitration, Mediation & Human Rights', exams: ['CUET', 'CBSE'] },
      ],
    },
    {
      name: 'Computer Science (SQL & Python)',
      exams: ['CBSE', 'CUET'],
      isOptional: true,
      chapters: [
        { id: 'c12-cs-1', number: 1, title: 'File Handling & Stack Data Structure', exams: ['CBSE', 'CUET'] },
        { id: 'c12-cs-2', number: 2, title: 'SQL Queries, Joins & Computer Networks', exams: ['CBSE', 'CUET'] },
      ],
    },
    {
      name: 'Physical Education',
      exams: ['CBSE', 'CUET'],
      isOptional: true,
      chapters: [
        { id: 'c12-pe-1', number: 1, title: 'Management of Sporting Events & Fixtures', exams: ['CBSE', 'CUET'] },
        { id: 'c12-pe-2', number: 2, title: 'Yoga, Biomechanics & Sports Training', exams: ['CBSE', 'CUET'] },
      ],
    },
  ],
};

export const PREAUTHORED_NCERT_SUMMARIES: Record<string, NcertSummaryData> = {
  'c12-bio-1': {
    overviewEn:
      'Mendel established the foundational laws of heredity using true-breeding pea lines (Pisum sativum) and statistical ratios. Beyond classical Mendelian dominance, this chapter covers incomplete dominance, co-dominance, linkage, sex determination, chromosomal anomalies, and pedigree analysis — forming one of the highest-weightage units for NEET and CUET.',
    overviewHi:
      'मेंडल ने मटर (पाइसम सैटाइवम) के शुद्ध प्रजनन वंशों और सांख्यिकीय अनुपातों के माध्यम से आनुवंशिकी के मूलभूत नियमों की स्थापना की। शास्त्रीय मेंडेलियन प्रभाविता के अतिरिक्त यह अध्याय अपूर्ण प्रभाविता, सह-प्रभाविता, सहलग्नता, लिंग निर्धारण, गुणसूत्रीय विकार और वंशावली विश्लेषण को समाहित करता है — जो NEET एवं CUET के लिए सर्वाधिक महत्वपूर्ण इकाइयों में से एक है।',
    sections: [
      {
        headingEn: '1. Mendel’s Laws & Ratios',
        headingHi: '1. मेंडल के नियम एवं अनुपात',
        pointsEn: [
          'Law of Dominance holds for discrete traits in F1 hybrids; one allele masks the other completely in monohybrid crosses.',
          'Law of Segregation states that alleles never blend and separate cleanly during gamete formation (universal law — no exceptions).',
          'Monohybrid phenotypic ratio = 3:1; genotypic ratio = 1:2:1. Test cross with homozygous recessive yields 1:1.',
          'Dihybrid cross phenotypic ratio = 9:3:3:1 (valid only when genes assort independently on different chromosomes or far apart on the same chromosome).',
        ],
        pointsHi: [
          'प्रभाविता का नियम F1 संकरों में असतत लक्षणों पर लागू होता है; एकसंकर क्रॉस में एक युग्मविकल्पी दूसरे को पूर्णतः छिपा देता है।',
          'विसंयोजन का नियम बताता है कि युग्मविकल्पी आपस में मिश्रित नहीं होते और युग्मक निर्माण के दौरान शुद्ध रूप से पृथक हो जाते हैं (यह सार्वभौमिक नियम है)।',
          'एकसंकर लक्षणप्ररूप अनुपात = 3:1; जीनप्ररूप अनुपात = 1:2:1। समयुग्मजी अप्रभावी के साथ परीक्षण संकरण 1:1 देता है।',
          'द्विसंकर क्रॉस का लक्षणप्ररूप अनुपात = 9:3:3:1 (यह केवल तभी लागू होता है जब जीन स्वतंत्र रूप से अपव्यूहन करें)।',
        ],
        examTrapEn:
          'Law of Independent Assortment fails for tightly linked genes, whereas Law of Segregation has NO exceptions whatsoever.',
        examTrapHi:
          'स्वतंत्र अपव्यूहन का नियम कसकर जुड़े (सहलग्न) जीनों पर विफल हो जाता है, जबकि विसंयोजन के नियम का कोई अपवाद नहीं है।',
      },
      {
        headingEn: '2. Deviations: Incomplete Dominance, Co-dominance & Pleiotropy',
        headingHi: '2. विचलन: अपूर्ण प्रभाविता, सह-प्रभाविता एवं बहुप्रभाविता',
        pointsEn: [
          'Incomplete dominance (Snapdragon / Antirrhinum majus): Pink F1 hybrid yields 1:2:1 for BOTH phenotypic and genotypic ratios.',
          'Co-dominance (ABO blood group, IA and IB alleles): Both alleles express simultaneously in heterozygote producing AB blood type; multiple allelism is studied at the population level.',
          'Pleiotropy: One single gene controls multiple phenotypic traits (e.g., starch synthesis gene B/b in pea controls both starch grain size and seed shape; Phenylketonuria).',
        ],
        pointsHi: [
          'अपूर्ण प्रभाविता (स्नैपड्रैगन / एंटीराइनम मेजस): गुलाबी F1 संकर में लक्षणप्ररूप और जीनप्ररूप दोनों का अनुपात 1:2:1 होता है।',
          'सह-प्रभाविता (ABO रक्त समूह, IA एवं IB): विषमयुग्मजी में दोनों एलील एक साथ व्यक्त होकर AB रक्त समूह बनाते हैं; बहु-एलीलवाद का अध्ययन समष्टि (जनसंख्या) स्तर पर किया जाता है।',
          'बहुप्रभाविता (प्लियोट्रॉपी): एक ही जीन अनेक लक्षणों को नियंत्रित करता है (जैसे मटर में स्टार्च संश्लेषण जीन B/b तथा फिनाइलकीटोन्यूरिया)।',
        ],
        examTrapEn:
          'In pea seed shape, starch grain size shows INCOMPLETE dominance (Bb = intermediate), while seed shape (round vs wrinkled) shows COMPLETE dominance (Bb = round).',
        examTrapHi:
          'मटर के बीज के आकार में स्टार्च कण का आकार अपूर्ण प्रभाविता दर्शाता है, जबकि बीज का आकार (गोल बनाम झुर्रीदार) पूर्ण प्रभाविता दर्शाता है।',
      },
      {
        headingEn: '3. Linkage, Recombination & Sex Determination',
        headingHi: '3. सहलग्नता, पुनर्संयोजन एवं लिंग निर्धारण',
        pointsEn: [
          'T.H. Morgan worked on Drosophila melanogaster; tightly linked genes (white & yellow, 1.3% recombination) show fewer recombinants than loosely linked genes (white & miniature wing, 37.2%).',
          'Alfred Sturtevant mapped relative chromosome positions using recombination frequency (1% recombination = 1 centimorgan / map unit).',
          'Human, Drosophila: XY male heterogamety; Birds: ZW female heterogamety; Grasshopper: XO male heterogamety; Honey bee: Haplodiploidy (drones are haploid, 16 chromosomes, no father but have grandfather!).',
        ],
        pointsHi: [
          'टी.एच. मॉर्गन ने ड्रोसोफिला मेलानोगास्टर पर कार्य किया; कसकर जुड़े जीनों (1.3% पुनर्संयोजन) में दूर स्थित जीनों (37.2%) की तुलना में कम पुनर्संयोजन होता है।',
          'अल्फ्रेड स्टर्टेवेंट ने पुनर्संयोजन आवृत्ति से गुणसूत्र मानचित्र बनाया (1% पुनर्संयोजन = 1 मैप यूनिट)।',
          'मानव और ड्रोसोफिला में XY नर विषमयुग्मकता; पक्षियों में ZW मादा विषमयुग्मकता; टिड्डे में XO नर; मधुमक्खी में अगुणित-द्विगुणित (नर अगुणित होते हैं, पिता नहीं होता पर नाना होते हैं)।',
        ],
      },
      {
        headingEn: '4. Mendelian vs Chromosomal Disorders',
        headingHi: '4. मेंडेलियन बनाम गुणसूत्रीय विकार',
        pointsEn: [
          'Mendelian disorders (single-gene mutation): Haemophilia (X-linked recessive), Colour blindness (X-linked recessive), Sickle-cell anaemia (autosomal recessive, Glu → Val at 6th position of β-globin), Phenylketonuria (autosomal recessive), Thalassemia (quantitative defect).',
          'Chromosomal disorders (aneuploidy): Down’s syndrome (Trisomy 21, 47 chromosomes), Klinefelter’s syndrome (47, XXY — sterile male with gynaecomastia), Turner’s syndrome (45, XO — sterile female with rudimentary ovaries).',
        ],
        pointsHi: [
          'मेंडेलियन विकार (एकल जीन उत्परिवर्तन): हीमोफीलिया और वर्णांधता (X-सहलग्न अप्रभावी), सिकल-सेल एनीमिया (ऑटोसोमल अप्रभावी, β-ग्लोबिन के 6वें स्थान पर Glu → Val), थैलेसीमिया (मात्रात्मक दोष)।',
          'गुणसूत्रीय विकार (असुगुणिता): डाउन सिंड्रोम (ट्राइसोमी 21, 47 गुणसूत्र), क्लाइनफेल्टर सिंड्रोम (47, XXY — बंध्य नर), टर्नर सिंड्रोम (45, XO — बंध्य मादा)।',
        ],
        examTrapEn:
          'Sickle-cell anaemia is a QUALITATIVE defect in globin synthesis, whereas Thalassemia is a QUANTITATIVE defect (too few globin chains).',
        examTrapHi:
          'सिकल-सेल एनीमिया ग्लोबिन संश्लेषण का गुणात्मक दोष है, जबकि थैलेसीमिया मात्रात्मक दोष (कम ग्लोबिन श्रृंखलाएँ) है।',
      },
    ],
    examTraps: [
      {
        titleEn: 'Mendel’s Success Factor Misconception',
        titleHi: 'मेंडल की सफलता से जुड़ा भ्रम',
        trapEn: 'Assuming Mendel studied traits located on all 7 different chromosomes independently without linkage.',
        trapHi: 'यह मान लेना कि मेंडल ने सभी 7 लक्षण अलग-अलग गुणसूत्रों पर ही चुने थे।',
        correctionEn: 'Modern genetics confirms Mendel’s 7 traits resided on only 4 chromosomes (1, 4, 5, 7), far enough apart or lucky not to show tight linkage in his crosses.',
        correctionHi: 'मेंडल के 7 लक्षण वास्तव में केवल 4 गुणसूत्रों (1, 4, 5, 7) पर स्थित थे, पर वे आपस में कसकर सहलग्न नहीं थे।',
        examTag: 'NEET',
      },
      {
        titleEn: 'Multiple Allelism in Individuals',
        titleHi: 'एक व्यक्ति में बहु-एलीलवाद',
        trapEn: 'Claiming a single human being can possess all three ABO alleles (IA, IB, i).',
        trapHi: 'यह कहना कि एक अकेला मनुष्य तीनों ABO एलील (IA, IB, i) रख सकता है।',
        correctionEn: 'An individual diploid organism carries at most TWO alleles at a locus; multiple allelism exists strictly at the population level.',
        correctionHi: 'एक द्विगुणित व्यक्ति में अधिकतम दो ही एलील हो सकते हैं; बहु-एलीलवाद केवल जनसंख्या स्तर पर पाया जाता है।',
        examTag: 'NEET / CUET',
      },
      {
        titleEn: 'Honey Bee Inheritance Lineage',
        titleHi: 'मधुमक्खी में वंशागति क्रम',
        trapEn: 'Marking "Drones have neither father nor grandfather" as true.',
        trapHi: '"ड्रोन के न तो पिता होते हैं और न ही दादा/नाना" को सही मान लेना।',
        correctionEn: 'Male drones develop by parthenogenesis from unfertilised eggs, so they have NO father and NO sons, yet they DO have a maternal grandfather and grandsons!',
        correctionHi: 'नर ड्रोन अनिषेचित अंडे से बनते हैं, अतः उनका पिता और पुत्र नहीं होता, परंतु नाना और नाती होते हैं।',
        examTag: 'NEET',
      },
    ],
    highYieldKeywords: [
      { termEn: 'Test Cross', termHi: 'परीक्षण संकरण', meaningEn: 'Crossing F1/dominant phenotype with homozygous recessive to determine genotype.', meaningHi: 'जीनप्ररूप जानने हेतु प्रभावी लक्षण वाले जीव का समयुग्मजी अप्रभावी से संकरण।' },
      { termEn: 'Aneuploidy', termHi: 'असुगुणिता', meaningEn: 'Gain or loss of one or more individual chromosomes due to failed segregation during meiosis.', meaningHi: 'अर्धसूत्री विभाजन में पृथक्करण की विफलता से गुणसूत्रों की संख्या में वृद्धि या कमी।' },
      { termEn: 'Polygenic Inheritance', termHi: 'बहुजीनी वंशागति', meaningEn: 'Single trait governed by three or more genes with additive effects (e.g., human skin colour, height).', meaningHi: 'तीन या अधिक जीनों द्वारा संचयी प्रभाव से नियंत्रित लक्षण (जैसे त्वचा का रंग)।' },
      { termEn: 'Point Mutation', termHi: 'बिंदु उत्परिवर्तन', meaningEn: 'Change in a single base pair of DNA (classic example: GAG → GUG in sickle-cell anaemia).', meaningHi: 'DNA के एकल क्षार युग्म में परिवर्तन (उदाहरण: सिकल-सेल एनीमिया में GAG → GUG)।' },
    ],
  },

  'c11-pol-1': {
    overviewEn:
      'A constitution is the fundamental rulebook that coordinates diverse social groups, distributes decision-making power, restricts government authority, and enables a society to pursue justice and collective aspirations. Essential foundation for UPSC Prelims Polity and CUET Political Science.',
    overviewHi:
      'संविधान वह मौलिक दस्तावेज़ है जो विविध सामाजिक समूहों में समन्वय स्थापित करता है, निर्णय लेने की शक्ति का वितरण करता है, सरकारी शक्तियों को सीमित करता है और समाज को न्याय व सामूहिक आकांक्षाओं को प्राप्त करने में सक्षम बनाता है। यह UPSC प्रारंभिक परीक्षा एवं CUET राजनीति विज्ञान का अनिवार्य आधार है।',
    sections: [
      {
        headingEn: '1. Four Core Functions of a Constitution',
        headingHi: '1. संविधान के चार मूलभूत कार्य',
        pointsEn: [
          'First: Provide basic rules for minimal coordination and mutual assurance among diverse citizens.',
          'Second: Specify who has the power to make decisions and how the government will be constituted.',
          'Third: Set enforceable limits on what a government can impose on citizens (e.g., Fundamental Rights).',
          'Fourth: Enable the government to fulfill societal aspirations and establish conditions for a just society.',
        ],
        pointsHi: [
          'प्रथम: विविध नागरिकों के बीच न्यूनतम समन्वय और विश्वास हेतु बुनियादी नियम प्रदान करना।',
          'द्वितीय: यह तय करना कि समाज में निर्णय लेने की शक्ति किसके पास होगी और सरकार कैसे बनेगी।',
          'तृतीय: सरकार द्वारा नागरिकों पर लगाए जा सकने वाले बंधनों की सीमा तय करना (जैसे मौलिक अधिकार)।',
          'चतुर्थ: सरकार को समाज की आकांक्षाएँ पूरी करने तथा न्यायपूर्ण समाज के निर्माण में सक्षम बनाना।',
        ],
        examTrapEn:
          'UPSC frequently tests whether a constitution ONLY limits government power — False! It also ENABLES positive state action for justice.',
        examTrapHi:
          'UPSC अक्सर पूछता है कि क्या संविधान केवल सरकारी शक्ति को सीमित करता है — असत्य! यह न्याय हेतु सकारात्मक राज्य कार्रवाई को भी सक्षम बनाता है।',
      },
      {
        headingEn: '2. Authority & Making of the Indian Constitution',
        headingHi: '2. भारतीय संविधान की सत्ता एवं निर्माण प्रक्रिया',
        pointsEn: [
          'The Constituent Assembly was formed under the Cabinet Mission Plan (1946) with indirect elections by Provincial Legislative Assemblies (ratio ~1 seat per 10 lakh population).',
          'Seats were allocated among three communities (Muslims, Sikhs, General) using proportional representation with a single transferable vote.',
          'It deliberated for 2 years, 11 months, and 18 days across 166 open sessions; only one provision (universal adult franchise) passed virtually without debate.',
          'Objectives Resolution (moved by Jawaharlal Nehru on 13 Dec 1946) distilled the moral core that later shaped the Preamble.',
        ],
        pointsHi: [
          'संविधान सभा का गठन कैबिनेट मिशन योजना (1946) के अंतर्गत प्रांतीय विधानसभाओं द्वारा अप्रत्यक्ष निर्वाचन से हुआ (लगभग 10 लाख जनसंख्या पर 1 सीट)।',
          'सीटें तीन समुदायों (मुस्लिम, सिख, सामान्य) के बीच एकल संक्रमणीय मत द्वारा आनुपातिक प्रतिनिधित्व प्रणाली से बाँटी गईं।',
          'इसने 2 वर्ष, 11 माह और 18 दिनों तक 166 खुले सत्रों में विचार-विमर्श किया; सार्वभौम वयस्क मताधिकार का प्रावधान लगभग बिना बहस पारित हुआ।',
          'उद्देश्य प्रस्ताव (13 दिसंबर 1946, जवाहरलाल नेहरू) ने वह नैतिक दृष्टि दी जिसने आगे चलकर प्रस्तावना को रूप दिया।',
        ],
      },
      {
        headingEn: '3. Borrowed Provisions & Institutional Balance',
        headingHi: '3. अन्य संविधानों से लिए गए प्रमुख प्रावधान',
        pointsEn: [
          'British Constitution: Parliamentary government, First-Past-the-Post (FPTP), Rule of Law, Speaker’s institution, Law-making procedure.',
          'US Constitution: Charter of Fundamental Rights, Power of Judicial Review, Independence of Judiciary.',
          'Irish Constitution: Directive Principles of State Policy (DPSP).',
          'Canadian Constitution: Quasi-federal structure (strong central government) and Residual Powers.',
          'French Constitution: Principles of Liberty, Equality, and Fraternity.',
        ],
        pointsHi: [
          'ब्रिटिश संविधान: संसदीय शासन प्रणाली, सर्वाधिक मत से जीत प्रणाली (FPTP), विधि का शासन, अध्यक्ष की संस्था, कानून निर्माण प्रक्रिया।',
          'अमेरिकी संविधान: मौलिक अधिकार, न्यायिक पुनर्विलोकन की शक्ति, न्यायपालिका की स्वतंत्रता।',
          'आयरिश संविधान: राज्य के नीति निदेशक तत्व (DPSP)।',
          'कनाडाई संविधान: अर्ध-संघीय व्यवस्था (सशक्त केंद्र) तथा अवशिष्ट शक्तियाँ।',
          'फ्रांसीसी संविधान: स्वतंत्रता, समानता और बंधुत्व के सिद्धांत।',
        ],
      },
    ],
    examTraps: [
      {
        titleEn: 'Direct vs Indirect Election of Constituent Assembly',
        titleHi: 'संविधान सभा का प्रत्यक्ष बनाम अप्रत्यक्ष चुनाव',
        trapEn: 'Statement claiming Constituent Assembly members were directly elected by universal adult franchise.',
        trapHi: 'यह कथन कि संविधान सभा के सदस्य सार्वभौम वयस्क मताधिकार से प्रत्यक्ष चुने गए थे।',
        correctionEn: 'They were INDIRECTLY elected by members of Provincial Legislative Assemblies elected in 1935 — not by direct adult franchise.',
        correctionHi: 'वे 1935 के अधिनियम के तहत बनी प्रांतीय विधानसभाओं के सदस्यों द्वारा अप्रत्यक्ष रूप से चुने गए थे।',
        examTag: 'UPSC Prelims',
      },
      {
        titleEn: 'Residual Powers Source Confusion',
        titleHi: 'अवशिष्ट शक्तियों के स्रोत का भ्रम',
        trapEn: 'Attributing India’s residual powers vesting in the Union to the US Constitution.',
        trapHi: 'भारत में अवशिष्ट शक्तियाँ केंद्र के पास होने का स्रोत अमेरिकी संविधान बताना।',
        correctionEn: 'In the US Constitution, residual powers rest with the States. India borrowed Union-held residual powers from CANADA.',
        correctionHi: 'अमेरिका में अवशिष्ट शक्तियाँ राज्यों के पास हैं; भारत ने केंद्र के पास अवशिष्ट शक्तियाँ कनाडा से ली हैं।',
        examTag: 'UPSC / CUET',
      },
      {
        titleEn: 'Balanced Institutional Design',
        titleHi: 'संतुलित संस्थागत ढाँचा',
        trapEn: 'Thinking a rigid constitution is always better than a flexible one.',
        trapHi: 'यह मान लेना कि कठोर संविधान सदैव लचीले संविधान से बेहतर होता है।',
        correctionEn: 'Indian Constitution is described as a "living document" balancing rigidity (protecting core values) with flexibility (adapting to societal change).',
        correctionHi: 'भारतीय संविधान एक "जीवंत दस्तावेज़" है जो मूल्यों की रक्षा के लिए कठोरता और बदलाव के लिए लचीलेपन का संतुलन रखता है।',
        examTag: 'UPSC Prelims',
      },
    ],
    highYieldKeywords: [
      { termEn: 'Constitutionalism', termHi: 'संविधानवाद', meaningEn: 'Principle that government authority is derived from and limited by a body of fundamental law.', meaningHi: 'वह सिद्धांत जिसके अनुसार सरकार की शक्ति मौलिक विधि से प्राप्त एवं सीमित होती है।' },
      { termEn: 'Objectives Resolution', termHi: 'उद्देश्य प्रस्ताव', meaningEn: '1946 blueprint summarizing core democratic, sovereign, and egalitarian commitments of independent India.', meaningHi: 'स्वतंत्र भारत के संप्रभु, लोकतांत्रिक व समतावादी लक्ष्यों को समेटने वाला 1946 का प्रस्ताव।' },
      { termEn: 'Enabling Function', termHi: 'सक्षमकारी कार्य', meaningEn: 'Power given to elected governments to eliminate deep social inequalities and realize collective welfare.', meaningHi: 'सरकार को सामाजिक असमानताएँ मिटाने व जन-कल्याण करने हेतु प्रदान की गई सकारात्मक शक्ति।' },
    ],
  },

  'c12-phy-2': {
    overviewEn:
      'Electrostatic potential converts conservative vector field analysis into scalar energy accounting, while capacitors store electrical energy inside dielectric electric fields. Crucial for numerical speed and Assertion-Reason clarity in JEE, NEET, CUET, and Class 12 Boards.',
    overviewHi:
      'स्थिरवैद्युत विभव संरक्षी सदिश क्षेत्र विश्लेषण को अदिश ऊर्जा गणना में परिवर्तित करता है, जबकि संधारित्र परावैद्युत विद्युत क्षेत्र में विद्युत ऊर्जा संचित करते हैं। यह JEE, NEET, CUET एवं कक्षा 12 बोर्ड में त्वरित संख्यात्मक प्रश्नों और कथन-कारण स्पष्टता के लिए अत्यंत आवश्यक है।',
    sections: [
      {
        headingEn: '1. Electrostatic Potential & Equipotential Surfaces',
        headingHi: '1. स्थिरवैद्युत विभव एवं समविभव पृष्ठ',
        pointsEn: [
          'Electric potential V = W_ext / q₀ (from infinity to point without acceleration); scalar quantity, SI unit Volt (J/C).',
          'Relation between electric field and potential: E = −dV/dr; field always points toward DECREASING potential.',
          'Equipotential surfaces are always perpendicular to electric field lines; work done moving any charge along an equipotential surface is strictly zero.',
          'Two equipotential surfaces never intersect (otherwise a single point would have two distinct potentials).',
        ],
        pointsHi: [
          'विद्युत विभव V = W_ext / q₀ (अनंत से बिंदु तक बिना त्वरण लाए गए कार्य); यह अदिश राशि है, मात्रक वोल्ट (J/C)।',
          'विद्युत क्षेत्र और विभव में संबंध: E = −dV/dr; विद्युत क्षेत्र सदैव घटते विभव की दिशा में होता है।',
          'समविभव पृष्ठ सदैव विद्युत क्षेत्र रेखाओं के लंबवत होते हैं; समविभव पृष्ठ पर किसी आवेश को चलाने में किया गया कार्य शून्य होता है।',
          'दो समविभव पृष्ठ कभी एक-दूसरे को नहीं काटते।',
        ],
        examTrapEn:
          'Electric field E = 0 does NOT imply potential V = 0 (e.g., inside a uniformly charged hollow sphere, E = 0 everywhere while V = constant ≠ 0!).',
        examTrapHi:
          'विद्युत क्षेत्र E = 0 होने का अर्थ V = 0 नहीं होता (उदाहरण: आवेशित खोखले गोले के भीतर E = 0 है, पर V नियत व अशून्य होता है)।',
      },
      {
        headingEn: '2. Capacitors & Dielectrics',
        headingHi: '2. संधारित्र एवं परावैद्युत पदार्थ',
        pointsEn: [
          'Parallel-plate capacitor capacitance: C = ε₀A / d; inserting a full dielectric slab of constant K multiplies capacitance by K (C’ = KC₀).',
          'Series combination: 1/C_eq = 1/C₁ + 1/C₂ (same charge q on each plate, voltage divides). Parallel: C_eq = C₁ + C₂ (same voltage V across each).',
          'Energy stored: U = ½CV² = q²/(2C) = ½qV; Energy density in electric field: u = ½ε₀E².',
        ],
        pointsHi: [
          'समांतर प्लेट संधारित्र की धारिता: C = ε₀A / d; पूर्ण परावैद्युत (नियतांक K) भरने पर धारिता K गुनी हो जाती है (C’ = KC₀)।',
          'श्रेणी संयोजन: 1/C_eq = 1/C₁ + 1/C₂ (प्रत्येक प्लेट पर समान आवेश q)। समांतर संयोजन: C_eq = C₁ + C₂ (प्रत्येक पर समान विभवांतर V)।',
          'संचित ऊर्जा: U = ½CV² = q²/(2C) = ½qV; ऊर्जा घनत्व: u = ½ε₀E²।',
        ],
        examTrapEn:
          'When inserting a dielectric slab: if battery stays CONNECTED, V is constant so energy INCREASES by K times; if battery is DISCONNECTED, Q is constant so energy DECREASES by factor 1/K!',
        examTrapHi:
          'परावैद्युत पट्टी डालते समय: यदि बैटरी जुड़ी रहे तो V नियत रहने से ऊर्जा K गुनी बढ़ती है; यदि बैटरी हटा दी जाए तो Q नियत रहने से ऊर्जा 1/K गुनी घटती है।',
      },
    ],
    examTraps: [
      {
        titleEn: 'Equatorial Dipole Potential vs Field',
        titleHi: 'द्विध्रुव की निरक्षीय स्थिति पर विभव बनाम क्षेत्र',
        trapEn: 'Assuming both E and V vanish on the equatorial plane of an electric dipole.',
        trapHi: 'यह मान लेना कि विद्युत द्विध्रुव की निरक्षीय रेखा पर E और V दोनों शून्य होते हैं।',
        correctionEn: 'On the equatorial plane, potential V = 0 strictly, but electric field E = p / (4πε₀r³) is NON-ZERO and points antiparallel to dipole moment p.',
        correctionHi: 'निरक्षीय तल पर विभव V = 0 होता है, परंतु विद्युत क्षेत्र E अशून्य होता है और द्विध्रुव आघूर्ण के विपरीत दिशा में कार्य करता है।',
        examTag: 'JEE / NEET',
      },
      {
        titleEn: 'Work Done Connecting Two Charged Capacitors',
        titleHi: 'दो आवेशित संधारित्रों को जोड़ने पर ऊर्जा हानि',
        trapEn: 'Claiming total electrostatic energy stays conserved when two capacitors at different voltages are joined.',
        trapHi: 'यह कहना कि अलग-अलग विभव वाले दो संधारित्र जोड़ने पर कुल ऊर्जा संरक्षित रहती है।',
        correctionEn: 'Charge is strictly conserved, whereas electrostatic energy DECREASES (lost as heat/sparks): ΔU = ½ [C₁C₂/(C₁+C₂)](V₁ − V₂)².',
        correctionHi: 'केवल कुल आवेश संरक्षित रहता है; ऊर्जा का कुछ भाग ऊष्मा के रूप में क्षय हो जाता है।',
        examTag: 'JEE Main',
      },
    ],
    highYieldKeywords: [
      { termEn: 'Dielectric Strength', termHi: 'परावैद्युत सामर्थ्य', meaningEn: 'Maximum electric field a dielectric medium can withstand without electrical breakdown.', meaningHi: 'वह अधिकतम विद्युत क्षेत्र जिसे परावैद्युत बिना भंजन के सहन कर सकता है।' },
      { termEn: 'Electrostatic Shielding', termHi: 'स्थिरवैद्युत परिरक्षण', meaningEn: 'Electric field inside any closed hollow conductor cavity remains strictly zero regardless of external fields.', meaningHi: 'किसी बंद खोखले चालक की गुहा में बाह्य विद्युत क्षेत्र का प्रभाव शून्य रहता है।' },
    ],
  },

  'c12-bio-2': {
    overviewEn:
      'DNA is the universal genetic blueprint decoded through transcription and translation (Central Dogma). Covers Griffith, Avery–MacLeod–McCarty, Hershey–Chase proofs, Meselson–Stahl semi-conservative replication, genetic code properties, and Lac Operon regulation.',
    overviewHi:
      'DNA सार्वभौमिक आनुवंशिक खाका है जो प्रतिलेखन व अनुवाद (केंद्रीय सिद्धांत) द्वारा पढ़ा जाता है। इसमें ग्रिफ़िथ, हर्शे-चेज़, मेसल्सन-स्टाह्ल के प्रयोग, आनुवंशिक कूट तथा लैक ऑपेरॉन विनियमन सम्मिलित हैं।',
    sections: [
      {
        headingEn: '1. Structure of DNA & Chargaff’s Rule',
        headingHi: '1. DNA की संरचना एवं चारगाफ का नियम',
        pointsEn: [
          'Watson–Crick double helix is right-handed with pitch 3.4 nm and 10 base pairs per turn (0.34 nm between adjacent pairs).',
          'Chargaff rule (dsDNA only): A = T (2 hydrogen bonds), G = C (3 hydrogen bonds), so (A + G)/(T + C) = 1.',
          'DNA is chemically more stable than RNA because it lacks the reactive 2’-OH group and carries Thymine instead of Uracil.',
        ],
        pointsHi: [
          'वॉटसन-क्रिक द्विकुंडलिनी दाहिनी ओर मुड़ी है (पिच 3.4 nm, एक घुमाव में 10 क्षार युग्म)।',
          'चारगाफ नियम (dsDNA में): A = T (2 H-बंध) और G = C (3 H-बंध)।',
          '2’-OH समूह की अनुपस्थिति और थाइमिन के कारण DNA, RNA से अधिक स्थायी होता है।',
        ],
        examTrapEn: 'Chargaff’s rule (A=T, G=C) does NOT apply to single-stranded DNA (e.g., Φ×174 bacteriophage) or single-stranded RNA!',
        examTrapHi: 'चारगाफ नियम एकल-रज्जुक DNA या RNA पर लागू नहीं होता।',
      },
      {
        headingEn: '2. Lac Operon (Inducible Gene Regulation)',
        headingHi: '2. लैक ऑपेरॉन (प्रेरणीय जीन विनियमन)',
        pointsEn: [
          'Regulatory gene i synthesizes active repressor continuously; in the ABSENCE of lactose, repressor binds operator (o) blocking RNA polymerase.',
          'Lactose (or allolactose) acts as the inducer, binds repressor, inactivates it, and switches ON structural genes z (β-galactosidase), y (permease), and a (transacetylase).',
        ],
        pointsHi: [
          'नियामक जीन i सदैव सक्रिय दमनकारी प्रोटीन बनाता है; लैक्टोज़ की अनुपस्थिति में यह ऑपरेटर से जुड़कर प्रतिलेखन रोकता है।',
          'लैक्टोज़ प्रेरक के रूप में दमनकारी को निष्क्रिय करता है जिससे z, y, a जीन सक्रिय हो जाते हैं।',
        ],
      },
    ],
    examTraps: [
      {
        titleEn: 'Template vs Coding Strand Naming',
        titleHi: 'टेम्पलेट बनाम कोडिंग रज्जुक भ्रम',
        trapEn: 'Assuming the "coding strand" is the one actually copied into mRNA.',
        trapHi: 'यह मान लेना कि कोडिंग रज्जुक से ही mRNA बनता है।',
        correctionEn: 'RNA polymerase reads the 3’→5’ TEMPLATE strand to synthesize 5’→3’ mRNA. The 5’→3’ strand is called "coding" only because its sequence matches mRNA (T↔U).',
        correctionHi: 'mRNA का संश्लेषण सदैव 3’→5’ टेम्पलेट रज्जुक से होता है।',
        examTag: 'NEET',
      },
    ],
    highYieldKeywords: [
      { termEn: 'Okazaki Fragments', termHi: 'ओकाज़ाकी खंड', meaningEn: 'Short discontinuous DNA segments formed on the lagging strand during replication.', meaningHi: 'लैगिंग रज्जुक पर असतत रूप से बनने वाले छोटे DNA खंड।' },
      { termEn: 'Degeneracy of Code', termHi: 'कूट की अपभ्रष्टता', meaningEn: 'Several codons can encode the same single amino acid (61 sense codons for 20 amino acids).', meaningHi: 'एक ही अमीनो अम्ल के लिए अनेक कोडॉन उपलब्ध होना।' },
    ],
  },

  'c12-che-1': {
    overviewEn:
      'Electrochemistry links chemical Gibbs energy (ΔG° = −nFE°cell) to electrical voltage via the Nernst equation, explains ionic conductance via Kohlrausch’s Law, and quantifies electrolysis with Faraday’s laws.',
    overviewHi:
      'विद्युत रसायन गिब्स ऊर्जा (ΔG° = −nFE°cell) को नर्न्स्ट समीकरण द्वारा विद्युत विभव से जोड़ता है और कोलराउश तथा फैराडे के नियमों को समझाता है।',
    sections: [
      {
        headingEn: '1. Nernst Equation & Gibbs Energy',
        headingHi: '1. नर्न्स्ट समीकरण एवं गिब्स ऊर्जा',
        pointsEn: [
          'At 298 K: E_cell = E°_cell − (0.0591 / n) log₁₀([Products]/[Reactants]).',
          'Pure solids and pure liquids take unit activity (= 1) inside the reaction quotient Q.',
          'At equilibrium, E_cell = 0 and E°_cell = (0.0591 / n) log₁₀ K_c.',
        ],
        pointsHi: [
          '298 K पर: E_cell = E°_cell − (0.0591 / n) log₁₀([उत्पाद]/[अभिकारक])।',
          'शुद्ध ठोस एवं द्रव का सक्रिय द्रव्यमान इकाई (= 1) लिया जाता है।',
          'साम्यावस्था पर E_cell = 0 होता है।',
        ],
        examTrapEn: 'E°cell is an INTENSIVE property (does NOT double when multiplying a reaction by 2), whereas ΔG° and n are EXTENSIVE!',
        examTrapHi: 'E°cell गहन गुण है (अभिक्रिया को दोगुना करने पर नहीं बदलता), जबकि ΔG° विस्तृत गुण है।',
      },
    ],
    examTraps: [
      {
        titleEn: 'Conductivity vs Molar Conductivity on Dilution',
        titleHi: 'तनुता बढ़ाने पर चालकता बनाम मोलर चालकता',
        trapEn: 'Assuming both κ (conductivity) and Λm increase when a solution is diluted.',
        trapHi: 'यह मान लेना कि तनुता बढ़ाने पर चालकता (κ) भी बढ़ती है।',
        correctionEn: 'Specific conductivity κ DECREASES on dilution (fewer ions per unit volume), whereas Molar conductivity Λm INCREASES on dilution (greater ion mobility & dissociation).',
        correctionHi: 'तनुता बढ़ाने पर विशिष्ट चालकता (κ) घटती है, जबकि मोलर चालकता (Λm) बढ़ती है।',
        examTag: 'JEE / NEET',
      },
    ],
    highYieldKeywords: [
      { termEn: 'Kohlrausch Law', termHi: 'कोलराउश नियम', meaningEn: 'Limiting molar conductivity equals sum of individual ionic contributions at infinite dilution.', meaningHi: 'अनंत तनुता पर मोलर चालकता आयनों की चालकता के योग के बराबर होती है।' },
    ],
  },

  'c11-geo-1': {
    overviewEn:
      'Seismic P-waves and S-waves reveal the Earth’s internal layering — Crust, Mantle, liquid Outer Core, and solid Inner Core — separated by sharp density discontinuities.',
    overviewHi:
      'भूकंपीय P और S तरंगें पृथ्वी की आंतरिक परतों (भूपर्पटी, मेंटल, द्रव बाह्य क्रोड एवं ठोस आंतरिक क्रोड) की संरचना उजागर करती हैं।',
    sections: [
      {
        headingEn: '1. Body Waves & Shadow Zones',
        headingHi: '1. भूगर्भीय तरंगें एवं छाया क्षेत्र',
        pointsEn: [
          'P-waves (Primary/longitudinal) travel through solids, liquids, AND gases; fastest arrival.',
          'S-waves (Secondary/transverse) travel ONLY through solids — proving the Outer Core is liquid!',
          'S-wave shadow zone covers beyond 105° from epicentre (larger than P-wave shadow zone: 105°–145°).',
        ],
        pointsHi: [
          'P-तरंगें ठोस, द्रव एवं गैस तीनों में चलती हैं।',
          'S-तरंगें केवल ठोस में चलती हैं — यही प्रमाणित करता है कि बाह्य क्रोड द्रव अवस्था में है।',
          'S-तरंगों का छाया क्षेत्र (105° से परे) P-तरंगों (105°–145°) से बड़ा होता है।',
        ],
        examTrapEn: 'UPSC frequently tests whether Earth’s Inner Core is liquid due to extreme heat — FALSE! Immense pressure keeps the Inner Core SOLID.',
        examTrapHi: 'उच्च ताप के कारण आंतरिक क्रोड द्रव नहीं बल्कि अत्यधिक दाब के कारण ठोस होता है।',
      },
    ],
    examTraps: [
      {
        titleEn: 'Discontinuity Sequence Confusion',
        titleHi: 'असांतत्य (Discontinuity) क्रम का भ्रम',
        trapEn: 'Mixing up Moho, Gutenberg, and Lehmann boundaries.',
        trapHi: 'मोहो, गुटेनबर्ग और लेहमैन सीमाओं को उलट देना।',
        correctionEn: 'Crust–Mantle = Moho | Mantle–Outer Core = Gutenberg | Outer–Inner Core = Lehmann.',
        correctionHi: 'भूपर्पटी-मेंटल = मोहो | मेंटल-बाह्य क्रोड = गुटेनबर्ग | बाह्य-आंतरिक क्रोड = लेहमैन।',
        examTag: 'UPSC Prelims',
      },
    ],
    highYieldKeywords: [
      { termEn: 'Asthenosphere', termHi: 'दुर्बलता मंडल', meaningEn: 'Partially molten upper-mantle zone (up to ~400 km) serving as the main source of magma.', meaningHi: 'ऊपरी मेंटल का आंशिक रूप से पिघला भाग जो मैग्मा का मुख्य स्रोत है।' },
    ],
  },

  'c12-eco-1': {
    overviewEn:
      'Macroeconomic national income accounting measures aggregate economic production using Value Added, Income, and Expenditure methods — converting systematically between GDP_MP, GNP_MP, and NNP_FC.',
    overviewHi:
      'राष्ट्रीय आय लेखांकन मूल्य वर्धन, आय एवं व्यय विधियों द्वारा कुल आर्थिक उत्पादन मापता है तथा GDP_MP से NNP_FC रूपांतरण सिखाता है।',
    sections: [
      {
        headingEn: '1. Three Core Conversion Bridges',
        headingHi: '1. तीन प्रमुख रूपांतरण सूत्र',
        pointsEn: [
          'Gross → Net: Subtract Depreciation (Consumption of Fixed Capital).',
          'Domestic → National: Add Net Factor Income from Abroad (NFIA = Factor income received − paid).',
          'Market Price → Factor Cost: Subtract Net Indirect Taxes (NIT = Indirect Taxes − Subsidies).',
          'National Income strictly means NNP at Factor Cost (NNP_FC).',
        ],
        pointsHi: [
          'सकल (Gross) → निवल (Net): मूल्यह्रास घटाएँ।',
          'घरेलू → राष्ट्रीय: विदेश से प्राप्त शुद्ध कारक आय (NFIA) जोड़ें।',
          'बाज़ार मूल्य → कारक लागत: शुद्ध अप्रत्यक्ष कर (NIT) घटाएँ।',
        ],
        examTrapEn: 'Transfer payments (pensions, scholarships, pocket money) and second-hand sales are EXCLUDED from GDP calculations.',
        examTrapHi: 'हस्तांतरण भुगतान (पेंशन, छात्रवृत्ति) तथा पुरानी वस्तुओं की बिक्री GDP में शामिल नहीं होती।',
      },
    ],
    examTraps: [
      {
        titleEn: 'Nominal vs Real GDP Growth',
        titleHi: 'नाममात्र बनाम वास्तविक GDP',
        trapEn: 'Assuming rising Nominal GDP always indicates higher real output of goods.',
        trapHi: 'यह मान लेना कि नाममात्र GDP बढ़ने का अर्थ सदैव अधिक उत्पादन है।',
        correctionEn: 'Real GDP uses constant base-year prices to remove inflation; GDP Deflator = (Nominal GDP / Real GDP) × 100.',
        correctionHi: 'वास्तविक GDP आधार वर्ष के स्थिर मूल्यों पर मापी जाती है ताकि मुद्रास्फीति का प्रभाव न हो।',
        examTag: 'UPSC / CUET',
      },
    ],
    highYieldKeywords: [
      { termEn: 'GDP Deflator', termHi: 'GDP अपस्फीतिकारक', meaningEn: 'Price index measuring inflation across all domestically produced goods and services.', meaningHi: 'सभी घरेलू उत्पादित वस्तुओं एवं सेवाओं में मूल्य स्तर मापने वाला सूचकांक।' },
    ],
  },

  'c12-his-1': {
    overviewEn:
      'Harappan (Indus Valley) civilisation (~2600–1900 BCE) represents South Asia’s first urban phase — marked by planned grid towns, covered drainage, standardized weights, steatite seals, and long-distance Mesopotamian trade.',
    overviewHi:
      'हड़प्पा सभ्यता (लगभग 2600–1900 ई.पू.) दक्षिण एशिया का प्रथम नगरीय चरण है — जो नियोजित नगर, ढकी हुई नालियों, मानकीकृत बाट और मेसोपोटामिया व्यापार के लिए प्रसिद्ध है।',
    sections: [
      {
        headingEn: '1. Urban Planning & Craft Specialization',
        headingHi: '1. नगर नियोजन एवं शिल्प विशेषज्ञता',
        pointsEn: [
          'Cities typically divided into elevated Citadel (public structures like Great Bath, granary) and Lower Town (residential grid houses).',
          'Chanhudaro was a major craft hub (bead-making, shell-cutting, seal-making); Lothal served as a dockyard port in Gujarat.',
          'Harappan script remains undeciphered and is written right-to-left on most seals (typically 5–26 signs).',
        ],
        pointsHi: [
          'नगर सामान्यतः दुर्ग (महान स्नानागार, अन्नागार) एवं निचला शहर में विभाजित थे।',
          'चन्हूदड़ो शिल्प उत्पादन (मनके निर्माण) का केंद्र था; लोथल गुजरात का प्रमुख बंदरगाह था।',
          'हड़प्पा लिपि अभी तक अपठित है और सामान्यतः दाईं से बाईं ओर लिखी जाती थी।',
        ],
        examTrapEn: 'Harappans knew bronze, copper, gold, and silver — they did NOT use IRON (Iron Age arrived centuries later!).',
        examTrapHi: 'हड़प्पा निवासी लोहा नहीं जानते थे; वे कांस्य, ताँबा, सोना और चाँदी का उपयोग करते थे।',
      },
    ],
    examTraps: [
      {
        titleEn: 'Dholavira Water Reservoirs vs Great Bath',
        titleHi: 'धोलावीरा जल संरक्षण बनाम महान स्नानागार',
        trapEn: 'Assuming all Harappan cities were divided strictly into two parts.',
        trapHi: 'यह मान लेना कि सभी हड़प्पा नगर केवल दो भागों में बंटे थे।',
        correctionEn: 'Dholavira (Gujarat, UNESCO site) was uniquely divided into THREE parts with stone-cut water reservoirs; Great Bath is at Mohenjodaro.',
        correctionHi: 'धोलावीरा तीन भागों में विभाजित था और यहाँ विशाल जलाशय मिले; महान स्नानागार मोहनजोदड़ो में है।',
        examTag: 'UPSC / CUET',
      },
    ],
    highYieldKeywords: [
      { termEn: 'Meluhha', termHi: 'मेलुहा', meaningEn: 'Mesopotamian cuneiform term widely identified with the Indus/Harappan trading region.', meaningHi: 'मेसोपोटामिया अभिलेखों में सिंधु क्षेत्र हेतु प्रयुक्त नाम।' },
    ],
  },
};
