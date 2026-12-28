import {
  MindMapData,
  StoredTopicContent,
  StudyLanguage,
  countMeaningfulWords,
  countMindMapWords,
} from '@/types/platform';

interface FlagshipRaw {
  topicId: string;
  subjectId: string;
  chapterId: string;
  classLevel: number;
  detailedMarkdown: string;
  revisionMarkdown: string;
  mindMapData: MindMapData;
}

const PHY_DETAILED = `## 1. Nature and Fundamental Properties of Electric Charge

Electric charge is an intrinsic physical property of matter responsible for electromagnetic interactions between particles. Unlike mass, which is strictly positive and produces only attractive gravitational forces, electric charge exists in two complementary polarities known as positive and negative. Like charges repel one another, whereas unlike charges attract. In the SI system, electric charge is measured in coulombs (C), defined historically through electric current as one ampere flowing for one second (1 C = 1 A·s). The magnitude of charge carried by a single proton or electron is termed the elementary charge, denoted by e = 1.602 × 10⁻¹⁹ C.

Three universal conservation laws and structural invariants govern electric charge across all classical and relativistic processes:

1. **Additivity of Charge:** Electric charge behaves strictly as a scalar quantity. If an isolated physical system contains point charges q₁, q₂, q₃, …, qₙ distributed anywhere within its boundary, the net charge Q of the system equals their algebraic sum: Q = q₁ + q₂ + q₃ + … + qₙ. Opposite signs cancel directly, so a body containing equal quantities of positive and negative charge is electrically neutral even though it possesses vast internal charge density.
2. **Conservation of Charge:** For any electrically isolated system, total net charge remains strictly constant over time. Charges can be transferred from one object to another by friction, conduction, or induction, and particle-antiparticle pairs can be created or annihilated, yet the algebraic sum before and after any interaction never changes. For example, in beta-minus decay a neutral neutron decays into a proton (+e), an electron (−e), and an antineutrino (0), preserving zero net charge.
3. **Quantization of Charge:** Free observable electric charge always appears as an integral multiple of the elementary unit e. Mathematically, q = ±ne, where n is a non-negative integer. Robert Millikan’s oil-drop experiment directly verified this discreteness. On macroscopic laboratory scales (microcoulombs to coulombs), n exceeds 10¹², allowing continuous charge densities (linear λ, surface σ, and volume ρ) to be used accurately in calculus-based field formulations.

## 2. Charging Mechanisms: Friction, Conduction and Induction

A neutral conductor or insulator can acquire net charge through three distinct physical pathways:

- **Charging by Friction:** When two dissimilar insulating materials such as glass and silk or ebonite and wool are rubbed together, mechanical work overcomes surface work functions. Electrons transfer from the material with lower electron affinity to the material with higher affinity, leaving equal and opposite charges on the two bodies.
- **Charging by Conduction:** Direct physical contact between a charged conductor and an uncharged conductor enables mobile free electrons to redistribute until both objects attain identical electrostatic potential. For two identical spherical conductors initially carrying q₁ and q₂, contact splits the total charge equally so each ends with (q₁ + q₂)/2.
- **Charging by Induction:** Bringing a charged rod close to an insulated conductor without touching it polarizes free electrons inside the conductor. Earthing the opposite face permits charge of one sign to drain away, and removing the earth connection before withdrawing the rod leaves the conductor permanently carrying the opposite polarity without diminishing the inducing rod’s original charge.

## 3. Coulomb’s Law and the Principle of Superposition

Formulated experimentally by Charles-Augustin de Coulomb using a torsion balance, Coulomb’s law quantifies the electrostatic force acting between two stationary point charges q₁ and q₂ separated by a distance r in vacuum or free space. The force magnitude varies directly with the product of the charge magnitudes and inversely with the square of their separation:

\`\`\`text
F = (1 / 4πε₀) · (|q₁ q₂| / r²)
where k = 1 / 4πε₀ ≈ 8.9875 × 10⁹ N·m²·C⁻²
and ε₀ ≈ 8.854 × 10⁻¹² C²·N⁻¹·m⁻²
\`\`\`

In rigorous vector notation, if r₁₂ is the displacement vector from charge q₁ to charge q₂, then the force exerted on q₂ by q₁ is F₂₁ = (1 / 4πε₀) · (q₁ q₂ / |r₁₂|²) · r̂₁₂. Newton’s third law holds identically because F₁₂ = −F₂₁, proving electrostatics is a central force system.

When the charges reside inside a homogeneous isotropic dielectric medium of relative permittivity (dielectric constant) K = ε / ε₀, induced molecular dipoles partially screen the applied field, decreasing the net force to F_medium = F_vacuum / K. Because water possesses a large dielectric constant (K ≈ 80 at room temperature), ionic compounds dissociate readily in aqueous solutions.

| Property | Electrostatic Force (Coulomb) | Gravitational Force (Newton) |
| :--- | :--- | :--- |
| Force Character | Attractive or repulsive | Always attractive |
| Medium Dependence | Strongly depends on dielectric constant K | Independent of intervening medium |
| Relative Strength (p–e pair) | ~10³⁹ times stronger than gravity | Extremely weak on atomic scale |
| Source Quantity | Scalar charge (q₁, q₂) | Scalar mass (m₁, m₂) |
| Spatial Law | Inverse square (1/r²) | Inverse square (1/r²) |

For multiple charges q₁, q₂, …, qₙ, the **Principle of Superposition** states that the total electrostatic force on any target charge equals the vector sum of independent pairwise Coulomb forces exerted by every other charge. The presence of third-party charges never alters the direct interaction between a specific pair.

## 4. Electric Field, Field Lines and Electric Dipole

To overcome the philosophical difficulty of action-at-a-distance, Michael Faraday introduced the concept of the **electric field**. The electric field E at any spatial point is defined as the limiting electrostatic force per unit vanishingly small positive test charge q₀ placed there: E = lim(q₀→0) F / q₀. Its SI unit is newton per coulomb (N/C), equivalently volt per metre (V/m). For a point source charge q, E = (1 / 4πε₀) · (q / r²) r̂.

**Electric Field Lines** provide an intuitive geometric map satisfying four strict rules:
1. Field lines originate on positive charges and terminate on negative charges (or extend to infinity for isolated charges).
2. The tangent drawn at any point along a field line indicates the exact direction of the net electric field vector there.
3. Two electric field lines never intersect; an intersection would imply two simultaneous directions for the net force on a single test charge, which is physically impossible.
4. Electrostatic field lines never form closed loops because the electrostatic field is conservative (line integral around any closed path vanishes).
5. Relative closeness (density) of field lines per unit perpendicular area is directly proportional to field magnitude.

An **electric dipole** consists of two equal and opposite charges +q and −q separated by a small distance 2a. Its dipole moment vector p = q(2a) points conventionally from −q to +q with SI unit C·m. Placed inside a uniform external electric field E, a dipole experiences zero net translational force (qE − qE = 0) but a restoring torque τ = p × E (magnitude pE sin θ) that aligns p parallel to E. Its electrostatic potential energy is U = −p · E = −pE cos θ, minimized at stable equilibrium (θ = 0°).

## 5. Electric Flux and Gauss’s Theorem

Electric flux Φ_E measures the net number of electric field lines crossing an oriented surface area S: Φ_E = ∫ E · dS = ∫ E dS cos θ, where dS points along the outward unit normal. Flux carries SI unit N·m²·C⁻¹ (or V·m).

**Gauss’s Theorem** links net electric flux through any closed hypothetical Gaussian surface strictly to the total charge q_enc enclosed inside that boundary:

\`\`\`text
∮ E · dS = q_enc / ε₀
\`\`\`

Crucial analytical consequences of Gauss’s theorem include:
- Total flux depends purely on enclosed charge, never on the radius, shape, or geometric symmetry of the closed surface.
- External charges lying outside the Gaussian surface contribute zero net flux because every field line entering must also exit.
- For an **infinitely long straight uniformly charged wire** with linear charge density λ, choosing a coaxial cylinder gives E = λ / (2πε₀r).
- For an **infinite plane sheet** with surface density σ, choosing a pillbox yields a uniform distance-independent field E = σ / (2ε₀).
- For a **uniformly charged thin spherical shell** of radius R and total charge Q, E = 0 everywhere strictly inside (r < R), whereas outside (r ≥ R) the shell behaves identically to a point charge Q placed at its centre: E = Q / (4πε₀r²).

## 6. Three Step-by-Step Solved Numericals

**Example 1 — Equilibrium of a Third Charge:** Two point charges +4 μC and +16 μC are fixed 0.30 m apart in vacuum. Where must a third charge q be placed along the line joining them so that it remains in equilibrium?
- Let q sit at distance x from the +4 μC charge and (0.30 − x) from the +16 μC charge.
- Equating force magnitudes: k(4|q|)/x² = k(16|q|)/(0.30 − x)².
- Taking square roots: 2/x = 4/(0.30 − x) → 2(0.30 − x) = 4x → 0.60 = 6x → **x = 0.10 m** from the +4 μC charge. Note equilibrium is independent of the sign or magnitude of q.

**Example 2 — Dipole Torque:** An electric dipole of moment 4 × 10⁻⁹ C·m is aligned at 30° with the direction of a uniform electric field of magnitude 5 × 10⁴ N/C. Calculate the magnitude of torque.
- Using τ = pE sin θ: τ = (4 × 10⁻⁹)(5 × 10⁴)(sin 30°) = (2 × 10⁻⁴)(0.5) = **1.0 × 10⁻⁴ N·m**.

**Example 3 — Gaussian Flux Through a Cube:** A point charge of +17.7 μC sits at the centre of a cube of edge 0.10 m. Determine the total electric flux emerging from the cube and through one single face.
- Total flux Φ_total = q_enc / ε₀ = (17.7 × 10⁻⁶) / (8.85 × 10⁻¹²) = **2.0 × 10⁶ N·m²·C⁻¹**.
- By cubic symmetry, flux passes equally through all 6 faces: Φ_face = Φ_total / 6 ≈ **3.33 × 10⁵ N·m²·C⁻¹**.

## 7. Common Exam Misconceptions & Board Practice Prompts

- **Misconception:** If net electric flux through a closed surface is zero, the electric field must be zero at every point on the surface. **Correction:** Zero net flux only proves q_enc = 0; an external charge or enclosed dipole produces non-zero E on the surface while inflow cancels outflow.
- **Misconception:** Gauss’s law applies only to symmetric shapes. **Correction:** Gauss’s law holds universally for every closed surface; symmetry is needed solely to pull |E| outside the integral analytically.
- **Practice Prompts:** (1) Derive electric field intensity on the equatorial line of a short electric dipole. (2) State Gauss’s law and prove E = σ/2ε₀ for an infinite non-conducting sheet. (3) Explain why electrostatic potential energy is negative for stable equilibrium of a dipole aligned with E.
`;

