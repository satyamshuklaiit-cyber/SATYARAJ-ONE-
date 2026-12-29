import { BookResource, SubjectDefinition, StreamType } from '@/types/platform';

function ncertBook(id: string, title: string, description: string, chaptersCovered: string, url = 'https://ncert.nic.in/textbook.php'): BookResource[] {
  return [
    {
      id: `${id}-ncert`,
      title,
      publisher: 'NCERT (National Council of Educational Research and Training)',
      type: 'NCERT Textbook',
      description,
      chaptersCovered,
      url,
    },
    {
      id: `${id}-syllabus`,
      title: `CBSE Official Curriculum Document — ${title.replace(/^NCERT /, '')}`,
      publisher: 'CBSE Academic',
      type: 'CBSE Curriculum Guide',
      description: 'Official learning outcomes, unit-wise mark weightage, practical guidelines, and prescribed syllabus scope.',
      chaptersCovered: 'Full Annual Session',
      url: 'https://cbseacademic.nic.in/curriculum_2026.html',
    },
    {
      id: `${id}-exemplar`,
      title: `NCERT Exemplar & Practice Companion`,
      publisher: 'NCERT',
      type: 'Exemplar Problems',
      description: 'Higher-order conceptual problems, assertion-reasoning sets, and analytical exercises aligned to the textbook.',
      chaptersCovered: 'Selected Core Units',
      url: 'https://ncert.nic.in/exemplar-problems.php',
    },
  ];
}

function makeSubject(
  id: string,
  code: string,
  name: string,
  classLevels: number[],
  category: SubjectDefinition['category'],
  description: string,
  chapterSpecs: Array<{
    id: string;
    title: string;
    weightageMarks?: number;
    topics: Array<{
      id: string;
      title: string;
      summary: string;
      keyTerms: string[];
      estimatedMinutes?: number;
      hasFlagshipContent?: boolean;
      diagramKind?: 'electrostatics' | 'quadratic' | 'solution-curve' | 'knockout-fixture' | 'bipolarity-timeline' | 'partnership-flow' | 'modular-clock' | 'generic-concept';
      diagramTitle?: string;
      diagramCaption?: string;
      diagramFormula?: string;
    }>;
  }>,
  streams?: StreamType[],
): SubjectDefinition {
  const cls = classLevels[classLevels.length - 1];
  return {
    id,
    code,
    name,
    classLevels,
    streams,
    category,
    description,
    books: ncertBook(id, `NCERT Class ${cls} ${name}`, `Prescribed textbook and reference sequence for CBSE Class ${cls} ${name}.`, `${chapterSpecs.length} Core Units`),
    chapters: chapterSpecs.map((ch, idx) => ({
      id: ch.id,
      number: idx + 1,
      title: ch.title,
      subjectId: id,
      classLevel: cls,
      weightageMarks: ch.weightageMarks,
      topics: ch.topics.map((t) => ({
        id: t.id,
        title: t.title,
        chapterId: ch.id,
        subjectId: id,
        classLevel: cls,
        summary: t.summary,
        keyTerms: t.keyTerms,
        estimatedMinutes: t.estimatedMinutes ?? 35,
        hasFlagshipContent: t.hasFlagshipContent ?? false,
        diagramSpec: t.diagramKind
          ? {
              id: `${t.id}-diag`,
              title: t.diagramTitle || t.title,
              caption: t.diagramCaption || t.summary,
              kind: t.diagramKind,
              formula: t.diagramFormula,
            }
          : {
              id: `${t.id}-diag`,
              title: `Concept Architecture: ${t.title}`,
              caption: `Structured visual learning diagram mapping the core terms and principles of ${t.title}.`,
              kind: 'generic-concept',
            },
      })),
    })),
  };
}

// =========================================================================
// SENIOR SECONDARY SUBJECTS (CLASSES 11 & 12)
// Complete coverage including Applied Mathematics, Physical Education,
// Computer Science, Informatics Practices, Legal Studies, Psychology,
// Sociology, Entrepreneurship, Fine Arts, Home Science, and Music.
// =========================================================================

