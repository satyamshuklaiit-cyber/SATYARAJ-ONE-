import { QuestionItem } from '@/types/platform';

export const VERIFIED_QUESTION_BANK: QuestionItem[] = [
  // Class 12 Physics — Electric Charges and Fields (12 unique questions)
  {
    id: 'q-phy-01', classLevel: 12, subjectId: 'c12-phy', chapterId: 'c12-phy-ch1', topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'easy', examTag: 'CBSE PYQ', language: 'en', status: 'verified',
    prompt: 'Two identical small conducting spheres carry charges +6 μC and −2 μC. They are touched together and returned to their original separation r. What is the ratio of the new force magnitude to the original force magnitude?',
    options: ['1 : 3', '3 : 1', '1 : 2', '2 : 3'],
    correctIndex: 0,
    explanation: 'Initially |q₁q₂| = |6 × (−2)| = 12 μC². Upon contact, total charge +4 μC splits equally into +2 μC each, so |q₁′q₂′| = 4 μC². Ratio = 4/12 = 1 : 3.',
  },
  {
    id: 'q-phy-02', classLevel: 12, subjectId: 'c12-phy', chapterId: 'c12-phy-ch1', topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'medium', examTag: 'CBSE Board', language: 'en', status: 'verified',
    prompt: 'A point charge +q sits exactly at one corner of a cube of side a. What is the electric flux passing through the single cube?',
    options: ['q / ε₀', 'q / (6ε₀)', 'q / (8ε₀)', 'q / (4ε₀)'],
    correctIndex: 2,
    explanation: 'Eight identical cubes are required to enclose a vertex charge symmetrically. By Gauss’s theorem, each cube receives exactly q / (8ε₀) flux.',
  },
  {
    id: 'q-phy-03', classLevel: 12, subjectId: 'c12-phy', chapterId: 'c12-phy-ch1', topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'easy', examTag: 'NCERT Exemplar', language: 'en', status: 'verified',
    prompt: 'At equal large distances r from a short electric dipole (r ≫ a), the ratio of electric field intensity on the axial line to that on the equatorial line is:',
    options: ['1 : 2', '2 : 1', '1 : 1', '4 : 1'],
    correctIndex: 1,
    explanation: 'E_axial = 2kp/r³ while E_equatorial = kp/r³, giving a magnitude ratio of exactly 2 : 1.',
  },
  {
    id: 'q-phy-04', classLevel: 12, subjectId: 'c12-phy', chapterId: 'c12-phy-ch1', topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'medium', examTag: 'JEE Main', language: 'en', status: 'verified',
    prompt: 'What is the SI unit of electric flux?',
    options: ['N·C⁻¹·m⁻²', 'N·m²·C⁻¹', 'C·m', 'V·m⁻¹'],
    correctIndex: 1,
    explanation: 'Flux Φ = E·A has units (N/C) × m² = N·m²·C⁻¹, which is also equivalent to V·m.',
  },
  {
    id: 'q-phy-05', classLevel: 12, subjectId: 'c12-phy', chapterId: 'c12-phy-ch1', topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'medium', examTag: 'CBSE PYQ', language: 'en', status: 'verified',
    prompt: 'An electric dipole is placed in a uniform electric field with its dipole moment p oriented parallel to E (θ = 0°). Which statement holds true?',
    options: ['Net force ≠ 0 and Torque = 0', 'Net force = 0 and Torque is maximum', 'Net force = 0 and Torque = 0 (stable equilibrium)', 'Net force = 0 and Potential energy is maximum'],
    correctIndex: 2,
    explanation: 'In a uniform field net force is always zero. At θ = 0°, τ = pE sin 0° = 0 and U = −pE is minimum, indicating stable equilibrium.',
  },
  {
    id: 'q-phy-06', classLevel: 12, subjectId: 'c12-phy', chapterId: 'c12-phy-ch1', topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'hard', examTag: 'NEET PYQ', language: 'en', status: 'verified',
    prompt: 'A flat square surface of side 0.1 m lies in a uniform electric field of 200 N/C such that the plane of the square makes an angle of 30° with the field. What is the electric flux through it?',
    options: ['1.73 N·m²/C', '1.00 N·m²/C', '2.00 N·m²/C', '0.50 N·m²/C'],
    correctIndex: 1,
    explanation: 'The angle between E and the area normal is θ = 90° − 30° = 60°. Φ = E·A·cos 60° = 200 × 0.01 × 0.5 = 1.00 N·m²/C.',
  },
  {
    id: 'q-phy-07', classLevel: 12, subjectId: 'c12-phy', chapterId: 'c12-phy-ch1', topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'easy', examTag: 'CBSE Board', language: 'en', status: 'verified',
    prompt: 'Which physical law proves that two electric field lines can never cross each other?',
    options: ['Uniqueness of net electrostatic force direction at a point', 'Quantization of charge', 'Conservation of mass', 'Inverse cube dependence'],
    correctIndex: 0,
    explanation: 'An intersection would produce two different tangent vectors simultaneously, implying two impossible directions for the net force on a single test charge.',
  },
  {
    id: 'q-phy-08', classLevel: 12, subjectId: 'c12-phy', chapterId: 'c12-phy-ch1', topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'medium', examTag: 'CBSE PYQ', language: 'en', status: 'verified',
    prompt: 'How does the electric field due to an infinitely large thin uniformly charged non-conducting sheet depend on distance r from the sheet?',
    options: ['Proportional to 1/r²', 'Proportional to 1/r', 'Independent of r', 'Proportional to r'],
    correctIndex: 2,
    explanation: 'By Gauss’s theorem, E = σ / (2ε₀), which is uniform and independent of perpendicular distance r.',
  },
  {
    id: 'q-phy-09', classLevel: 12, subjectId: 'c12-phy', chapterId: 'c12-phy-ch1', topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'easy', examTag: 'CBSE Board', language: 'en', status: 'verified',
    prompt: 'How many excess electrons correspond to a net charge of −1.6 μC?',
    options: ['10¹²', '10¹³', '10¹⁴', '10¹⁶'],
    correctIndex: 1,
    explanation: 'n = q / e = (1.6 × 10⁻⁶) / (1.6 × 10⁻¹⁹) = 10¹³ electrons.',
  },
  {
    id: 'q-phy-10', classLevel: 12, subjectId: 'c12-phy', chapterId: 'c12-phy-ch1', topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'medium', examTag: 'JEE Main', language: 'en', status: 'verified',
    prompt: 'If the radius of a Gaussian sphere enclosing a single isolated point charge is doubled, the net electric flux through the sphere:',
    options: ['Becomes one-fourth', 'Doubles', 'Halves', 'Remains unchanged'],
    correctIndex: 3,
    explanation: 'By Gauss’s law, Φ = q_enc / ε₀ depends solely on the enclosed charge and not on the radius or shape of the closed surface.',
  },
  {
    id: 'q-phy-11', classLevel: 12, subjectId: 'c12-phy', chapterId: 'c12-phy-ch1', topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'medium', examTag: 'NEET PYQ', language: 'en', status: 'verified',
    prompt: 'Inside a hollow uniformly charged spherical conducting shell of radius R, the electrostatic field intensity E is:',
    options: ['σ / ε₀', 'Q / (4πε₀R²)', 'Zero everywhere inside', 'Inversely proportional to r'],
    correctIndex: 2,
    explanation: 'A concentric Gaussian sphere inside the shell (r < R) encloses zero charge, so E = 0 identically.',
  },
  {
    id: 'q-phy-12', classLevel: 12, subjectId: 'c12-phy', chapterId: 'c12-phy-ch1', topicId: 'c12-phy-coulomb-gauss',
    difficulty: 'hard', examTag: 'CBSE Exemplar', language: 'en', status: 'verified',
    prompt: 'Two point charges +q and +4q are separated by distance d. Where between them is the net electric field zero?',
    options: ['d/3 from +q', 'd/2 from +q', '2d/3 from +q', 'd/4 from +q'],
    correctIndex: 0,
    explanation: 'Setting kq/x² = k(4q)/(d−x)² gives 1/x = 2/(d−x) → d−x = 2x → x = d/3 from +q.',
  },

  // Class 12 Applied Mathematics (12 unique questions)
  {
    id: 'q-am-01', classLevel: 12, subjectId: 'c12-app-math', chapterId: 'c12-am-ch1', topicId: 'c12-am-modular',
    difficulty: 'easy', examTag: 'CBSE Applied Math', language: 'en', status: 'verified',
    prompt: 'Find the least non-negative residue of (19 × 23) modulo 5.',
    options: ['1', '2', '3', '4'],
    correctIndex: 1,
    explanation: '19 ≡ 4 (mod 5) and 23 ≡ 3 (mod 5). Product ≡ 12 ≡ 2 (mod 5).',
  },
  {
    id: 'q-am-02', classLevel: 12, subjectId: 'c12-app-math', chapterId: 'c12-am-ch1', topicId: 'c12-am-modular',
    difficulty: 'easy', examTag: 'CUET UG', language: 'en', status: 'verified',
    prompt: 'What is the unit digit of 7²⁰²⁶?',
    options: ['1', '3', '7', '9'],
    correctIndex: 3,
    explanation: 'Powers of 7 repeat every 4 terms: (7, 9, 3, 1). Since 2026 ≡ 2 (mod 4), the last digit matches 7² = 49, which is 9.',
  },
  {
    id: 'q-am-03', classLevel: 12, subjectId: 'c12-app-math', chapterId: 'c12-am-ch1', topicId: 'c12-am-modular',
    difficulty: 'medium', examTag: 'CBSE Applied Math', language: 'en', status: 'verified',
    prompt: 'In what ratio must rice costing ₹36/kg be mixed with rice costing ₹48/kg so the mixture costs ₹40/kg?',
    options: ['1 : 2', '2 : 1', '3 : 1', '1 : 3'],
    correctIndex: 1,
    explanation: 'By alligation rule: (48 − 40) : (40 − 36) = 8 : 4 = 2 : 1.',
  },
  {
    id: 'q-am-04', classLevel: 12, subjectId: 'c12-app-math', chapterId: 'c12-am-ch1', topicId: 'c12-am-modular',
    difficulty: 'easy', examTag: 'CBSE Board', language: 'en', status: 'verified',
    prompt: 'A boat moves 20 km downstream in 2 hours and 12 km upstream in 2 hours. What is the speed of the stream?',
    options: ['2 km/h', '4 km/h', '6 km/h', '8 km/h'],
    correctIndex: 0,
    explanation: 'D = 10 km/h and U = 6 km/h. Stream speed v = (D − U)/2 = (10 − 6)/2 = 2 km/h.',
  },
  {
    id: 'q-am-05', classLevel: 12, subjectId: 'c12-app-math', chapterId: 'c12-am-ch1', topicId: 'c12-am-modular',
    difficulty: 'medium', examTag: 'CUET UG', language: 'en', status: 'verified',
    prompt: 'If current time is 8:00 AM, what time will it be after 52 hours?',
    options: ['12:00 PM', '12:00 AM', '4:00 PM', '10:00 AM'],
    correctIndex: 0,
    explanation: 'Using mod 24 to track AM/PM: 52 = 2(24) + 4, so 8:00 AM + 4 hours = 12:00 PM.',
  },
  {
    id: 'q-am-06', classLevel: 12, subjectId: 'c12-app-math', chapterId: 'c12-am-ch1', topicId: 'c12-am-modular',
    difficulty: 'medium', examTag: 'CBSE Applied Math', language: 'en', status: 'verified',
    prompt: 'Pipe A fills a tank in 6 hours and Pipe B fills it in 12 hours. Working together, how long do they take to fill the tank?',
    options: ['3 hours', '4 hours', '4.5 hours', '5 hours'],
    correctIndex: 1,
    explanation: 'Combined rate = 1/6 + 1/12 = 3/12 = 1/4 tank/hour. Total time = 4 hours.',
  },
  {
    id: 'q-am-07', classLevel: 12, subjectId: 'c12-app-math', chapterId: 'c12-am-ch1', topicId: 'c12-am-modular',
    difficulty: 'hard', examTag: 'CBSE Applied Math', language: 'en', status: 'verified',
    prompt: 'A vessel holds 40 L of pure milk. 4 L is withdrawn and replaced with water twice. How much pure milk remains?',
    options: ['32.0 L', '32.4 L', '33.6 L', '34.2 L'],
    correctIndex: 1,
    explanation: 'Remaining = 40 × (1 − 4/40)² = 40 × (0.9)² = 40 × 0.81 = 32.4 L.',
  },
  {
    id: 'q-am-08', classLevel: 12, subjectId: 'c12-app-math', chapterId: 'c12-am-ch1', topicId: 'c12-am-modular',
    difficulty: 'medium', examTag: 'CUET UG', language: 'en', status: 'verified',
    prompt: 'In a 100 m race, A beats B by 20 m and B beats C by 25 m. By how many metres does A beat C?',
    options: ['40 m', '45 m', '35 m', '50 m'],
    correctIndex: 0,
    explanation: 'v_A/v_B = 100/80 and v_B/v_C = 100/75. Thus v_A/v_C = (100/80)×(100/75) = 5/3 = 100/60, so A beats C by 40 m.',
  },
  {
    id: 'q-am-09', classLevel: 12, subjectId: 'c12-app-math', chapterId: 'c12-am-ch1', topicId: 'c12-am-modular',
    difficulty: 'easy', examTag: 'CBSE Board', language: 'en', status: 'verified',
    prompt: 'Express −17 (mod 6) as its least non-negative residue.',
    options: ['1', '3', '5', '4'],
    correctIndex: 0,
    explanation: 'The largest multiple of 6 less than or equal to −17 is −18. Thus −17 − (−18) = 1 (mod 6).',
  },
  {
    id: 'q-am-10', classLevel: 12, subjectId: 'c12-app-math', chapterId: 'c12-am-ch1', topicId: 'c12-am-modular',
    difficulty: 'medium', examTag: 'CBSE Board', language: 'en', status: 'verified',
    prompt: 'Solve the linear inequality −3x + 4 ≤ 13 over real numbers.',
    options: ['x ≤ −3', 'x ≥ −3', 'x ≥ 3', 'x ≤ 3'],
    correctIndex: 1,
    explanation: 'Subtract 4: −3x ≤ 9. Divide by −3 (flip inequality sign): x ≥ −3.',
  },
  {
    id: 'q-am-11', classLevel: 12, subjectId: 'c12-app-math', chapterId: 'c12-am-ch1', topicId: 'c12-am-modular',
    difficulty: 'hard', examTag: 'CBSE Applied Math', language: 'en', status: 'verified',
    prompt: 'For the congruence 6x ≡ 12 (mod 10), which reduced congruence holds accurately?',
    options: ['x ≡ 2 (mod 10)', 'x ≡ 2 (mod 5)', 'x ≡ 6 (mod 10)', 'x ≡ 1 (mod 5)'],
    correctIndex: 1,
    explanation: 'Since gcd(6, 10) = 2, cancel 6 from both sides and divide modulus 10 by 2, yielding x ≡ 2 (mod 5).',
  },
  {
    id: 'q-am-12', classLevel: 12, subjectId: 'c12-app-math', chapterId: 'c12-am-ch1', topicId: 'c12-am-modular',
    difficulty: 'medium', examTag: 'CUET UG', language: 'en', status: 'verified',
    prompt: 'Today is Thursday. What day of the week will it be after 100 days?',
    options: ['Friday', 'Saturday', 'Sunday', 'Monday'],
    correctIndex: 1,
    explanation: '100 = 7(14) + 2 ≡ 2 (mod 7). Two days after Thursday is Saturday.',
  },

  // Class 12 Physical Education (10 unique questions)
  {
    id: 'q-pe-01', classLevel: 12, subjectId: 'c12-pe', chapterId: 'c12-pe-ch1', topicId: 'c12-pe-tournaments',
    difficulty: 'easy', examTag: 'CBSE PE', language: 'en', status: 'verified',
    prompt: 'How many total matches are played in a single knock-out tournament with 19 participating teams?',
    options: ['18', '19', '20', '16'],
    correctIndex: 0,
    explanation: 'In every knock-out tournament, total matches equal N − 1 = 19 − 1 = 18 matches.',
  },
  {
    id: 'q-pe-02', classLevel: 12, subjectId: 'c12-pe', chapterId: 'c12-pe-ch1', topicId: 'c12-pe-tournaments',
    difficulty: 'easy', examTag: 'CBSE PE', language: 'en', status: 'verified',
    prompt: 'How many byes are allotted in a knock-out fixture of 13 teams?',
    options: ['2', '3', '4', '5'],
    correctIndex: 1,
    explanation: 'Next power of 2 ≥ 13 is 16. Byes = 16 − 13 = 3 byes.',
  },
  {
    id: 'q-pe-03', classLevel: 12, subjectId: 'c12-pe', chapterId: 'c12-pe-ch1', topicId: 'c12-pe-tournaments',
    difficulty: 'medium', examTag: 'CBSE PE PYQ', language: 'en', status: 'verified',
    prompt: 'When the number of byes B is odd in a knock-out tournament, how many byes go to the Lower Half?',
    options: ['(B − 1) / 2', '(B + 1) / 2', 'B / 2', '(N − 1) / 2'],
    correctIndex: 1,
    explanation: 'For odd byes, the Lower Half always receives the extra bye: (B + 1) / 2.',
  },
  {
    id: 'q-pe-04', classLevel: 12, subjectId: 'c12-pe', chapterId: 'c12-pe-ch1', topicId: 'c12-pe-tournaments',
    difficulty: 'easy', examTag: 'CBSE PE', language: 'en', status: 'verified',
    prompt: 'Which team always receives the very first bye in a standard knock-out bracket?',
    options: ['First team of Upper Half', 'Last team of Lower Half', 'First team of Lower Half', 'Last team of Upper Half'],
    correctIndex: 1,
    explanation: 'Standard bye placement order starts with the last team of the Lower Half.',
  },
  {
    id: 'q-pe-05', classLevel: 12, subjectId: 'c12-pe', chapterId: 'c12-pe-ch1', topicId: 'c12-pe-tournaments',
    difficulty: 'medium', examTag: 'CBSE PE', language: 'en', status: 'verified',
    prompt: 'Calculate total matches in a single league (round-robin) tournament of 8 teams.',
    options: ['24', '28', '56', '32'],
    correctIndex: 1,
    explanation: 'Single league matches = N(N − 1)/2 = 8 × 7 / 2 = 28 matches.',
  },
  {
    id: 'q-pe-06', classLevel: 12, subjectId: 'c12-pe', chapterId: 'c12-pe-ch1', topicId: 'c12-pe-tournaments',
    difficulty: 'easy', examTag: 'CBSE Board', language: 'en', status: 'verified',
    prompt: 'Which sports management function involves monitoring actual event progress against planned targets?',
    options: ['Planning', 'Organizing', 'Staffing', 'Controlling'],
    correctIndex: 3,
    explanation: 'Controlling compares actual progress against standards and executes corrective actions.',
  },
  {
    id: 'q-pe-07', classLevel: 12, subjectId: 'c12-pe', chapterId: 'c12-pe-ch1', topicId: 'c12-pe-tournaments',
    difficulty: 'easy', examTag: 'CBSE Board', language: 'en', status: 'verified',
    prompt: 'Competitions conducted strictly within the walls of a single school are termed:',
    options: ['Extramural', 'Intramural', 'Seeding', 'Regional'],
    correctIndex: 1,
    explanation: 'Intramural literally means within the walls, encouraging mass participation among students of one institution.',
  },
  {
    id: 'q-pe-08', classLevel: 12, subjectId: 'c12-pe', chapterId: 'c12-pe-ch1', topicId: 'c12-pe-tournaments',
    difficulty: 'medium', examTag: 'CUET PE', language: 'en', status: 'verified',
    prompt: 'Under the British Method, a team winning 3 matches and drawing 2 out of 5 matches earns what percentage?',
    options: ['70%', '80%', '60%', '75%'],
    correctIndex: 1,
    explanation: 'Points = 3(2) + 2(1) = 8; Max possible = 5 × 2 = 10. Percentage = (8/10)×100 = 80%.',
  },
  {
    id: 'q-pe-09', classLevel: 12, subjectId: 'c12-pe', chapterId: 'c12-pe-ch1', topicId: 'c12-pe-tournaments',
    difficulty: 'medium', examTag: 'CBSE PE', language: 'en', status: 'verified',
    prompt: 'In the Cyclic League Method for 7 teams (odd N), how many total rounds are scheduled?',
    options: ['6', '7', '8', '5'],
    correctIndex: 1,
    explanation: 'For odd N, adding a dummy Bye results in N = 7 rounds so each team receives one rest round.',
  },
  {
    id: 'q-pe-10', classLevel: 12, subjectId: 'c12-pe', chapterId: 'c12-pe-ch1', topicId: 'c12-pe-tournaments',
    difficulty: 'easy', examTag: 'CBSE PE', language: 'en', status: 'verified',
    prompt: 'Which committee is responsible for confirming field dimensions and rulebooks prior to a tournament?',
    options: ['Publicity Committee', 'Technical Committee', 'Reception Committee', 'Refreshment Committee'],
    correctIndex: 1,
    explanation: 'The Technical Committee verifies field specifications, equipment standards, and certified officiating rules.',
  },

  // Chemistry, Maths, Accountancy, Pol Sci, CS, Legal Studies, Class 10 Maths & Science (26 unique questions)
  {
    id: 'q-chem-01', classLevel: 12, subjectId: 'c12-chem', chapterId: 'c12-chem-ch1', topicId: 'c12-chem-colligative',
    difficulty: 'easy', examTag: 'CBSE Chemistry', language: 'en', status: 'verified',
    prompt: 'Which concentration term is strictly independent of temperature changes?',
    options: ['Molarity', 'Normality', 'Molality', 'Percentage w/v'],
    correctIndex: 2,
    explanation: 'Molality depends purely on mass of solvent (kg) and moles of solute, both invariant with temperature.',
  },
  {
    id: 'q-chem-02', classLevel: 12, subjectId: 'c12-chem', chapterId: 'c12-chem-ch1', topicId: 'c12-chem-colligative',
    difficulty: 'medium', examTag: 'NEET PYQ', language: 'en', status: 'verified',
    prompt: 'What is the ideal van’t Hoff factor (i) for completely dissociated aqueous CaCl₂?',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    explanation: 'CaCl₂ dissociates into 1 Ca²⁺ and 2 Cl⁻ ions, yielding 3 particles per formula unit (i = 3).',
  },
  {
    id: 'q-chem-03', classLevel: 12, subjectId: 'c12-chem', chapterId: 'c12-chem-ch1', topicId: 'c12-chem-colligative',
    difficulty: 'medium', examTag: 'JEE Main', language: 'en', status: 'verified',
    prompt: 'Which pair of liquids forms a minimum-boiling azeotrope showing positive deviation from Raoult’s law?',
    options: ['Chloroform + Acetone', 'HNO₃ + Water', 'Ethanol + Water', 'HCl + Water'],
    correctIndex: 2,
    explanation: 'Ethanol and water disrupt each other’s hydrogen bonding, producing positive deviation and a minimum-boiling azeotrope.',
  },
  {
    id: 'q-math-01', classLevel: 12, subjectId: 'c12-math', chapterId: 'c12-math-ch1', topicId: 'c12-math-relations-functions',
    difficulty: 'easy', examTag: 'CBSE Maths', language: 'en', status: 'verified',
    prompt: 'A relation R on set A is called an equivalence relation if and only if it is:',
    options: ['Reflexive and symmetric only', 'Symmetric and transitive only', 'Reflexive, symmetric, and transitive', 'Injective and surjective'],
    correctIndex: 2,
    explanation: 'Equivalence relations satisfy reflexivity, symmetry, and transitivity simultaneously, partitioning A into equivalence classes.',
  },
  {
    id: 'q-math-02', classLevel: 12, subjectId: 'c12-math', chapterId: 'c12-math-ch1', topicId: 'c12-math-relations-functions',
    difficulty: 'medium', examTag: 'CBSE Board', language: 'en', status: 'verified',
    prompt: 'If set A has 3 elements and set B has 3 elements, how many bijective functions exist from A to B?',
    options: ['3', '6', '9', '27'],
    correctIndex: 1,
    explanation: 'Bijections between two sets of equal size n equal n! = 3! = 6.',
  },
  {
    id: 'q-math-03', classLevel: 12, subjectId: 'c12-math', chapterId: 'c12-math-ch3', topicId: 'c12-math-matrices',
    difficulty: 'easy', examTag: 'CBSE Maths', language: 'en', status: 'verified',
    prompt: 'A square matrix A is skew-symmetric if and only if:',
    options: ['Aᵀ = A', 'Aᵀ = −A', '|A| = 1', 'A² = I'],
    correctIndex: 1,
    explanation: 'Skew-symmetry requires Aᵀ = −A, forcing all principal diagonal entries to equal zero.',
  },
  {
    id: 'q-math-04', classLevel: 12, subjectId: 'c12-math', chapterId: 'c12-math-ch13', topicId: 'c12-math-bayes',
    difficulty: 'medium', examTag: 'CBSE Board', language: 'en', status: 'verified',
    prompt: 'If two events A and B are independent with P(A) = 0.4 and P(B) = 0.5, what is P(A ∩ B)?',
    options: ['0.90', '0.20', '0.10', '0.45'],
    correctIndex: 1,
    explanation: 'For independent events, P(A ∩ B) = P(A) × P(B) = 0.4 × 0.5 = 0.20.',
  },
  {
    id: 'q-acc-01', classLevel: 12, subjectId: 'c12-acc', chapterId: 'c12-acc-ch1', topicId: 'c12-acc-partnership',
    difficulty: 'easy', examTag: 'CBSE Accountancy', language: 'en', status: 'verified',
    prompt: 'In the absence of a Partnership Deed, what rate of interest is allowed on a partner’s loan to the firm?',
    options: ['Zero', '6% per annum', '10% per annum', '12% per annum'],
    correctIndex: 1,
    explanation: 'Under the Indian Partnership Act, 1932, interest on partner’s loan is payable at 6% p.a. even in the absence of profit.',
  },
  {
    id: 'q-acc-02', classLevel: 12, subjectId: 'c12-acc', chapterId: 'c12-acc-ch1', topicId: 'c12-acc-partnership',
    difficulty: 'medium', examTag: 'CUET Accountancy', language: 'en', status: 'verified',
    prompt: 'Under the Fixed Capital method, where is interest on capital credited?',
    options: ['Partner’s Capital Account', 'Partner’s Current Account', 'Realisation Account', 'Profit & Loss Account'],
    correctIndex: 1,
    explanation: 'Capital accounts stay unchanged except for permanent additions/withdrawals; routine adjustments go to the Current Account.',
  },
  {
    id: 'q-acc-03', classLevel: 12, subjectId: 'c12-acc', chapterId: 'c12-acc-ch1', topicId: 'c12-acc-partnership',
    difficulty: 'medium', examTag: 'CBSE Board', language: 'en', status: 'verified',
    prompt: 'When a partner withdraws a fixed sum at the beginning of every month, the average period for interest on drawings is:',
    options: ['5.5 months', '6.0 months', '6.5 months', '7.5 months'],
    correctIndex: 2,
    explanation: 'Average period = (12 + 1) / 2 = 6.5 months.',
  },
  {
    id: 'q-pol-01', classLevel: 12, subjectId: 'c12-polsci', chapterId: 'c12-pol-ch1', topicId: 'c12-pol-bipolarity',
    difficulty: 'easy', examTag: 'CBSE Pol Science', language: 'en', status: 'verified',
    prompt: 'Which Soviet leader introduced the twin reforms of Glasnost and Perestroika in the mid-1980s?',
    options: ['Nikita Khrushchev', 'Leonid Brezhnev', 'Mikhail Gorbachev', 'Boris Yeltsin'],
    correctIndex: 2,
    explanation: 'Mikhail Gorbachev launched Glasnost (openness) and Perestroika (restructuring) beginning in 1985.',
  },
  {
    id: 'q-pol-02', classLevel: 12, subjectId: 'c12-polsci', chapterId: 'c12-pol-ch1', topicId: 'c12-pol-bipolarity',
    difficulty: 'medium', examTag: 'CUET UG', language: 'en', status: 'verified',
    prompt: 'The economic transition model imposed across post-Soviet republics in the 1990s was known as:',
    options: ['Marshall Plan', 'Shock Therapy', 'New Economic Policy', 'Bretton Woods Accord'],
    correctIndex: 1,
    explanation: 'Shock Therapy demanded rapid privatization, deregulation, and shift from state socialism to market capitalism.',
  },
  {
    id: 'q-pol-03', classLevel: 12, subjectId: 'c12-polsci', chapterId: 'c12-pol-ch1', topicId: 'c12-pol-bipolarity',
    difficulty: 'easy', examTag: 'CBSE Board', language: 'en', status: 'verified',
    prompt: 'In which year did the Berlin Wall fall, symbolizing the collapse of the Cold War divide?',
    options: ['1987', '1989', '1991', '1993'],
    correctIndex: 1,
    explanation: 'The Berlin Wall fell in November 1989; formal Soviet dissolution followed in December 1991.',
  },
  {
    id: 'q-cs-01', classLevel: 12, subjectId: 'c12-cs', chapterId: 'c12-cs-ch1', topicId: 'c12-cs-files-stack',
    difficulty: 'easy', examTag: 'CBSE CS (083)', language: 'en', status: 'verified',
    prompt: 'A Stack data structure operates strictly under which principle?',
    options: ['FIFO', 'LIFO', 'Priority Tree', 'Circular Hash'],
    correctIndex: 1,
    explanation: 'Stacks enforce Last-In, First-Out (LIFO) insertion and deletion from a single end called TOP.',
  },
  {
    id: 'q-cs-02', classLevel: 12, subjectId: 'c12-cs', chapterId: 'c12-cs-ch2', topicId: 'c12-cs-sql',
    difficulty: 'medium', examTag: 'CBSE CS (083)', language: 'en', status: 'verified',
    prompt: 'Which SQL clause filters aggregated groups returned by GROUP BY?',
    options: ['WHERE', 'ORDER BY', 'HAVING', 'DISTINCT'],
    correctIndex: 2,
    explanation: 'WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY.',
  },
  {
    id: 'q-leg-01', classLevel: 12, subjectId: 'c12-legal', chapterId: 'c12-leg-ch1', topicId: 'c12-leg-judiciary',
    difficulty: 'medium', examTag: 'CLAT / CBSE Legal', language: 'en', status: 'verified',
    prompt: 'Under which Article of the Indian Constitution can a citizen directly move the Supreme Court for enforcement of Fundamental Rights?',
    options: ['Article 14', 'Article 32', 'Article 124', 'Article 226'],
    correctIndex: 1,
    explanation: 'Article 32 guarantees the right to constitutional remedies directly before the Supreme Court; Article 226 applies to High Courts.',
  },
  {
    id: 'q-leg-02', classLevel: 12, subjectId: 'c12-legal', chapterId: 'c12-leg-ch3', topicId: 'c12-leg-adr',
    difficulty: 'easy', examTag: 'CBSE Legal Studies', language: 'en', status: 'verified',
    prompt: 'Which Alternative Dispute Resolution forum settles pre-litigation matters amicably without court fees?',
    options: ['Lok Adalat', 'Sessions Court', 'Constitutional Bench', 'Tax Tribunal'],
    correctIndex: 0,
    explanation: 'Lok Adalats provide fast, free, conciliatory justice with binding awards deemed equivalent to civil court decrees.',
  },
  {
    id: 'q-eco-01', classLevel: 12, subjectId: 'c12-eco', chapterId: 'c12-eco-ch3', topicId: 'c12-eco-multiplier',
    difficulty: 'easy', examTag: 'CBSE Economics', language: 'en', status: 'verified',
    prompt: 'If Marginal Propensity to Consume (MPC) is 0.75, what is the value of the investment multiplier K?',
    options: ['2', '3', '4', '5'],
    correctIndex: 2,
    explanation: 'K = 1 / (1 − MPC) = 1 / (1 − 0.75) = 1 / 0.25 = 4.',
  },
  {
    id: 'q-eco-02', classLevel: 12, subjectId: 'c12-eco', chapterId: 'c12-eco-ch6', topicId: 'c12-eco-lpg',
    difficulty: 'easy', examTag: 'CUET Economics', language: 'en', status: 'verified',
    prompt: 'India launched the landmark New Economic Policy (LPG reforms) in which year?',
    options: ['1985', '1991', '1995', '2001'],
    correctIndex: 1,
    explanation: 'Balance of payments pressures led to the 1991 Liberalization, Privatization, and Globalization reforms.',
  },
  {
    id: 'q-bst-01', classLevel: 12, subjectId: 'c12-bst', chapterId: 'c12-bst-ch1', topicId: 'c12-bst-fayol-taylor',
    difficulty: 'easy', examTag: 'CBSE BST', language: 'en', status: 'verified',
    prompt: 'Which principle of Fayol mandates that each employee should receive orders from only one superior?',
    options: ['Unity of Direction', 'Unity of Command', 'Esprit de Corps', 'Scalar Chain'],
    correctIndex: 1,
    explanation: 'Unity of Command avoids dual subordination and conflicting instructions from multiple managers.',
  },
  {
    id: 'q-psy-01', classLevel: 12, subjectId: 'c12-psych', chapterId: 'c12-psy-ch1', topicId: 'c12-psy-intelligence',
    difficulty: 'medium', examTag: 'CBSE Psychology', language: 'en', status: 'verified',
    prompt: 'Who proposed the Theory of Multiple Intelligences identifying eight independent domains?',
    options: ['Howard Gardner', 'Robert Sternberg', 'Alfred Binet', 'Charles Spearman'],
    correctIndex: 0,
    explanation: 'Howard Gardner proposed Multiple Intelligences; Sternberg formulated the Triarchic Theory.',
  },
  {
    id: 'q-ip-01', classLevel: 12, subjectId: 'c12-ip', chapterId: 'c12-ip-ch1', topicId: 'c12-ip-pandas',
    difficulty: 'easy', examTag: 'CBSE IP (065)', language: 'en', status: 'verified',
    prompt: 'In Python Pandas, which accessor selects rows and columns strictly by integer positions?',
    options: ['loc', 'iloc', 'ix', 'head'],
    correctIndex: 1,
    explanation: 'iloc performs integer-location based indexing, whereas loc uses explicit row/column labels.',
  },
  {
    id: 'q-bio-01', classLevel: 12, subjectId: 'c12-bio', chapterId: 'c12-bio-ch9', topicId: 'c12-bio-pcr',
    difficulty: 'easy', examTag: 'NEET Biology', language: 'en', status: 'verified',
    prompt: 'Which thermostable DNA polymerase is used during Polymerase Chain Reaction (PCR)?',
    options: ['RNA Polymerase II', 'DNA Ligase', 'Taq Polymerase', 'Reverse Transcriptase'],
    correctIndex: 2,
    explanation: 'Taq polymerase isolated from Thermus aquaticus withstands high denaturation temperatures near 94°C.',
  },
  {
    id: 'q-c10-math-01', classLevel: 10, subjectId: 'c10-math', chapterId: 'c10-math-ch4', topicId: 'c10-math-quad',
    difficulty: 'easy', examTag: 'CBSE Class 10', language: 'en', status: 'verified',
    prompt: 'For quadratic equation ax² + bx + c = 0 (a ≠ 0), when do two equal real roots exist?',
    options: ['b² − 4ac > 0', 'b² − 4ac = 0', 'b² − 4ac < 0', 'b = 0'],
    correctIndex: 1,
    explanation: 'Zero discriminant (D = b² − 4ac = 0) yields coincident real roots x = −b/(2a).',
  },
  {
    id: 'q-c10-sci-01', classLevel: 10, subjectId: 'c10-sci', chapterId: 'c10-sci-ch1', topicId: 'c10-sci-chem-eq',
    difficulty: 'easy', examTag: 'CBSE Class 10', language: 'en', status: 'verified',
    prompt: 'Which chemical law requires us to balance every chemical equation?',
    options: ['Law of Definite Proportions', 'Law of Conservation of Mass', 'Avogadro’s Law', 'Boyle’s Law'],
    correctIndex: 1,
    explanation: 'Matter can neither be created nor destroyed in a chemical reaction, so atom counts must match on both sides.',
  },
  {
    id: 'q-c10-sci-02', classLevel: 10, subjectId: 'c10-sci', chapterId: 'c10-sci-ch1', topicId: 'c10-sci-chem-eq',
    difficulty: 'medium', examTag: 'CBSE Class 10', language: 'en', status: 'verified',
    prompt: 'In the reaction CuO + H₂ → Cu + H₂O, which substance is getting reduced?',
    options: ['H₂', 'CuO', 'H₂O', 'Cu'],
    correctIndex: 1,
    explanation: 'CuO loses oxygen to form Cu, so CuO is reduced (and acts as the oxidizing agent).',
  },
];