const PHY_REVISION = `## High-Yield Revision Sheet — Electric Charges, Coulomb’s Law & Gauss’s Theorem

This complete revision sheet consolidates every core definition, mathematical derivation outline, SI unit conversion, symmetry table, mnemonic, and board examination writing strategy for CBSE Class 12 Physics Chapter 1. Review each table actively by covering the right-hand column before self-testing.

### 1. Core Definitions & Quantitative Invariants

| Term | Exact Definition | Symbol & SI Unit | Key Exam Note |
| :--- | :--- | :--- | :--- |
| Elementary Charge | Smallest observable free unit of electric charge | e = 1.602 × 10⁻¹⁹ C | Millikan’s oil-drop experiment |
| Quantization | Charge exists solely as discrete integral multiples of e | q = ±ne | Macroscopically behaves continuously |
| Permittivity of Free Space | Proportionality constant governing electric force in vacuum | ε₀ = 8.854 × 10⁻¹² C²N⁻¹m⁻² | k = 1/4πε₀ ≈ 9 × 10⁹ Nm²C⁻² |
| Dielectric Constant | Ratio of vacuum force to force inside medium | K = ε / ε₀ (dimensionless) | Water K ≈ 80; metals K = ∞ |
| Linear Charge Density | Charge distributed per unit length of wire | λ = dq/dl (C/m) | Used in cylindrical Gaussian surface |
| Surface Charge Density | Charge distributed per unit surface area | σ = dq/dA (C/m²) | Field near sheet independent of r |
| Volume Charge Density | Charge distributed per unit spatial volume | ρ = dq/dV (C/m³) | Inside uniformly charged sphere |
| Electric Dipole Moment | Product of charge magnitude and dipole separation 2a | p = q(2a) (C·m) | Vector direction: −q toward +q |
| Electric Flux | Surface integral of electric field normal to surface | Φ = ∫E·dS (Nm²C⁻¹ / V·m) | Scalar quantity; outward normal positive |

### 2. Master Formula Bank for Rapid Recall

1. **Coulomb Force in Vacuum:** F = (1 / 4πε₀) · |q₁q₂| / r²
2. **Coulomb Force in Dielectric Medium:** F_m = F₀ / K
3. **Electric Field Due to Point Charge:** E = (1 / 4πε₀) · q / r² r̂
4. **Axial Field of Short Dipole (r >> a):** E_axial = (1 / 4πε₀) · 2p / r³ (parallel to p)
5. **Equatorial Field of Short Dipole (r >> a):** E_eq = (1 / 4πε₀) · p / r³ (antiparallel to p)
6. **Key Ratio Check:** E_axial / E_eq = 2 : 1 at equal large distances r.
7. **Torque on Electric Dipole in Uniform Field:** τ = pE sin θ (Vector: p × E)
8. **Potential Energy of Dipole:** U = −pE cos θ (Zero chosen at θ = 90°)
9. **Work Done Rotating Dipole from θ₁ to θ₂:** W = pE (cos θ₁ − cos θ₂)
10. **Gauss’s Law:** ∮ E · dS = q_enc / ε₀
11. **Infinite Line Charge Field:** E = λ / (2πε₀r) ∝ 1/r
12. **Infinite Plane Sheet Field:** E = σ / (2ε₀) (constant, independent of r)
13. **Spherical Shell (Outside, r ≥ R):** E = Q / (4πε₀r²) = σR² / (ε₀r²)
14. **Spherical Shell (Inside, r < R):** E = 0 identically.

### 3. Essential Conceptual Distinctions (Frequently Tested 2–3 Mark Questions)

- **Uniform vs Non-Uniform Field Acting on a Dipole:** In a uniform electric field, net translational force is strictly zero while torque may rotate the dipole. In a non-uniform electric field, both net force and net torque act simultaneously; for instance, a charged comb attracts neutral paper bits by inducing dipoles and pulling the nearer opposite pole stronger than repelling the farther like pole.
- **Conducting Sheet vs Non-Conducting Sheet:** For an infinite thin non-conducting plane sheet of surface charge density σ, field lines emerge equally from both sides yielding E = σ / 2ε₀. For a charged conductor plate in equilibrium where free charge accumulates on both faces separately, the surface field just outside one face is E = σ / ε₀.
- **Equipotential Field Lines vs Closed Loops:** Magnetic field lines form continuous closed loops because isolated magnetic monopoles do not exist. Electrostatic field lines originate on positive charges and end on negative charges and never form closed loops because electrostatics is conservative.

### 4. Memory Frameworks & Quick Mnemonics

- **Three Laws of Charge — “A-C-Q”:** **A**dditivity (algebraic scalar sum), **C**onservation (isolated universe sum invariant), **Q**uantization (integral multiples of e).
- **Dipole Ratio — “Axial Always Doubles”:** E_axial = 2 × E_equatorial for identical short-dipole distances r.
- **Gauss Geometry Picker — “W-C, S-P, B-S”:** **W**ire → **C**ylinder; **S**heet → **P**illbox; **B**all/Shell → **S**phere.
- **Dimension Decay Sequence:** Point charge (1/r²) → Line charge (1/r) → Plane sheet (r⁰ constant) → Short dipole (1/r³). This ladder immediately verifies your algebra in exams!

### 5. CBSE Board Answer Writing Strategy

- **1-Mark Objective / Assertion-Reason:** Check signs and units first. Watch carefully for “per unit length”, “placed inside a medium K”, and “net flux for external charge”. Notice that if q sits at a **corner** of a cube, eight identical cubes surround it, so flux through that single cube is q / (8ε₀), not q / ε₀. If q sits at the **centre of one face**, two cubes share it, giving q / (2ε₀).
- **2-Mark Derivation/Reasoning:** Always begin with the governing physical principle (e.g., “By superposition principle…” or “By Gauss’s theorem…”), include a crisp vector diagram labeling directions clearly, and underline the final boxed formula with SI units.
- **3-Mark Graphical & Numerical Questions:** Draw E vs r graphs with clear axis labels. For a spherical shell, plot E = 0 horizontally from 0 to R, jump discontinuously to Q/(4πε₀R²) at r = R, and curve smoothly downward as 1/r² for r > R. For a line charge, plot a rectangular hyperbola.
- **5-Mark Long Answer Blueprint:** (a) State Gauss’s law mathematically and define every symbol; (b) Draw a neat Gaussian surface with outward normal vectors dS and electric field vectors E explicitly drawn on every curved and flat face; (c) Split the closed integral into separate face integrals showing cos 90° = 0 where E ⊥ dS; (d) Evaluate enclosed charge q_enc in terms of λ, σ, or ρ; (e) Solve cleanly for E and discuss limiting direction/graph.

### 6. Common Calculation & Sign Traps

1. Forgetting to convert dipole separation given as “2 cm” directly into **2a = 0.02 m** (students often mistakenly multiply by 2 again!).
2. Leaving distances in cm instead of converting to metres before squaring in Coulomb’s law.
3. Confusing the angle θ in Φ = EA cos θ: θ is always measured between E and the **area normal vector**, NOT between E and the plane surface itself. When the plane makes angle 30° with E, the normal makes 60°!
4. Treating ε₀ and k = 1/4πε₀ as interchangeable without checking numerator vs denominator.

### 7. Final Pre-Exam Self-Audit Checklist

- Can I state the limitations of Coulomb’s law (point charges, stationary or slow, fails at nuclear distances < 10⁻¹⁵ m)?
- Can I derive E_axial and E_equatorial cleanly with correct vector directions relative to p?
- Can I compute flux through a cube when a charge sits at its centre, face centre, edge centre, or vertex?
- Can I sketch electric field line patterns for: isolated +q, isolated −q, dipole (+q, −q), twin equal positive charges (+q, +q) showing neutral midpoint, and uniform field?
- Can I prove mathematically why electric field lines can never intersect?
- Can I solve equilibrium problems for both like and unlike fixed point charges?
`;