const CLASS_12_SUBJECTS: SubjectDefinition[] = [
  makeSubject(
    'c12-eng-core', '301', 'English Core', [12], 'Core Language',
    'Flamingo prose and poetry, Vistas supplementary readings, unseen comprehension, and formal writing skills.',
    [
      {
        id: 'c12-eng-ch1', title: 'Flamingo: Prose — The Last Lesson & Lost Spring', weightageMarks: 14,
        topics: [
          { id: 'c12-eng-last-lesson', title: 'The Last Lesson — Linguistic Identity & Theme', summary: 'Alphonse Daudet’s narrative exploring cultural loss, procrastination, and mother-tongue heritage during the Franco-Prussian War.', keyTerms: ['Linguistic Chauvinism', 'Alsace-Lorraine', 'M. Hamel', 'Franz'] },
          { id: 'c12-eng-lost-spring', title: 'Lost Spring — Child Labour & Social Inequality', summary: 'Anees Jung’s reportage on ragpickers of Seemapuri and bangle-makers of Firozabad.', keyTerms: ['Seemapuri', 'Firozabad', 'Stolen Childhood', 'Vicious Circle'] },
        ],
      },
      {
        id: 'c12-eng-ch2', title: 'Flamingo: Poetry & Literary Devices', weightageMarks: 12,
        topics: [
          { id: 'c12-eng-my-mother', title: 'My Mother at Sixty-Six — Imagery & Aging', summary: 'Kamala Das’s poignant meditation on mortality, filial attachment, and poetic contrast.', keyTerms: ['Simile', 'Repetition', 'Contrast', 'Mortality'] },
        ],
      },
      {
        id: 'c12-eng-ch3', title: 'Creative Writing Skills & Formats', weightageMarks: 18,
        topics: [
          { id: 'c12-eng-notice-letter', title: 'Notice, Formal Invitations & Job Applications', summary: 'Standard CBSE board formats, tone control, value points, and marking rubrics for written composition.', keyTerms: ['Box Format', 'Salutation', 'Bio-data', 'Word Limit'] },
        ],
      },
    ],
    ['science', 'commerce', 'humanities', 'custom'],
  ),
  makeSubject(
    'c12-hindi-core', '302', 'Hindi Core', [12], 'Core Language',
    'Aroh Bhag-2, Vitan Bhag-2, Abhivyakti aur Madhyam, and comprehension.',
    [
      {
        id: 'c12-hin-ch1', title: 'आरोह भाग-2 (काव्य एवं गद्य खंड)', weightageMarks: 22,
        topics: [
          { id: 'c12-hin-aatmparichay', title: 'आत्मपरिचय एवं दिन जल्दी-जल्दी ढलता है', summary: 'हरिवंशराय बच्चन की काव्य संवेदना, शिल्प सौंदर्य और भाव विश्लेषण।', keyTerms: ['छायावादोत्तर', 'उल्लास', 'विरोधाभास', 'गीतिशैली'] },
        ],
      },
      {
        id: 'c12-hin-ch2', title: 'वितान भाग-2 एवं अभिव्यक्ति और माध्यम', weightageMarks: 18,
        topics: [
          { id: 'c12-hin-silver-wedding', title: 'सिल्वर वेडिंग — पीढ़ी अंतराल एवं मूल्य संघर्ष', summary: 'मनोहर श्याम जोशी की कहानी में आधुनिकता और पारंपरिक मूल्यों का द्वंद्व।', keyTerms: ['यशोधर बाबू', 'पीढ़ी अंतराल', 'संयुक्त परिवार'] },
        ],
      },
    ],
    ['science', 'commerce', 'humanities', 'custom'],
  ),
  makeSubject(
    'c12-phy', '042', 'Physics', [12], 'Science',
    'Electrostatics, current electricity, magnetism, optics, dual nature, atoms, nuclei, and semiconductor electronics.',
    [
      {
        id: 'c12-phy-ch1', title: 'Electric Charges and Fields', weightageMarks: 8,
        topics: [
          {
            id: 'c12-phy-coulomb-gauss',
            title: 'Electric Charges, Coulomb’s Law and Gauss’s Theorem',
            summary: 'Quantization, conservation, vector superposition of electrostatic forces, electric field lines, dipole torque, electric flux, and Gauss’s law applications.',
            keyTerms: ['Quantization', 'Coulomb Force', 'Electric Field', 'Dipole Moment', 'Gauss Law'],
            estimatedMinutes: 55,
            hasFlagshipContent: true,
            diagramKind: 'electrostatics',
            diagramTitle: 'Electrostatic Field & Gaussian Flux Explorer',
            diagramCaption: 'Adjust charge magnitude and distance to observe inverse-square Coulomb force and enclosed electric flux.',
            diagramFormula: 'F = (1 / 4πε₀) · |q₁q₂| / r²   |   Φ = q_enc / ε₀',
          },
          {
            id: 'c12-phy-dipole',
            title: 'Electric Dipole & Field on Axial and Equatorial Lines',
            summary: 'Derivation of electric field intensity along axial and equatorial planes, dipole in a uniform field, and torque mechanics.',
            keyTerms: ['Electric Dipole', 'Axial Line', 'Equatorial Line', 'Torque'],
          },
        ],
      },
      {
        id: 'c12-phy-ch2', title: 'Electrostatic Potential and Capacitance', weightageMarks: 8,
        topics: [
          { id: 'c12-phy-potential', title: 'Electrostatic Potential & Equipotential Surfaces', summary: 'Work-energy formulation of potential, relation with electric field, potential energy of systems of charges, and dielectrics.', keyTerms: ['Equipotential', 'Capacitance', 'Dielectric Constant', 'Energy Density'] },
        ],
      },
      {
        id: 'c12-phy-ch3', title: 'Current Electricity', weightageMarks: 7,
        topics: [
          { id: 'c12-phy-kirchhoff', title: 'Drift Velocity, Ohm’s Law & Kirchhoff’s Rules', summary: 'Microscopic origin of electrical resistance, temperature dependence, internal resistance of cells, and Wheatstone bridge.', keyTerms: ['Drift Velocity', 'KCL', 'KVL', 'Wheatstone Bridge'] },
        ],
      },
      {
        id: 'c12-phy-ch4', title: 'Moving Charges and Magnetism', weightageMarks: 6,
        topics: [
          { id: 'c12-phy-biot-savart', title: 'Biot–Savart Law, Ampere’s Circuital Law & Solenoid', summary: 'Magnetic field due to current loops, straight wires, torque on current loops, and moving coil galvanometer conversion.', keyTerms: ['Biot-Savart Law', 'Ampere Law', 'Lorentz Force', 'Galvanometer'] },
        ],
      },
      {
        id: 'c12-phy-ch6', title: 'Electromagnetic Induction', weightageMarks: 5,
        topics: [
          { id: 'c12-phy-faraday-lenz', title: 'Faraday’s Laws, Lenz’s Law & Self/Mutual Induction', summary: 'Magnetic flux variation, motional EMF, eddy currents, and AC generator principle.', keyTerms: ['Magnetic Flux', 'Lenz Law', 'Motional EMF', 'Self Inductance'] },
        ],
      },
      {
        id: 'c12-phy-ch7', title: 'Alternating Current', weightageMarks: 5,
        topics: [
          { id: 'c12-phy-lcr', title: 'Series LCR Circuit, Resonance, Power Factor & Transformers', summary: 'RMS vs peak values, capacitive/inductive reactance, phasor diagrams, quality factor, and step-up/step-down transformers.', keyTerms: ['Impedance', 'Resonance', 'Power Factor', 'Transformer'] },
        ],
      },
      {
        id: 'c12-phy-ch9', title: 'Ray Optics and Optical Instruments', weightageMarks: 9,
        topics: [
          { id: 'c12-phy-lens-maker', title: 'Refraction, Total Internal Reflection & Lens Maker’s Formula', summary: 'Spherical surface refraction, prism deviation, compound microscope, and astronomical telescope magnifying power.', keyTerms: ['TIR', 'Lens Maker Formula', 'Prism Deviation', 'Magnification'] },
        ],
      },
      {
        id: 'c12-phy-ch11', title: 'Dual Nature of Radiation and Matter', weightageMarks: 4,
        topics: [
          { id: 'c12-phy-photoelectric', title: 'Photoelectric Effect, Einstein’s Equation & de Broglie Waves', summary: 'Work function, threshold frequency, stopping potential graphs, and matter-wave wavelength calculations.', keyTerms: ['Work Function', 'Stopping Potential', 'de Broglie Wavelength'] },
        ],
      },
      {
        id: 'c12-phy-ch12', title: 'Atoms and Nuclei', weightageMarks: 6,
        topics: [
          { id: 'c12-phy-bohr-nuclei', title: 'Bohr’s Model, Hydrogen Spectra, Binding Energy & Fission', summary: 'Energy level transitions, Lyman–Balmer–Paschen series, mass defect, nuclear density, and fusion energy.', keyTerms: ['Bohr Radius', 'Mass Defect', 'Binding Energy', 'Nuclear Fission'] },
        ],
      },
      {
        id: 'c12-phy-ch14', title: 'Semiconductor Electronics', weightageMarks: 7,
        topics: [
          { id: 'c12-phy-pn-junction', title: 'Energy Bands, p-n Junction Diode & Rectifiers', summary: 'Intrinsic vs extrinsic semiconductors, depletion region, forward/reverse bias characteristics, half-wave and full-wave rectifiers.', keyTerms: ['Doping', 'Depletion Layer', 'Biasing', 'Rectification'] },
        ],
      },
    ],
    ['science', 'custom'],
  ),
  makeSubject(
    'c12-chem', '043', 'Chemistry', [12], 'Science',
    'Physical chemistry (solutions, electrochemistry, kinetics), inorganic coordination chemistry, and organic functional groups.',
    [
      {
        id: 'c12-chem-ch1', title: 'Solutions', weightageMarks: 7,
        topics: [
          {
            id: 'c12-chem-colligative',
            title: 'Concentration Terms, Raoult’s Law & Colligative Properties',
            summary: 'Molarity, molality, mole fraction, Henry’s law, ideal vs non-ideal solutions, azeotropes, colligative properties, and van’t Hoff factor.',
            keyTerms: ['Raoult Law', 'Osmotic Pressure', 'Azeotropes', 'van’t Hoff Factor', 'Henry Law'],
            estimatedMinutes: 50,
            hasFlagshipContent: true,
            diagramKind: 'solution-curve',
            diagramTitle: 'Raoult’s Law & Deviation Visualizer',
            diagramCaption: 'Explore ideal vapour pressure curves alongside positive and negative deviations caused by intermolecular forces.',
            diagramFormula: 'P_total = x₁P₁° + x₂P₂°   |   π = iCRT',
          },
        ],
      },
      {
        id: 'c12-chem-ch2', title: 'Electrochemistry', weightageMarks: 9,
        topics: [
          { id: 'c12-chem-nernst', title: 'Nernst Equation, Conductance & Faraday’s Laws', summary: 'Galvanic cells, standard electrode potential, Gibbs energy relation, Kohlrausch law, and electrolysis stoichiometry.', keyTerms: ['Nernst Equation', 'EMF', 'Kohlrausch Law', 'Faraday Constant'] },
        ],
      },
      {
        id: 'c12-chem-ch3', title: 'Chemical Kinetics', weightageMarks: 7,
        topics: [
          { id: 'c12-chem-rate-law', title: 'Order, Molecularity & Arrhenius Equation', summary: 'Zero- and first-order integrated rate equations, half-life derivations, activation energy, and collision theory.', keyTerms: ['Rate Constant', 'Half-Life', 'Activation Energy', 'Arrhenius Plot'] },
        ],
      },
      {
        id: 'c12-chem-ch5', title: 'Coordination Compounds', weightageMarks: 7,
        topics: [
          { id: 'c12-chem-cft', title: 'Werner’s Theory, IUPAC Naming, VBT & Crystal Field Theory', summary: 'Ligands, denticity, isomerism, hybridization geometry, magnetic moment, and octahedral crystal field splitting.', keyTerms: ['Ligand', 'Chelation', 'Octahedral Splitting', 'Spectrochemical Series'] },
        ],
      },
      {
        id: 'c12-chem-ch6', title: 'Haloalkanes and Haloarenes', weightageMarks: 6,
        topics: [
          { id: 'c12-chem-sn1-sn2', title: 'SN1 vs SN2 Mechanisms, Chirality & Elimination Reactions', summary: 'Nucleophilic substitution stereochemistry, optical activity, racemization, Saytzeff rule, and aryl halide reactivity.', keyTerms: ['SN1', 'SN2', 'Chirality', 'Walden Inversion'] },
        ],
      },
      {
        id: 'c12-chem-ch8', title: 'Aldehydes, Ketones and Carboxylic Acids', weightageMarks: 8,
        topics: [
          { id: 'c12-chem-carbonyl', title: 'Nucleophilic Addition, Aldol, Cannizzaro & Acidity Trends', summary: 'Tollens/Fehling tests, aldol condensation, Cannizzaro disproportionation, and HVZ reaction of carboxylic acids.', keyTerms: ['Aldol Condensation', 'Cannizzaro', 'Tollens Test', 'Carboxyl Acidity'] },
        ],
      },
      {
        id: 'c12-chem-ch10', title: 'Biomolecules', weightageMarks: 7,
        topics: [
          { id: 'c12-chem-biomol', title: 'Carbohydrates, Amino Acids, Proteins & Nucleic Acids', summary: 'Anomers of glucose, peptide linkage, denaturation, DNA/RNA base pairing, and vitamin deficiency overview.', keyTerms: ['Glycosidic Bond', 'Zwitterion', 'Peptide Linkage', 'Denaturation'] },
        ],
      },
    ],
    ['science', 'custom'],
  ),
  makeSubject(
    'c12-math', '041', 'Mathematics', [12], 'Mathematics',
    'Relations, functions, matrices, determinants, calculus, differential equations, vectors, 3D geometry, LPP, and probability.',
    [
      {
        id: 'c12-math-ch1', title: 'Relations and Functions', weightageMarks: 8,
        topics: [
          {
            id: 'c12-math-relations-functions',
            title: 'Equivalence Relations, One-One & Onto Functions',
            summary: 'Reflexive, symmetric, transitive relations, equivalence classes, injectivity, surjectivity, bijectivity, and domain-range analysis.',
            keyTerms: ['Reflexive', 'Symmetric', 'Transitive', 'Injective', 'Bijective'],
            estimatedMinutes: 50,
            hasFlagshipContent: true,
          },
        ],
      },
      {
        id: 'c12-math-ch3', title: 'Matrices and Determinants', weightageMarks: 10,
        topics: [
          { id: 'c12-math-matrices', title: 'Matrix Algebra, Adjoint, Inverse & Linear Systems', summary: 'Symmetric and skew-symmetric decomposition, properties of determinants, Cramer/Martin’s matrix method for system solving.', keyTerms: ['Invertible Matrix', 'Adjoint', 'Cofactor', 'Consistent System'] },
        ],
      },
      {
        id: 'c12-math-ch5', title: 'Continuity, Differentiability & Applications', weightageMarks: 15,
        topics: [
          { id: 'c12-math-calculus-diff', title: 'Chain Rule, Implicit Differentiation & Maxima/Minima', summary: 'Continuity at boundary points, parametric derivatives, increasing/decreasing intervals, and optimization word problems.', keyTerms: ['Chain Rule', 'Second Derivative Test', 'Local Extrema', 'Rate of Change'] },
        ],
      },
      {
        id: 'c12-math-ch7', title: 'Integrals & Differential Equations', weightageMarks: 20,
        topics: [
          { id: 'c12-math-integrals', title: 'Integration Methods, Definite Properties & Area Under Curves', summary: 'Substitution, partial fractions, integration by parts, King’s property, and linear/homogeneous differential equations.', keyTerms: ['Partial Fractions', 'Definite Integral', 'Integrating Factor', 'General Solution'] },
        ],
      },
      {
        id: 'c12-math-ch10', title: 'Vector Algebra & Three-Dimensional Geometry', weightageMarks: 14,
        topics: [
          { id: 'c12-math-vectors-3d', title: 'Dot & Cross Products, Skew Lines & Shortest Distance', summary: 'Direction cosines, vector projections, scalar/vector equations of lines, and angle/distance between lines in 3D space.', keyTerms: ['Dot Product', 'Cross Product', 'Direction Cosines', 'Skew Lines'] },
        ],
      },
      {
        id: 'c12-math-ch12', title: 'Linear Programming', weightageMarks: 5,
        topics: [
          { id: 'c12-math-lpp', title: 'Graphical Formulation, Feasible Region & Corner Point Method', summary: 'Objective function optimization, bounded vs unbounded regions, constraints, and iso-cost line interpretation.', keyTerms: ['Feasible Region', 'Corner Point', 'Objective Function'] },
        ],
      },
      {
        id: 'c12-math-ch13', title: 'Probability', weightageMarks: 8,
        topics: [
          { id: 'c12-math-bayes', title: 'Conditional Probability, Bayes’ Theorem & Distributions', summary: 'Multiplication theorem, independent events, law of total probability, and posterior Bayesian inference.', keyTerms: ['Conditional Probability', 'Total Probability', 'Bayes Theorem'] },
        ],
      },
    ],
    ['science', 'commerce', 'custom'],
  ),
  makeSubject(
    'c12-app-math', '241', 'Applied Mathematics', [12], 'Mathematics',
    'Tailored CBSE elective for Commerce and Humanities: modular arithmetic, financial mathematics, matrices, calculus, inferential statistics, and time series.',
    [
      {
        id: 'c12-am-ch1', title: 'Numbers, Quantification and Numerical Applications', weightageMarks: 11,
        topics: [
          {
            id: 'c12-am-modular',
            title: 'Modulo Arithmetic, Alligation, Boats & Streams, Pipes & Races',
            summary: 'Congruence modulo n, properties of modular operations, mixture alligation ratio rule, upstream/downstream relative speeds, and race geometry.',
            keyTerms: ['Congruence Modulo', 'Alligation', 'Relative Speed', 'Pipe Rate', 'Numerical Inequality'],
            estimatedMinutes: 50,
            hasFlagshipContent: true,
            diagramKind: 'modular-clock',
            diagramTitle: 'Interactive Modulo Arithmetic Clock',
            diagramCaption: 'Test integers a and modulus m to visualize remainders and equivalence classes on a circular ring.',
            diagramFormula: 'a ≡ b (mod m)  ⟺  m | (a − b)',
          },
        ],
      },
      {
        id: 'c12-am-ch2', title: 'Algebra — Matrices and Determinants', weightageMarks: 10,
        topics: [
          { id: 'c12-am-matrices', title: 'Business Applications of Matrices & Leontief Models', summary: 'Formulating linear systems from cost-revenue matrices, solving with inverse matrices and Cramer’s rule.', keyTerms: ['Cramer Rule', 'Cost Matrix', 'Invertibility'] },
        ],
      },
      {
        id: 'c12-am-ch3', title: 'Financial Mathematics', weightageMarks: 15,
        topics: [
          { id: 'c12-am-finance', title: 'Perpetuity, Sinking Funds, Bonds, EMI & CAGR', summary: 'Discounted present value, effective rate of interest, flat vs reducing-balance EMI, depreciation, and compound annual growth rate.', keyTerms: ['EMI', 'CAGR', 'Sinking Fund', 'Present Value', 'Perpetuity'] },
        ],
      },
      {
        id: 'c12-am-ch4', title: 'Probability Distributions & Inferential Statistics', weightageMarks: 16,
        topics: [
          { id: 'c12-am-prob', title: 'Binomial, Poisson, Normal Distributions & t-Test', summary: 'Random variables, expected value, variance, standard normal z-score, sampling error, and hypothesis testing basics.', keyTerms: ['Binomial', 'Poisson', 'Normal Curve', 'Hypothesis Test'] },
        ],
      },
    ],
    ['commerce', 'humanities', 'custom'],
  ),
  makeSubject(
    'c12-bio', '044', 'Biology', [12], 'Science',
    'Reproduction, genetics & evolution, human health, biotechnology principles & applications, and ecology.',
    [
      {
        id: 'c12-bio-ch1', title: 'Sexual Reproduction in Flowering Plants', weightageMarks: 16,
        topics: [
          { id: 'c12-bio-double-fert', title: 'Microsporogenesis, Pollination & Double Fertilization', summary: 'Anther structure, embryo sac development, outbreeding devices, syngamy, triple fusion, and seed dormancy.', keyTerms: ['Pollination', 'Double Fertilization', 'Endosperm', 'Apomixis'] },
        ],
      },
      {
        id: 'c12-bio-ch2', title: 'Human Reproduction & Reproductive Health', weightageMarks: 10,
        topics: [
          { id: 'c12-bio-gametogenesis', title: 'Gametogenesis, Menstrual Cycle, Fertilisation & Implantation', summary: 'Spermatogenesis vs oogenesis, hormonal control (FSH/LH/estrogen/progesterone), blastocyst formation, and ART techniques.', keyTerms: ['LH Surge', 'Corpus Luteum', 'Placenta', 'IVF / ZIFT'] },
        ],
      },
      {
        id: 'c12-bio-ch4', title: 'Principles of Inheritance & Molecular Basis', weightageMarks: 20,
        topics: [
          { id: 'c12-bio-dna', title: 'DNA Structure, Replication, Transcription & Lac Operon', summary: 'Semi-conservative replication, genetic code degeneracy, translation machinery, and prokaryotic gene regulation.', keyTerms: ['Okazaki Fragments', 'Lac Operon', 'Genetic Code', 'Codon'] },
        ],
      },
      {
        id: 'c12-bio-ch7', title: 'Human Health and Disease', weightageMarks: 8,
        topics: [
          { id: 'c12-bio-immunity', title: 'Innate vs Acquired Immunity, Vaccines, AIDS & Cancer', summary: 'Antibody structure (H2L2), active vs passive immunization, HIV retrovirus lifecycle, and proto-oncogenes.', keyTerms: ['IgG / IgA', 'Active Immunity', 'Retrovirus', 'Metastasis'] },
        ],
      },
      {
        id: 'c12-bio-ch9', title: 'Biotechnology: Principles and Processes', weightageMarks: 12,
        topics: [
          { id: 'c12-bio-pcr', title: 'Restriction Enzymes, Vectors, Gel Electrophoresis & PCR', summary: 'Recombinant DNA workflow, selectable markers, cloning plasmids, and bioreactors.', keyTerms: ['EcoRI', 'pBR322', 'PCR', 'Bioreactor'] },
        ],
      },
      {
        id: 'c12-bio-ch12', title: 'Ecosystem & Biodiversity Conservation', weightageMarks: 10,
        topics: [
          { id: 'c12-bio-ecology', title: 'Productivity, Energy Pyramids, Species-Area & In-situ Conservation', summary: 'GPP vs NPP, 10% energy rule, decomposition steps, Evil Quartet biodiversity loss, and biosphere reserves.', keyTerms: ['NPP', 'Trophic Level', 'Hotspots', 'In-situ Conservation'] },
        ],
      },
    ],
    ['science', 'custom'],
  ),
  makeSubject(
    'c12-biotech', '045', 'Biotechnology', [12], 'Science',
    'Protein and gene manipulation, recombinant DNA technology, genomics, proteomics, and microbial/plant/animal cell culture.',
    [
      {
        id: 'c12-bt-ch1', title: 'Protein and Gene Manipulation', weightageMarks: 40,
        topics: [
          { id: 'c12-bt-protein', title: 'Recombinant DNA, Protein Engineering & Bioinformatics', summary: 'Protein structure-function engineering, site-directed mutagenesis, and sequence alignment databases.', keyTerms: ['Mutagenesis', 'BLAST', 'Proteomics'] },
        ],
      },
    ],
    ['science', 'custom'],
  ),
  makeSubject(
    'c12-acc', '055', 'Accountancy', [12], 'Commerce',
    'Partnership firm accounting, reconstitution, dissolution, company accounts (shares & debentures), and financial statement analysis.',
    [
      {
        id: 'c12-acc-ch1', title: 'Accounting for Partnership: Basic Concepts', weightageMarks: 10,
        topics: [
          {
            id: 'c12-acc-partnership',
            title: 'Partnership Deed, P&L Appropriation, Capital Accounts & Guarantees',
            summary: 'Provisions of the Indian Partnership Act 1932 in the absence of a deed, fixed vs fluctuating capital accounts, interest on drawings, past adjustments, and guarantee of profit.',
            keyTerms: ['Partnership Deed', 'P&L Appropriation', 'Fixed Capital', 'Interest on Drawings', 'Past Adjustments'],
            estimatedMinutes: 50,
            hasFlagshipContent: true,
            diagramKind: 'partnership-flow',
            diagramTitle: 'Profit & Loss Appropriation Flow',
            diagramCaption: 'Trace net profit distribution sequentially from interest on capital and salary down to divisible profit ratio.',
            diagramFormula: 'Divisible Profit = Net Profit + IoD − (IoC + Salary + Commission + Reserve)',
          },
        ],
      },
      {
        id: 'c12-acc-ch4', title: 'Reconstitution & Dissolution of Partnership Firm', weightageMarks: 16,
        topics: [
          { id: 'c12-acc-dissolution', title: 'Goodwill Valuation, Revaluation A/c & Realisation Account', summary: 'Admission/retirement gaining and sacrificing ratios, hidden goodwill, and step-by-step settlement on dissolution.', keyTerms: ['Sacrificing Ratio', 'Revaluation A/c', 'Realisation A/c', 'Capital Adjustment'] },
        ],
      },
      {
        id: 'c12-acc-ch2', title: 'Company Accounts — Issue of Shares & Debentures', weightageMarks: 24,
        topics: [
          { id: 'c12-acc-shares', title: 'Pro-rata Allotment, Forfeiture & Reissue of Shares', summary: 'Oversubscription journal entries, calls-in-arrears, share forfeiture account, and capital reserve calculation.', keyTerms: ['Pro-rata', 'Share Forfeiture', 'Securities Premium', 'Capital Reserve'] },
        ],
      },
      {
        id: 'c12-acc-ch3', title: 'Analysis of Financial Statements & Cash Flow', weightageMarks: 20,
        topics: [
          { id: 'c12-acc-cashflow', title: 'Accounting Ratios & Cash Flow Statement (AS-3)', summary: 'Liquidity, solvency, turnover, profitability ratios, and operating/investing/financing cash flow classification.', keyTerms: ['Current Ratio', 'Debt-Equity', 'Operating Activities', 'AS-3'] },
        ],
      },
    ],
    ['commerce', 'custom'],
  ),
  makeSubject(
    'c12-bst', '054', 'Business Studies', [12], 'Commerce',
    'Principles and functions of management (planning to controlling), financial management, financial markets, marketing, and consumer protection.',
    [
      {
        id: 'c12-bst-ch1', title: 'Nature, Significance & Principles of Management', weightageMarks: 16,
        topics: [
          { id: 'c12-bst-fayol-taylor', title: 'Fayol’s 14 Principles & Taylor’s Scientific Management', summary: 'Comparative analysis of Henri Fayol’s administrative theory and F.W. Taylor’s shop-floor techniques.', keyTerms: ['Unity of Command', 'Scalar Chain', 'Time Study', 'Differential Piece Wage'] },
        ],
      },
      {
        id: 'c12-bst-ch4', title: 'Planning, Organising, Staffing & Directing', weightageMarks: 20,
        topics: [
          { id: 'c12-bst-functions', title: 'Delegation vs Decentralisation, Maslow Hierarchy & Leadership Styles', summary: 'Steps of planning, functional vs divisional structures, recruitment/selection process, motivation theories, and communication barriers.', keyTerms: ['Delegation', 'Decentralisation', 'Maslow Hierarchy', 'Grapevine'] },
        ],
      },
      {
        id: 'c12-bst-ch9', title: 'Financial Management & Marketing Mix', weightageMarks: 24,
        topics: [
          { id: 'c12-bst-fin-mgmt', title: 'Capital Structure, Working Capital & 4Ps of Marketing', summary: 'Trading on equity, dividend decisions, product/price/place/promotion strategies, and Consumer Protection Act 2019.', keyTerms: ['Trading on Equity', 'Capital Structure', 'Marketing Mix', 'Consumer Rights'] },
        ],
      },
    ],
    ['commerce', 'custom'],
  ),
  makeSubject(
    'c12-eco', '030', 'Economics', [12], 'Commerce',
    'Introductory Macroeconomics (national income, money & banking, income determination, budget, BoP) and Indian Economic Development.',
    [
      {
        id: 'c12-eco-ch1', title: 'National Income and Related Aggregates', weightageMarks: 10,
        topics: [
          { id: 'c12-eco-gdp', title: 'Circular Flow, Value Added, Income & Expenditure Methods', summary: 'Gross vs Net, Domestic vs National, Factor Cost vs Market Price conversions, and nominal vs real GDP.', keyTerms: ['NNP_FC', 'GDP Deflator', 'Value Added', 'Externalities'] },
        ],
      },
      {
        id: 'c12-eco-ch2', title: 'Money, Banking & Balance of Payments', weightageMarks: 12,
        topics: [
          { id: 'c12-eco-money-bop', title: 'Credit Creation, RBI Instruments & Foreign Exchange Rate', summary: 'Money multiplier (1/LRR), Repo/CRR/SLR/OMOs, fixed vs flexible exchange rates, and current/capital account BoP.', keyTerms: ['Money Multiplier', 'CRR / SLR', 'Repo Rate', 'Balance of Payments'] },
        ],
      },
      {
        id: 'c12-eco-ch3', title: 'Determination of Income, Employment & Government Budget', weightageMarks: 18,
        topics: [
          { id: 'c12-eco-multiplier', title: 'AD–AS Model, Investment Multiplier & Fiscal Deficit', summary: 'Keynesian equilibrium, MPC/MPS relationships, excess/deficient demand correction, and budgetary receipts/expenditure.', keyTerms: ['MPC', 'Multiplier', 'Fiscal Deficit', 'Repo Rate'] },
        ],
      },
      {
        id: 'c12-eco-ch6', title: 'Indian Economic Development (1947–Present)', weightageMarks: 40,
        topics: [
          { id: 'c12-eco-lpg', title: 'Economic Reforms since 1991 (LPG) & Sustainable Development', summary: 'Liberalization, privatization, globalization outcomes, human capital formation, rural credit, and India–China–Pakistan indicators.', keyTerms: ['LPG Reforms', 'Human Capital', 'Disinvestment', 'Sustainable Growth'] },
        ],
      },
    ],
    ['commerce', 'humanities', 'custom'],
  ),
  makeSubject(
    'c12-polsci', '028', 'Political Science', [12], 'Humanities',
    'Contemporary World Politics and Politics in India Since Independence.',
    [
      {
        id: 'c12-pol-ch1', title: 'The End of Bipolarity', weightageMarks: 6,
        topics: [
          {
            id: 'c12-pol-bipolarity',
            title: 'Disintegration of the USSR, Shock Therapy & Post-Soviet World',
            summary: 'Structural causes of Soviet collapse, Gorbachev’s Glasnost and Perestroika, consequences of Shock Therapy, new multilateral centers, and India’s post-Cold War ties with Russia.',
            keyTerms: ['Glasnost', 'Perestroika', 'Shock Therapy', 'CIS', 'Multipolarity'],
            estimatedMinutes: 45,
            hasFlagshipContent: true,
            diagramKind: 'bipolarity-timeline',
            diagramTitle: 'Timeline of Soviet Disintegration (1985–1991)',
            diagramCaption: 'Trace key diplomatic reforms, independence declarations, and structural transitions into the post-Cold War era.',
          },
        ],
      },
      {
        id: 'c12-pol-ch2', title: 'Contemporary Centres of Power & International Organizations', weightageMarks: 12,
        topics: [
          { id: 'c12-pol-eu-asean', title: 'European Union, ASEAN, China & UN Reforms', summary: 'Regional economic integration, rise of East Asian economies, and India’s case for UNSC reform.', keyTerms: ['ASEAN Way', 'Maastricht Treaty', 'Veto Power', 'Multilateralism'] },
        ],
      },
      {
        id: 'c12-pol-ch3', title: 'Politics in India Since Independence', weightageMarks: 40,
        topics: [
          { id: 'c12-pol-india-build', title: 'Nation Building, Emergency Era & Coalition Politics', summary: 'Linguistic reorganization, princely state integration, constitutional resilience, and rise of regional parties.', keyTerms: ['Federalism', 'Emergency 1975', 'Coalition Era', 'Reorganization'] },
        ],
      },
      {
        id: 'c12-pol-ch6', title: 'Environment, Security & Globalisation', weightageMarks: 12,
        topics: [
          { id: 'c12-pol-global', title: 'Traditional vs Non-Traditional Security, Kyoto/Paris & Globalisation', summary: 'Human security, common but differentiated responsibilities (CBDR), and economic/cultural impacts of globalisation on India.', keyTerms: ['CBDR', 'Kyoto Protocol', 'Non-traditional Security', 'Globalisation'] },
        ],
      },
    ],
    ['humanities', 'custom'],
  ),
  makeSubject(
    'c12-hist', '027', 'History', [12], 'Humanities',
    'Themes in Indian History I, II, and III spanning Harappan archaeology to the making of the Indian Constitution.',
    [
      {
        id: 'c12-hist-ch1', title: 'Bricks, Beads and Bones — The Harappan Civilisation', weightageMarks: 8,
        topics: [
          { id: 'c12-hist-harappa', title: 'Urban Planning, Trade, Craft Production & Decline', summary: 'Mohenjodaro citadel/lower town layout, drainage systems, seals, script mystery, and archaeological methods.', keyTerms: ['Citadel', 'Great Bath', 'Steatite Seals', 'Meluhha'] },
        ],
      },
      {
        id: 'c12-hist-ch2', title: 'Kings, Farmers and Towns (Early States & Economies)', weightageMarks: 8,
        topics: [
          { id: 'c12-hist-maurya', title: 'Mahajanapadas, Ashokan Edicts & Gupta Administration', summary: 'Brahmi/Kharosthi decipherment by Prinsep, Magadha’s rise, Dhamma policy, and land grant inscriptions.', keyTerms: ['Ashokan Edicts', 'Mahajanapadas', 'James Prinsep', 'Agrahara'] },
        ],
      },
      {
        id: 'c12-hist-ch6', title: 'Bhakti-Sufi Traditions (8th–18th Century)', weightageMarks: 8,
        topics: [
          { id: 'c12-hist-bhakti', title: 'Alvars, Nayanars, Kabir, Guru Nanak, Mirabai & Chishti Silsila', summary: 'Saguna vs Nirguna bhakti, khanqahs, qawwali traditions, and vernacular religious synthesis.', keyTerms: ['Alvars & Nayanars', 'Nirguna Bhakti', 'Chishti Silsila', 'Khanqah'] },
        ],
      },
      {
        id: 'c12-hist-ch13', title: 'Mahatma Gandhi & Framing the Constitution', weightageMarks: 15,
        topics: [
          { id: 'c12-hist-constitution', title: 'Constituent Assembly Debates & Fundamental Rights', summary: 'Non-Cooperation, Civil Disobedience, Quit India, and the key ideological debates shaping the 1950 Constitution.', keyTerms: ['Objective Resolution', 'Separate Electorates', 'Drafting Committee'] },
        ],
      },
    ],
    ['humanities', 'custom'],
  ),
  makeSubject(
    'c12-geo', '029', 'Geography', [12], 'Humanities',
    'Fundamentals of Human Geography and India: People and Economy.',
    [
      {
        id: 'c12-geo-ch1', title: 'Population Distribution, Human Development & Economic Activities', weightageMarks: 22,
        topics: [
          { id: 'c12-geo-hdi', title: 'Demographic Transition Theory & Human Development Index', summary: 'Stages of population change, density patterns, primary/secondary/tertiary sectors, and India’s regional indicators.', keyTerms: ['HDI', 'Demographic Transition', 'Quaternary Sector'] },
        ],
      },
      {
        id: 'c12-geo-ch8', title: 'Transport, Communication & International Trade', weightageMarks: 14,
        topics: [
          { id: 'c12-geo-trade', title: 'Major Sea/Air Routes, Suez & Panama Canals, WTO & Indian Ports', summary: 'Trans-continental railways, bilateral vs multilateral trade, balance of trade, and strategic ports of India.', keyTerms: ['Suez Canal', 'WTO', 'Balance of Trade', 'Trans-Siberian Railway'] },
        ],
      },
    ],
    ['humanities', 'custom'],
  ),
  makeSubject(
    'c12-psych', '037', 'Psychology', [12], 'Humanities',
    'Variations in psychological attributes, self & personality, stress coping, psychological disorders, therapies, and social cognition.',
    [
      {
        id: 'c12-psy-ch1', title: 'Variations in Psychological Attributes & Personality', weightageMarks: 18,
        topics: [
          { id: 'c12-psy-intelligence', title: 'Theories of Intelligence: Gardner, Sternberg & PASS Model', summary: 'Triarchic theory, multiple intelligences, cognitive assessment, and IQ distribution.', keyTerms: ['Triarchic Theory', 'PASS Model', 'Emotional Intelligence'] },
        ],
      },
      {
        id: 'c12-psy-ch4', title: 'Psychological Disorders & Therapeutic Approaches', weightageMarks: 20,
        topics: [
          { id: 'c12-psy-therapy', title: 'Anxiety, Mood Disorders, CBT & Psychodynamic Therapy', summary: 'DSM-5/ICD-11 overview, therapeutic alliance, cognitive restructuring, and humanistic-existential approaches.', keyTerms: ['CBT', 'Systematic Desensitization', 'Therapeutic Alliance'] },
        ],
      },
    ],
    ['humanities', 'science', 'custom'],
  ),
  makeSubject(
    'c12-soc', '039', 'Sociology', [12], 'Humanities',
    'Indian Society (demography, social institutions, inequality) and Social Change & Development in India.',
    [
      {
        id: 'c12-soc-ch1', title: 'Demographic Structure & Social Institutions', weightageMarks: 20,
        topics: [
          { id: 'c12-soc-caste', title: 'Caste, Tribe, Family & Social Inequality Patterns', summary: 'Malthusian vs demographic transition perspectives, structural inequality, and continuity/change in Indian institutions.', keyTerms: ['Sanskritisation', 'Sex Ratio', 'Social Stratification'] },
        ],
      },
    ],
    ['humanities', 'custom'],
  ),
  makeSubject(
    'c12-legal', '074', 'Legal Studies', [12], 'Humanities',
    'Judiciary, alternative dispute resolution, law of property/contracts/torts, human rights, legal profession, and international law.',
    [
      {
        id: 'c12-leg-ch1', title: 'Judiciary & Topics in Indian Law', weightageMarks: 28,
        topics: [
          { id: 'c12-leg-judiciary', title: 'Structure of Indian Judiciary, Judicial Review & Writ Jurisdiction', summary: 'Independence of judges, collegium system, original/appellate jurisdiction, Articles 32 & 226, and landmark PILs.', keyTerms: ['Judicial Review', 'PIL', 'Writ Jurisdiction', 'Collegium'] },
        ],
      },
      {
        id: 'c12-leg-ch3', title: 'Arbitration, Tribunals & Human Rights', weightageMarks: 18,
        topics: [
          { id: 'c12-leg-adr', title: 'Arbitration, Mediation, Conciliation & Lok Adalats', summary: 'Alternative dispute resolution mechanisms reducing court pendency and expanding access to justice.', keyTerms: ['Arbitration', 'Mediation', 'Lok Adalat', 'NHRC'] },
        ],
      },
    ],
    ['humanities', 'commerce', 'custom'],
  ),
  makeSubject(
    'c12-cs', '083', 'Computer Science', [12], 'Computing & Skill',
    'Python functions, file handling, stacks, computer networks, SQL databases, and Python–MySQL connectivity.',
    [
      {
        id: 'c12-cs-ch1', title: 'Python Functions, Files & Data Structures (Stacks)', weightageMarks: 40,
        topics: [
          { id: 'c12-cs-files-stack', title: 'Text/Binary/CSV File Handling & Stack Implementation', summary: 'Stream modes, pickle serialization, csv.reader/writer, LIFO push/pop operations, and overflow/underflow checks.', keyTerms: ['LIFO', 'Pickle', 'CSV Module', 'Scope'] },
        ],
      },
      {
        id: 'c12-cs-ch2', title: 'Computer Networks & Database Management (SQL)', weightageMarks: 30,
        topics: [
          { id: 'c12-cs-sql', title: 'Relational Keys, SQL Joins, GROUP BY & Protocols', summary: 'Primary/foreign keys, DDL vs DML, aggregate queries, TCP/IP, HTTP/HTTPS, DNS, and network topologies.', keyTerms: ['Primary Key', 'GROUP BY', 'TCP/IP', 'Topology'] },
        ],
      },
    ],
    ['science', 'commerce', 'custom'],
  ),
  makeSubject(
    'c12-ip', '065', 'Informatics Practices', [12], 'Computing & Skill',
    'Python Pandas Series/DataFrames, Matplotlib visualization, SQL queries, computer networks, and societal impacts of computing.',
    [
      {
        id: 'c12-ip-ch1', title: 'Data Handling using Pandas & Visualization', weightageMarks: 25,
        topics: [
          { id: 'c12-ip-pandas', title: 'Pandas DataFrame Operations, CSV I/O & Matplotlib Plots', summary: 'Indexing with loc/iloc, boolean filtering, handling missing values, bar/line/histogram charts.', keyTerms: ['DataFrame', 'Series', 'loc / iloc', 'Histogram'] },
        ],
      },
      {
        id: 'c12-ip-ch2', title: 'SQL Functions, Networking & Societal Impacts', weightageMarks: 45,
        topics: [
          { id: 'c12-ip-cyber', title: 'Cyber Safety, Intellectual Property & E-Waste Management', summary: 'Digital footprint, phishing, copyright vs patent vs trademark, open-source licenses, and Indian IT Act.', keyTerms: ['Digital Footprint', 'IPR', 'GPL', 'IT Act'] },
        ],
      },
    ],
    ['commerce', 'humanities', 'science', 'custom'],
  ),
  makeSubject(
    'c12-entr', '066', 'Entrepreneurship', [12], 'Computing & Skill',
    'Entrepreneurial opportunity, enterprise planning, marketing strategy, growth strategies, business arithmetic, and resource mobilization.',
    [
      {
        id: 'c12-ent-ch1', title: 'Entrepreneurial Opportunity & Enterprise Planning', weightageMarks: 30,
        topics: [
          { id: 'c12-ent-plan', title: 'Sensing Opportunities, PESTEL & Business Plan Components', summary: 'Trend spotting, environmental scanning, feasibility studies, operational/marketing/financial plans.', keyTerms: ['PESTEL', 'SWOT', 'Feasibility', 'Value Proposition'] },
        ],
      },
    ],
    ['commerce', 'humanities', 'custom'],
  ),
  makeSubject(
    'c12-pe', '048', 'Physical Education', [12], 'Elective & Wellness',
    'Management of sporting events, children & women in sports, yoga & lifestyle diseases, biomechanics, psychology, and training in sports.',
    [
      {
        id: 'c12-pe-ch1', title: 'Management of Sporting Events', weightageMarks: 10,
        topics: [
          {
            id: 'c12-pe-tournaments',
            title: 'Functions of Sports Management, Committees & Tournament Fixtures',
            summary: 'Planning, organizing, staffing, directing, controlling; pre-, during-, and post-event committees; knock-out byes & seeding, cyclic/staircase league fixtures, and intramural/extramural objectives.',
            keyTerms: ['Knock-out Fixture', 'Byes Calculation', 'Cyclic League', 'Seeding', 'Committees'],
            estimatedMinutes: 45,
            hasFlagshipContent: true,
            diagramKind: 'knockout-fixture',
            diagramTitle: 'Interactive Knock-Out Fixture & Bye Calculator',
            diagramCaption: 'Enter the number of participating teams (N) to calculate total matches, rounds, upper/lower half split, and byes.',
            diagramFormula: 'Matches = N − 1   |   Byes = 2ᵏ − N',
          },
        ],
      },
      {
        id: 'c12-pe-ch2', title: 'Yoga as Preventive Measure & Biomechanics', weightageMarks: 18,
        topics: [
          { id: 'c12-pe-yoga', title: 'Asanas for Lifestyle Diseases, Newton’s Laws & Friction', summary: 'Therapeutic yoga for diabetes/hypertension/asthma, projectile trajectory, equilibrium, and lever types in athletics.', keyTerms: ['Tadasana', 'Newton Laws', 'Equilibrium', 'Biomechanics'] },
        ],
      },
    ],
    ['science', 'commerce', 'humanities', 'custom'],
  ),
  makeSubject(
    'c12-finearts', '049', 'Fine Arts (Painting)', [12], 'Creative Arts',
    'Rajasthani, Pahari, Mughal, Deccan miniature schools, Bengal School, and Modern Indian Art.',
    [
      {
        id: 'c12-fa-ch1', title: 'Miniature Schools of Indian Painting', weightageMarks: 18,
        topics: [
          { id: 'c12-fa-miniatures', title: 'Rajasthani, Pahari, Mughal & Deccan Art Traditions', summary: 'Stylistic traits, patronage, pigments, composition, and iconic works such as Bani Thani and Krishna on Swing.', keyTerms: ['Bani Thani', 'Basohli', 'Chiaroscuro', 'Tempera'] },
        ],
      },
    ],
    ['humanities', 'commerce', 'science', 'custom'],
  ),
  makeSubject(
    'c12-home-sci', '064', 'Home Science', [12], 'Elective & Wellness',
    'Work, livelihood & career, clinical nutrition, early childhood care, textile design, hospitality, and consumer education.',
    [
      {
        id: 'c12-hs-ch1', title: 'Nutrition, Food Science & Human Development', weightageMarks: 22,
        topics: [
          { id: 'c12-hs-nutrition', title: 'Clinical Nutrition, Public Health & Food Safety (FSSAI)', summary: 'Therapeutic diets, malnutrition interventions, HACCP, and food quality standardization.', keyTerms: ['Clinical Nutrition', 'FSSAI', 'HACCP', 'Public Health'] },
        ],
      },
    ],
    ['humanities', 'commerce', 'science', 'custom'],
  ),
  makeSubject(
    'c12-music', '034', 'Music (Hindustani Vocal)', [12], 'Creative Arts',
    'Alankar, Varna, Gamak, Meend, Taal notation, Raga Bhairav, Bageshri, Malkauns, and life sketches of maestros.',
    [
      {
        id: 'c12-mus-ch1', title: 'Musical Theory, Ragas & Taal Systems', weightageMarks: 30,
        topics: [
          { id: 'c12-mus-ragas', title: 'Raga Bhairav, Malkauns, Bageshri & Jhaptal/Rupak', summary: 'Vadi-samvadi notes, time theory of ragas, pakad, alap-taan notation, and Tansen/Bhatkhande contributions.', keyTerms: ['Vadi-Samvadi', 'Gamak', 'Meend', 'Jhaptal'] },
        ],
      },
    ],
    ['humanities', 'commerce', 'science', 'custom'],
  ),
];

