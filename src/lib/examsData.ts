export interface ExamSpec {
  totalQuestions: string;
  durationMinutes: number;
  durationText: string;
  markingScheme: string;
  positiveMark: number;
  negativeMark: number;
  negativePercentage: string;
  examMode: string;
  frequency: string;
}

export interface ExamSubject {
  name: string;
  weightage: string;
  questionCount: string;
  highYieldTopics: string[];
}

export interface ExamItem {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  category: 'MEDICAL' | 'ENGINEERING' | 'CIVIL_SERVICES' | 'MANAGEMENT' | 'FOUNDATION';
  categoryLabel: string;
  conductingBody: string;
  badge: string;
  icon: string;
  accentColor: string;
  bgGradient: string;
  bannerImage?: string;
  description: string;
  specs: ExamSpec;
  highYieldSubjects: ExamSubject[];
  patternOverview: {
    questionFormat: string;
    sections: string;
    languages: string[];
    passCriteria: string;
  };
  strategyTips: string[];
  faqs: { question: string; answer: string }[];
  competeGoal?: 'MEDICAL_PG' | 'MBBS_1ST_PROF' | 'FMGE';
}

export const ALL_EXAMS: ExamItem[] = [
  // =========================================================================
  // MEDICAL & HEALTHCARE
  // =========================================================================
  {
    slug: 'neet-pg',
    name: 'NEET-PG 2026',
    shortName: 'NEET-PG',
    tagline: 'National Eligibility cum Entrance Test for MD / MS / DNB Admissions',
    category: 'MEDICAL',
    categoryLabel: 'Medical PG',
    conductingBody: 'National Board of Examinations in Medical Sciences (NBEMS)',
    badge: 'National Ranker',
    icon: '🩺',
    accentColor: 'indigo',
    bgGradient: 'from-indigo-600 to-violet-700',
    description:
      'NEET-PG is India’s premier computer-based entrance examination for medical graduates seeking admission to postgraduate MD, MS, PG Diploma, and DNB programs across government and private medical institutions nationwide.',
    specs: {
      totalQuestions: '200 Questions',
      durationMinutes: 210,
      durationText: '3 Hours 30 Minutes',
      markingScheme: '+4 Correct • −1 Incorrect',
      positiveMark: 4.0,
      negativeMark: 1.0,
      negativePercentage: '25% Negative Marking',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Once a year (Annual)',
    },
    highYieldSubjects: [
      {
        name: 'General Medicine & Dermatology',
        weightage: '20%',
        questionCount: '35–45 Qs',
        highYieldTopics: ['Cardiology STEMI/NSTEMI', 'Nephrology AKI/CKD', 'Endocrinology', 'Autoimmune Disorders'],
      },
      {
        name: 'General Surgery & Orthopedics',
        weightage: '18%',
        questionCount: '30–40 Qs',
        highYieldTopics: ['Acute Abdomen', 'Trauma ATLS', 'Colorectal Carcinoma', 'Fracture Classifications'],
      },
      {
        name: 'Obstetrics & Gynecology',
        weightage: '15%',
        questionCount: '25–30 Qs',
        highYieldTopics: ['Preeclampsia & Eclampsia', 'PPH Management', 'Ovarian Malignancies', 'Contraception'],
      },
      {
        name: 'Pathology & Pharmacology',
        weightage: '16%',
        questionCount: '30–35 Qs',
        highYieldTopics: ['Neoplasia Biomarkers', 'Autonomic Nervous System', 'Antineoplastics', 'Hematology RS Cells'],
      },
      {
        name: 'PSM (Community Medicine)',
        weightage: '12%',
        questionCount: '20–25 Qs',
        highYieldTopics: ['Epidemiological Study Designs', 'Biostatistics', 'National Health Programs', 'Vaccine Cold Chain'],
      },
    ],
    patternOverview: {
      questionFormat: 'Clinical vignette single-response MCQs, image-based diagnostic cases, and match-the-column items.',
      sections: 'Single session divided into timed sections without intra-section backtracking.',
      languages: ['English'],
      passCriteria: '50th Percentile for General / EWS, 40th Percentile for Reserved Categories.',
    },
    strategyTips: [
      'Prioritize clinical case vignettes: read the final line of the question stem first to understand what is being asked before reading the lab values.',
      'Negative marking is decisive: with −1 for each incorrect attempt, aggressive blind guessing lowers rank exponentially. Use educated elimination.',
      'Practice image-based clinical diagnoses: radiology CT/MRI, histology slides, ECG strips, and clinical photography.',
    ],
    faqs: [
      {
        question: 'How is the ranking decided in NEET-PG in case of tie scores?',
        answer: 'Ties are resolved by: (1) higher number of correct responses, (2) fewer negative marks across the paper, (3) older candidate age, and (4) higher aggregate MBBS professional marks.',
      },
      {
        question: 'Does GrandTest support NEET-PG negative marking and timing?',
        answer: 'Yes! GrandTest exactly simulates the +4 / −1 marking scheme, 210-minute countdowns, live percentile ranking, and section-by-section analysis.',
      },
    ],
    competeGoal: 'MEDICAL_PG',
  },
  {
    slug: 'ini-cet',
    name: 'INI-CET 2026',
    shortName: 'INI-CET',
    tagline: 'Combined Entrance Exam for AIIMS, JIPMER, PGIMER & NIMHANS',
    category: 'MEDICAL',
    categoryLabel: 'Super Specialty / INIs',
    conductingBody: 'All India Institute of Medical Sciences (AIIMS New Delhi)',
    badge: 'AIIMS / JIPMER / PGIMER',
    icon: '🏥',
    accentColor: 'rose',
    bgGradient: 'from-rose-600 to-red-800',
    description:
      'INI-CET is the combined entrance test for admission to postgraduate medical programs (MD, MS, MCh 6yrs, DM 6yrs, MDS) at Institutes of National Importance including AIIMS New Delhi, all new AIIMS institutes, JIPMER Puducherry, PGIMER Chandigarh, and NIMHANS Bengaluru.',
    specs: {
      totalQuestions: '200 Questions',
      durationMinutes: 180,
      durationText: '3 Hours (180 Minutes)',
      markingScheme: '+1 Correct • −0.33 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.33,
      negativePercentage: '33.3% Negative Marking',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Twice a year (May & November Sessions)',
    },
    highYieldSubjects: [
      {
        name: 'Basic Sciences (Anat, Physio, Biochem)',
        weightage: '22%',
        questionCount: '40–45 Qs',
        highYieldTopics: ['Molecular Genetics & Blotting', 'Neuroanatomy Pathways', 'Renal Acid-Base Balance', 'Enzymology'],
      },
      {
        name: 'Para-Clinical (Patho, Pharma, Micro, FMT)',
        weightage: '28%',
        questionCount: '55–60 Qs',
        highYieldTopics: ['Flow Cytometry & Cytogenetics', 'Immunology & Virological Diagnostic Panels', 'Thanatology & Toxicology', 'Novel Targeted Monoclonal Antibodies'],
      },
      {
        name: 'Clinical Specialties (Med, Surg, Peds, OBG, Ortho, ENT, Ophtha, Psych)',
        weightage: '50%',
        questionCount: '95–100 Qs',
        highYieldTopics: ['Emergency Resuscitation & Poisoning', 'Pediatric Inborn Errors', 'Operative Steps & Instruments', 'Psychiatric DSM-5 Criteria'],
      },
    ],
    patternOverview: {
      questionFormat: 'Single correct choice, multiple true/false, match-the-following, sequencing questions, and clinical image sets.',
      sections: 'Single continuous paper with 200 questions.',
      languages: ['English'],
      passCriteria: '50th Percentile for General/OBC/EWS candidates; 45th Percentile for SC/ST/PwD.',
    },
    strategyTips: [
      'INI-CET features heavy basic science integration: clinical scenarios will routinely question the underlying receptor, gene, or enzyme mechanism.',
      'Master multiple correct and matrix questions: AIIMS frequently uses multiple-correct option structures.',
      'Practice high speed: 200 questions in 180 minutes means less than 54 seconds per question.',
    ],
    faqs: [
      {
        question: 'How often is INI-CET conducted?',
        answer: 'INI-CET is conducted twice annually: the January session (held in November) and the July session (held in May).',
      },
      {
        question: 'Can I upload past INI-CET recall papers on GrandTest?',
        answer: 'Yes! GrandTest features automatic multi-engine ingestion for coaching formats (e.g. PrepLadder INI-CET papers) with 100% question and answer preservation.',
      },
    ],
    competeGoal: 'MEDICAL_PG',
  },
  {
    slug: 'fmge',
    name: 'FMGE 2026',
    shortName: 'FMGE',
    tagline: 'Foreign Medical Graduate Examination / Medical Screening Test',
    category: 'MEDICAL',
    categoryLabel: 'Medical Licensing',
    conductingBody: 'National Board of Examinations in Medical Sciences (NBEMS)',
    badge: 'Licensing Exam',
    icon: '🌐',
    accentColor: 'emerald',
    bgGradient: 'from-emerald-600 to-teal-700',
    description:
      'The Foreign Medical Graduate Examination (FMGE) is the mandatory screening test conducted by NBEMS for Indian citizens and Overseas Citizens of India holding primary medical degrees from foreign universities seeking permanent medical registration in India.',
    specs: {
      totalQuestions: '300 Questions (2 Parts of 150 Qs)',
      durationMinutes: 300,
      durationText: '5 Hours (Two 2.5-hour sessions)',
      markingScheme: '+1 Correct • 0 Incorrect (No Negative Marking)',
      positiveMark: 1.0,
      negativeMark: 0.0,
      negativePercentage: 'Zero Negative Penalty (Attempt 100%)',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Twice a year (June & December Sessions)',
    },
    highYieldSubjects: [
      {
        name: 'Pre & Para-Clinical Subjects (Part 1)',
        weightage: '50%',
        questionCount: '150 Qs',
        highYieldTopics: ['Gross Anatomy & Embryology', 'General Pharmacology', 'Infectious Pathology', 'Microbiology Culture Panels'],
      },
      {
        name: 'Clinical Subjects (Part 2)',
        weightage: '50%',
        questionCount: '150 Qs',
        highYieldTopics: ['Internal Medicine & Therapeutics', 'General Surgery & Trauma', 'Obstetrics & Labor Management', 'Pediatric Milestones'],
      },
    ],
    patternOverview: {
      questionFormat: 'Standard 4-option single choice MCQs covering all 19 medical subjects.',
      sections: 'Part A (150 Qs) in morning session + Part B (150 Qs) in afternoon session.',
      languages: ['English'],
      passCriteria: 'Qualifying score of exactly 150 / 300 marks (50%) with no negative marking.',
    },
    strategyTips: [
      'Zero negative penalty: Students MUST attempt all 300 questions. Leaving even a single question blank directly wastes potential marks.',
      'Focus on high-yield repeating concepts: Community medicine (PSM), Obstetrics, and Pharmacology account for over 35% of the total score.',
      'Speed and stamina: Sustaining focus through 300 questions requires stamina training through simulated 150-question Grand Mocks.',
    ],
    faqs: [
      {
        question: 'Is there any negative marking in FMGE?',
        answer: 'No. FMGE carries zero negative marking. Correct answers are awarded +1 mark, and wrong or skipped answers receive 0 marks.',
      },
      {
        question: 'What is the passing cut-off for FMGE?',
        answer: 'The candidate must score a minimum of 150 marks out of 300 to qualify.',
      },
    ],
    competeGoal: 'FMGE',
  },
  {
    slug: 'neet-ug',
    name: 'NEET-UG 2026',
    shortName: 'NEET-UG',
    tagline: 'Undergraduate Entrance for MBBS, BDS, BAMS, BHMS Admissions',
    category: 'MEDICAL',
    categoryLabel: 'Medical UG',
    conductingBody: 'National Testing Agency (NTA)',
    badge: 'Pre-Medical',
    icon: '🧬',
    accentColor: 'blue',
    bgGradient: 'from-blue-600 to-cyan-700',
    description:
      'NEET-UG is India’s sole undergraduate entrance exam for admission to MBBS, BDS, AYUSH, and veterinary seats in top medical colleges including AIIMS, JIPMER, and central/state government medical universities.',
    specs: {
      totalQuestions: '200 Questions (Attempt 180 Qs)',
      durationMinutes: 200,
      durationText: '3 Hours 20 Minutes (200 mins)',
      markingScheme: '+4 Correct • −1 Incorrect',
      positiveMark: 4.0,
      negativeMark: 1.0,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Pen & Paper OMR / CBT Prep',
      frequency: 'Once a year (Annual in May)',
    },
    highYieldSubjects: [
      {
        name: 'Biology (Botany & Zoology)',
        weightage: '50%',
        questionCount: '90 Qs (360 Marks)',
        highYieldTopics: ['Human Physiology', 'Genetics & Evolution', 'Cell Biology & Biomolecules', 'Ecology & Biodiversity'],
      },
      {
        name: 'Chemistry (Physical, Organic, Inorganic)',
        weightage: '25%',
        questionCount: '45 Qs (180 Marks)',
        highYieldTopics: ['Chemical Bonding & Coordination Compounds', 'GOC & Reaction Mechanisms', 'Thermodynamics & Equilibrium', 'Electrochemistry'],
      },
      {
        name: 'Physics (Mechanics, Electrodynamics, Modern Physics)',
        weightage: '25%',
        questionCount: '45 Qs (180 Marks)',
        highYieldTopics: ['Rotational Motion & Laws of Motion', 'Current Electricity & Magnetism', 'Ray & Wave Optics', 'Semiconductors & Nuclear Physics'],
      },
    ],
    patternOverview: {
      questionFormat: 'NCERT-aligned MCQs, assertion-reasoning, diagram-based questions, and statement evaluations.',
      sections: 'Section A (35 mandatory questions) + Section B (15 questions, attempt any 10) for each subject.',
      languages: ['English', 'Hindi', 'Assamese', 'Bengali', 'Gujarati', 'Kannada', 'Malayalam', 'Marathi', 'Odia', 'Punjabi', 'Tamil', 'Telugu', 'Urdu'],
      passCriteria: '50th percentile for General category (typically 135–145 marks out of 720).',
    },
    strategyTips: [
      'Master Biology NCERT line-by-line: Over 90% of Biology questions are verbatim from NCERT textbooks.',
      'Maximize accuracy in Physics Section A: Avoid reckless attempts on complex calculation-heavy problems.',
      'Time management: Target solving Biology in under 45 minutes to reserve 75 minutes for Physics and 50 minutes for Chemistry.',
    ],
    faqs: [
      {
        question: 'What is the maximum possible score in NEET-UG?',
        answer: 'The total maximum score is 720 marks (180 attempted questions × 4 marks).',
      },
    ],
  },
  {
    slug: 'usmle-step-1',
    name: 'USMLE Step 1',
    shortName: 'USMLE Step 1',
    tagline: 'United States Medical Licensing Examination — Foundational Clinical Sciences',
    category: 'MEDICAL',
    categoryLabel: 'US Licensing',
    conductingBody: 'Federation of State Medical Boards (FSMB) & NBME',
    badge: 'International / Pass-Fail',
    icon: '🇺🇸',
    accentColor: 'cyan',
    bgGradient: 'from-cyan-600 to-blue-800',
    description:
      'USMLE Step 1 assesses whether medical students and graduates understand and can apply foundational principles of basic sciences to the practice of medicine, with special emphasis on principles and mechanisms underlying health, disease, and modes of therapy.',
    specs: {
      totalQuestions: 'Up to 280 Questions (7 blocks of 40 Qs)',
      durationMinutes: 420,
      durationText: '8 Hours (including 45 mins break time)',
      markingScheme: 'Pass / Fail Outcome (Passing standard: 196 scaled score)',
      positiveMark: 1.0,
      negativeMark: 0.0,
      negativePercentage: 'No Negative Marking',
      examMode: 'Prometric Computer Based Test (CBT)',
      frequency: 'Year-round on demand',
    },
    highYieldSubjects: [
      {
        name: 'Pathology & Pathophysiology',
        weightage: '45–55%',
        questionCount: '120–140 Qs',
        highYieldTopics: ['Cardiovascular System', 'Gastrointestinal & Hepatic', 'Renal Physiology & Tubulopathies', 'Hemato-Oncology'],
      },
      {
        name: 'Pharmacology & Mechanism of Action',
        weightage: '15–20%',
        questionCount: '40–50 Qs',
        highYieldTopics: ['Autonomic Receptors', 'Antimicrobial Resistance Mechanisms', 'Toxicology Antidotes', 'Neuropharmacology'],
      },
      {
        name: 'Microbiology & Immunology',
        weightage: '15–20%',
        questionCount: '40–50 Qs',
        highYieldTopics: ['Hypersensitivity Reactions', 'Opportunistic Mycoses', 'Viral Capsids & Genetics', 'Immunodeficiency Syndromes'],
      },
    ],
    patternOverview: {
      questionFormat: 'In-depth clinical vignette multi-step reasoning items with lab value reference panels and multimedia.',
      sections: '7 blocks of 40 questions each (60 minutes per block).',
      languages: ['English'],
      passCriteria: 'Reported as PASS / FAIL (Pass standard corresponds to approximately 60–65% correct).',
    },
    strategyTips: [
      'Two-step and three-step reasoning: Step 1 rarely asks "What is the diagnosis?". It asks for the mechanism of the enzyme inhibited by the drug used to treat the condition diagnosed.',
      'Train stamina: Completing seven 40-question blocks in an 8-hour window requires regular full-length testing.',
    ],
    faqs: [
      {
        question: 'Is USMLE Step 1 scored or Pass/Fail?',
        answer: 'Since January 2022, USMLE Step 1 is reported as Pass/Fail only.',
      },
    ],
    competeGoal: 'MEDICAL_PG',
  },
  {
    slug: 'mbbs-1st-prof',
    name: 'MBBS 1st Prof Exam',
    shortName: 'MBBS 1st Prof',
    tagline: 'University Assessments for 1st Year Medical Students',
    category: 'MEDICAL',
    categoryLabel: 'University Prof',
    conductingBody: 'NMC / State Health Universities (MUHS, RGUHS, KGMU, WBUHS)',
    badge: 'Foundation Prof',
    icon: '🔬',
    accentColor: 'violet',
    bgGradient: 'from-violet-600 to-purple-800',
    description:
      'The 1st Professional MBBS assessment evaluates fundamental anatomical, physiological, and biochemical sciences through structured MCQs, OSPE/OSCE, and clinical reasoning modules as per NMC CBME curriculum guidelines.',
    specs: {
      totalQuestions: '100 Questions',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+4 Correct • −1 Incorrect',
      positiveMark: 4.0,
      negativeMark: 1.0,
      negativePercentage: '25% Negative Penalty',
      examMode: 'University Written + Online Mock Arena',
      frequency: 'Annual University Session',
    },
    highYieldSubjects: [
      {
        name: 'Human Anatomy',
        weightage: '35%',
        questionCount: '35 Qs',
        highYieldTopics: ['Upper & Lower Limb Innervation', 'Head & Neck Cranial Nerves', 'Neuroanatomy Tracts', 'Embryology Pharyngeal Arches'],
      },
      {
        name: 'Human Physiology',
        weightage: '35%',
        questionCount: '35 Qs',
        highYieldTopics: ['Cardiac Cycle & Action Potentials', 'Renal Clearance & Countercurrent', 'Respiratory Compliance', 'Endocrine Feedback'],
      },
      {
        name: 'Medical Biochemistry',
        weightage: '30%',
        questionCount: '30 Qs',
        highYieldTopics: ['Enzyme Kinetics & Inhibitors', 'Metabolic Cycles (Glycolysis, Krebs, Urea)', 'Lipoproteins & Dyslipidemia', 'Vitamins & Cofactors'],
      },
    ],
    patternOverview: {
      questionFormat: 'Clinical vignette MCQs, diagram identification, and CBME-aligned problem-based questions.',
      sections: '3 distinct modules: Anatomy, Physiology, and Biochemistry.',
      languages: ['English'],
      passCriteria: '50% aggregate score across internal assessment and theory.',
    },
    strategyTips: [
      'Focus on high-yield diagrams: cross-sections of brainstem, spinal cord laminations, cardiac pressure-volume loops.',
      'Practice Compete 1v1 on MBBS 1st Prof to test daily recall with your batchmates.',
    ],
    faqs: [
      {
        question: 'Does GrandTest have specific questions for 1st Prof?',
        answer: 'Yes! GrandTest Compete includes a dedicated MBBS 1st Prof mode featuring high-yield Anatomy, Physiology, and Biochemistry questions.',
      },
    ],
    competeGoal: 'MBBS_1ST_PROF',
  },

  // =========================================================================
  // ENGINEERING & TECHNOLOGY
  // =========================================================================
  {
    slug: 'jee-main',
    name: 'JEE Main 2026',
    shortName: 'JEE Main',
    tagline: 'Joint Entrance Examination for NITs, IIITs, CFTIs & JEE Advanced Qualification',
    category: 'ENGINEERING',
    categoryLabel: 'Engineering',
    conductingBody: 'National Testing Agency (NTA)',
    badge: 'Premier Engineering',
    icon: '⚡',
    accentColor: 'amber',
    bgGradient: 'from-amber-500 to-orange-700',
    description:
      'JEE Main is the national premier engineering entrance exam in India conducted by NTA for admission to B.Tech / B.E. programs at NITs, IIITs, and Centrally Funded Technical Institutes, and serves as the screening gateway for JEE Advanced.',
    specs: {
      totalQuestions: '90 Questions (Attempt 75 Qs)',
      durationMinutes: 180,
      durationText: '3 Hours (180 Minutes)',
      markingScheme: '+4 Correct • −1 Incorrect',
      positiveMark: 4.0,
      negativeMark: 1.0,
      negativePercentage: '25% Negative Penalty (Applies to Numerical Section too)',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Twice a year (Session 1 in Jan & Session 2 in April)',
    },
    highYieldSubjects: [
      {
        name: 'Mathematics',
        weightage: '33.3%',
        questionCount: '25 Qs (100 Marks)',
        highYieldTopics: ['Coordinate Geometry (Conics)', 'Definite Integration & Differential Equations', 'Vector & 3D Geometry', 'Matrices & Determinants'],
      },
      {
        name: 'Physics',
        weightage: '33.3%',
        questionCount: '25 Qs (100 Marks)',
        highYieldTopics: ['Current Electricity & EMI', 'Thermodynamics & KTG', 'Ray & Wave Optics', 'Modern Physics & Semiconductors'],
      },
      {
        name: 'Chemistry',
        weightage: '33.3%',
        questionCount: '25 Qs (100 Marks)',
        highYieldTopics: ['Chemical Bonding & Molecular Structure', 'Coordination Compounds', 'Organic Reactions & Mechanisms', 'Electrochemistry & Solutions'],
      },
    ],
    patternOverview: {
      questionFormat: '20 Single Choice MCQs + 10 Numerical Value Questions (attempt any 5) per subject.',
      sections: 'Physics, Chemistry, and Mathematics.',
      languages: ['English', 'Hindi', 'Assamese', 'Bengali', 'Gujarati', 'Kannada', 'Malayalam', 'Marathi', 'Odia', 'Punjabi', 'Tamil', 'Telugu', 'Urdu'],
      passCriteria: 'Percentile-based ranking across shifts with NTA normalisation.',
    },
    strategyTips: [
      'Target Chemistry for maximum speed: Completing Chemistry in 35–40 minutes frees crucial time for lengthier Mathematics problems.',
      'Numerical section caution: Numerical questions now carry −1 negative marking. Calculate with high decimal precision.',
    ],
    faqs: [
      {
        question: 'What is the maximum marks in JEE Main Paper 1?',
        answer: 'The total maximum marks is 300 (75 attempted questions × 4 marks).',
      },
    ],
  },
  {
    slug: 'jee-advanced',
    name: 'JEE Advanced 2026',
    shortName: 'JEE Advanced',
    tagline: 'Premier Entrance Exam for Admissions to the 23 IITs',
    category: 'ENGINEERING',
    categoryLabel: 'IITs Entrance',
    conductingBody: 'IIT Consortium (Zonal Coordinating IIT)',
    badge: 'IIT Admissions',
    icon: '🚀',
    accentColor: 'red',
    bgGradient: 'from-red-600 to-rose-800',
    description:
      'JEE Advanced is India’s most intellectually demanding engineering entrance examination, testing conceptual depth and multi-concept problem solving for top ranks qualifying for admissions across all 23 Indian Institutes of Technology (IITs).',
    specs: {
      totalQuestions: 'Variable (~108 Qs across 2 Papers)',
      durationMinutes: 360,
      durationText: '6 Hours (Paper 1: 3 hrs + Paper 2: 3 hrs)',
      markingScheme: 'Partial Marking (+4 / +3 / +2 / +1 / 0 / −2)',
      positiveMark: 4.0,
      negativeMark: 2.0,
      negativePercentage: 'Severe Negative Penalties (−1 to −2 marks)',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Once a year (Annual in May/June)',
    },
    highYieldSubjects: [
      {
        name: 'Physics',
        weightage: '33.3%',
        questionCount: '~36 Qs',
        highYieldTopics: ['Rigid Body Dynamics & Fluid Mechanics', 'Electromagnetism & Ampere-Maxwell Laws', 'Wave Optics & Interference', 'Thermodynamic Cycles'],
      },
      {
        name: 'Chemistry',
        weightage: '33.3%',
        questionCount: '~36 Qs',
        highYieldTopics: ['Organic Synthesis & Multistep Reactions', 'Qualitative Inorganic Analysis (Salt Analysis)', 'Chemical Kinetics & Catalysis', 'Solid State & Solutions'],
      },
      {
        name: 'Mathematics',
        weightage: '33.3%',
        questionCount: '~36 Qs',
        highYieldTopics: ['Calculus (Limits, Continuity, Optimization)', 'Complex Numbers & Geometry', 'Probability & Combinatorics', 'Differential Equations'],
      },
    ],
    patternOverview: {
      questionFormat: 'Multi-correct options with partial marking, integer numericals, matching lists, and comprehension passages.',
      sections: 'Paper 1 (Morning) and Paper 2 (Afternoon) are mandatory.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Aggregate cutoff + mandatory individual subject cutoffs (typically 10% in each subject).',
    },
    strategyTips: [
      'Take advantage of partial marking in multi-correct questions: If unsure about a fourth option, leaving it unmarked yields +2 or +3 points safely instead of risking −2 for a wrong bubble.',
      'Multi-concept synthesis: Problems deliberately cross-pollinate mechanics with calculus or thermodynamics with chemistry.',
    ],
    faqs: [
      {
        question: 'Who is eligible to take JEE Advanced?',
        answer: 'Only candidates qualifying within the top 2,50,000 ranks in JEE Main are eligible to sit for JEE Advanced.',
      },
    ],
  },
  {
    slug: 'gate-cs',
    name: 'GATE Computer Science 2026',
    shortName: 'GATE CS',
    tagline: 'Graduate Aptitude Test in Engineering for M.Tech at IISc/IITs & PSU Recruitments',
    category: 'ENGINEERING',
    categoryLabel: 'Postgraduate / PSUs',
    conductingBody: 'Indian Institute of Science (IISc) & IITs',
    badge: 'IISc / IIT M.Tech',
    icon: '💻',
    accentColor: 'teal',
    bgGradient: 'from-teal-600 to-emerald-800',
    description:
      'GATE Computer Science and Information Technology evaluates undergraduate engineering competence for master’s/doctoral admissions at IISc, IITs, and NITs, as well as recruitment in premier public sector undertakings (IOCL, NTPC, ONGC, BARC, DRDO).',
    specs: {
      totalQuestions: '65 Questions (10 General Aptitude + 55 Core CS)',
      durationMinutes: 180,
      durationText: '3 Hours (180 Minutes)',
      markingScheme: '1-Mark & 2-Mark Questions (MCQ negative 1/3rd, MSQ/NAT zero negative)',
      positiveMark: 2.0,
      negativeMark: 0.66,
      negativePercentage: '33% on MCQs; 0% on MSQ and NAT',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Once a year (Annual in February)',
    },
    highYieldSubjects: [
      {
        name: 'Data Structures & Algorithms',
        weightage: '15%',
        questionCount: '8–10 Qs',
        highYieldTopics: ['Asymptotic Complexity', 'Dynamic Programming', 'Graph BFS/DFS & Dijkstra', 'Binary Heaps & AVL Trees'],
      },
      {
        name: 'Operating Systems & DBMS',
        weightage: '18%',
        questionCount: '10–12 Qs',
        highYieldTopics: ['CPU Scheduling & Deadlocks', 'Virtual Memory & Paging', 'B+ Trees & Indexing', 'Transactions & Serializability (ACID)'],
      },
      {
        name: 'Theory of Computation & Compiler Design',
        weightage: '14%',
        questionCount: '8–10 Qs',
        highYieldTopics: ['Regular Expressions & DFA/NFA', 'Decidability & Turing Machines', 'LR Parsing & Syntax Directed Translation', 'Code Optimization'],
      },
      {
        name: 'Computer Networks & Computer Organization',
        weightage: '16%',
        questionCount: '9–11 Qs',
        highYieldTopics: ['TCP Congestion & Sliding Window', 'IP Subnetting & Routing', 'Pipelining Hazards & Speedup', 'Cache Memory Mapping'],
      },
      {
        name: 'Engineering Mathematics & Discrete Math',
        weightage: '15%',
        questionCount: '8–10 Qs',
        highYieldTopics: ['Propositional Logic', 'Graph Theory', 'Linear Algebra & Eigenvalues', 'Probability Distributions'],
      },
    ],
    patternOverview: {
      questionFormat: 'Multiple Choice Questions (MCQ), Multiple Select Questions (MSQ), and Numerical Answer Type (NAT).',
      sections: 'General Aptitude (15 marks) + Engineering Mathematics & Core CS (85 marks).',
      languages: ['English'],
      passCriteria: 'GATE Cutoff score (typically 25–28 marks out of 100 for General category).',
    },
    strategyTips: [
      'NAT questions carry zero negative penalty: Attempt all numerical answer questions with precise rounding.',
      'Master Discrete Mathematics and Algorithms: They form the conceptual backbone of half the remaining technical subjects.',
    ],
    faqs: [
      {
        question: 'What is the validity period of a GATE score card?',
        answer: 'A GATE scorecard remains officially valid for admissions for 3 years from the date of announcement of results.',
      },
    ],
  },

  // =========================================================================
  // CIVIL SERVICES & GOVERNMENT
  // =========================================================================
  {
    slug: 'upsc-cse',
    name: 'UPSC Civil Services Prelims 2026',
    shortName: 'UPSC CSE',
    tagline: 'Preliminary Examination for IAS, IPS, IFS & Central Services Recruitment',
    category: 'CIVIL_SERVICES',
    categoryLabel: 'Civil Services',
    conductingBody: 'Union Public Service Commission (UPSC)',
    badge: 'IAS / IPS Selection',
    icon: '🏛️',
    accentColor: 'blue',
    bgGradient: 'from-blue-700 to-indigo-900',
    description:
      'The UPSC Civil Services Examination (CSE) Prelims is the preliminary screening test conducted by UPSC to recruit officers for the prestigious Indian Administrative Service (IAS), Indian Police Service (IPS), Indian Foreign Service (IFS), and other Group A/B Central Services.',
    specs: {
      totalQuestions: '100 Qs (GS Paper 1) + 80 Qs (CSAT Paper 2)',
      durationMinutes: 240,
      durationText: '4 Hours (Two 2-hour papers)',
      markingScheme: '+2 Correct • −0.66 Incorrect (GS Paper 1)',
      positiveMark: 2.0,
      negativeMark: 0.66,
      negativePercentage: '33.3% Negative Marking Penalty',
      examMode: 'Pen & Paper OMR / CBT Prep',
      frequency: 'Once a year (Annual in May/June)',
    },
    highYieldSubjects: [
      {
        name: 'Indian Polity & Governance',
        weightage: '20%',
        questionCount: '15–20 Qs',
        highYieldTopics: ['Fundamental Rights & DPSP', 'Parliamentary Procedures', 'Judicial Review & Basic Structure', 'Constitutional Bodies'],
      },
      {
        name: 'Environment, Ecology & Geography',
        weightage: '25%',
        questionCount: '20–25 Qs',
        highYieldTopics: ['National Parks & Protected Areas', 'Climate Treaties & COP Summits', 'Drainage Systems & Monsoon', 'Soil & Resource Distribution'],
      },
      {
        name: 'Economy & Sustainable Development',
        weightage: '18%',
        questionCount: '15–18 Qs',
        highYieldTopics: ['Monetary Policy & Inflation (RBI)', 'Balance of Payments & Forex', 'Fiscal Deficit & Budgeting', 'Social Sector Schemes'],
      },
      {
        name: 'Modern Indian History & Culture',
        weightage: '15%',
        questionCount: '12–15 Qs',
        highYieldTopics: ['Freedom Struggle 1905–1947', 'Socio-Religious Reform Movements', 'Temple Architecture & Classical Arts', 'Buddhism & Jainism'],
      },
    ],
    patternOverview: {
      questionFormat: 'Statement evaluation (Only one, Only two, All three), pairing items, and conceptual assertion MCQs.',
      sections: 'Paper 1: General Studies (200 marks, decides merit) + Paper 2: CSAT (200 marks, qualifying at 33%).',
      languages: ['English', 'Hindi'],
      passCriteria: 'GS Paper 1 cutoff (typically 85–95 / 200 marks) + Minimum 66 marks in CSAT Paper 2.',
    },
    strategyTips: [
      'Pairing questions have replaced traditional elimination: UPSC now asks "How many pairs are correctly matched: Only one, Only two, All three, or None". Mastery of exact facts is mandatory.',
      'Do not take CSAT lightly: Over 20% of high GS scorers fail due to scoring under 33% (66 marks) in CSAT.',
    ],
    faqs: [
      {
        question: 'Do CSAT marks count towards the Prelims merit ranking?',
        answer: 'No. CSAT (Paper 2) is strictly qualifying in nature. A candidate must secure at least 33% (66 marks out of 200). Merit rank for Mains is determined solely by Paper 1 (General Studies).',
      },
    ],
  },
  {
    slug: 'ssc-cgl',
    name: 'SSC CGL 2026',
    shortName: 'SSC CGL',
    tagline: 'Staff Selection Commission Combined Graduate Level Examination',
    category: 'CIVIL_SERVICES',
    categoryLabel: 'Staff Selection',
    conductingBody: 'Staff Selection Commission (SSC)',
    badge: 'Central Ministries',
    icon: '📊',
    accentColor: 'slate',
    bgGradient: 'from-slate-700 to-zinc-900',
    description:
      'SSC CGL is India’s major competitive examination conducted for recruitment to Group B and Group C officers across central government ministries, departments, and subordinate offices (Income Tax Inspector, ASO, Excise Inspector, CBI, ED).',
    specs: {
      totalQuestions: '100 Questions (Tier 1)',
      durationMinutes: 60,
      durationText: '1 Hour (60 Minutes)',
      markingScheme: '+2 Correct • −0.50 Incorrect',
      positiveMark: 2.0,
      negativeMark: 0.5,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      {
        name: 'Quantitative Aptitude',
        weightage: '25%',
        questionCount: '25 Qs (50 Marks)',
        highYieldTopics: ['Arithmetic (Percentages, Profit & Loss, SI/CI)', 'Geometry & Mensuration', 'Trigonometry & Heights/Distances', 'Data Interpretation'],
      },
      {
        name: 'General Intelligence & Reasoning',
        weightage: '25%',
        questionCount: '25 Qs (50 Marks)',
        highYieldTopics: ['Analogies & Coding-Decoding', 'Blood Relations & Syllogisms', 'Non-Verbal Figures & Paper Folding', 'Number Series'],
      },
      {
        name: 'English Comprehension',
        weightage: '25%',
        questionCount: '25 Qs (50 Marks)',
        highYieldTopics: ['Error Detection & Sentence Improvement', 'Idioms & One Word Substitution', 'Cloze Test & Reading Passages', 'Synonyms & Antonyms'],
      },
      {
        name: 'General Awareness',
        weightage: '25%',
        questionCount: '25 Qs (50 Marks)',
        highYieldTopics: ['Static GK (Polity, History, Geography)', 'Science & Technology Basics', 'Annual Budget & Economic Survey', 'Current Affairs'],
      },
    ],
    patternOverview: {
      questionFormat: 'Fast-paced MCQs testing speed, mental math, and accuracy.',
      sections: '4 sections of 25 questions each (50 marks per section, 200 marks total).',
      languages: ['English', 'Hindi'],
      passCriteria: 'Qualifying score for Tier 2 evaluation.',
    },
    strategyTips: [
      'Speed is the key differentiator: Solving 100 questions in 60 minutes demands an average pace of under 36 seconds per question.',
      'Practice mental arithmetic shortcuts to eliminate scratch calculations.',
    ],
    faqs: [
      {
        question: 'Is Tier 1 qualifying in SSC CGL?',
        answer: 'Yes. Tier 1 marks are qualifying in nature to shortlist candidates for Tier 2 examination.',
      },
    ],
  },

  // =========================================================================
  // MANAGEMENT & APTITUDE
  // =========================================================================
  {
    slug: 'cat-mba',
    name: 'CAT 2026',
    shortName: 'CAT',
    tagline: 'Common Admission Test for Admissions to IIMs & Premier Business Schools',
    category: 'MANAGEMENT',
    categoryLabel: 'Management',
    conductingBody: 'Indian Institutes of Management (IIMs)',
    badge: 'IIMs Selection',
    icon: '📈',
    accentColor: 'purple',
    bgGradient: 'from-purple-600 to-indigo-800',
    description:
      'The Common Admission Test (CAT) is a computer-based test conducted by the Indian Institutes of Management (IIMs) for admission to their prestigious post-graduate management programs (MBA / PGDM) and other leading business schools (FMS, SPJIMR, MDI, IIT DoMS).',
    specs: {
      totalQuestions: '66 Questions',
      durationMinutes: 120,
      durationText: '2 Hours (40 minutes per section)',
      markingScheme: '+3 Correct • −1 Incorrect (MCQ only; TITA has zero negative)',
      positiveMark: 3.0,
      negativeMark: 1.0,
      negativePercentage: '33% on MCQs; 0% on Non-MCQs (TITA)',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Once a year (Annual in November)',
    },
    highYieldSubjects: [
      {
        name: 'VARC (Verbal Ability & Reading Comprehension)',
        weightage: '36%',
        questionCount: '24 Qs (72 Marks)',
        highYieldTopics: ['Philosophy & Economics RC Passages', 'Para Jumbles & Out of Context', 'Para Summary & Completion'],
      },
      {
        name: 'DILR (Data Interpretation & Logical Reasoning)',
        weightage: '30%',
        questionCount: '20 Qs (60 Marks)',
        highYieldTopics: ['Matrix Arrangements & Games/Tournaments', 'Set Theory & Venn Diagrams', 'Network Routes & Scheduling'],
      },
      {
        name: 'QA (Quantitative Aptitude)',
        weightage: '34%',
        questionCount: '22 Qs (66 Marks)',
        highYieldTopics: ['Arithmetic (Time-Speed-Distance, Work, Averages)', 'Algebra (Quadratics, Logarithms, Functions)', 'Modern Math & Geometry'],
      },
    ],
    patternOverview: {
      questionFormat: 'MCQs with single correct option + Type In The Answer (TITA) non-MCQ numericals.',
      sections: 'Strict 40-minute sectional lock: VARC $\\rightarrow$ DILR $\\rightarrow$ QA.',
      languages: ['English'],
      passCriteria: 'Overall and sectional percentile (typically 99+ percentile for top IIMs: IIM Ahmedabad, Bangalore, Calcutta).',
    },
    strategyTips: [
      'Selection over quantity: Attempting 40–45 questions with 95% accuracy yields a 99.5+ percentile.',
      'Do not get stuck on a set: In DILR, cracking 2 full sets with 100% accuracy guarantees a 95+ sectional percentile.',
    ],
    faqs: [
      {
        question: 'Can I switch between sections during the CAT exam?',
        answer: 'No. Each section has a strict 40-minute timer. You cannot leave a section early or return to it later.',
      },
    ],
  },
];

/**
 * Helper to fetch exam by slug
 */
export function getExamBySlug(slug: string): ExamItem | undefined {
  return ALL_EXAMS.find((e) => e.slug.toLowerCase() === slug.toLowerCase());
}

/**
 * Helper to get exams by category
 */
export function getExamsByCategory(category: string): ExamItem[] {
  if (category === 'ALL') return ALL_EXAMS;
  return ALL_EXAMS.filter((e) => e.category === category);
}

/**
 * Categories list for filters
 */
export const EXAM_CATEGORIES = [
  { id: 'ALL', label: 'All Exams', icon: '🌐' },
  { id: 'MEDICAL', label: 'Medical & Healthcare', icon: '🩺' },
  { id: 'ENGINEERING', label: 'Engineering & Tech', icon: '⚡' },
  { id: 'CIVIL_SERVICES', label: 'Civil Services & Govt', icon: '🏛️' },
  { id: 'MANAGEMENT', label: 'Management & Aptitude', icon: '📈' },
];