const PHY_MINDMAP: MindMapData = {
  centralTitle: 'Electric Charges, Coulomb’s Law & Gauss’s Theorem',
  overview:
    'This structured knowledge map connects the foundational invariants of electric charge with inverse-square force mechanics, vector electric fields, dipole dynamics, and integral Gauss’s theorem derivations required for CBSE Class 12 Physics, JEE, and NEET mastery. Every branch pairs conceptual clarity with examination problem-solving rules.',
  branches: [
    {
      id: 'b1',
      title: '1. Properties of Electric Charge',
      summary: 'Three conservation and structural axioms govern every electrostatic phenomenon from electrons to thunderclouds.',
      children: [
        {
          id: 'b1-1',
          label: 'Quantization (q = ±ne)',
          explanation: 'Free observable electric charge occurs strictly in integer multiples of the elementary unit e = 1.602 × 10⁻¹⁹ C. Millikan’s oil-drop experiment proved charge cannot be split arbitrarily on observable scales. At macroscopic charges above microcoulombs, discrete jumps are imperceptible so continuous densities are safe approximations.',
          examTip: 'To check if a given charge is possible, compute n = q / 1.6×10⁻¹⁹ and verify n is a whole integer.',
        },
        {
          id: 'b1-2',
          label: 'Conservation of Charge',
          explanation: 'Within an isolated physical system, the net algebraic sum of positive and negative charge never alters over time. Charging redistributes electrons without generating net charge. Even high-energy nuclear decays and pair production always create equal opposing polarities simultaneously.',
          examTip: 'Always cite isolated system boundary conditions when answering conceptual assertion-reason questions on conservation.',
        },
        {
          id: 'b1-3',
          label: 'Additivity & Charging Modes',
          explanation: 'Charge sums strictly as a signed scalar quantity so opposing charges cancel directly. Insulators acquire charge through friction, while conductors charge via direct contact conduction (potential equalization) or non-contact electrostatic induction paired with temporary earthing.',
          examTip: 'Charging by induction leaves the inducing rod’s original charge completely unchanged.',
        },
      ],
    },
    {
      id: 'b2',
      title: '2. Coulomb’s Law & Superposition',
      summary: 'Inverse-square central interaction governing pairwise stationary point charges in vacuum and dielectric media.',
      children: [
        {
          id: 'b2-1',
          label: 'Vacuum Inverse-Square Form',
          explanation: 'Electrostatic force magnitude varies proportionally to |q₁q₂| and inversely with r², governed by proportionality constant k = 1/(4πε₀) ≈ 9 × 10⁹ N·m²·C⁻². The force acts strictly along the line joining the two point charges and obeys Newton’s third law pairwise.',
          examTip: 'Check whether distances are given in millimetres or centimetres and convert to metres before squaring.',
        },
        {
          id: 'b2-2',
          label: 'Dielectric Medium Screening',
          explanation: 'Inserting a homogeneous dielectric of relative permittivity K reduces force to F_vacuum / K because molecular dipoles orient opposite to the applied field. Water’s high dielectric constant (≈80) explains why ionic salts dissolve easily in liquid water.',
          examTip: 'Metals have effectively infinite dielectric constant for static fields, shielding internal regions completely.',
        },
        {
          id: 'b2-3',
          label: 'Principle of Superposition',
          explanation: 'For three or more charges, net force on any charge equals the vector sum of individual pairwise Coulomb forces. Crucially, the interaction between any two charges remains mathematically independent of the presence of surrounding charges.',
          examTip: 'Always resolve vectors into perpendicular x and y components before taking the Pythagorean magnitude.',
        },
      ],
    },
    {
      id: 'b3',
      title: '3. Electric Field & Field Lines',
      summary: 'Local field representation mapping force per unit vanishing positive test charge throughout space.',
      children: [
        {
          id: 'b3-1',
          label: 'Vector Field Definition',
          explanation: 'Electric field E = lim(q₀→0) F/q₀ assigns a definite force-per-charge vector to every point in space with SI units N/C or V/m. The vanishing limit ensures the test charge never disturbs the source charge distribution creating the field.',
          examTip: 'Negative charges experience force strictly opposite to the local electric field vector E.',
        },
        {
          id: 'b3-2',
          label: 'Geometric Properties of Lines',
          explanation: 'Field lines begin on positive charges, terminate on negative charges, never form closed loops, and reveal intensity through line density. Crowded lines near sharp tips signal intense local fields responsible for corona discharge.',
          examTip: 'Explain non-intersection by noting that two tangents at a point imply two impossible directions for net force.',
        },
        {
          id: 'b3-3',
          label: 'Continuous Charge Densities',
          explanation: 'When billions of charges occupy a wire, plate, or volume, calculus integrates differential elements using linear density λ (C/m), surface density σ (C/m²), or volume density ρ (C/m³) instead of summing discrete point charges.',
          examTip: 'Verify unit consistency immediately: λ·dl, σ·dA, and ρ·dV must all produce coulombs (C).',
        },
      ],
    },
    {
      id: 'b4',
      title: '4. Electric Dipole Dynamics',
      summary: 'Paired equal and opposite charges separated by distance 2a exhibiting distinctive 1/r³ fields and rotational torque.',
      children: [
        {
          id: 'b4-1',
          label: 'Dipole Moment Vector (p)',
          explanation: 'Defined as p = q(2a) pointing conventionally from negative charge (−q) toward positive charge (+q). Its magnitude scales directly with both charge polarity strength and separation distance, serving as the fundamental measure of polar molecules such as H₂O and HCl.',
          examTip: 'In problems specifying separation length directly, treat the entire given distance as 2a rather than doubling it.',
        },
        {
          id: 'b4-2',
          label: 'Axial vs Equatorial Fields',
          explanation: 'At distances far exceeding dipole size (r >> a), axial intensity equals 2kp/r³ along p, while equatorial intensity equals kp/r³ opposite to p. Both decay faster than point charges because distant opposite poles almost cancel.',
          examTip: 'Memorize E_axial = 2 E_equatorial and check sign direction carefully in vector questions.',
        },
        {
          id: 'b4-3',
          label: 'Torque & Potential Energy',
          explanation: 'Inside a uniform external field, equal opposite forces yield zero net translation but torque τ = p × E aligns the dipole parallel to E. Potential energy U = −pE cos θ reaches minimum (−pE) at stable alignment θ = 0°.',
          examTip: 'In non-uniform fields, dipoles experience both net translational pull and aligning torque.',
        },
      ],
    },
    {
      id: 'b5',
      title: '5. Electric Flux & Symmetry',
      summary: 'Surface measure connecting local field orientation to total enclosed electric charge through Gauss’s theorem.',
      children: [
        {
          id: 'b5-1',
          label: 'Area Vector & Flux Formula',
          explanation: 'For a flat surface of area A inside uniform field E, flux Φ = EA cos θ where θ measures the angle between E and the outward surface normal. Flux vanishes whenever field lines graze parallel to a flat surface (θ = 90°).',
          examTip: 'Convert angle given against the plane surface via θ = 90° − α before taking cosine.',
        },
        {
          id: 'b5-2',
          label: 'Gauss’s Integral Statement',
          explanation: 'The net outward flux through any closed Gaussian surface equals q_enc / ε₀ regardless of surface shape or external charges. External fields always enter one side and exit the opposite side with equal opposing sign.',
          examTip: 'Zero net flux proves zero enclosed net charge, not zero electric field everywhere on the surface.',
        },
        {
          id: 'b5-3',
          label: 'Standard Cube Symmetry Cases',
          explanation: 'By symmetry, a charge q at a cube centre sends q/6ε₀ through each of six faces. At a face centre it sends q/2ε₀ through the cube; at an edge centre q/4ε₀; and at a corner vertex exactly q/8ε₀.',
          examTip: 'Draw adjoining imaginary cubes mentally to count how many identical cubes surround the charge.',
        },
      ],
    },
    {
      id: 'b6',
      title: '6. Core Gauss Applications',
      summary: 'Three canonical CBSE 5-mark derivations obtained by aligning Gaussian surfaces with charge symmetry.',
      children: [
        {
          id: 'b6-1',
          label: 'Infinite Straight Wire',
          explanation: 'A coaxial cylinder of radius r and length L encloses λL charge. Flat circular caps contribute zero flux since field lines radiate perpendicular to the wire axis, leaving curved surface flux E(2πrL) = λL/ε₀, yielding E = λ/(2πε₀r).',
          examTip: 'Electric field falls inversely with first power of distance (1/r), slower than point charges.',
        },
        {
          id: 'b6-2',
          label: 'Infinite Plane Sheet',
          explanation: 'A cylindrical pillbox piercing the sheet intersects equal end caps of area A. Curved walls remain parallel to field lines, giving 2EA = σA/ε₀ and producing a uniform distance-independent field E = σ/(2ε₀) everywhere near the sheet.',
          examTip: 'Between two oppositely charged sheets, fields add to give σ/ε₀ while outer fields cancel to zero.',
        },
        {
          id: 'b6-3',
          label: 'Thin Spherical Shell',
          explanation: 'Outside (r ≥ R), concentric spheres enclose total charge Q, producing point-charge behavior E = Q/(4πε₀r²). Inside (r < R), zero charge sits inside the Gaussian sphere, forcing E = 0 identically across the hollow cavity.',
          examTip: 'Plot E vs r carefully with a sharp vertical rise at r = R from zero to maximum surface intensity.',
        },
      ],
    },
  ],
};