// Generate Class 11 mirroring full CBSE Senior Secondary streams & electives
const CLASS_11_SUBJECTS: SubjectDefinition[] = CLASS_12_SUBJECTS.map((s) => ({
  ...s,
  id: s.id.replace('c12-', 'c11-'),
  classLevels: [11],
  description: `CBSE Class 11 foundation curriculum for ${s.name}: ${s.description}`,
  books: ncertBook(s.id.replace('c12-', 'c11-'), `NCERT Class 11 ${s.name}`, `Prescribed textbook and academic syllabus for CBSE Class 11 ${s.name}.`, `${s.chapters.length} Foundational Units`),
  chapters: s.chapters.map((ch, i) => ({
    ...ch,
    id: ch.id.replace('c12-', 'c11-'),
    subjectId: s.id.replace('c12-', 'c11-'),
    classLevel: 11,
    number: i + 1,
    topics: ch.topics.map((t) => ({
      ...t,
      id: t.id.replace('c12-', 'c11-'),
      chapterId: ch.id.replace('c12-', 'c11-'),
      subjectId: s.id.replace('c12-', 'c11-'),
      classLevel: 11,
      hasFlagshipContent: false,
      summary: `Class 11 foundation study of ${t.title}.`,
    })),
  })),
}));

// Class 10 (Secondary Board)
const CLASS_10_SUBJECTS: SubjectDefinition[] = [
  makeSubject('c10-math', '041', 'Mathematics (Standard & Basic)', [10], 'Mathematics',
    'Real numbers, polynomials, quadratic equations, AP, triangles, coordinate geometry, trigonometry, circles, statistics, and probability.',
    [
      {
        id: 'c10-math-ch4', title: 'Quadratic Equations', weightageMarks: 6,
        topics: [
          {
            id: 'c10-math-quad',
            title: 'Standard Form, Factorization, Quadratic Formula & Discriminant',
            summary: 'Solving ax² + bx + c = 0, analyzing nature of roots via D = b² − 4ac, and modeling real-world quadratic problems.',
            keyTerms: ['Discriminant', 'Real Roots', 'Quadratic Formula', 'Factorization'],
            estimatedMinutes: 45,
            hasFlagshipContent: true,
            diagramKind: 'quadratic',
            diagramTitle: 'Interactive Quadratic Parabola & Discriminant Explorer',
            diagramCaption: 'Adjust coefficients a, b, and c to observe vertex shift, axis of symmetry, and real vs complex roots live.',
            diagramFormula: 'x = (−b ± √(b² − 4ac)) / 2a',
          },
        ],
      },
      {
        id: 'c10-math-ch5', title: 'Arithmetic Progressions & Coordinate Geometry', weightageMarks: 12,
        topics: [
          { id: 'c10-math-ap', title: 'nth Term, Sum of n Terms, Distance & Section Formula', summary: 'Common difference sequences, midpoint theorem applications, and real-life savings/seating progression problems.', keyTerms: ['Common Difference', 'Sum Formula', 'Distance Formula', 'Section Formula'] },
        ],
      },
      {
        id: 'c10-math-ch8', title: 'Introduction to Trigonometry & Applications', weightageMarks: 12,
        topics: [
          { id: 'c10-math-trig', title: 'Trigonometric Ratios, Identities & Heights/Distances', summary: 'Standard angle ratios (0°–90°), Pythagorean identities, angle of elevation and depression.', keyTerms: ['sin²θ + cos²θ = 1', 'Angle of Elevation', 'Line of Sight'] },
        ],
      },
      {
        id: 'c10-math-ch14', title: 'Statistics & Probability', weightageMarks: 11,
        topics: [
          { id: 'c10-math-stats', title: 'Mean, Median, Mode of Grouped Data & Empirical Relation', summary: 'Assumed mean and step-deviation methods, modal/median classes, and single-event theoretical probability.', keyTerms: ['Grouped Mean', 'Median Class', 'Mode', 'Sample Space'] },
        ],
      },
    ],
  ),
  makeSubject('c10-sci', '086', 'Science', [10], 'Science',
    'Chemical reactions, acids-bases-salts, carbon compounds, life processes, control & coordination, heredity, light, electricity, and magnetism.',
    [
      {
        id: 'c10-sci-ch1', title: 'Chemical Reactions and Equations', weightageMarks: 6,
        topics: [
          {
            id: 'c10-sci-chem-eq',
            title: 'Balancing Equations, Types of Reactions, Corrosion & Rancidity',
            summary: 'Law of conservation of mass, combination, decomposition, displacement, double displacement, redox reactions, and everyday oxidation.',
            keyTerms: ['Balanced Equation', 'Redox', 'Precipitation', 'Corrosion', 'Rancidity'],
            estimatedMinutes: 45,
            hasFlagshipContent: true,
          },
        ],
      },
      {
        id: 'c10-sci-ch4', title: 'Carbon and its Compounds', weightageMarks: 8,
        topics: [
          { id: 'c10-sci-carbon', title: 'Covalent Bonding, Homologous Series, Ethanol & Soaps', summary: 'Catenation, tetravalency, functional groups, esterification, saponification, and micelle cleansing action.', keyTerms: ['Catenation', 'Homologous Series', 'Esterification', 'Micelles'] },
        ],
      },
      {
        id: 'c10-sci-ch6', title: 'Life Processes', weightageMarks: 9,
        topics: [
          { id: 'c10-sci-life', title: 'Nutrition, Respiration, Transportation & Excretion', summary: 'Photosynthesis equation, aerobic vs anaerobic breakdown, double circulation in heart, and nephron filtration.', keyTerms: ['Stomata', 'ATP', 'Double Circulation', 'Nephron'] },
        ],
      },
      {
        id: 'c10-sci-ch10', title: 'Light — Reflection, Refraction & Human Eye', weightageMarks: 12,
        topics: [
          { id: 'c10-sci-light', title: 'Mirror & Lens Formula, Magnification & Defects of Vision', summary: 'Ray diagrams, sign convention, Snell’s law, refractive index, myopia, hypermetropia, and dispersion.', keyTerms: ['Snell Law', 'Focal Length', 'Myopia', 'Dispersion'] },
        ],
      },
      {
        id: 'c10-sci-ch12', title: 'Electricity & Magnetic Effects of Current', weightageMarks: 13,
        topics: [
          { id: 'c10-sci-elec', title: 'Ohm’s Law, Series/Parallel Resistors, Joule Heating & Flemming Rules', summary: 'Equivalent resistance, electrical power (P=VI=I²R), magnetic field of solenoid, and domestic safety circuits.', keyTerms: ['Ohm Law', 'Resistivity', 'Joule Heating', 'Solenoid'] },
        ],
      },
    ],
  ),
  makeSubject('c10-sst', '087', 'Social Science', [10], 'Humanities',
    'History (Nationalism in Europe & India), Geography (Resources & Agriculture), Political Science (Power Sharing & Federalism), Economics.',
    [
      {
        id: 'c10-sst-ch1', title: 'Nationalism in India', weightageMarks: 10,
        topics: [
          { id: 'c10-sst-nationalism', title: 'Satyagraha, Non-Cooperation & Civil Disobedience Movement', summary: 'First World War impact, Rowlatt Act, Jallianwala Bagh, Dandi March, and collective belonging.', keyTerms: ['Satyagraha', 'Khilafat', 'Salt March', 'Poona Pact'] },
        ],
      },
    ],
  ),
  makeSubject('c10-eng', '184', 'English Language & Literature', [10], 'Core Language',
    'First Flight, Footprints Without Feet, grammar editing, and formal analytical writing.',
    [{ id: 'c10-eng-ch1', title: 'A Letter to God & Nelson Mandela', topics: [{ id: 'c10-eng-mandela', title: 'Faith, Courage & Apartheid Struggle', summary: 'Literary comprehension, themes, and character analysis.', keyTerms: ['Apartheid', 'Irony', 'Metaphor'] }] }],
  ),
  makeSubject('c10-hin', '002', 'Hindi Course A / B', [10], 'Core Language',
    'Kshitij/Sparsh prose and poetry, Kritika/Sanchayan, grammar, and composition.',
    [{ id: 'c10-hin-ch1', title: 'सूरदास के पद एवं व्याकरण', topics: [{ id: 'c10-hin-surdas', title: 'पद व्याख्या एवं काव्य सौंदर्य', summary: 'भ्रमरगीत प्रसंग की भाषा, भाव और अलंकार विश्लेषण।', keyTerms: ['भ्रमरगीत', 'ब्रजभाषा', 'अलंकार'] }] }],
  ),
  makeSubject('c10-sans', '122', 'Sanskrit', [10], 'Core Language',
    'Shemushi Part II literature, unseen passages, grammar, and applied translation.',
    [{ id: 'c10-sans-ch1', title: 'शुचिपर्यावरणम् एवं संधि-समास', topics: [{ id: 'c10-sans-env', title: 'पाठ्य सारांश एवं व्याकरण अभ्यास', summary: 'पर्यावरण संरक्षण संदेश और संधि नियम।', keyTerms: ['संधि', 'समास', 'प्रत्यय'] }] }],
  ),
  makeSubject('c10-it', '402', 'Information Technology (402)', [10], 'Computing & Skill',
    'Digital documentation, electronic spreadsheets, DBMS, web security, and employability skills.',
    [{ id: 'c10-it-ch1', title: 'Relational Databases & Spreadsheets', topics: [{ id: 'c10-it-db', title: 'SQL Basics, Forms, Reports & Goal Seek', summary: 'Structured data handling and office productivity workflows.', keyTerms: ['DBMS', 'Primary Key', 'Macro'] }] }],
  ),
  makeSubject('c10-ai', '417', 'Artificial Intelligence (417)', [10], 'Computing & Skill',
    'AI project cycle, NLP, computer vision, data science, and ethical AI.',
    [{ id: 'c10-ai-ch1', title: 'AI Project Cycle & Ethics', topics: [{ id: 'c10-ai-cycle', title: 'Problem Scoping, Data Acquisition & Model Evaluation', summary: 'Precision, recall, F1 score, and fairness considerations.', keyTerms: ['Confusion Matrix', 'NLP', 'AI Ethics'] }] }],
  ),
  makeSubject('c10-hs', '064', 'Home Science', [10], 'Elective & Wellness',
    'Human growth, meal planning, food safety, family resource management, and apparel care.',
    [{ id: 'c10-hs-ch1', title: 'Meal Planning & Food Safety', topics: [{ id: 'c10-hs-meal', title: 'Balanced Diet & Hygiene Standards', summary: 'Designing nutritional plans across age groups.', keyTerms: ['Balanced Diet', 'Food Adulteration'] }] }],
  ),
  makeSubject('c10-fa', '049', 'Painting / Fine Arts', [10], 'Creative Arts',
    'Elements and principles of art, Indian sculpture, folk traditions, and composition practice.',
    [{ id: 'c10-fa-ch1', title: 'Elements of Art & Indian Heritage', topics: [{ id: 'c10-fa-elements', title: 'Line, Colour, Texture & Balance', summary: 'Core visual composition grammar for board theory.', keyTerms: ['Harmony', 'Perspective', 'Hue'] }] }],
  ),
  makeSubject('c10-mus', '034', 'Music (Vocal / Instrumental)', [10], 'Creative Arts',
    'Ragas Yaman, Bhupali, Khamaj, Teentaal, Ektaal, and musical terminology.',
    [{ id: 'c10-mus-ch1', title: 'Raga Fundamentals & Taal', topics: [{ id: 'c10-mus-yaman', title: 'Raga Yaman & Teentaal Structure', summary: 'Swaras, aroha-avaroha, and rhythmic cycle notation.', keyTerms: ['Raga Yaman', 'Teentaal', 'Matra'] }] }],
  ),
];