export function selectQuestionsForTest(params: {
  classLevel?: number;
  subjectId?: string;
  topicId?: string;
  desiredCount: number;
  extraQuestions?: QuestionItem[];
}): { questions: QuestionItem[]; exactMatchCount: number } {
  const pool = [...VERIFIED_QUESTION_BANK, ...(params.extraQuestions || [])];
  const seen = new Set<string>();
  const unique = pool.filter((q) => {
    if (seen.has(q.id)) return false;
    seen.add(q.id);
    return true;
  });

  const topicMatch = params.topicId
    ? unique.filter((q) => q.topicId === params.topicId)
    : [];
  const subjectMatch = params.subjectId
    ? unique.filter((q) => q.subjectId === params.subjectId && !topicMatch.some((t) => t.id === q.id))
    : [];
  const classMatch = params.classLevel
    ? unique.filter(
        (q) =>
          q.classLevel === params.classLevel &&
          !topicMatch.some((t) => t.id === q.id) &&
          !subjectMatch.some((s) => s.id === q.id),
      )
    : [];
  const remaining = unique.filter(
    (q) =>
      !topicMatch.some((t) => t.id === q.id) &&
      !subjectMatch.some((s) => s.id === q.id) &&
      !classMatch.some((c) => c.id === q.id),
  );

  // Never duplicate questions — pull strictly unique verified questions only
  const ordered = [...topicMatch, ...subjectMatch, ...classMatch, ...remaining];
  const exactMatchCount = params.topicId
    ? topicMatch.length
    : params.subjectId
      ? topicMatch.length + subjectMatch.length
      : params.classLevel
        ? topicMatch.length + subjectMatch.length + classMatch.length
        : unique.length;

  return {
    questions: ordered.slice(0, Math.min(params.desiredCount, ordered.length)),
    exactMatchCount,
  };
}