// Class 12 Applied Mathematics — Modulo Arithmetic & Numerical Applications
const AM_DETAILED = `## 1. Foundations of Modulo Arithmetic

Modulo arithmetic (often called clock arithmetic) wraps integers around a fixed positive integer called the **modulus** (m). Instead of tracking the full magnitude of a large integer, modular arithmetic tracks the remainder left after Euclidean division by m. Formally, two integers a and b are said to be **congruent modulo m**, written \`a ≡ b (mod m)\`, if and only if their difference (a − b) is exactly divisible by m. Equivalently, a and b produce the exact same non-negative remainder r (0 ≤ r < m) when divided by m.

For instance, on a standard 12-hour analog clock, 15 hours after midnight reads 3 o’clock because 15 − 3 = 12 is divisible by 12, so 15 ≡ 3 (mod 12). Similarly, −2 ≡ 10 (mod 12) because −2 − 10 = −12 is an exact multiple of 12. Notice that the set of least non-negative residues modulo m is always {0, 1, 2, …, m − 1}, partitioning all integers into m disjoint equivalence classes.

### Core Algebraic Properties of Congruence Modulo m

If \`a ≡ b (mod m)\` and \`c ≡ d (mod m)\`, and k is any integer:
1. **Addition & Subtraction Invariance:** \`a + c ≡ b + d (mod m)\` and \`a − c ≡ b − d (mod m)\`.
2. **Multiplication Invariance:** \`a · c ≡ b · d (mod m)\`.
3. **Scalar Scaling:** \`k · a ≡ k · b (mod m)\`.
4. **Exponentiation Property:** For any positive integer n, \`aⁿ ≡ bⁿ (mod m)\`. This unlocks rapid computation of last digits and remainders of astronomical powers such as 7²⁰²⁶ mod 10.
5. **Cancellation Caution:** Division does NOT hold automatically! If \`ca ≡ cb (mod m)\`, we may cancel c ONLY to yield \`a ≡ b (mod m / gcd(c, m))\`. When c and m are coprime (gcd = 1), standard cancellation \`a ≡ b (mod m)\` holds completely.

## 2. Alligation and Mixture Rule

In commercial pricing, pharmacy blending, and banking problems, **Alligation** determines the exact ratio in which two ingredients of known unit costs or concentrations must be mixed to obtain a desired mean value. Let:
- c = cost/concentration of the cheaper ingredient,
- d = cost/concentration of the dearer ingredient,
- m = desired mean price/concentration of the mixture (c < m < d).

By weighted average conservation, \`(Quantity of Cheaper) / (Quantity of Dearer) = (d − m) / (m − c)\`.

For repeated dilution problems where a vessel initially contains V litres of pure liquid and x litres are withdrawn and replaced with water n consecutive times, the pure liquid remaining equals \`V · (1 − x/V)ⁿ\`. This exponential decay formula prevents tedious round-by-round fraction errors during timed CBSE and CUET exams.

## 3. Boats, Streams and Relative Velocity

When a boat moves through flowing water, two velocities combine linearly along the stream axis. Let **u** represent the speed of the boat in still water and **v** represent the speed of the river current (with u > v for upstream progress):
- **Downstream speed (D):** \`D = u + v\` (current aids the boat).
- **Upstream speed (U):** \`U = u − v\` (current opposes the boat).

Adding and subtracting these two equations yields instant inverse conversions:
- **Still-water speed:** \`u = (D + U) / 2\`
- **Stream speed:** \`v = (D − U) / 2\`

For a round trip over one-way distance d, the total journey time is \`T = d/(u+v) + d/(u−v) = 2du / (u² − v²)\`. Observe that the average speed of a round trip in a flowing river \`(u² − v²)/u\` is **always strictly less** than still-water speed u because the boat spends more clock time travelling slowly upstream than quickly downstream!

## 4. Pipes, Cisterns and Rate Work

Pipes and cisterns model continuous additive/subtractive rate processes. If an inlet pipe fills a tank in x hours, its positive filling rate is \`+1/x\` tank/hour. If an outlet leak empties the full tank in y hours, its negative rate is \`−1/y\` tank/hour. Operating together, the net filling rate is \`1/x − 1/y\`, and total filling time equals \`xy / (y − x)\` hours (requiring y > x to fill).

## 5. Races, Head Starts and Dead Heats

In competitive race problems over track length L:
- **“A beats B by x metres”** implies that when A finishes distance L, B has covered only (L − x) in the exact same time t. Hence speed ratio \`v_A : v_B = L : (L − x)\`.
- **“A beats B by t seconds”** implies B runs the remaining x metres in t seconds, yielding \`v_B = x / t\` directly.
- **“A gives B a start of x metres”** means B begins x metres ahead of the starting line and runs distance (L − x) while A runs full L.
- **Dead Heat:** Both runners cross the finish line simultaneously.

## 6. Linear Numerical Inequalities

Solving linear inequalities follows ordinary algebraic rules except when multiplying or dividing both sides by a **negative** real number, which **reverses the inequality symbol**. Solutions are plotted cleanly on real number lines with hollow circles for strict inequalities (<, >) and filled solid dots for inclusive inequalities (≤, ≥). Absolute value inequalities split cleanly into \`|x − a| < r ⟺ a − r < x < a + r\`.

## 7. Three Step-by-Step Solved Numericals

**Example 1 — Unit Digit via Modulo 10:** Find the last digit of 3²⁴⁵.
- Powers of 3 modulo 10 cycle every 4 terms: 3¹ ≡ 3, 3² ≡ 9, 3³ ≡ 7, 3⁴ ≡ 1 (mod 10).
- Divide exponent 245 by 4: 245 = 4(61) + 1.
- Therefore 3²⁴⁵ ≡ (3⁴)⁶¹ · 3¹ ≡ 1⁶¹ · 3 ≡ **3 (mod 10)**. The last digit is **3**.

**Example 2 — Alligation Mixing Ratio:** In what ratio must wheat costing ₹42/kg be mixed with wheat costing ₹58/kg so the mixture sells at ₹48/kg without profit or loss?
- Cheaper / Dearer = (58 − 48) / (48 − 42) = 10 / 6 = **5 : 3**.

**Example 3 — Upstream/Downstream Round Trip:** A rower travels 18 km downstream in 2 hours and returns upstream in 3 hours. Find still-water speed and current speed.
- Downstream D = 18/2 = 9 km/h. Upstream U = 18/3 = 6 km/h.
- Still water speed u = (9 + 6)/2 = **7.5 km/h**.
- Stream speed v = (9 − 6)/2 = **1.5 km/h**.

## 8. Common Exam Misconceptions & Practice Prompts

- **Trap:** Assuming arithmetic mean of upstream and downstream speeds gives the round-trip average speed. **Correction:** Harmonic mean \`2DU/(D+U)\` gives the round-trip average speed; arithmetic mean \`(D+U)/2\` gives still-water speed u!
- **Trap:** Applying cancellation in \`6x ≡ 12 (mod 10)\` to claim \`x ≡ 2 (mod 10)\`. **Correction:** gcd(6, 10) = 2, so the correct reduced congruence is \`x ≡ 2 (mod 5)\`, yielding two distinct solutions modulo 10: x = 2 and x = 7.
`;