function buildStandardClassSubjects(level: number): SubjectDefinition[] {
  if (level === 12) return CLASS_12_SUBJECTS;
  if (level === 11) return CLASS_11_SUBJECTS;
  if (level === 10) return CLASS_10_SUBJECTS;

  if (level === 9) {
    return CLASS_10_SUBJECTS.map((s) => ({
      ...s,
      id: s.id.replace('c10-', 'c9-'),
      classLevels: [9],
      description: `CBSE Class 9 curriculum for ${s.name}.`,
      books: ncertBook(s.id.replace('c10-', 'c9-'), `NCERT Class 9 ${s.name}`, `Prescribed Class 9 textbook and learning guide for ${s.name}.`, `${s.chapters.length} Core Units`),
      chapters: s.chapters.map((ch, i) => ({
        ...ch,
        id: ch.id.replace('c10-', 'c9-'),
        subjectId: s.id.replace('c10-', 'c9-'),
        classLevel: 9,
        number: i + 1,
        topics: ch.topics.map((t) => ({
          ...t,
          id: t.id.replace('c10-', 'c9-'),
          chapterId: ch.id.replace('c10-', 'c9-'),
          subjectId: s.id.replace('c10-', 'c9-'),
          classLevel: 9,
          hasFlagshipContent: false,
        })),
      })),
    }));
  }

  if (level >= 6) {
    const base: Array<[string, string, SubjectDefinition['category'], string, string, string[]]> = [
      ['eng', 'English', 'Core Language', 'Reading comprehension, grammar, poetry, and structured writing.', 'Prose, Poetry & Grammar Foundations', ['Comprehension', 'Parts of Speech', 'Paragraph Writing']],
      ['hin', 'Hindi', 'Core Language', 'Vasant literature, Bal Ram Katha / Mahabharat / Bharat ki Khoj, and grammar.', 'साहित्य पाठ, व्याकरण एवं रचना', ['शब्द भंडार', 'संज्ञा-सर्वनाम', 'पत्र लेखन']],
      ['sans', 'Sanskrit (Third Language)', 'Core Language', 'Ruchira text, elementary verb conjugations, declensions, and vocabulary.', 'Introductory Sanskrit Grammar & Stories', ['Dhatu Roop', 'Shabd Roop', 'Subhashitani']],
      ['math', 'Mathematics', 'Mathematics', 'Number systems, integers, fractions, algebra, geometry, mensuration, and data handling.', 'Number Systems, Algebra & Geometry', ['Integers', 'Linear Equations', 'Mensuration']],
      ['sci', 'Science', 'Science', 'Components of food, materials, light, electricity, magnets, cells, and natural resources.', 'Matter, Living World & Physical Phenomena', ['Observation', 'Energy', 'Ecosystems']],
      ['sst', 'Social Science', 'Humanities', 'Our Pasts (History), The Earth Our Habitat (Geography), and Social & Political Life.', 'History, Geography & Civics', ['Timeline', 'Maps', 'Governance']],
      ['cs', 'Computer Science & Coding', 'Computing & Skill', 'Computational thinking, flowcharts, Python/Scratch basics, and digital citizenship.', 'Algorithms, Logic & Safe Internet', ['Flowchart', 'Variables', 'Cyber Safety']],
      ['art', 'Art Education', 'Creative Arts', 'Drawing, visual composition, craft traditions, and cultural aesthetics.', 'Visual Expression & Craft Traditions', ['Colour Wheel', 'Composition', 'Sketching']],
      ['pe', 'Physical Education & Well-being', 'Elective & Wellness', 'Fitness, sportsmanship, yoga, posture, and foundational health awareness.', 'Physical Fitness, Yoga & Team Sports', ['Warm-up', 'Flexibility', 'Teamwork']],
    ];
    return base.map(([key, name, cat, desc, chTitle, terms]) =>
      makeSubject(
        `c${level}-${key}`,
        `MID-${key.toUpperCase()}`,
        name,
        [level],
        cat,
        `CBSE Class ${level} ${name}: ${desc}`,
        [
          {
            id: `c${level}-${key}-ch1`,
            title: chTitle,
            topics: [
              {
                id: `c${level}-${key}-t1`,
                title: `${name} — Unit 1 Core Concepts`,
                summary: `Foundational Class ${level} syllabus concepts for ${name} aligned to NCERT textbooks.`,
                keyTerms: terms,
              },
            ],
          },
        ],
      ),
    );
  }

  // Primary Classes 1–5
  const primary: Array<[string, string, SubjectDefinition['category'], string, string[]]> = [
    ['eng', 'English', 'Core Language', 'Reading fluency, phonics, vocabulary, stories, and guided writing.', ['Phonics', 'Vocabulary', 'Storytelling']],
    ['hin', 'Hindi', 'Core Language', 'Rimjhim / Veena reading, matras, poems, and simple comprehension.', ['मात्रा ज्ञान', 'कविता', 'वाक्य रचना']],
    ['math', 'Mathematics', 'Mathematics', 'Number sense, place value, arithmetic operations, shapes, patterns, and measurement.', ['Place Value', 'Operations', 'Geometry Shapes']],
    ['evs', 'Environmental Studies (EVS)', 'Science', 'Family, water, food, shelter, plants, animals, travel, and caring for our environment.', ['Nature', 'Health', 'Community']],
    ['art', 'Art & Craft', 'Creative Arts', 'Guided sketching, colours, clay modelling, and creative expression.', ['Colours', 'Shapes', 'Craft']],
    ['pe', 'Physical Education', 'Elective & Wellness', 'Play-based motor skills, posture, yoga stretches, and healthy habits.', ['Balance', 'Posture', 'Team Play']],
    ['comp', 'Computer Fundamentals', 'Computing & Skill', 'Understanding computers, keyboard/mouse skills, paint tools, and safe digital habits.', ['Hardware', 'Keyboard', 'Digital Safety']],
  ];
  return primary.map(([key, name, cat, desc, terms]) =>
    makeSubject(
      `c${level}-${key}`,
      `PRI-${key.toUpperCase()}`,
      name,
      [level],
      cat,
      `CBSE Class ${level} ${name}: ${desc}`,
      [
        {
          id: `c${level}-${key}-ch1`,
          title: `Foundations of ${name}`,
          topics: [
            {
              id: `c${level}-${key}-t1`,
              title: `${name} — Core Learning Module`,
              summary: `Age-appropriate CBSE/NCERT Class ${level} concepts for ${name}.`,
              keyTerms: terms,
            },
          ],
        },
      ],
    ),
  );
}