const AM_REVISION = `## High-Yield Revision Sheet — Applied Mathematics Unit 1 (Numbers & Quantification)

This comprehensive revision guide covers every high-weightage formula, congruence identity, ratio rule, boat-stream conversion, race shortcut, and examination strategy for CBSE Class 12 Applied Mathematics (Code 241), Unit 1.

### 1. Core Formula & Rule Matrix

| Sub-Topic | Essential Formula / Identity | Boundary Condition | Exam Application |
| :--- | :--- | :--- | :--- |
| Congruence Modulo | a ≡ b (mod m) ⟺ m \| (a − b) | m is positive integer | Clock arithmetic, calendar days |
| Power Modulo | aⁿ ≡ rⁿ (mod m) if a ≡ r (mod m) | n ∈ ℕ | Finding last digit / remainder |
| Safe Cancellation | ca ≡ cb (mod m) ⇒ a ≡ b (mod m/d) | d = gcd(c, m) | Linear congruence solving |
| Alligation Ratio | Q_cheap / Q_dear = (d − m) / (m − c) | c < m < d | Pricing, acid-water blends |
| Repeated Dilution | Pure left = V (1 − x/V)ⁿ | x < V, n replacements | Milk-water & alcohol vessels |
| Boat Still-Water | u = (D + U) / 2 | D = u + v, U = u − v | River crossing problems |
| Stream Current | v = (D − U) / 2 | u > v required | Round-trip timing |
| Round-Trip Avg Speed | v_avg = 2DU / (D + U) = (u² − v²)/u | Equal distance each way | Avoid taking simple average! |
| Two Pipes Combined | t = xy / (x + y) (fill) / xy/(y − x) (leak) | Outlet requires y > x | Cistern capacity problems |
| Race Speed Ratio | v_A / v_B = L / (L − x) | A beats B by x metres | Circular & linear tracks |

### 2. Rapid Cyclicity Table for Unit Digits (mod 10)

When computing the last digit of aⁿ, reduce base a modulo 10 and divide exponent n by the cyclicity period:
- **Period 1 (Invariant):** 0, 1, 5, 6 always end in themselves for every positive integer power n.
- **Period 2:** 4 alternates (4, 6); 9 alternates (9, 1) based strictly on odd vs even exponent n.
- **Period 4:** 2 → (2, 4, 8, 6); 3 → (3, 9, 7, 1); 7 → (7, 9, 3, 1); 8 → (8, 4, 2, 6). If remainder of n ÷ 4 is 0, pick the **4th** term in the cycle!

### 3. Modular Arithmetic Worked Patterns

1. **Clock Addition:** Current time is 9:00 AM. What time after 50 hours? Since 50 ≡ 2 (mod 12), wait carefully: AM/PM flips every 12 hours! 50 = 4(12) + 2 → 4 complete half-days keep AM/PM unchanged, plus 2 hours = **11:00 AM**. Always check **mod 24** whenever AM/PM is tested!
2. **Day of Week:** Today is Wednesday. What day after 100 days? 100 = 7(14) + 2 ≡ 2 (mod 7). Advance 2 days past Wednesday → **Friday**.
3. **Negative Residue Normalization:** Express −37 (mod 8) as least positive residue. Since −40 is the nearest multiple of 8 below −37, −37 − (−40) = **3 (mod 8)**. Always return a number inside [0, m − 1] unless instructed otherwise.

### 4. Alligation & Mixture Strategy

In multi-step alligation questions:
- When mixing at **profit**, NEVER plug the selling price (SP) directly into the mean slot m! Convert SP into **cost price (CP)** first using \`CP = SP × 100 / (100 + Profit%)\` so all three numbers (c, d, m) share identical cost units.
- When mixing pure water with milk or spirit, assign water’s cost price as **₹0/litre** (or 0% concentration) unless explicitly priced.
- When solving three-ingredient mixtures, form two pairs flanking the mean value (one cheaper and one dearer), calculate pairwise ratios independently, and add overlapping quantities carefully.

### 5. Boats, Pipes & Races — CBSE Step-Marking Checklist

- Define variables explicitly on line 1 (“Let speed of boat in still water be u km/h and stream be v km/h”).
- State both downstream and upstream speed equations before solving the linear system.
- Check units consistently (m/s vs km/h: multiply km/h by **5/18** for m/s; multiply m/s by **18/5** for km/h).
- In pipes and cisterns, write work-rate fraction **1/t** cleanly before equating sum to 1 (one complete tank). Negative rates clearly denote drain or leak pipes.
- In races, verify whether “gives a start of x metres” applies to the runner starting ahead, reducing that runner’s required running distance to (L − x).

### 6. Linear Inequalities & Graphical Verification

- Multiplying or dividing by negative integers flips < ↔ > and ≤ ↔ ≥.
- When combining two inequalities with AND, take the **intersection** of solution intervals.
- Never cross-multiply an inequality by an expression containing variable x unless you strictly know whether that expression is positive or negative! Move terms to one side and analyze signs instead.

### 7. Memory Anchors & Pre-Exam Audit

- **“Never Divide Modulo Blindly”:** Always check gcd(c, m) first.
- **“CP With CP”:** Always convert Selling Price back to Cost Price before drawing the alligation cross.
- **“Mod 24 For AM/PM, Mod 12 For Hand Position”:** Classic 1-mark CUET & board MCQ trap.
- **Self-Audit:** Can I solve 17⁴⁵ mod 7 using Fermat/cyclicity? Can I compute milk left after 3 dilutions of 4 L from a 40 L drum? Can I solve a race where A beats B by 20 m and B beats C by 25 m in a 100 m race? (Ratio A:C = (100/80) × (100/75) = 5:3, so A beats C by 40 m!)

### 8. High-Weightage CBSE 3-Mark & 5-Mark Worked Revisions

1. **Alligation With Profit Conversion:** A grocer blends tea costing ₹240/kg with tea costing ₹320/kg and sells the mixture at ₹330/kg earning 10% profit. First recover true Cost Price: CP = 330 × 100 / 110 = **₹300/kg**. Now apply the cross-rule: (320 − 300) : (300 − 240) = 20 : 60 = **1 : 3**. Always verify that ₹300 lies strictly between ₹240 and ₹320.
2. **Repeated Dilution Verification:** A 40 L vessel holds pure milk. Four litres are withdrawn and replaced by water, repeated three times total. Pure milk remaining = 40 × (1 − 4/40)³ = 40 × (0.9)³ = 40 × 0.729 = **29.16 L**. Water content equals 40 − 29.16 = **10.84 L**, giving final milk-to-water ratio **729 : 271**.
3. **Pipe With Leak Alternation:** An inlet fills a tank in 12 hours while a bottom leak empties it in 18 hours. Net hourly fill rate = 1/12 − 1/18 = (3 − 2)/36 = **1/36 tank per hour**. With both open continuously, the cistern fills completely in **36 hours**. When asked for alternating hours, compute the two-hour cycle net gain carefully and hold back the final positive inlet stroke so you never overcount drainage past 100% full.
4. **Circular Track First Meeting:** Two cyclists start together around a 1,200 m circular track at 12 m/s and 8 m/s. Running in the **same direction**, relative speed = 12 − 8 = 4 m/s, so they meet every 1,200 / 4 = **300 seconds (5 minutes)**. Running in **opposite directions**, relative speed = 12 + 8 = 20 m/s, so they meet every 1,200 / 20 = **60 seconds (1 minute)**.
5. **High-Power Remainder Check:** Find the remainder when 17⁴⁵ is divided by 7. Reduce base first: 17 ≡ 3 (mod 7). Next locate a power giving residue 1 or −1: 3³ = 27 ≡ −1 (mod 7). Express 45 = 3(15), yielding (3³)¹⁵ ≡ (−1)¹⁵ ≡ −1 ≡ **6 (mod 7)**.
`;

const AM_MINDMAP: MindMapData = {
  centralTitle: 'Numbers, Quantification & Numerical Applications (241)',
  overview:
    'Complete conceptual hierarchy for CBSE Class 12 Applied Mathematics Unit 1 integrating modular arithmetic, alligation mixtures, relative speed in boats and streams, pipe work rates, race geometry, and numerical inequalities.',
  branches: [
    {
      id: 'am1', title: '1. Modulo Arithmetic', summary: 'Remainder-equivalence algebra wrapping integers onto finite cycles of length m.',
      children: [
        { id: 'am1-1', label: 'Congruence Definition', explanation: 'Two integers a and b satisfy a ≡ b (mod m) whenever m divides (a − b) exactly. This groups every integer into one of m disjoint remainder classes from 0 through m − 1.', examTip: 'Negative numbers wrap upward: add multiples of m until the result lies in [0, m − 1].' },
        { id: 'am1-2', label: 'Arithmetic Operations', explanation: 'Addition, subtraction, multiplication, and positive integer exponentiation preserve congruence identically modulo m, letting students reduce enormous bases before raising powers.', examTip: 'Replace base a with its remainder mod m before evaluating aⁿ.' },
        { id: 'am1-3', label: 'Cancellation Rule & Clocks', explanation: 'Division cancellation requires dividing the modulus m by gcd(c, m). Clock problems use mod 12 for hand position and mod 24 to preserve AM/PM polarity.', examTip: 'Calendar questions advance modulo 7.' },
      ],
    },
    {
      id: 'am2', title: '2. Unit Digit Cyclicity', summary: 'Rapid base-10 residue cycles reducing high-exponent calculations to 10 seconds.',
      children: [
        { id: 'am2-1', label: 'Invariant Digits (0, 1, 5, 6)', explanation: 'Any positive power of an integer ending in 0, 1, 5, or 6 retains the exact same last digit indefinitely because their squares return the identical unit digit.', examTip: 'No division needed for bases ending in 0, 1, 5, or 6.' },
        { id: 'am2-2', label: 'Period-2 Digits (4, 9)', explanation: 'Powers of 4 alternate between 4 (odd) and 6 (even); powers of 9 alternate between 9 (odd) and 1 (even). Check exponent parity immediately.', examTip: 'Odd exponent keeps the base digit; even exponent flips it.' },
        { id: 'am2-3', label: 'Period-4 Digits (2, 3, 7, 8)', explanation: 'Cycles repeat every 4 exponents. Divide n by 4 and match the remainder; when remainder equals 0, select the 4th element of the cycle (6 for 2/8, 1 for 3/7).', examTip: 'Never index the 0th entry when n is divisible by 4.' },
      ],
    },
    {
      id: 'am3', title: '3. Alligation & Mixtures', summary: 'Weighted average balance determining blending ratios and dilution decay.',
      children: [
        { id: 'am3-1', label: 'Cross-Rule Formula', explanation: 'Mixing cheaper quantity c and dearer quantity d to obtain mean value m gives ratio (d − m) : (m − c), directly derived from weighted mean conservation.', examTip: 'Mean m must lie strictly between c and d.' },
        { id: 'am3-2', label: 'Selling Price Conversion', explanation: 'If a problem supplies selling price with a target profit percentage, convert to cost price first so all three entries in the alligation cross share identical cost basis.', examTip: 'CP = SP × 100 / (100 + Gain%).' },
        { id: 'am3-3', label: 'Repeated Replacement Decay', explanation: 'Removing x litres from vessel volume V and replacing with water n times leaves V(1 − x/V)ⁿ pure liquid remaining without manual iteration.', examTip: 'Divide final pure quantity by V to find final concentration fraction.' },
      ],
    },
    {
      id: 'am4', title: '4. Boats & Streams', summary: 'One-dimensional relative velocity balancing boat propulsion against river current.',
      children: [
        { id: 'am4-1', label: 'Downstream & Upstream Speeds', explanation: 'Downstream motion adds current speed (D = u + v), whereas upstream motion subtracts it (U = u − v). Still-water propulsion must exceed current speed to make upstream headway.', examTip: 'State unit definitions cleanly before setting equations.' },
        { id: 'am4-2', label: 'Inverse Recovery Formulas', explanation: 'Adding both speeds recovers still-water speed u = (D + U)/2, while subtracting recovers stream speed v = (D − U)/2 instantly.', examTip: 'Always double check that u + v matches D.' },
        { id: 'am4-3', label: 'Round-Trip Average Speed', explanation: 'Equal upstream and downstream trips have harmonic average speed 2DU/(D + U) = (u² − v²)/u, always slower than still-water speed u.', examTip: 'Do not confuse round-trip average speed with arithmetic mean (D + U)/2.' },
      ],
    },
    {
      id: 'am5', title: '5. Pipes, Cisterns & Races', summary: 'Additive work-rate modeling and competitive track geometry.',
      children: [
        { id: 'am5-1', label: 'Inlet & Outlet Rate Algebra', explanation: 'Assign filling pipes positive rate +1/x and draining leaks negative rate −1/y per unit time. Combined fill time equals the reciprocal of the net sum.', examTip: 'Negative net rate means a full tank eventually empties.' },
        { id: 'am5-2', label: 'Distance & Time Beats', explanation: 'Beating by x metres yields speed ratio L:(L − x). Beating by t seconds supplies B’s exact speed as x/t from the remaining gap covered after A finishes.', examTip: 'Chain transitive ratios carefully for 3-runner races.' },
        { id: 'am5-3', label: 'Head Starts & Dead Heats', explanation: 'Giving a head start shortens the weaker runner’s total distance to (L − x), while a dead heat means both participants reach the finish tape simultaneously.', examTip: 'Draw a quick track line showing start offsets to avoid sign confusion.' },
      ],
    },
    {
      id: 'am6', title: '6. Linear Numerical Inequalities', summary: 'Solution sets bounded by strict, inclusive, and absolute-value constraints.',
      children: [
        { id: 'am6-1', label: 'Sign Reversal Rule', explanation: 'Multiplying or dividing an inequality by any negative real number strictly flips the comparison direction (< becomes >, ≤ becomes ≥).', examTip: 'Never drop the negative flip when isolating −x.' },
        { id: 'am6-2', label: 'Interval Notation & Graphing', explanation: 'Strict bounds use open parentheses (a, b) and hollow number-line circles; inclusive bounds use square brackets [a, b] and filled circles.', examTip: 'Check domain requirements such as natural numbers vs real numbers.' },
        { id: 'am6-3', label: 'Absolute Value Bounds', explanation: 'Distance inequality |x − a| ≤ r expands into a single compound interval [a − r, a + r], while |x − a| ≥ r splits into two disjoint rays.', examTip: 'Translate real-world tolerance specifications directly using |actual − target| ≤ tolerance.' },
      ],
    },
    {
      id: 'am7', title: '7. Worked Exam Applications', summary: 'Case-study integration across calendars, circular tracks, dilution ratios, and multi-stage commerce.',
      children: [
        { id: 'am7-1', label: 'Calendar & Odd-Day Logic', explanation: 'Ordinary years carry 365 days ≡ 1 odd day modulo 7, while leap years carry 366 days ≡ 2 odd days modulo 7. Century years qualify as leap years strictly when divisible by 400 (so 2000 is leap, 1900 is ordinary). Counting cumulative odd days accurately identifies weekdays across decades.', examTip: 'Verify leap status for February 29 boundaries before finalizing the modulo-7 shift.' },
        { id: 'am7-2', label: 'Circular Track Meetings', explanation: 'For two runners on track circumference C with speeds v₁ and v₂, first meeting anywhere occurs at C / |v₁ − v₂| for same direction and C / (v₁ + v₂) for opposite direction. Meeting specifically at the starting point equals LCM of individual lap times C/v₁ and C/v₂.', examTip: 'Distinguish “meeting anywhere on the track” from “meeting at the starting point” — examiners frequently contrast both in case studies.' },
        { id: 'am7-3', label: 'Profit-Adjusted Alligation', explanation: 'Commercial problems mix commodities of different unit prices and quote a target selling price with gain percentage. Recover unit cost price CP = SP × 100 / (100 + Profit%) before applying the cross-rule, then scale the resulting integer ratio up to match the requested total batch weight in kilograms.', examTip: 'Verify by plugging the final batch quantities back into total cost and checking whether selling price yields the stated profit percentage.' },
        { id: 'am7-4', label: 'Linear Programming Link', explanation: 'Graphical inequalities solved in Unit 1 form the direct foundation for feasible regions, corner-point optimization, and budget constraint problems encountered later in CBSE Class 12 Applied Mathematics. Always label x-axis, y-axis, intercept coordinates, and shaded half-planes cleanly.', examTip: 'Test the origin (0, 0) whenever the boundary line does not pass through it to determine the valid shading side rapidly.' },
      ],
    },
  ],
};

// Class 12 Physical Education — Management of Sporting Events
const PE_DETAILED = `## 1. Meaning and Functions of Sports Management

Successful sporting events—from inter-house school tournaments to national championships—require disciplined administrative coordination across five sequential management functions:

1. **Planning:** The intellectual foundation of every tournament. Planning establishes clear objectives, prepares tournament budgets, chooses fixture formats (knock-out, league, or combination), schedules venues and dates, drafts safety protocols, and anticipates contingency arrangements such as rain delays or medical emergencies. Effective planning reduces operational friction and prevents cost overruns.
2. **Organizing:** Translating the written plan into an actionable authority structure by forming specialized committees, allocating resources, procuring equipment, booking facilities, and defining exact reporting lines between tournament directors, referees, and volunteers.
3. **Staffing:** Selecting, onboarding, briefing, and deploying qualified personnel including certified umpires, physiotherapists, scorers, announcers, ground staff, and security volunteers suited to the scale and technical rules of each discipline.
4. **Directing:** Leading, motivating, guiding, and coordinating personnel continuously during the event so everyone executes assigned roles harmoniously under live time pressure. Clear communication prevents conflicting instructions on the field.
5. **Controlling:** Comparing actual event execution against planned standards in real time—tracking match punctuality, budget expenditure, score accuracy, safety compliance, and participant feedback—and taking immediate corrective action whenever deviations appear.

## 2. Tournament Committees and Responsibilities

CBSE divides sports event administration chronologically into three committee phases:

| Phase | Key Committees | Core Responsibilities |
| :--- | :--- | :--- |
| Pre-Tournament | Organizing, Publicity, Finance, Technical, Boarding & Lodging | Budget approvals, official invitations, fixture draws, ground markings, press releases, accommodation confirmation |
| During-Tournament | Reception, Official/Referee, First Aid & Medical, Refreshment, Announcement | Opening ceremony welcome, fair officiating, injury triage, hydration stations, live score commentary |
| Post-Tournament | Prize Distribution, Record Keeping, Finance Settlement, Disbanding | Awarding trophies/certificates, auditing bills, archiving results, collecting equipment, publishing formal report |

## 3. Tournament Formats and Fixture Mathematics

Choosing the right tournament format depends on total participating teams (N), available grounds, allocated days, and financial budget.

### A. Knock-Out (Elimination) Tournament
Every defeated team exits immediately; only winners advance. Ideal when time and budget are tight and N is large.
- **Total Number of Matches:** \`N − 1\` (always one less than total teams, since every match eliminates one team until a single champion remains).
- **Number of Rounds:** Smallest power of 2 ≥ N determines k, where \`2ᵏ ≥ N\`. Total rounds = k.
- **Number of Byes:** A *bye* grants a team direct advancement into Round 2 without playing Round 1, ensuring the remaining bracket aligns neatly to a power of 2. Formula: \`Total Byes = 2ᵏ − N\`.
- **Upper & Lower Half Split (Even N):** Upper = N/2; Lower = N/2.
- **Upper & Lower Half Split (Odd N):** Upper = (N + 1)/2; Lower = (N − 1)/2.
- **Bye Distribution Rule (When Byes are Even):** Equal count (B/2) in both halves.
- **Bye Distribution Rule (When Byes are Odd):** Upper Half receives \`(B − 1)/2\`; Lower Half receives \`(B + 1)/2\`.
- **Standard 4-Step Bye Placement Sequence:** (1) Last team of Lower Half, (2) First team of Upper Half, (3) First team of Lower Half, (4) Last team of Upper Half — repeat cyclically if more than 4 byes exist.
- **Seeding:** Strategically placing top-ranked teams into separate brackets so the strongest contenders cannot eliminate each other in early rounds. Special seeding advances elite teams directly to quarter-finals or semi-finals.

### B. League (Round-Robin) Tournament
Every team plays every other team once (single league) or twice (double league). Most equitable format for identifying the true champion, though time-intensive.
- **Single League Matches:** \`N(N − 1) / 2\`
- **Double League Matches:** \`N(N − 1)\`
- **Cyclic Method:** One position (Team 1) remains fixed while remaining teams rotate clockwise around it each round. If N is odd, add a dummy “Bye” placed in the fixed slot. Total rounds = N − 1 (even N) or N (odd N).
- **Staircase Method:** Fixtures arrange cleanly like ascending steps starting from (1–2, 1–3, …, 1–N), eliminating dummy byes altogether.
- **Winner Determination:** Points Table (Win = 2, Draw = 1, Loss = 0), resolved via British Method \`(Total Points Obtained / Max Possible Points) × 100\` or American Method \`(Matches Won / Matches Played) × 100\`.

## 4. Intramural vs Extramural Competitions

- **Intramural** (*within the walls*): Competitions held strictly among students of the **same school** (e.g., Inter-House Football, Annual Sports Day). Objectives emphasize mass participation, talent identification, leadership, cooperation, and lifelong fitness rather than elite trophy collection.
- **Extramural** (*outside the walls*): Competitions involving teams from **multiple different schools or regions** (e.g., CBSE Cluster, Zonal, District, National Meets). Objectives promote competitive excellence, cultural exchange, rule standardization, and institutional prestige.

## 5. Three Step-by-Step Solved Fixture Examples

**Example 1 — Knock-Out Fixture Calculations for N = 13 Teams:**
- Total matches = 13 − 1 = **12 matches**.
- Next power of 2 ≥ 13 is 2⁴ = 16 → **4 rounds**.
- Total Byes = 16 − 13 = **3 byes**.
- Odd N halves: Upper = (13 + 1)/2 = **7 teams**; Lower = (13 − 1)/2 = **6 teams**.
- Odd Bye split: Upper = (3 − 1)/2 = **1 bye**; Lower = (3 + 1)/2 = **2 byes**.
- Bye allocation: Bye 1 → Team 13 (last of Lower), Bye 2 → Team 1 (first of Upper), Bye 3 → Team 8 (first of Lower).

**Example 2 — Single League Match Count for N = 8 Teams:**
- Matches = 8 × (8 − 1) / 2 = 56 / 2 = **28 matches** across 7 cyclic rounds (4 matches per round).

**Example 3 — British Method Percentage:**
- A team plays 6 matches, wins 4, draws 1, loses 1. Points = 4(2) + 1(1) = 9. Maximum possible = 6 × 2 = 12.
- Percentage = (9 / 12) × 100 = **75.0%**.

## 6. Exam Pitfalls & Board Practice Prompts

- **Pitfall:** Reversing the odd-half bye rule! Remember: **Teams** favour Upper Half \`(N+1)/2\`, whereas **Byes** favour Lower Half \`(B+1)/2\`.
- **Practice Prompts:** (1) Draw a complete knock-out fixture for 19 teams indicating byes clearly. (2) Compare Cyclic and Staircase league methods. (3) Explain five objectives of intramural tournaments.
`;