const CACHE: Record<number, SubjectDefinition[]> = {};

export function getSubjectsForClass(classLevel: number): SubjectDefinition[] {
  const safe = Math.max(1, Math.min(12, classLevel));
  if (!CACHE[safe]) {
    CACHE[safe] = buildStandardClassSubjects(safe);
  }
  return CACHE[safe];
}

export function getAllSubjects(): SubjectDefinition[] {
  const all: SubjectDefinition[] = [];
  for (let c = 1; c <= 12; c++) {
    all.push(...getSubjectsForClass(c));
  }
  return all;
}

export function findSubjectById(subjectId?: string): SubjectDefinition | undefined {
  if (!subjectId) return undefined;
  return getAllSubjects().find((s) => s.id === subjectId);
}

export function findTopicLocation(topicId?: string) {
  if (!topicId) return undefined;
  for (let c = 1; c <= 12; c++) {
    for (const subj of getSubjectsForClass(c)) {
      for (const ch of subj.chapters) {
        for (const topic of ch.topics) {
          if (topic.id === topicId) {
            return { classLevel: c, subject: subj, chapter: ch, topic };
          }
        }
      }
    }
  }
  return undefined;
}

export const STREAM_PRESETS: Record<
  Exclude<StreamType, 'none' | 'custom'>,
  { label: string; description: string; subjectCodes12: string[]; subjectIds12: string[] }