const PE_REVISION = `## High-Yield Revision Sheet — Management of Sporting Events (CBSE Class 12 PE)

This complete quick-reference revision guide covers all management functions, committee timelines, knock-out and league mathematics, seeding protocols, and scoring methods prescribed in CBSE Class 12 Physical Education (Code 048), Chapter 1.

### 1. Five Core Management Functions — “P-O-S-D-C”

| Function | Primary Purpose | Concrete Tournament Example |
| :--- | :--- | :--- |
| Planning | Decide in advance what, when, where, and how | Drafting budget, choosing knock-out vs league, setting dates |
| Organizing | Build committee structure and assign duties | Forming Technical, Finance, Medical, and Publicity teams |
| Staffing | Recruit and place qualified people | Appointing certified referees, scorers, and physiotherapists |
| Directing | Lead, motivate, and instruct continuously | Briefing officials before whistle, coordinating emergencies |
| Controlling | Monitor actual output vs plan & correct | Keeping matches on clock, reconciling receipts vs budget |

### 2. Master Fixture Formula Reference

1. **Knock-Out Total Matches:** \`N − 1\`
2. **Knock-Out Total Rounds:** Smallest integer k such that \`2ᵏ ≥ N\`
3. **Total Byes:** \`2ᵏ − N\` (Zero if N is already a power of 2 such as 4, 8, 16, 32)
4. **Teams in Upper Half (Odd N):** \`(N + 1) / 2\`
5. **Teams in Lower Half (Odd N):** \`(N − 1) / 2\`
6. **Byes in Upper Half (Odd B):** \`(B − 1) / 2\`
7. **Byes in Lower Half (Odd B):** \`(B + 1) / 2\`
8. **Single League Total Matches:** \`N(N − 1) / 2\`
9. **Double League Total Matches:** \`N(N − 1)\`
10. **Single League Rounds (Even N):** \`N − 1\`
11. **Single League Rounds (Odd N):** \`N\` (each team gets 1 bye round)
12. **British Method:** \`(Points Obtained / Total Possible Points) × 100\`
13. **American Method:** \`(Matches Won / Total Matches Played) × 100\`

### 3. The Unbreakable 4-Step Bye Placement Order

Whenever placing byes on a knock-out bracket sheet, execute strictly in this cycle:
1. **1st Bye:** Bottom team of the **Lower Half** (Team N).
2. **2nd Bye:** Top team of the **Upper Half** (Team 1).
3. **3rd Bye:** Top team of the **Lower Half**.
4. **4th Bye:** Bottom team of the **Upper Half**.
5. **5th Bye:** Second-last team of the Lower Half — repeat symmetrically inward until all B byes are assigned!

### 4. Quick-Lookup Knock-Out Table (N = 5 to 17)

| N (Teams) | Power of 2 | Rounds | Matches | Byes | Upper Teams | Lower Teams | Upper Byes | Lower Byes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 5 | 8 | 3 | 4 | 3 | 3 | 2 | 1 | 2 |
| 7 | 8 | 3 | 6 | 1 | 4 | 3 | 0 | 1 |
| 8 | 8 | 3 | 7 | 0 | 4 | 4 | 0 | 0 |
| 9 | 16 | 4 | 8 | 7 | 5 | 4 | 3 | 4 |
| 11 | 16 | 4 | 10 | 5 | 6 | 5 | 2 | 3 |
| 12 | 16 | 4 | 11 | 4 | 6 | 6 | 2 | 2 |
| 13 | 16 | 4 | 12 | 3 | 7 | 6 | 1 | 2 |
| 15 | 16 | 4 | 14 | 1 | 8 | 7 | 0 | 1 |
| 16 | 16 | 4 | 15 | 0 | 8 | 8 | 0 | 0 |
| 17 | 32 | 5 | 16 | 15 | 9 | 8 | 7 | 8 |

### 5. Pre-Exam Comparison Checks

- **Seeding vs Bye:** A bye grants automatic entry to Round 2 to balance brackets mathematically; seeding places known strong teams intentionally into distant halves/quarters so elite favourites avoid early clashes. A team can receive **both** seeding and a bye.
- **Intramural vs Extramural:** *Intra-* means inside one institution (mass inclusion, fun, house spirit); *Extra-* means outside across multiple schools (high competition, scouting, regional pride).
- **Cyclic vs Staircase League:** Cyclic rotates teams around a fixed position and needs a dummy bye for odd N; Staircase builds descending pairing columns without byes and never displays round-by-round schedules automatically.

### 6. CBSE 5-Mark Fixture Drawing Rubric

1. Write every formula explicitly and compute **Total Matches, Rounds, Upper/Lower Teams, Total Byes, and Upper/Lower Byes** before drawing a single line.
2. Leave generous vertical spacing between teams so Round 2, 3, and 4 connector brackets never overlap.
3. Draw a clear dashed horizontal divider line between **Upper Half** and **Lower Half**.
4. Label each bye explicitly as **“BYE 1”, “BYE 2”** directly beside the team number in Round 1.
5. Check every single round total at the end: the number of match brackets drawn MUST equal \`N − 1\` exactly!

### 7. Common Examination Mistakes to Eliminate

- Counting matches incorrectly for double league (using N(N−1)/2 instead of N(N−1)).
- Giving the extra bye to the Upper Half instead of the Lower Half when B is odd.
- Placing team 1 directly against team 2 when one of them holds a bye (bye teams jump straight into Round 2!).
- Confusing **Tabular Method** with **Cyclic Method** when asked to demonstrate round rotation.
- Forgetting post-event committees like financial settlement, certificate distribution, and record archiving.

### 8. Final Self-Audit Checklist

- Can I name and define all 5 functions of sports management with school sports examples?
- Can I assign 2–3 distinct duties to pre-, during-, and post-tournament committees?
- Can I draw complete brackets cleanly for 11, 13, 15, 17, 19, and 21 teams without checking notes?
- Can I compute standings using both British and American percentage methods?
- Can I outline 4 objectives each for Intramural and Extramural programmes?

### 9. Combination Tournaments & Tabular Method Quick Notes

Combination tournaments pair two formats when team counts are large and spread across multiple zones or states, ensuring fair qualification without exhausting time budgets:
- **Knock-Out cum Knock-Out:** Zones run elimination brackets first; zonal champions play an inter-zone knock-out final stage.
- **League cum League:** Zones run round-robin pools first; pool winners advance into a second round-robin championship group (common in cricket world series).
- **Knock-Out cum League:** Early elimination rapidly trims large entries down to four or eight finalists who then play a fair league finish.
- **League cum Knock-Out:** Balanced round-robin group stages qualify top finishers into thrilling semi-finals and finals (FIFA World Cup / IPL style).

**Tabular Method Rule:** Draw a square grid of size (N + 1) × (N + 1) when N is even, or (N + 2) × (N + 2) when N is odd (adding a final **Bye** column). Fill diagonal cells with slashes, populate round numbers progressively across rows above the diagonal, and double-check that every team plays exactly once per round.

### 10. Rapid Solved Verification — 11 Teams & 19 Teams

- **N = 11 Teams (Knock-Out):** Matches = 11 − 1 = **10**. Next power of 2 is 16 (2⁴) → **4 rounds**. Total Byes = 16 − 11 = **5**. Upper Half teams = (11 + 1)/2 = **6**; Lower Half teams = (11 − 1)/2 = **5**. Upper Half Byes = (5 − 1)/2 = **2**; Lower Half Byes = (5 + 1)/2 = **3**. Bye order: Team 11, Team 1, Team 7, Team 6, Team 10.
- **N = 19 Teams (Knock-Out):** Matches = 19 − 1 = **18**. Next power of 2 is 32 (2⁵) → **5 rounds**. Total Byes = 32 − 19 = **13**. Upper Half teams = (19 + 1)/2 = **10**; Lower Half teams = (19 − 1)/2 = **9**. Upper Half Byes = (13 − 1)/2 = **6**; Lower Half Byes = (13 + 1)/2 = **7**.

### 11. CBSE Practical & Viva Voce Rapid-Fire Prompts

- *Why is a bye given instead of letting one team play extra preliminary rounds?* To adjust non-power-of-two entries cleanly into Round 2 without penalizing teams through unequal fatigue.
- *Which committee approves the official rulebook and dimensions of playing courts?* The **Technical Committee**, acting prior to opening ceremonies.
- *Name two community sports runs and their primary social purpose.* **Run for Health** (promoting preventive cardiovascular fitness across age groups) and **Run for Unity** (fostering national integration and civic solidarity).
`;

const PE_MINDMAP: MindMapData = {
  centralTitle: 'Management of Sporting Events (Class 12 PE)',
  overview:
    'Comprehensive visual framework covering sports event administration, planning-to-controlling workflow, tournament committees, knock-out fixture mathematics, league scheduling methods, and intramural/extramural programmes.',
  branches: [
    {
      id: 'pe1', title: '1. Management Functions', summary: 'Five interdependent pillars turning a sports concept into a smooth live championship.',
      children: [
        { id: 'pe1-1', label: 'Planning & Organizing', explanation: 'Planning defines budgets, objectives, rules, dates, and contingency plans before execution. Organizing builds the committee hierarchy and allocates equipment, venues, and formal authority.', examTip: 'Planning acts as the blueprint; organizing turns the blueprint into roles.' },
        { id: 'pe1-2', label: 'Staffing & Directing', explanation: 'Staffing deploys certified officials, medical teams, scorers, and volunteers. Directing leads, coordinates, and motivates personnel during intense live competition.', examTip: 'Always pair staffing with competence matching and safety.' },
        { id: 'pe1-3', label: 'Controlling', explanation: 'Controlling measures actual timings, expenditures, officiating quality, and safety compliance against original plans and triggers prompt corrective action.', examTip: 'Closing audits feed directly into next year’s planning cycle.' },
      ],
    },
    {
      id: 'pe2', title: '2. Event Committees', summary: 'Chronological delegation across pre-, during-, and post-tournament phases.',
      children: [
        { id: 'pe2-1', label: 'Pre-Tournament Bodies', explanation: 'Includes Finance, Technical, Publicity, Ground/Equipment, and Boarding & Lodging committees responsible for invitations, fixtures, press coverage, and playing surface checks.', examTip: 'Technical committee confirms rulebooks and field dimensions.' },
        { id: 'pe2-2', label: 'During-Tournament Bodies', explanation: 'Reception, Officiating/Referee, First Aid & Medical, Refreshment, and Announcement committees sustain fair play, hydration, injury care, and spectator engagement.', examTip: 'Always cite First Aid & Medical readiness in safety questions.' },
        { id: 'pe2-3', label: 'Post-Tournament Bodies', explanation: 'Prize Distribution, Record Archiving, and Finance Settlement teams award medals, publish certified scores, reconcile invoices, and retrieve all gear.', examTip: 'Never skip post-tournament duties in 5-mark committee questions.' },
      ],
    },
    {
      id: 'pe3', title: '3. Knock-Out Mathematics', summary: 'Rapid elimination format requiring exact half-splits, power-of-2 rounds, and bye placement.',
      children: [
        { id: 'pe3-1', label: 'Matches, Rounds & Byes', explanation: 'Total matches always equal N − 1. Choose smallest power of 2 ≥ N to obtain round count k, and subtract N from 2ᵏ to compute total byes.', examTip: 'When N equals 8, 16, or 32, total byes are strictly zero.' },
        { id: 'pe3-2', label: 'Upper & Lower Half Formulas', explanation: 'For odd N, Upper Half receives (N+1)/2 teams and Lower receives (N−1)/2. Conversely, for odd byes B, Lower Half receives (B+1)/2 and Upper gets (B−1)/2.', examTip: 'Teams favour Upper; Byes favour Lower.' },
        { id: 'pe3-3', label: '4-Step Bye Sequence', explanation: 'Assign Byes cyclically: Bottom of Lower, Top of Upper, Top of Lower, Bottom of Upper. Continue inward symmetrically until every bye is placed.', examTip: 'Number each bye clearly (B1, B2, B3...) directly on the draw.' },
      ],
    },
    {
      id: 'pe4', title: '4. Seeding & Formats', summary: 'Protecting competitive balance and choosing between elimination and round-robin schedules.',
      children: [
        { id: 'pe4-1', label: 'Seeding & Special Seeding', explanation: 'Seeding positions previous champions and strong teams into opposite halves so top contenders meet late. Special seeding lets elite teams enter straight into quarter- or semi-finals.', examTip: 'Draw comparison cleanly between regular bye and seeding.' },
        { id: 'pe4-2', label: 'Single vs Double League', explanation: 'Single league plays N(N−1)/2 matches so every pair clashes once. Double league plays N(N−1) matches (home and away), producing the fairest standings.', examTip: 'League formats minimize upset luck but demand more days and budget.' },
        { id: 'pe4-3', label: 'Cyclic & Staircase Methods', explanation: 'Cyclic fixes Team 1 and rotates others clockwise per round (adding a dummy bye if N is odd). Staircase plots triangular step pairings without byes.', examTip: 'Specify round count: N−1 for even N, N for odd N.' },
      ],
    },
    {
      id: 'pe5', title: '5. Points & Tie-Breaking', summary: 'Objective standing calculations resolving champions in round-robin leagues.',
      children: [
        { id: 'pe5-1', label: 'Standard Scoring', explanation: 'Award 2 points per victory, 1 point per draw or tie, and 0 points per defeat. Highest aggregate point total secures the championship.', examTip: 'Always double-check total matches played column sums evenly.' },
        { id: 'pe5-2', label: 'British Method', explanation: 'Divides total points obtained by maximum possible points and multiplies by 100. Useful whenever all teams have completed equal or unequal rounds.', examTip: 'Max points = Matches played × 2.' },
        { id: 'pe5-3', label: 'American Method', explanation: 'Divides matches won strictly by total matches played multiplied by 100, excluding draws from numerator scoring calculations.', examTip: 'Clearly mention which formula is requested in numerical questions.' },
      ],
    },
    {
      id: 'pe6', title: '6. Intramural & Extramural', summary: 'Complementary school competition pathways promoting inclusion and competitive mastery.',
      children: [
        { id: 'pe6-1', label: 'Intramural Objectives', explanation: 'Conducted strictly inside one school campus to ensure mass participation, discover hidden talent, develop leadership, and nurture healthy recreation.', examTip: 'Think House Matches and Annual Sports Day.' },
        { id: 'pe6-2', label: 'Extramural Objectives', explanation: 'Inter-school meets across districts, zones, and nationals elevate standard of play, share coaching techniques, and build sportsmanship across regions.', examTip: 'Examples include CBSE Clusters and National School Games.' },
        { id: 'pe6-3', label: 'Community Sports Programmes', explanation: 'Run for Fun, Health Runs, Run for Unity, and Awareness Runs leverage non-competitive mass participation to promote preventive healthcare and social cohesion.', examTip: 'Distinguish community runs from medal-driven tournament brackets.' },
      ],
    },
    {
      id: 'pe7', title: '7. Combination & Tabular Formats', summary: 'Hybrid multi-stage championships, matrix scheduling grids, and mass-participation event governance.',
      children: [
        { id: 'pe7-1', label: 'Four Combination Types', explanation: 'Large national events combine stages across four standard pairings: Knock-Out cum Knock-Out, League cum League, Knock-Out cum League, and League cum Knock-Out. Grouping early rounds regionally slashes travel expense while reserving high-stakes round-robin or elimination finals to crown the deserving national champion.', examTip: 'Identify FIFA World Cup groups-to-knockouts as a textbook League cum Knock-Out example.' },
        { id: 'pe7-2', label: 'Tabular Method Grid', explanation: 'Instead of rotating names around a fixed anchor, the Tabular Method constructs an (N+1) square matrix for even N or an (N+2) matrix with an extra Bye column for odd N. Numbers inserted above the shaded diagonal reveal exact round assignments for every pair of competing teams without duplication.', examTip: 'Check that no team number repeats inside the same round number across the entire grid.' },
        { id: 'pe7-3', label: 'Special Seeding Strategy', explanation: 'Unlike ordinary seeding that simply separates strong contenders into distant brackets, special seeding grants defending champions or top-ranked teams direct entry into later stages such as quarter-finals or semi-finals. This conserves athlete recovery and guarantees marquee television matchups during peak tournament days.', examTip: 'Note clearly on bracket diagrams when a specially seeded team bypasses Rounds 1 and 2.' },
        { id: 'pe7-4', label: 'Health Runs & Safety Protocol', explanation: 'Mass community events such as Sports Day, Health Runs, Run for Fun, Run for Specific Causes, and Run for Unity require route barricading, ambulance checkpoints, oral rehydration stations every two kilometres, age-bracket start waves, and volunteer marshals to ensure safe, inclusive civic participation.', examTip: 'Include inclusivity, preventive fitness, and community awareness whenever writing 3-mark answers on Sports Day or Health Runs.' },
      ],
    },
  ],
};

function makeFlagshipRecord(raw: FlagshipRaw): StoredTopicContent {
  return {
    topicId: raw.topicId,
    subjectId: raw.subjectId,
    chapterId: raw.chapterId,
    classLevel: raw.classLevel,
    language: 'en',
    detailedMarkdown: raw.detailedMarkdown,
    revisionMarkdown: raw.revisionMarkdown,
    mindMapData: raw.mindMapData,
    detailedWordCount: countMeaningfulWords(raw.detailedMarkdown),
    revisionWordCount: countMeaningfulWords(raw.revisionMarkdown),
    mindMapWordCount: countMindMapWords(raw.mindMapData),
    status: 'approved',
    updatedBy: 'SatyaRaj ONE Academic Board',
    source: 'flagship',
  };
}

const FLAGSHIP_RECORDS: Record<string, StoredTopicContent> = {
  'c12-phy-coulomb-gauss__en': makeFlagshipRecord({
    topicId: 'c12-phy-coulomb-gauss',
    subjectId: 'c12-phy',
    chapterId: 'c12-phy-ch1',
    classLevel: 12,
    detailedMarkdown: PHY_DETAILED,
    revisionMarkdown: PHY_REVISION,
    mindMapData: PHY_MINDMAP,
  }),
  'c12-am-modular__en': makeFlagshipRecord({
    topicId: 'c12-am-modular',
    subjectId: 'c12-app-math',
    chapterId: 'c12-am-ch1',
    classLevel: 12,
    detailedMarkdown: AM_DETAILED,
    revisionMarkdown: AM_REVISION,
    mindMapData: AM_MINDMAP,
  }),
  'c12-pe-tournaments__en': makeFlagshipRecord({
    topicId: 'c12-pe-tournaments',
    subjectId: 'c12-pe',
    chapterId: 'c12-pe-ch1',
    classLevel: 12,
    detailedMarkdown: PE_DETAILED,
    revisionMarkdown: PE_REVISION,
    mindMapData: PE_MINDMAP,
  }),
};

export function getFlagshipContent(
  topicId: string,
  language: StudyLanguage,
): StoredTopicContent | null {
  const key = `${topicId}__${language}`;
  return FLAGSHIP_RECORDS[key] || null;
}

export function listAllFlagshipContents(): StoredTopicContent[] {
  return Object.values(FLAGSHIP_RECORDS);
}