> = {
  science: {
    label: 'Science (PCM / PCB)',
    description: 'Physics, Chemistry, Mathematics or Biology, English Core, and Computer Science / Physical Education.',
    subjectCodes12: ['301', '042', '043', '041', '083'],
    subjectIds12: ['c12-eng-core', 'c12-phy', 'c12-chem', 'c12-math', 'c12-cs'],
  },
  commerce: {
    label: 'Commerce',
    description: 'Accountancy, Business Studies, Economics, English Core, and Applied Mathematics / Informatics Practices.',
    subjectCodes12: ['301', '055', '054', '030', '241'],
    subjectIds12: ['c12-eng-core', 'c12-acc', 'c12-bst', 'c12-eco', 'c12-app-math'],
  },
  humanities: {
    label: 'Humanities & Arts',
    description: 'Political Science, History, Economics or Geography, Psychology, Sociology, Legal Studies, Fine Arts & electives.',
    subjectCodes12: ['301', '028', '027', '037', '074'],
    subjectIds12: ['c12-eng-core', 'c12-polsci', 'c12-hist', 'c12-psych', 'c12-legal'],
  },
};

export function getClassStageLabel(level: number): string {
  if (level <= 2) return 'Foundational Stage';
  if (level <= 5) return 'Preparatory Stage';
  if (level <= 8) return 'Middle Stage';
  if (level <= 10) return 'Secondary Stage';
  return 'Senior Secondary Stage';
}
