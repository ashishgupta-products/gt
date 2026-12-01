import catalogJson from './examsCatalog.json';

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

export type ExamCategoryId =
  | 'MEDICAL'
  | 'NURSING'
  | 'ENGINEERING'
  | 'SSC'
  | 'BANKING'
  | 'INSURANCE'
  | 'RAILWAYS'
  | 'TEACHING'
  | 'CIVIL_SERVICES'
  | 'DEFENCE'
  | 'STATE_GOVT'
  | 'POLICE'
  | 'JUDICIARY'
  | 'REGULATORY'
  | 'MANAGEMENT'
  | 'PLACEMENT'
  | 'FOUNDATION';

export interface MockSeriesItem {
  id: string;
  title: string;
  type: 'LIVE_RANK' | 'FULL_MOCK' | 'SECTIONAL' | 'CHAPTER';
  typeLabel: string;
  questions: number;
  durationMinutes: number;
  marks: number;
  attemptsLabel: string;
  isFree: boolean;
  languages: string[];
}

export interface PyqItem {
  id: string;
  year: string;
  title: string;
  shift: string;
  questions: number;
  durationMinutes: number;
  isFree: boolean;
}

export interface CutoffRow {
  year: string;
  stage: string;
  general: string;
  obc: string;
  scSt: string;
  totalMarks: string;
}

export interface ExamItem {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  category: ExamCategoryId;
  categoryLabel: string;
  conductingBody: string;
  badge: string;
  icon: string;
  accentColor: string;
  bgGradient: string;
  bannerImage?: string;
  description: string;
  aspirantsCount?: string;
  mockCount?: number;
  pyqCount?: number;
  isPopular?: boolean;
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
  mockTestSeries?: MockSeriesItem[];
  previousYearPapers?: PyqItem[];
  cutoffTrends?: CutoffRow[];
  competeGoal?: 'MEDICAL_PG' | 'MBBS_1ST_PROF' | 'FMGE';
}

export const CORE_DETAILED_EXAMS: ExamItem[] = [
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
  {
    slug: 'mbbs-2nd-prof',
    name: 'MBBS 2nd Prof 2026',
    shortName: 'MBBS 2nd Prof',
    tagline: 'Paraclinical Prof Assessments: Pathology, Pharmacology & Microbiology',
    category: 'MEDICAL',
    categoryLabel: 'Medical Prof',
    conductingBody: 'NMC CBME Universities',
    badge: 'Paraclinical',
    icon: '🦠',
    accentColor: 'teal',
    bgGradient: 'from-teal-600 to-emerald-900',
    aspirantsCount: '1.1L+ Students',
    mockCount: 165,
    pyqCount: 40,
    description:
      'Designed for 2nd Professional MBBS students mastering Robbins Pathology, Katzung/KD Tripathi Pharmacology, and Clinical Microbiology under the CBME competency framework.',
    specs: {
      totalQuestions: '100 Questions',
      durationMinutes: 90,
      durationText: '90 Minutes',
      markingScheme: '+4 Correct • −1 Incorrect',
      positiveMark: 4.0,
      negativeMark: 1.0,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Online CBT / University CBME',
      frequency: 'Professional Year',
    },
    highYieldSubjects: [
      { name: 'Pathology', weightage: '35%', questionCount: '35 Qs', highYieldTopics: ['Cell Injury & Inflammation', 'Hematology & Leukemias', 'Neoplasia & Renal Pathology'] },
      { name: 'Pharmacology', weightage: '35%', questionCount: '35 Qs', highYieldTopics: ['ANS & Cardiovascular Drugs', 'Antimicrobials & Resistance', 'Pharmacokinetics & Adverse Effects'] },
      { name: 'Microbiology', weightage: '30%', questionCount: '30 Qs', highYieldTopics: ['Bacteriology & Culture Media', 'Virology, HIV & Hepatitis', 'Parasitology & Sterilization'] },
    ],
    patternOverview: {
      questionFormat: 'Clinical case-stem MCQs, histopathology slides, Gram stain identification & drug mechanism questions.',
      sections: 'Pathology, Pharmacology, and Microbiology.',
      languages: ['English'],
      passCriteria: '50% mandatory theory & practical pass threshold.',
    },
    strategyTips: [
      'Integrate Pathology with Pharmacology side-by-side — 2nd Prof forms nearly 35% of the entire NEET-PG & INI-CET question bank.',
    ],
    faqs: [
      { question: 'Is Forensic Medicine still in MBBS 2nd Prof under CBME?', answer: 'Under revised NMC CBME regulations, Forensic Medicine & Toxicology is assessed in 3rd Prof Part 1, while 2nd Prof covers Pathology, Pharmacology, and Microbiology.' },
    ],
    competeGoal: 'MEDICAL_PG',
  },
  {
    slug: 'mbbs-final-prof',
    name: 'MBBS Final Prof / NExT Prep',
    shortName: 'MBBS Final Prof',
    tagline: 'Clinical Prof Mastery: Medicine, Surgery, OBG, Pediatrics & Allied',
    category: 'MEDICAL',
    categoryLabel: 'Medical Prof',
    conductingBody: 'NMC / Medical Universities',
    badge: 'Clinical NExT Prep',
    icon: '🩺',
    accentColor: 'indigo',
    bgGradient: 'from-indigo-600 to-blue-950',
    aspirantsCount: '1.2L+ Students',
    mockCount: 210,
    pyqCount: 50,
    description:
      'High-yield clinical problem-solving across General Medicine, General Surgery, Obstetrics & Gynecology, Pediatrics, Orthopedics, and Psychiatry aligned with NExT Step 1.',
    specs: {
      totalQuestions: '180 Questions',
      durationMinutes: 180,
      durationText: '3 Hours (180 Minutes)',
      markingScheme: '+4 Correct • −1 Incorrect',
      positiveMark: 4.0,
      negativeMark: 1.0,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'General Medicine & Allied', weightage: '35%', questionCount: '60 Qs', highYieldTopics: ['Cardiology ECGs & Heart Failure', 'Neurology Strokes & Seizures', 'Nephrology & Endocrine Emergencies'] },
      { name: 'General Surgery & Orthopedics', weightage: '30%', questionCount: '55 Qs', highYieldTopics: ['ATLS Trauma Protocols', 'GI, Hepatobiliary & Breast Surgery', 'Fractures & Nerve Injuries'] },
      { name: 'OBG & Pediatrics', weightage: '35%', questionCount: '65 Qs', highYieldTopics: ['High-Risk Pregnancy & Partograph', 'Gynec Oncology', 'Neonatology & Immunization'] },
    ],
    patternOverview: {
      questionFormat: '65% problem-solving & clinical management scenarios, 25% comprehension, 10% recall.',
      sections: '6 clinical subjects + applied pre/paraclinical integration.',
      languages: ['English'],
      passCriteria: '50% minimum qualifying across clinical papers.',
    },
    strategyTips: [
      'Always read the final question stem first ("Next best step in management" vs "Best diagnostic test") before analyzing the patient vignette.',
    ],
    faqs: [
      { question: 'How much weightage do clinical subjects carry in NExT / NEET-PG?', answer: 'Clinical disciplines (Medicine, Surgery, OBG, Pediatrics & short clinical subjects) account for roughly 60–65% of postgraduate medical entrance papers.' },
    ],
    competeGoal: 'MEDICAL_PG',
  },
  {
    slug: 'neet-ss',
    name: 'NEET-SS 2026 (DM / MCh / DrNB)',
    shortName: 'NEET-SS',
    tagline: 'National Eligibility cum Entrance Test for Super Specialty Medical Courses',
    category: 'MEDICAL',
    categoryLabel: 'Super Specialty',
    conductingBody: 'National Board of Examinations in Medical Sciences (NBEMS)',
    badge: 'DM / MCh / DrNB',
    icon: '🧠',
    accentColor: 'violet',
    bgGradient: 'from-violet-700 to-indigo-950',
    aspirantsCount: '45k+ Doctors',
    mockCount: 130,
    pyqCount: 25,
    isPopular: true,
    description:
      'NEET-SS is India’s single national super-specialty entrance exam for MD/MS/DNB graduates seeking DM, MCh, and DrNB admissions across broad feeder groups (Medicine, Surgery, Pediatrics, OBG, Orthopedics, etc.).',
    specs: {
      totalQuestions: '150 Questions',
      durationMinutes: 150,
      durationText: '2 Hours 30 Minutes (3 Timed Sections)',
      markingScheme: '+4 Correct • −1 Incorrect',
      positiveMark: 4.0,
      negativeMark: 1.0,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'Broad Feeder Specialty Core (Medicine / Surgery / OBG)', weightage: '70%', questionCount: '105 Qs', highYieldTopics: ['Harrison’s / Sabiston Latest Guidelines', 'Sub-specialty Clinical Algorithms', 'Recent Drug Approvals'] },
      { name: 'Super-Specialty Clinical Vignettes', weightage: '30%', questionCount: '45 Qs', highYieldTopics: ['Cardiology, Neurology & GI', 'Urology, Neurosurgery & CTVS', 'Critical Care & Transplant'] },
    ],
    patternOverview: {
      questionFormat: '3 time-bound sections (50 questions / 50 minutes each) drawn from the broad feeder MD/MS curriculum.',
      sections: 'Section A, B, and C (strictly locked 50-minute windows per section).',
      languages: ['English'],
      passCriteria: '50th percentile in the respective feeder specialty group.',
    },
    strategyTips: [
      'Focus heavily on standard reference tables (Harrison’s / Sabiston / Nelson) and recent guideline updates rather than obscure trivia.',
    ],
    faqs: [
      { question: 'Does NEET-SS have sectional timing?', answer: 'Yes, NBEMS introduced 3 separate 50-minute sections of 50 questions each with no backward navigation once a section closes.' },
    ],
    competeGoal: 'MEDICAL_PG',
  },
  {
    slug: 'ini-ss',
    name: 'INI-SS 2026 (AIIMS / PGIMER / JIPMER)',
    shortName: 'INI-SS',
    tagline: 'Institute of National Importance Super-Specialty Entrance (DM / MCh)',
    category: 'MEDICAL',
    categoryLabel: 'Super Specialty',
    conductingBody: 'AIIMS New Delhi',
    badge: 'INIs Super Specialty',
    icon: '🏥',
    accentColor: 'rose',
    bgGradient: 'from-rose-700 to-indigo-950',
    aspirantsCount: '25k+ Doctors',
    mockCount: 95,
    pyqCount: 20,
    description:
      'INI-SS is conducted twice a year by AIIMS New Delhi for DM, MCh, and MD (Hospital Administration) admissions across AIIMS campuses, PGIMER Chandigarh, JIPMER Puducherry, NIMHANS, and SCTIMST.',
    specs: {
      totalQuestions: '80 Questions (Stage 1)',
      durationMinutes: 90,
      durationText: '90 Minutes',
      markingScheme: '+1 Correct • −0.33 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.33,
      negativePercentage: '33.3% (1/3rd) Negative Penalty',
      examMode: 'CBT Stage 1 + Departmental Assessment (Stage 2)',
      frequency: 'Bi-annual (Jan & July)',
    },
    highYieldSubjects: [
      { name: 'General Feeder Specialty (Part A)', weightage: '37.5%', questionCount: '30 Qs (30 Marks)', highYieldTopics: ['Core Medicine / Surgery Principles', 'Pathophysiology & Pharmacology'] },
      { name: 'Applied Super-Specialty Domain (Part B)', weightage: '62.5%', questionCount: '50 Qs (50 Marks)', highYieldTopics: ['Specialty Guidelines & Trials', 'Imaging, Biomarkers & Procedures'] },
    ],
    patternOverview: {
      questionFormat: '80 single-best-answer MCQs (80 marks) followed by 20-mark Departmental Assessment for AIIMS seats.',
      sections: '30 General Feeder Qs + 50 Super-Specialty Qs.',
      languages: ['English'],
      passCriteria: 'Minimum 50% qualifying marks in Stage 1 to enter Stage 2 Departmental Assessment.',
    },
    strategyTips: [
      'Avoid random guessing because 1/3rd negative marking severely impacts net Stage 1 rank.',
    ],
    faqs: [
      { question: 'Is there an interview after INI-SS Stage 1?', answer: 'Yes, candidates shortlisted for AIIMS seats undergo a 20-mark Stage 2 Departmental Assessment (80:20 combined merit).' },
    ],
    competeGoal: 'MEDICAL_PG',
  },
  {
    slug: 'neet-mds',
    name: 'NEET-MDS 2026 (Dental PG)',
    shortName: 'NEET-MDS',
    tagline: 'National Eligibility cum Entrance Test for Master of Dental Surgery',
    category: 'MEDICAL',
    categoryLabel: 'Dental PG',
    conductingBody: 'National Board of Examinations in Medical Sciences (NBEMS)',
    badge: 'MDS Admissions',
    icon: '🦷',
    accentColor: 'cyan',
    bgGradient: 'from-cyan-600 to-blue-900',
    aspirantsCount: '30k+ Dentists',
    mockCount: 180,
    pyqCount: 30,
    description:
      'NEET-MDS is the single national eligibility and ranking exam for MDS postgraduate dental admissions across government and private dental colleges in India.',
    specs: {
      totalQuestions: '240 Questions',
      durationMinutes: 180,
      durationText: '3 Hours (180 Minutes)',
      markingScheme: '+4 Correct • −1 Incorrect',
      positiveMark: 4.0,
      negativeMark: 1.0,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'Clinical Dental Sciences (Part B)', weightage: '58%', questionCount: '140 Qs (560 Marks)', highYieldTopics: ['Oral & Maxillofacial Surgery', 'Prosthodontics & Endodontics', 'Orthodontics & Periodontics'] },
      { name: 'Basic Medical & Pre-Clinical Sciences (Part A)', weightage: '42%', questionCount: '100 Qs (400 Marks)', highYieldTopics: ['Head & Neck Anatomy & Dental Histology', 'General Pathology, Pharma & Oral Path'] },
    ],
    patternOverview: {
      questionFormat: '240 time-bound MCQs split across Part A (100 Qs, 75 min) and Part B (140 Qs, 105 min).',
      sections: 'Part A: Basic Sciences (100 Qs); Part B: Clinical Dentistry (140 Qs).',
      languages: ['English'],
      passCriteria: '50th percentile (General) for MDS seat counseling.',
    },
    strategyTips: [
      'Master Oral Pathology histopathology images, Cephalometrics landmarks, and Dental Materials properties for instant Part B marks.',
    ],
    faqs: [
      { question: 'How many total marks is NEET-MDS out of?', answer: 'NEET-MDS consists of 240 questions carrying 4 marks each, for a maximum score of 960 marks.' },
    ],
  },
  {
    slug: 'aiims-norcet',
    name: 'AIIMS NORCET 2026 (Nursing Officer)',
    shortName: 'AIIMS NORCET',
    tagline: 'Nursing Officer Recruitment Common Eligibility Test (AIIMS & Central Hospitals)',
    category: 'NURSING',
    categoryLabel: 'Nursing Exams',
    conductingBody: 'AIIMS New Delhi',
    badge: 'Group B Officer',
    icon: '👩‍⚕️',
    accentColor: 'emerald',
    bgGradient: 'from-emerald-600 to-teal-950',
    aspirantsCount: '2.5L+ Nurses',
    mockCount: 320,
    pyqCount: 55,
    isPopular: true,
    description:
      'AIIMS NORCET recruits Nursing Officers (Level 7 Pay Matrix) across all AIIMS institutes, ESIC, NITRD, and Central Government hospitals via Prelims and Scenario-Based Mains.',
    specs: {
      totalQuestions: '100 (Prelims) + 160 (Mains)',
      durationMinutes: 90,
      durationText: '90 Minutes (Prelims) / 180m (Mains)',
      markingScheme: '+1 Correct • −0.33 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.33,
      negativePercentage: '33.3% (1/3rd) Negative Penalty',
      examMode: 'CBT Prelims + Scenario-Based Mains',
      frequency: 'Bi-annual (NORCET 1 & 2)',
    },
    highYieldSubjects: [
      { name: 'Medical-Surgical & Critical Care Nursing', weightage: '35%', questionCount: '35–55 Qs', highYieldTopics: ['ICU Ventilators, ABG & Fluid Therapy', 'Cardiac Monitoring & CPR ACLS', 'Perioperative Care & Drug Calculations'] },
      { name: 'OBG, Pediatrics & Fundamentals of Nursing', weightage: '45%', questionCount: '45–75 Qs', highYieldTopics: ['Nursing Procedures & Instruments', 'Labor Stages, PPH & Newborn Resuscitation', 'Community Health & Immunization'] },
      { name: 'General Knowledge & Aptitude (Prelims)', weightage: '20% (Prelims)', questionCount: '20 Qs', highYieldTopics: ['Basic Healthcare GK & Reasoning'] },
    ],
    patternOverview: {
      questionFormat: 'Section-wise timed CBT (5 × 18-minute blocks in Prelims; NCLEX-style clinical scenario MCQs in Mains).',
      sections: 'Prelims: 80 Nursing + 20 GK/Aptitude; Mains: 160 pure Clinical Nursing scenario questions.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Prelims qualifying (50% UR) + Mains rank decides AIIMS allocation.',
    },
    strategyTips: [
      'NORCET Mains closely mirrors NCLEX-RN priority questions ("Which patient should the nurse assess first?") — practice clinical prioritization.',
    ],
    faqs: [
      { question: 'Is NORCET conducted in two stages now?', answer: 'Yes. Stage I (Prelims) is qualifying and screens candidates for Stage II (Mains), which consists entirely of clinical nursing scenario questions.' },
    ],
  },
  {
    slug: 'aiims-bsc-nursing',
    name: 'AIIMS B.Sc. Nursing & Paramedical',
    shortName: 'AIIMS Nursing UG',
    tagline: 'Undergraduate Entrance for B.Sc. (Hons.) Nursing & Paramedical at AIIMS',
    category: 'NURSING',
    categoryLabel: 'Nursing Exams',
    conductingBody: 'AIIMS New Delhi',
    badge: 'AIIMS UG',
    icon: '🩹',
    accentColor: 'pink',
    bgGradient: 'from-pink-600 to-rose-900',
    aspirantsCount: '1.8L+ Aspirants',
    mockCount: 190,
    pyqCount: 35,
    description:
      'AIIMS conducts a dedicated national CBT for admissions to B.Sc. (Hons.) Nursing and B.Sc. Paramedical courses across AIIMS New Delhi and regional AIIMS campuses.',
    specs: {
      totalQuestions: '100 Questions',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+1 Correct • −0.33 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.33,
      negativePercentage: '33.3% Negative Penalty',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'Biology, Chemistry & Physics (NCERT 11 & 12)', weightage: '90%', questionCount: '90 Qs (30 each)', highYieldTopics: ['Human Physiology & Genetics', 'Organic Reactions & Biomolecules', 'Current Electricity & Optics'] },
      { name: 'General Knowledge', weightage: '10%', questionCount: '10 Qs', highYieldTopics: ['Current Affairs & Static Science GK'] },
    ],
    patternOverview: {
      questionFormat: '100 NCERT-based objective MCQs totaling 100 marks.',
      sections: 'Physics (30), Chemistry (30), Biology (30), General Knowledge (10).',
      languages: ['English', 'Hindi'],
      passCriteria: 'Rank-based AIIMS counseling (50% UR minimum cutoff).',
    },
    strategyTips: [
      'Questions closely track NEET-UG Biology & Chemistry NCERT lines with slightly shorter Physics calculations.',
    ],
    faqs: [
      { question: 'Who can apply for AIIMS B.Sc. (Hons.) Nursing?', answer: 'Female candidates who have passed Class 12 with Physics, Chemistry, Biology, and English (55% aggregate for Gen/OBC).' },
    ],
  },
  {
    slug: 'cms-upsc',
    name: 'UPSC CMS 2026 (Medical Services)',
    shortName: 'UPSC CMS',
    tagline: 'Combined Medical Services Exam for Central Health Service & Railway Doctors',
    category: 'MEDICAL',
    categoryLabel: 'Govt Medical Officer',
    conductingBody: 'Union Public Service Commission (UPSC)',
    badge: 'Gazetted Medical Officer',
    icon: '⚕️',
    accentColor: 'blue',
    bgGradient: 'from-blue-700 to-slate-900',
    aspirantsCount: '65k+ MBBS Doctors',
    mockCount: 170,
    pyqCount: 40,
    isPopular: true,
    description:
      'UPSC CMS recruits MBBS graduates as Class-I Gazetted Medical Officers into Central Health Service (CHS), Indian Railways Medical Service, New Delhi Municipal Council, and MCD.',
    specs: {
      totalQuestions: '240 Questions (Paper 1 & 2)',
      durationMinutes: 240,
      durationText: '4 Hours (2 Hours per Paper)',
      markingScheme: '+2.08 Correct • −0.69 Incorrect',
      positiveMark: 2.08,
      negativeMark: 0.69,
      negativePercentage: '33.3% (1/3rd) Negative Penalty',
      examMode: 'CBT Paper 1 & Paper 2 + Interview (100 Marks)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'Paper 1: General Medicine & Pediatrics', weightage: '50% of Written', questionCount: '120 Qs (250 Marks)', highYieldTopics: ['Medicine (96 Qs): Cardiology, Infectious, CNS', 'Pediatrics (24 Qs): Milestones & Neonatology'] },
      { name: 'Paper 2: Surgery, OBG & PSM', weightage: '50% of Written', questionCount: '120 Qs (250 Marks)', highYieldTopics: ['PSM (40 Qs): National Health Programs & Epidemiology', 'Surgery (40 Qs) & OBG (40 Qs)'] },
    ],
    patternOverview: {
      questionFormat: 'Two 120-question objective papers on the same day (250 marks each = 500 written + 100 personality test).',
      sections: 'Paper 1: Medicine + Pediatrics; Paper 2: Surgery + OBG + Preventive & Social Medicine.',
      languages: ['English'],
      passCriteria: 'Combined written cutoff (~260–290/500) + UPSC Interview.',
    },
    strategyTips: [
      'Only 5 subjects are tested in UPSC CMS! PSM (40 Qs) and General Medicine (96 Qs) carry huge repeat potential from past UPSC CMS papers.',
    ],
    faqs: [
      { question: 'Are pre-clinical subjects asked in UPSC CMS?', answer: 'No. UPSC CMS covers only 5 clinical/community subjects: General Medicine, Pediatrics, Surgery, OBG, and PSM.' },
    ],
    competeGoal: 'MEDICAL_PG',
  },
  {
    slug: 'usmle-step-2-ck',
    name: 'USMLE Step 2 CK',
    shortName: 'USMLE Step 2 CK',
    tagline: 'Clinical Knowledge Medical Licensing Assessment for US Residency Match',
    category: 'MEDICAL',
    categoryLabel: 'US Licensing',
    conductingBody: 'NBME / FSMB',
    badge: 'Scored 3-Digit',
    icon: '🌎',
    accentColor: 'sky',
    bgGradient: 'from-sky-600 to-indigo-950',
    aspirantsCount: '40k+ Examinees',
    mockCount: 120,
    pyqCount: 18,
    description:
      'USMLE Step 2 CK assesses the clinical knowledge, diagnostic reasoning, and patient management skills required to practice supervised clinical medicine in the United States.',
    specs: {
      totalQuestions: '318 Questions (8 Blocks)',
      durationMinutes: 540,
      durationText: '9 Hours (8 × 60-min Blocks)',
      markingScheme: '+1 Correct • 0 Negative Marking',
      positiveMark: 1.0,
      negativeMark: 0.0,
      negativePercentage: '0% (Scored 3-digit scale)',
      examMode: 'Prometric CBT',
      frequency: 'Year-round',
    },
    highYieldSubjects: [
      { name: 'Internal Medicine', weightage: '50–60%', questionCount: '~175 Qs', highYieldTopics: ['Next Best Diagnostic vs Initial Step', 'Cardiology, Pulmonology & ICU', 'Preventive Screening Guidelines (USPSTF)'] },
      { name: 'Surgery, OBG, Pediatrics & Psychiatry', weightage: '40–50%', questionCount: '~143 Qs', highYieldTopics: ['Trauma & Acute Abdomen', 'Obstetric Complications', 'Ethics & Quality Improvement'] },
    ],
    patternOverview: {
      questionFormat: 'Long clinical vignettes with Sequential Item Sets, Drug Ads, and Biostats Abstracts.',
      sections: '8 one-hour blocks (up to 40 questions per block).',
      languages: ['English'],
      passCriteria: 'Minimum passing score 214 (competitive Match target 250+).',
    },
    strategyTips: [
      'Because Step 1 is Pass/Fail, Step 2 CK is now the primary numerical metric residency directors filter applicants by.',
    ],
    faqs: [
      { question: 'Is USMLE Step 2 CK Pass/Fail or numerically scored?', answer: 'Step 2 CK remains numerically scored on a 3-digit scale (target 245–260+ for competitive specialties).' },
    ],
  },
  {
    slug: 'plab-1',
    name: 'PLAB Part 1 / UKMLA AKT',
    shortName: 'PLAB Part 1',
    tagline: 'General Medical Council (UK) Licensing Knowledge Assessment for IMGs',
    category: 'MEDICAL',
    categoryLabel: 'UK Licensing',
    conductingBody: 'General Medical Council (GMC UK)',
    badge: 'GMC UK',
    icon: '🇬🇧',
    accentColor: 'indigo',
    bgGradient: 'from-blue-700 to-indigo-950',
    aspirantsCount: '25k+ IMGs',
    mockCount: 110,
    pyqCount: 22,
    description:
      'PLAB Part 1 (aligned with the UK Medical Licensing Assessment Applied Knowledge Test) tests single-best-answer clinical scenarios based on NHS NICE guidelines for doctors registering with the GMC UK.',
    specs: {
      totalQuestions: '180 Questions',
      durationMinutes: 180,
      durationText: '3 Hours (180 Minutes)',
      markingScheme: '+1 Correct • 0 Negative Marking',
      positiveMark: 1.0,
      negativeMark: 0.0,
      negativePercentage: '0% (No Negative Marking)',
      examMode: 'Written / CBT (SBA)',
      frequency: 'Quarterly',
    },
    highYieldSubjects: [
      { name: 'Clinical Management (NICE / CKS Guidelines)', weightage: '70%', questionCount: '126 Qs', highYieldTopics: ['NHS Acute Emergencies', 'Primary Care & GP Prescribing', 'Psychiatry & Safeguarding'] },
      { name: 'Investigation Selection & Ethics', weightage: '30%', questionCount: '54 Qs', highYieldTopics: ['GMC Good Medical Practice', 'Most Appropriate Initial Investigation'] },
    ],
    patternOverview: {
      questionFormat: '180 five-option Single Best Answer (SBA) clinical questions.',
      sections: 'Continuous 3-hour exam across Foundation Year 2 competencies.',
      languages: ['English'],
      passCriteria: 'Standard-set Angoff passing score (typically ~115–125 / 180).',
    },
    strategyTips: [
      'Always answer according to UK NICE guidelines rather than US or Indian textbooks (e.g., NHS antibiotic & anticoagulation choices).',
    ],
    faqs: [
      { question: 'Is there negative marking in PLAB 1?', answer: 'No. PLAB Part 1 has zero negative marking — never leave a question unanswered.' },
    ],
  },
  {
    slug: 'gpat',
    name: 'GPAT 2026 (M.Pharm Entrance)',
    shortName: 'GPAT',
    tagline: 'Graduate Pharmacy Aptitude Test for M.Pharm & AICTE Scholarships',
    category: 'MEDICAL',
    categoryLabel: 'Pharmacy PG',
    conductingBody: 'National Board of Examinations in Medical Sciences (NBEMS)',
    badge: 'M.Pharm Fellowship',
    icon: '💊',
    accentColor: 'emerald',
    bgGradient: 'from-emerald-600 to-cyan-900',
    aspirantsCount: '65k+ Pharmacists',
    mockCount: 160,
    pyqCount: 30,
    description:
      'GPAT evaluates B.Pharm graduates for M.Pharm admissions across NIPER feeder institutes, central/state pharmacy universities, and monthly AICTE/NBEMS postgraduate stipends.',
    specs: {
      totalQuestions: '125 Questions',
      durationMinutes: 180,
      durationText: '3 Hours (180 Minutes)',
      markingScheme: '+4 Correct • −1 Incorrect',
      positiveMark: 4.0,
      negativeMark: 1.0,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'Pharmaceutics & Biopharmaceutics', weightage: '30%', questionCount: '38 Qs (152 Marks)', highYieldTopics: ['Tablet Coating & Defects', 'Rheology, Micromeritics & NDDS', 'Bioavailability & IVIVC'] },
      { name: 'Pharmacology & Pharmaceutical Chemistry', weightage: '45%', questionCount: '56 Qs (224 Marks)', highYieldTopics: ['SAR of Drugs & Heterocyclic Rings', 'Spectroscopy (UV, IR, NMR, Mass)', 'Autonomic, CNS & Chemotherapy Pharmacology'] },
      { name: 'Pharmacognosy & Pharmaceutical Analysis', weightage: '25%', questionCount: '31 Qs (124 Marks)', highYieldTopics: ['Alkaloids, Glycosides & Biosynthesis', 'HPLC, GC & Titrimetry'] },
    ],
    patternOverview: {
      questionFormat: '125 time-bound section-locked MCQs (5 sections × 25 questions, 500 total marks).',
      sections: 'Pharmaceutical Chemistry, Pharmaceutics, Pharmacognosy, Pharmacology, Allied Subjects.',
      languages: ['English'],
      passCriteria: 'Percentile-based cutoff qualifying for M.Pharm admissions & NIPER JEE.',
    },
    strategyTips: [
      'Pharmacology + Pharmaceutics + Pharmaceutical Chemistry make up 75%+ of the paper — nail Spectroscopy numericals and Tablet technology.',
    ],
    faqs: [
      { question: 'Who conducts GPAT now?', answer: 'NBEMS (National Board of Examinations in Medical Sciences) conducts GPAT.' },
    ],
  },
  {
    slug: 'aiapget',
    name: 'AIAPGET 2026 (AYUSH PG)',
    shortName: 'AIAPGET',
    tagline: 'All India AYUSH Postgraduate Entrance Test (MD / MS Ayurveda, Homoeopathy, Unani, Siddha)',
    category: 'MEDICAL',
    categoryLabel: 'AYUSH PG',
    conductingBody: 'National Testing Agency (NTA)',
    badge: 'AYUSH MD / MS',
    icon: '🌿',
    accentColor: 'emerald',
    bgGradient: 'from-green-700 to-emerald-950',
    aspirantsCount: '45k+ Doctors',
    mockCount: 150,
    pyqCount: 28,
    description:
      'AIAPGET is the single national entrance examination for admission to MD/MS postgraduate courses in Ayurveda, Homoeopathy, Unani, and Siddha across India.',
    specs: {
      totalQuestions: '120 Questions',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+4 Correct • −1 Incorrect',
      positiveMark: 4.0,
      negativeMark: 1.0,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'Samhitas / Organon & Repertory', weightage: '45%', questionCount: '54 Qs', highYieldTopics: ['Charaka, Sushruta & Ashtanga Hridaya', 'Kent & Boericke Materia Medica', 'Classical Clinical Formulations'] },
      { name: 'Modern Clinical & Pre-Clinical Correlation', weightage: '55%', questionCount: '66 Qs', highYieldTopics: ['Kayachikitsa / Practice of Medicine', 'Dravyaguna / Pharmacy', 'Anatomy, Pathology & OBG'] },
    ],
    patternOverview: {
      questionFormat: '120 objective MCQs totaling 480 marks (+4 / −1).',
      sections: 'BAMS / BHMS / BUMS / BSMS respective UG syllabus.',
      languages: ['English + Hindi / Classical Terms'],
      passCriteria: '50th percentile (General) for AACCC PG counseling.',
    },
    strategyTips: [
      'Direct Shloka references (Ayurveda) and Rubrics/Miasms (Homoeopathy) alongside modern clinical correlation yield top-100 ranks.',
    ],
    faqs: [
      { question: 'Is AIAPGET negative marking 1 mark?', answer: 'Yes, each correct answer awards +4 marks and each wrong answer deducts 1 mark.' },
    ],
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
    category: 'SSC',
    categoryLabel: 'SSC Exams',
    conductingBody: 'Staff Selection Commission (SSC)',
    badge: 'Central Ministries',
    icon: '📊',
    accentColor: 'slate',
    bgGradient: 'from-slate-700 to-zinc-900',
    aspirantsCount: '24.5L+ Aspirants',
    mockCount: 480,
    pyqCount: 120,
    isPopular: true,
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
    cutoffTrends: [
      { year: '2024', stage: 'Tier 1 (UR)', general: '153.18', obc: '146.26', scSt: '136.8 / 124.5', totalMarks: '200' },
      { year: '2023', stage: 'Tier 1 (UR)', general: '150.04', obc: '145.93', scSt: '126.6 / 118.1', totalMarks: '200' },
      { year: '2022', stage: 'Tier 1 (UR)', general: '114.27', obc: '114.27', scSt: '89.0 / 77.5', totalMarks: '200' },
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

  // =========================================================================
  // SSC EXAMS (ADDITIONAL)
  // =========================================================================
  {
    slug: 'ssc-chsl',
    name: 'SSC CHSL 2026',
    shortName: 'SSC CHSL',
    tagline: 'Combined Higher Secondary (10+2) Level Examination for LDC, JSA & DEO',
    category: 'SSC',
    categoryLabel: 'SSC Exams',
    conductingBody: 'Staff Selection Commission (SSC)',
    badge: '10+2 Central Govt',
    icon: '🗂️',
    accentColor: 'slate',
    bgGradient: 'from-slate-600 to-zinc-900',
    aspirantsCount: '18L+ Aspirants',
    mockCount: 360,
    pyqCount: 95,
    isPopular: true,
    description:
      'SSC CHSL recruits 12th-pass candidates into Lower Division Clerk (LDC), Junior Secretariat Assistant (JSA), and Data Entry Operator (DEO) cadres across central ministries and departments.',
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
        name: 'English Language',
        weightage: '25%',
        questionCount: '25 Qs (50 Marks)',
        highYieldTopics: ['Active/Passive Voice', 'Direct/Indirect Narration', 'Cloze Test & Idioms', 'Spot the Error'],
      },
      {
        name: 'General Intelligence',
        weightage: '25%',
        questionCount: '25 Qs (50 Marks)',
        highYieldTopics: ['Semantic Analogy', 'Symbolic Operations', 'Venn Diagrams', 'Mirror & Paper Folding'],
      },
      {
        name: 'Quantitative Aptitude',
        weightage: '25%',
        questionCount: '25 Qs (50 Marks)',
        highYieldTopics: ['Percentage & Ratio', 'Algebraic Identities', 'Circle & Triangle Theorems', 'Trigonometry'],
      },
      {
        name: 'General Awareness',
        weightage: '25%',
        questionCount: '25 Qs (50 Marks)',
        highYieldTopics: ['Indian Polity & Constitution', 'Current Affairs (Last 6 Months)', 'Awards & Books', 'General Science'],
      },
    ],
    patternOverview: {
      questionFormat: 'Objective MCQs in Tier 1 followed by Tier 2 + Typing/Skill Test.',
      sections: '4 equal sections of 25 questions each (200 marks total).',
      languages: ['English', 'Hindi'],
      passCriteria: 'Category-wise normalized cutoff for Tier 2 qualification.',
    },
    strategyTips: [
      'Attempt English and Reasoning within the first 22 minutes to bank extra calculation time for Quantitative Aptitude.',
      'Previous year shift papers repeat 40–50% of vocabulary and static GK patterns.',
    ],
    cutoffTrends: [
      { year: '2024', stage: 'Tier 1 (LDC/JSA)', general: '157.36', obc: '156.61', scSt: '139.6 / 127.8', totalMarks: '200' },
      { year: '2023', stage: 'Tier 1 (LDC/JSA)', general: '153.91', obc: '152.26', scSt: '136.4 / 124.5', totalMarks: '200' },
    ],
    faqs: [
      {
        question: 'Is typing speed checked in SSC CHSL?',
        answer: 'Yes, Skill/Typing Test is mandatory and qualifying in Tier 2 Module II (35 wpm in English or 30 wpm in Hindi for LDC/JSA).',
      },
    ],
  },
  {
    slug: 'ssc-gd',
    name: 'SSC GD Constable 2026',
    shortName: 'SSC GD',
    tagline: 'General Duty Constable Recruitment for CAPFs, SSF & Assam Rifles',
    category: 'SSC',
    categoryLabel: 'SSC Exams',
    conductingBody: 'Staff Selection Commission (SSC)',
    badge: 'Paramilitary Forces',
    icon: '🪖',
    accentColor: 'emerald',
    bgGradient: 'from-emerald-700 to-zinc-900',
    aspirantsCount: '30L+ Aspirants',
    mockCount: 410,
    pyqCount: 140,
    isPopular: true,
    description:
      'SSC GD Constable recruits General Duty Constables in BSF, CISF, CRPF, SSB, ITBP, AR, and SSF through a fast-paced 60-minute Computer Based Examination followed by PET/PST.',
    specs: {
      totalQuestions: '80 Questions',
      durationMinutes: 60,
      durationText: '1 Hour (60 Minutes)',
      markingScheme: '+2 Correct • −0.25 Incorrect',
      positiveMark: 2.0,
      negativeMark: 0.25,
      negativePercentage: '12.5% Negative Penalty',
      examMode: 'Computer Based Examination (CBE)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      {
        name: 'General Intelligence & Reasoning',
        weightage: '25%',
        questionCount: '20 Qs (40 Marks)',
        highYieldTopics: ['Coding-Decoding', 'Sitting Arrangement', 'Analogy & Figure Series'],
      },
      {
        name: 'General Knowledge & Awareness',
        weightage: '25%',
        questionCount: '20 Qs (40 Marks)',
        highYieldTopics: ['Indian Constitution', 'Sports & Folk Dances', 'Neighbouring Countries & Current Affairs'],
      },
      {
        name: 'Elementary Mathematics',
        weightage: '25%',
        questionCount: '20 Qs (40 Marks)',
        highYieldTopics: ['HCF & LCM', 'Profit, Loss & Discount', 'Time, Work & Mensuration 2D/3D'],
      },
      {
        name: 'English / Hindi',
        weightage: '25%',
        questionCount: '20 Qs (40 Marks)',
        highYieldTopics: ['Grammar Correction', 'Fill in the Blanks', 'Synonyms/Antonyms & Paryayvachi'],
      },
    ],
    patternOverview: {
      questionFormat: '80 Matriculation-level objective MCQs (160 marks total).',
      sections: '4 sections × 20 questions each; choice between English or Hindi.',
      languages: ['English', 'Hindi', '13 Regional Languages'],
      passCriteria: 'State-wise & force-wise merit list + PET/PST physical standard test.',
    },
    strategyTips: [
      'Because negative marking is only 0.25 out of 2 marks, educated elimination gives strong positive expected value.',
      'Target 18+/20 in Reasoning and Hindi/English to build a high normalized score.',
    ],
    faqs: [
      {
        question: 'Can I attempt SSC GD in regional languages?',
        answer: 'Yes. Aside from English and Hindi, SSC GD CBE is available in 13 regional languages including Tamil, Telugu, Bengali, Marathi, and Punjabi.',
      },
    ],
  },

  // =========================================================================
  // BANKING & INSURANCE
  // =========================================================================
  {
    slug: 'ibps-po',
    name: 'IBPS PO 2026',
    shortName: 'IBPS PO',
    tagline: 'Probationary Officer Recruitment Across 11 Public Sector Banks',
    category: 'BANKING',
    categoryLabel: 'Banking & Insurance',
    conductingBody: 'Institute of Banking Personnel Selection (IBPS)',
    badge: 'PSU Officer',
    icon: '🏦',
    accentColor: 'blue',
    bgGradient: 'from-blue-600 to-indigo-900',
    aspirantsCount: '8.5L+ Aspirants',
    mockCount: 310,
    pyqCount: 45,
    isPopular: true,
    description:
      'IBPS CRP PO/MT selects Probationary Officers and Management Trainees for 11 participating Public Sector Banks across India via Prelims, Mains (+ Descriptive), and Interview.',
    specs: {
      totalQuestions: '100 Questions (Prelims)',
      durationMinutes: 60,
      durationText: '60 Minutes (20 min per section)',
      markingScheme: '+1 Correct • −0.25 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.25,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Online CBT (Sectional Timing)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      {
        name: 'Reasoning Ability',
        weightage: '35%',
        questionCount: '35 Qs (35 Marks)',
        highYieldTopics: ['Floor & Box Puzzles', 'Linear/Circular Seating', 'Syllogism & Inequality', 'Blood Relations'],
      },
      {
        name: 'Quantitative Aptitude',
        weightage: '35%',
        questionCount: '35 Qs (35 Marks)',
        highYieldTopics: ['Data Interpretation (Pie, Bar, Caselet)', 'Quadratic Equations & Number Series', 'Arithmetic Word Problems'],
      },
      {
        name: 'English Language',
        weightage: '30%',
        questionCount: '30 Qs (30 Marks)',
        highYieldTopics: ['Reading Comprehension', 'Para Jumbles & Cloze Test', 'Error Spotting & Phrase Replacement'],
      },
    ],
    patternOverview: {
      questionFormat: '5-option objective MCQs with strict 20-minute sectional timers.',
      sections: 'English (30 Qs), Quant (35 Qs), Reasoning (35 Qs).',
      languages: ['English', 'Hindi'],
      passCriteria: 'Must clear BOTH sectional cutoffs and overall cutoff.',
    },
    strategyTips: [
      'Master Speed Math (Simplification, Approximation, Quadratic, Missing Series) to score 12–15 marks in under 7 minutes.',
      'Select solvable Puzzles first — avoid getting trapped in multi-variable seating sets early.',
    ],
    cutoffTrends: [
      { year: '2024', stage: 'Prelims', general: '48.50', obc: '48.50', scSt: '43.5 / 35.0', totalMarks: '100' },
      { year: '2023', stage: 'Prelims', general: '54.25', obc: '54.25', scSt: '49.5 / 43.0', totalMarks: '100' },
    ],
    faqs: [
      {
        question: 'Does IBPS PO have 5 options per question?',
        answer: 'Yes, banking exams (IBPS, SBI, RBI) feature 5 choices (A–E) with −0.25 negative marking.',
      },
    ],
  },
  {
    slug: 'sbi-po',
    name: 'SBI PO 2026',
    shortName: 'SBI PO',
    tagline: 'State Bank of India Probationary Officer Selection',
    category: 'BANKING',
    categoryLabel: 'Banking & Insurance',
    conductingBody: 'State Bank of India (SBI)',
    badge: 'Flagship Banking',
    icon: '💳',
    accentColor: 'cyan',
    bgGradient: 'from-sky-600 to-blue-900',
    aspirantsCount: '9L+ Aspirants',
    mockCount: 280,
    pyqCount: 40,
    isPopular: true,
    description:
      'SBI PO is India’s most prestigious banking officer examination offering fast career progression, high-level Data Analysis & Interpretation problems, Psychometric test, and Group Exercise + Interview.',
    specs: {
      totalQuestions: '100 Questions (Prelims)',
      durationMinutes: 60,
      durationText: '60 Minutes (20 min per section)',
      markingScheme: '+1 Correct • −0.25 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.25,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Online CBT',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      {
        name: 'Reasoning Ability',
        weightage: '35%',
        questionCount: '35 Qs',
        highYieldTopics: ['Variable-Based Puzzles', 'Critical Reasoning (Mains)', 'Machine Input-Output'],
      },
      {
        name: 'Quantitative Aptitude & DI',
        weightage: '35%',
        questionCount: '35 Qs',
        highYieldTopics: ['Logical & Probability DI', 'Data Sufficiency', 'Time, Speed & Mixtures'],
      },
      {
        name: 'English Language',
        weightage: '30%',
        questionCount: '30 Qs',
        highYieldTopics: ['Inference-based RC', 'Connectors & Starters', 'Vocabulary in Context'],
      },
    ],
    patternOverview: {
      questionFormat: '5-option high-reasoning MCQs with no sectional cutoff in Prelims (overall merit top 10x).',
      sections: 'English, Quantitative Aptitude, Reasoning Ability.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Overall aggregate cutoff in Prelims; Mains + Group Exercise & Interview (75:25 weightage).',
    },
    strategyTips: [
      'Unlike IBPS PO, SBI PO Prelims has no sectional cutoff — push your strongest section to maximize overall marks.',
      'Start Banking & Financial Awareness 5 months prior for the Mains GA section.',
    ],
    faqs: [
      {
        question: 'Is there any sectional cutoff in SBI PO Prelims?',
        answer: 'No, SBI removed sectional cutoffs in SBI PO Prelims and shortlists roughly 10 times the vacancies based on overall score.',
      },
    ],
  },
  {
    slug: 'ibps-clerk',
    name: 'IBPS Clerk 2026',
    shortName: 'IBPS Clerk',
    tagline: 'Customer Service Associate (CSA) Recruitment in Public Sector Banks',
    category: 'BANKING',
    categoryLabel: 'Banking & Insurance',
    conductingBody: 'Institute of Banking Personnel Selection (IBPS)',
    badge: 'High Accuracy CBT',
    icon: '🧾',
    accentColor: 'blue',
    bgGradient: 'from-blue-500 to-indigo-800',
    aspirantsCount: '10L+ Aspirants',
    mockCount: 240,
    pyqCount: 50,
    description:
      'IBPS Clerk selects Customer Service Associates across participating public sector banks through state-wise vacancies with no interview round — final merit is decided directly by Mains marks.',
    specs: {
      totalQuestions: '100 Questions (Prelims)',
      durationMinutes: 60,
      durationText: '60 Minutes (20 min per section)',
      markingScheme: '+1 Correct • −0.25 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.25,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Online CBT',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      {
        name: 'Numerical Ability',
        weightage: '35%',
        questionCount: '35 Qs (35 Marks)',
        highYieldTopics: ['Simplification (10–15 Qs)', 'Tabular & Line DI', 'Number Series & Arithmetic'],
      },
      {
        name: 'Reasoning Ability',
        weightage: '35%',
        questionCount: '35 Qs (35 Marks)',
        highYieldTopics: ['Alphanumeric Series', 'Direction Sense & Order Ranking', 'Short Puzzles & Syllogism'],
      },
      {
        name: 'English Language',
        weightage: '30%',
        questionCount: '30 Qs (30 Marks)',
        highYieldTopics: ['Story-based Reading Comprehension', 'Sentence Rearrangement', 'Misspelt Words'],
      },
    ],
    patternOverview: {
      questionFormat: 'High-speed, high-cutoff objective 5-option MCQs.',
      sections: '3 sections with 20-minute sectional locks.',
      languages: ['English', 'Hindi', 'Regional Languages'],
      passCriteria: 'State-wise cutoff (often 75–85/100 in Prelims); NO interview after Mains.',
    },
    strategyTips: [
      'Clerical exams reward 95%+ accuracy — avoid guessing since Prelims cutoffs routinely cross 78+ marks.',
      'Practice 10+ Simplification sets daily for instant visual calculation.',
    ],
    faqs: [
      {
        question: 'Is there an interview for IBPS Clerk?',
        answer: 'No. Final selection is 100% based on Mains marks + Local Language Proficiency verification.',
      },
    ],
  },
  {
    slug: 'rbi-grade-b',
    name: 'RBI Grade B 2026',
    shortName: 'RBI Grade B',
    tagline: 'Reserve Bank of India Officers (DR-General / DEPR / DSIM)',
    category: 'BANKING',
    categoryLabel: 'Banking & Regulatory',
    conductingBody: 'Reserve Bank of India Services Board',
    badge: 'Central Bank',
    icon: '🏛️',
    accentColor: 'amber',
    bgGradient: 'from-amber-600 to-zinc-900',
    aspirantsCount: '2.5L+ Aspirants',
    mockCount: 150,
    pyqCount: 25,
    description:
      'RBI Grade B is India’s premier central banking officer exam testing General Awareness, Economic & Social Issues (ESI), Finance & Management (FM), and analytical reasoning.',
    specs: {
      totalQuestions: '200 Questions (Phase 1)',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+1 Correct • −0.25 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.25,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Online CBT (Phase 1 & 2)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      {
        name: 'General Awareness (Phase 1)',
        weightage: '40%',
        questionCount: '80 Qs (80 Marks)',
        highYieldTopics: ['RBI Circulars & Monetary Policy', 'Union Budget & Economic Survey', 'Government Schemes & PIB'],
      },
      {
        name: 'Reasoning & Quant',
        weightage: '45%',
        questionCount: '90 Qs (90 Marks)',
        highYieldTopics: ['High-level Logical Reasoning', 'Data Sufficiency & DI', 'Input-Output'],
      },
      {
        name: 'ESI & Finance Management (Phase 2)',
        weightage: 'High Merit Weight',
        questionCount: 'Objective + Descriptive',
        highYieldTopics: ['Macroeconomics & Inflation', 'Corporate Governance & Basel III Norms', 'Motivation & Leadership Theories'],
      },
    ],
    patternOverview: {
      questionFormat: 'Phase 1 (200 Qs / 200 Marks) + Phase 2 (Objective + Descriptive typing).',
      sections: 'GA (80 Qs), Reasoning (60 Qs), English (30 Qs), Quant (30 Qs) in Phase 1.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Sectional + aggregate Phase 1 cutoff; Phase 2 + Interview determines final merit.',
    },
    strategyTips: [
      'General Awareness alone accounts for 80/200 marks in Phase 1 — deep coverage of RBI notifications and PIB is decisive.',
      'Practice typing descriptive answers for ESI and FM under strict 90-minute limits.',
    ],
    faqs: [
      {
        question: 'Are Phase 1 marks counted in final RBI Grade B merit?',
        answer: 'No. Phase 1 is qualifying; final merit is based on Phase 2 (300 marks) + Interview (75 marks).',
      },
    ],
  },

  // =========================================================================
  // RAILWAYS
  // =========================================================================
  {
    slug: 'rrb-ntpc',
    name: 'RRB NTPC 2026',
    shortName: 'RRB NTPC',
    tagline: 'Non-Technical Popular Categories (Station Master, Goods Train Manager, Clerk)',
    category: 'RAILWAYS',
    categoryLabel: 'Railways (RRB)',
    conductingBody: 'Railway Recruitment Boards (RRBs)',
    badge: 'Indian Railways',
    icon: '🚆',
    accentColor: 'orange',
    bgGradient: 'from-orange-600 to-red-900',
    aspirantsCount: '1.1Cr+ Aspirants',
    mockCount: 450,
    pyqCount: 160,
    isPopular: true,
    description:
      'RRB NTPC recruits Graduate and 12th-level talent for Indian Railways posts including Station Master, Commercial cum Ticket Clerk, Senior Clerk cum Typist, and Accounts Clerk.',
    specs: {
      totalQuestions: '100 Questions (CBT 1)',
      durationMinutes: 90,
      durationText: '90 Minutes',
      markingScheme: '+1 Correct • −0.33 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.33,
      negativePercentage: '33.3% (1/3rd) Negative Penalty',
      examMode: 'Computer Based Test (CBT 1 & CBT 2)',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      {
        name: 'General Awareness',
        weightage: '40%',
        questionCount: '40 Qs (40 Marks)',
        highYieldTopics: ['Static GK & Railway History', 'NCERT General Science (Physics/Chem/Bio)', 'Polity, Geography & Current Events'],
      },
      {
        name: 'Mathematics',
        weightage: '30%',
        questionCount: '30 Qs (30 Marks)',
        highYieldTopics: ['Number System & Decimals', 'Ratio, Percentage & Profit/Loss', 'Mensuration & Trigonometry'],
      },
      {
        name: 'General Intelligence & Reasoning',
        weightage: '30%',
        questionCount: '30 Qs (30 Marks)',
        highYieldTopics: ['Statement & Conclusions', 'Coding-Decoding & Mathematical Operations', 'Venn Diagrams & Puzzles'],
      },
    ],
    patternOverview: {
      questionFormat: 'Objective 4-option MCQs across 3 domains; 1/3rd negative penalty.',
      sections: 'GA (40 Qs), Math (30 Qs), Reasoning (30 Qs) in CBT 1.',
      languages: ['English', 'Hindi', '15 Regional Languages'],
      passCriteria: 'RRB Zone-wise & Post-level normalized score cutoff.',
    },
    strategyTips: [
      'Avoid blind guesses: 1/3rd negative marking (−0.33) punishes random guessing harder than SSC/Banking.',
      'General Awareness holds 40% weightage in CBT 1 and 50/120 questions in CBT 2 — prioritize NCERT Science & Current Affairs.',
    ],
    faqs: [
      {
        question: 'What is the negative marking in RRB NTPC?',
        answer: 'Every incorrect answer deducts 1/3rd (0.33) of the marks allotted to that question.',
      },
    ],
  },
  {
    slug: 'rrb-group-d',
    name: 'RRB Group D 2026',
    shortName: 'RRB Group D',
    tagline: 'Level 1 Railway Recruitment (Track Maintainer, Pointsman, Assistant)',
    category: 'RAILWAYS',
    categoryLabel: 'Railways (RRB)',
    conductingBody: 'Railway Recruitment Boards (RRBs)',
    badge: 'Level 1 Posts',
    icon: '🛤️',
    accentColor: 'orange',
    bgGradient: 'from-amber-700 to-zinc-900',
    aspirantsCount: '1Cr+ Aspirants',
    mockCount: 380,
    pyqCount: 130,
    description:
      'RRB Group D (CEN RRC Level 1) conducts massive nationwide recruitment for Track Maintainers, Assistants in Workshop/S&T/Electrical, and Pointsmen across railway zones.',
    specs: {
      totalQuestions: '100 Questions',
      durationMinutes: 90,
      durationText: '90 Minutes',
      markingScheme: '+1 Correct • −0.33 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.33,
      negativePercentage: '33.3% (1/3rd) Negative Penalty',
      examMode: 'Computer Based Test (CBT) + PET',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      {
        name: 'General Science (NCERT Class 9 & 10)',
        weightage: '25%',
        questionCount: '25 Qs (25 Marks)',
        highYieldTopics: ['Ohm’s Law, Optics & Ray Diagrams', 'Periodic Table & Chemical Reactions', 'Human Physiology & Plant Kingdom'],
      },
      {
        name: 'General Intelligence & Reasoning',
        weightage: '30%',
        questionCount: '30 Qs (30 Marks)',
        highYieldTopics: ['Syllogism & Arguments', 'Data Sufficiency', 'Calendar, Clock & Direction'],
      },
      {
        name: 'Mathematics',
        weightage: '25%',
        questionCount: '25 Qs (25 Marks)',
        highYieldTopics: ['BODMAS & Fractions', 'Pipe & Cisterns, Age Problems', 'Elementary Statistics'],
      },
      {
        name: 'General Awareness & Current Affairs',
        weightage: '20%',
        questionCount: '20 Qs (20 Marks)',
        highYieldTopics: ['Science & Tech Updates', 'Sports, Personalities & Government Schemes'],
      },
    ],
    patternOverview: {
      questionFormat: 'Concept-focused Science numericals + Reasoning + Aptitude MCQs.',
      sections: 'Science (25), Math (25), Reasoning (30), GA (20).',
      languages: ['English', 'Hindi', '15 Regional Languages'],
      passCriteria: 'Percentile-normalized CBT cutoff followed by Physical Efficiency Test (PET).',
    },
    strategyTips: [
      'Read NCERT Class 9 & 10 Science line by line — RRB Group D asks direct conceptual numericals on lenses, circuits, and valency.',
    ],
    faqs: [
      {
        question: 'Is there a CBT 2 in RRB Group D?',
        answer: 'No, selection consists of a single-stage CBT followed by Physical Efficiency Test (PET) and Document Verification.',
      },
    ],
  },
  {
    slug: 'rrb-alp',
    name: 'RRB ALP & Technician 2026',
    shortName: 'RRB ALP',
    tagline: 'Assistant Loco Pilot & Technical Cadre Recruitment in Indian Railways',
    category: 'RAILWAYS',
    categoryLabel: 'Railways (RRB)',
    conductingBody: 'Railway Recruitment Boards (RRBs)',
    badge: 'Technical Rail',
    icon: '🚅',
    accentColor: 'red',
    bgGradient: 'from-rose-600 to-zinc-900',
    aspirantsCount: '22L+ Aspirants',
    mockCount: 220,
    pyqCount: 65,
    description:
      'RRB ALP recruits ITI, Diploma, and Engineering graduates as Assistant Loco Pilots through CBT 1, CBT 2 (Part A + Relevant Trade Part B), and Computer Based Aptitude Test (CBAT).',
    specs: {
      totalQuestions: '75 Questions (CBT 1)',
      durationMinutes: 60,
      durationText: '60 Minutes (CBT 1)',
      markingScheme: '+1 Correct • −0.33 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.33,
      negativePercentage: '33.3% (1/3rd) Negative Penalty',
      examMode: 'CBT 1 + CBT 2 + CBAT (Psycho Test)',
      frequency: 'Annual / Cycle',
    },
    highYieldSubjects: [
      {
        name: 'Basic Science & Engineering Drawing (CBT 2)',
        weightage: '40% (Part A)',
        questionCount: '40 Qs',
        highYieldTopics: ['Engineering Drawing (Projections, Lines)', 'Work, Power, Energy & Heat', 'IT Literacy & Occupational Safety'],
      },
      {
        name: 'Mathematics & Reasoning',
        weightage: '60%',
        questionCount: '45 Qs (CBT 1)',
        highYieldTopics: ['Speed, Time, Distance', 'Algebra & Mensuration', 'Non-Verbal & Analytical Reasoning'],
      },
    ],
    patternOverview: {
      questionFormat: 'Objective MCQs + Relevant Trade Test (Fitter/Electrician/Electronic Mechanic etc.) + CBAT.',
      sections: 'CBT 1 (75 Qs / 60m) + CBT 2 Part A (100 Qs / 90m) & Part B (75 Qs / 60m).',
      languages: ['English', 'Hindi', '15 Regional Languages'],
      passCriteria: 'Minimum 35% in CBT 2 Part B (Qualifying) + 70% CBT 2 Part A + 30% CBAT weightage.',
    },
    strategyTips: [
      'Do not ignore Trade Part B in CBT 2 — failing the 35% qualifying threshold invalidates high Part A marks.',
    ],
    faqs: [
      {
        question: 'Who is eligible for RRB ALP?',
        answer: 'Matriculation + ITI in specified trades, or 3-year Engineering Diploma / B.E./B.Tech in Mechanical, Electrical, Electronics, or Automobile streams.',
      },
    ],
  },

  // =========================================================================
  // TEACHING EXAMS
  // =========================================================================
  {
    slug: 'ctet',
    name: 'CTET 2026 (Paper 1 & 2)',
    shortName: 'CTET',
    tagline: 'Central Teacher Eligibility Test for Classes I–VIII',
    category: 'TEACHING',
    categoryLabel: 'Teaching Exams',
    conductingBody: 'Central Board of Secondary Education (CBSE)',
    badge: 'Zero Negative Marking',
    icon: '🍎',
    accentColor: 'rose',
    bgGradient: 'from-rose-600 to-pink-900',
    aspirantsCount: '25L+ Aspirants',
    mockCount: 300,
    pyqCount: 80,
    isPopular: true,
    description:
      'CTET certifies teaching eligibility for Central Government schools (KVS, NVS, Army Schools, DSSSB). Paper 1 qualifies for Primary (Classes I–V) and Paper 2 for Elementary (Classes VI–VIII).',
    specs: {
      totalQuestions: '150 Questions',
      durationMinutes: 150,
      durationText: '2 Hours 30 Minutes',
      markingScheme: '+1 Correct • 0 Negative Marking',
      positiveMark: 1.0,
      negativeMark: 0.0,
      negativePercentage: '0% (No Negative Marking)',
      examMode: 'Pen-and-Paper / CBT',
      frequency: 'Bi-annual (July & December)',
    },
    highYieldSubjects: [
      {
        name: 'Child Development & Pedagogy (CDP)',
        weightage: '20%',
        questionCount: '30 Qs (30 Marks)',
        highYieldTopics: ['Piaget, Vygotsky & Kohlberg Theories', 'Inclusive Education & Learning Disabilities', 'NCF 2005 & NEP 2020'],
      },
      {
        name: 'Language I & Language II (with Pedagogy)',
        weightage: '40%',
        questionCount: '60 Qs (60 Marks)',
        highYieldTopics: ['Unseen Prose & Poetry', 'Language Acquisition vs Learning', 'Remedial Teaching & TLM'],
      },
      {
        name: 'EVS / Mathematics & Science / Social Studies',
        weightage: '40%',
        questionCount: '60 Qs (60 Marks)',
        highYieldTopics: ['NCERT Class 3–8 Content', 'Subject Pedagogical Issues', 'Diagnostic & Formative Evaluation'],
      },
    ],
    patternOverview: {
      questionFormat: '150 objective MCQs (half content, half pedagogy-based).',
      sections: 'CDP (30), Lang I (30), Lang II (30), Subject Domain (60).',
      languages: ['Bilingual (English/Hindi) + 20 Language Options'],
      passCriteria: 'Qualifying certificate: 60% (90/150) for General; 55% (82/150) for reserved categories.',
    },
    strategyTips: [
      'Never leave a question blank since CTET has ZERO negative marking.',
      'Master child-centric pedagogical keywords ("constructivism", "inclusive", "activity-based learning") — over 75 questions test pedagogy.',
    ],
    faqs: [
      {
        question: 'What is the validity of the CTET qualifying certificate?',
        answer: 'CTET qualifying certificates are valid for a lifetime for all categories.',
      },
    ],
  },
  {
    slug: 'kvs-prt-tgt',
    name: 'KVS PRT / TGT / PGT 2026',
    shortName: 'KVS Teaching',
    tagline: 'Kendriya Vidyalaya Sangathan Recruitment for Central School Teachers',
    category: 'TEACHING',
    categoryLabel: 'Teaching Exams',
    conductingBody: 'Kendriya Vidyalaya Sangathan (KVS)',
    badge: 'Central Schools',
    icon: '🏫',
    accentColor: 'pink',
    bgGradient: 'from-pink-600 to-purple-900',
    aspirantsCount: '6L+ Aspirants',
    mockCount: 190,
    pyqCount: 35,
    description:
      'KVS recruits Primary Teachers (PRT), Trained Graduate Teachers (TGT), and Post Graduate Teachers (PGT) across 1,250+ Kendriya Vidyalayas in India and abroad.',
    specs: {
      totalQuestions: '180 Questions',
      durationMinutes: 180,
      durationText: '3 Hours (180 Minutes)',
      markingScheme: '+1 Correct • 0 Negative Marking',
      positiveMark: 1.0,
      negativeMark: 0.0,
      negativePercentage: '0% (No Negative Marking)',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      {
        name: 'Perspectives on Education & Leadership',
        weightage: '33% (PRT)',
        questionCount: '60 Qs (60 Marks)',
        highYieldTopics: ['Understanding the Learner', 'Creating Conducive Learning Environment', 'NEP 2020 & School Leadership'],
      },
      {
        name: 'Subject Specific Concerned Syllabus',
        weightage: '44%',
        questionCount: '80 Qs (PRT) / 100 Qs (TGT/PGT)',
        highYieldTopics: ['NCERT Core Curriculum', 'Applied Concept Mastery'],
      },
    ],
    patternOverview: {
      questionFormat: '180 objective MCQs (180 marks) followed by Demo Teaching & Interview (70:30 ratio).',
      sections: 'Language Proficiency, GK/Reasoning/Computer, Perspectives on Education, Subject Specific.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Combined merit of CBT Written Exam (70%) + Professional Competency Demo/Interview (30%).',
    },
    strategyTips: [
      'Focus deeply on the 60-mark Perspectives on Education & Leadership module — it differentiates top rankers.',
    ],
    faqs: [
      {
        question: 'Is CTET mandatory for KVS PRT and TGT?',
        answer: 'Yes. Qualifying CTET Paper 1 (for PRT) and Paper 2 (for TGT) is mandatory before applying for KVS.',
      },
    ],
  },

  // =========================================================================
  // CIVIL SERVICES & STATE PSC (ADDITIONAL)
  // =========================================================================
  {
    slug: 'uppsc-pcs',
    name: 'UPPSC PCS 2026',
    shortName: 'UPPSC PCS',
    tagline: 'Uttar Pradesh Combined State / Upper Subordinate Services (SDM, DSP)',
    category: 'STATE_GOVT',
    categoryLabel: 'State Govt. Exams',
    conductingBody: 'Uttar Pradesh Public Service Commission',
    badge: 'State Administrative',
    icon: '⚖️',
    accentColor: 'indigo',
    bgGradient: 'from-indigo-700 to-slate-900',
    aspirantsCount: '6L+ Aspirants',
    mockCount: 160,
    pyqCount: 30,
    description:
      'UPPSC PCS recruits top state administrative officers including Sub-Divisional Magistrate (SDM), Deputy Superintendent of Police (DSP), and Block Development Officer (BDO) across Uttar Pradesh.',
    specs: {
      totalQuestions: '150 Questions (GS Paper 1)',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+1.33 Correct • −0.44 Incorrect',
      positiveMark: 1.33,
      negativeMark: 0.44,
      negativePercentage: '33.3% (1/3rd) Negative Penalty',
      examMode: 'Offline OMR (Prelims + Mains)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      {
        name: 'Current Events & UP Special GK',
        weightage: '25%',
        questionCount: '35–40 Qs',
        highYieldTopics: ['UP Budget & Economic Census', 'National/International Summits & Indices', 'UP Art, Culture & Districts'],
      },
      {
        name: 'Indian History, Polity & Geography',
        weightage: '50%',
        questionCount: '70–75 Qs',
        highYieldTopics: ['Constitutional Articles & Amendments', 'Chronological History Events', 'River Basins, Minerals & Soils'],
      },
      {
        name: 'General Science & Environment',
        weightage: '25%',
        questionCount: '35 Qs',
        highYieldTopics: ['Ghatna Chakra PYQ Themes', 'Vitamins, Diseases & Alloys', 'National Parks & Ramsar Sites'],
      },
    ],
    patternOverview: {
      questionFormat: 'Fact + chronology + statement MCQs with 1/3rd negative marking.',
      sections: 'GS Paper 1 (150 Qs / 200 Marks) + Qualifying CSAT Paper 2 (100 Qs / 200 Marks).',
      languages: ['English', 'Hindi'],
      passCriteria: 'GS Paper 1 merit cutoff (~125/200) + minimum 33% in CSAT.',
    },
    strategyTips: [
      'Solve the past 15 years of UPPSC & UPSC factual papers — UPPSC repeats concepts and chronological pairing structures heavily.',
    ],
    faqs: [
      {
        question: 'Were optional subjects removed from UPPSC Mains?',
        answer: 'Yes. UPPSC replaced optional papers with two dedicated Uttar Pradesh Special Papers (GS Paper V and GS Paper VI).',
      },
    ],
  },

  // =========================================================================
  // DEFENCE & POLICE
  // =========================================================================
  {
    slug: 'nda',
    name: 'UPSC NDA & NA 2026',
    shortName: 'UPSC NDA',
    tagline: 'National Defence Academy & Naval Academy Officer Entrance Examination',
    category: 'DEFENCE',
    categoryLabel: 'Defence & Police',
    conductingBody: 'Union Public Service Commission (UPSC)',
    badge: 'Armed Forces',
    icon: '🎖️',
    accentColor: 'emerald',
    bgGradient: 'from-emerald-700 to-slate-900',
    aspirantsCount: '5L+ Aspirants',
    mockCount: 210,
    pyqCount: 40,
    isPopular: true,
    description:
      'Conducted twice yearly by UPSC for 10+2 students aspiring to join the Army, Navy, and Air Force wings of the National Defence Academy (Khadakwasla) and Indian Naval Academy.',
    specs: {
      totalQuestions: '120 (Math) + 150 (GAT)',
      durationMinutes: 150,
      durationText: '2.5 Hours per Paper',
      markingScheme: 'Math: +2.5/−0.83 • GAT: +4/−1.33',
      positiveMark: 2.5,
      negativeMark: 0.83,
      negativePercentage: '33.3% (1/3rd) Negative Penalty',
      examMode: 'Offline OMR + SSB Interview',
      frequency: 'Bi-annual (NDA I & NDA II)',
    },
    highYieldSubjects: [
      {
        name: 'Mathematics (Paper 1 — 300 Marks)',
        weightage: '33% of Written',
        questionCount: '120 Qs',
        highYieldTopics: ['Calculus (Limits, Derivatives, Integrals)', 'Matrices, Determinants & Vectors', 'Trigonometry & 3D Geometry', 'Probability & Statistics'],
      },
      {
        name: 'GAT: English & General Science (Paper 2 — 600 Marks)',
        weightage: '67% of Written',
        questionCount: '150 Qs',
        highYieldTopics: ['English Grammar & Idioms (50 Qs)', 'Physics Mechanics, Optics & Electricity', 'Modern History & Geography'],
      },
    ],
    patternOverview: {
      questionFormat: 'Two papers on the same day: Math (300 marks) + GAT (600 marks) = 900 written marks + 900 SSB marks.',
      sections: 'Must pass Paper 1 (typically 25% minimum sectional) to get Paper 2 evaluated.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Combined written cutoff (~340–360/900) followed by 5-day SSB Psychological & GTO Interview.',
    },
    strategyTips: [
      'Clearing the 25% sectional cutoff in Mathematics is mandatory before GAT is even checked.',
      'Score high in Physics and English inside GAT (each carries 4 marks per question).',
    ],
    faqs: [
      {
        question: 'Can female candidates appear for UPSC NDA?',
        answer: 'Yes. Female candidates are eligible to apply for UPSC NDA across Army, Navy, and Air Force wings.',
      },
    ],
  },
  {
    slug: 'cds',
    name: 'UPSC CDS 2026',
    shortName: 'UPSC CDS',
    tagline: 'Combined Defence Services Examination (IMA, INA, AFA, OTA)',
    category: 'DEFENCE',
    categoryLabel: 'Defence & Police',
    conductingBody: 'Union Public Service Commission (UPSC)',
    badge: 'Graduate Officer',
    icon: '⚔️',
    accentColor: 'teal',
    bgGradient: 'from-teal-700 to-zinc-900',
    aspirantsCount: '4L+ Aspirants',
    mockCount: 185,
    pyqCount: 36,
    description:
      'UPSC CDS recruits university graduates into permanent and short service officer commissions at IMA Dehradun, Indian Naval Academy, Air Force Academy, and OTA Chennai.',
    specs: {
      totalQuestions: '120 (Eng) + 120 (GK) + 100 (Math)',
      durationMinutes: 120,
      durationText: '2 Hours per Paper',
      markingScheme: 'English/GK: +0.83/−0.27 • Math: +1/−0.33',
      positiveMark: 1.0,
      negativeMark: 0.33,
      negativePercentage: '33.3% (1/3rd) Negative Penalty',
      examMode: 'Offline OMR + SSB Interview',
      frequency: 'Bi-annual (CDS I & CDS II)',
    },
    highYieldSubjects: [
      {
        name: 'English Language',
        weightage: '33%',
        questionCount: '120 Qs (100 Marks)',
        highYieldTopics: ['Parts of Speech Identification', 'Ordering of Sentences (S1–S6)', 'Cloze & Comprehension'],
      },
      {
        name: 'General Knowledge',
        weightage: '33%',
        questionCount: '120 Qs (100 Marks)',
        highYieldTopics: ['NCERT Class 9–10 Science (30 Qs)', 'Indian Polity (Laxmikanth)', 'Defence Exercises & Current Affairs'],
      },
      {
        name: 'Elementary Mathematics (IMA/INA/AFA)',
        weightage: '33%',
        questionCount: '100 Qs (100 Marks)',
        highYieldTopics: ['Geometry & Mensuration (35+ Qs)', 'Trigonometry & Number System', 'Algebra & Arithmetic'],
      },
    ],
    patternOverview: {
      questionFormat: 'Concept-driven UPSC papers; OTA aspirants write only English & GK (200 marks), IMA/INA/AFA write all 3 (300 marks).',
      sections: 'Minimum 20% qualifying marks required in EACH paper independently.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Sectional 20% floor + Overall cutoff + SSB recommendation.',
    },
    strategyTips: [
      'Geometry and Trigonometry alone form nearly 45% of CDS Mathematics — focus heavily on theorems.',
    ],
    faqs: [
      {
        question: 'Is Mathematics required for OTA (Officers Training Academy)?',
        answer: 'No. Candidates opting exclusively for OTA only appear for English and General Knowledge papers.',
      },
    ],
  },

  // =========================================================================
  // ENGINEERING & ENTRANCE (ADDITIONAL)
  // =========================================================================
  {
    slug: 'ssc-je',
    name: 'SSC JE 2026 (CE / EE / ME)',
    shortName: 'SSC JE',
    tagline: 'Junior Engineer Recruitment in CPWD, MES, BRO & Central Water Commission',
    category: 'ENGINEERING',
    categoryLabel: 'Engineering & PSU',
    conductingBody: 'Staff Selection Commission (SSC)',
    badge: 'Govt Junior Engineer',
    icon: '⚙️',
    accentColor: 'cyan',
    bgGradient: 'from-cyan-700 to-slate-900',
    aspirantsCount: '7L+ Aspirants',
    mockCount: 270,
    pyqCount: 60,
    description:
      'SSC Junior Engineer recruits Civil, Electrical, and Mechanical Diploma/Degree engineers into Group B (Non-Gazetted) positions across CPWD, Military Engineer Services (MES), and Border Roads Organisation.',
    specs: {
      totalQuestions: '200 Questions (Paper 1)',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+1 Correct • −0.25 Incorrect (Paper 1)',
      positiveMark: 1.0,
      negativeMark: 0.25,
      negativePercentage: '25% Negative Penalty (Paper 1)',
      examMode: 'CBT Paper 1 & CBT Paper 2',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      {
        name: 'General Engineering (Civil / Electrical / Mechanical)',
        weightage: '50%',
        questionCount: '100 Qs (100 Marks)',
        highYieldTopics: ['Building Materials, SOM & RCC (CE)', 'Circuit Law, Machines & Power Systems (EE)', 'Thermodynamics, FM & IC Engines (ME)'],
      },
      {
        name: 'General Intelligence & Reasoning',
        weightage: '25%',
        questionCount: '50 Qs (50 Marks)',
        highYieldTopics: ['Number Series', 'Coding-Decoding', 'Syllogism & Mirror Images'],
      },
      {
        name: 'General Awareness',
        weightage: '25%',
        questionCount: '50 Qs (50 Marks)',
        highYieldTopics: ['Static GK & Polity', 'Current Affairs & Science'],
      },
    ],
    patternOverview: {
      questionFormat: 'Paper 1 (200 Qs / 200 Marks) + Paper 2 Objective Technical (100 Qs / 300 Marks, −1 negative).',
      sections: 'Reasoning (50), General Awareness (50), Core Engineering Discipline (100).',
      languages: ['English', 'Hindi'],
      passCriteria: 'Combined Paper 1 + Paper 2 normalized score (500 marks total).',
    },
    strategyTips: [
      'Scoring 44+/50 in Reasoning and 75+/100 in Core Technical ensures easy Paper 1 clearance.',
    ],
    faqs: [
      {
        question: 'Is SSC JE Paper 2 still descriptive?',
        answer: 'No. SSC JE Paper 2 is now a Computer Based Objective Test of 100 technical questions carrying 300 marks (+3 / −1).',
      },
    ],
  },
  {
    slug: 'cuet-ug',
    name: 'CUET UG 2026',
    shortName: 'CUET UG',
    tagline: 'Common University Entrance Test for Central & Participating Universities (DU, BHU, JNU)',
    category: 'MANAGEMENT',
    categoryLabel: 'UG Entrance',
    conductingBody: 'National Testing Agency (NTA)',
    badge: 'Central Universities',
    icon: '🏫',
    accentColor: 'violet',
    bgGradient: 'from-violet-600 to-indigo-900',
    aspirantsCount: '13.5L+ Aspirants',
    mockCount: 320,
    pyqCount: 55,
    isPopular: true,
    description:
      'CUET UG is the single-window national entrance exam conducted by NTA for undergraduate admissions to University of Delhi (DU), BHU, Allahabad University, JMI, and 250+ universities.',
    specs: {
      totalQuestions: '50 Questions per Subject',
      durationMinutes: 60,
      durationText: '60 Minutes per Subject',
      markingScheme: '+5 Correct • −1 Incorrect',
      positiveMark: 5.0,
      negativeMark: 1.0,
      negativePercentage: '20% Negative Penalty',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      {
        name: 'Section I: Languages (English / Hindi)',
        weightage: 'University Mandatory',
        questionCount: '50 Qs (250 Marks)',
        highYieldTopics: ['Reading Comprehension', 'Vocabulary, Synonyms & Figures of Speech', 'Verbal Ability'],
      },
      {
        name: 'Section II: Domain Subjects (NCERT Class 12)',
        weightage: 'Core Merit',
        questionCount: '50 Qs per Domain',
        highYieldTopics: ['Strictly Class 12 NCERT Textbooks', 'Case-Study & Assertion-Reason Questions'],
      },
      {
        name: 'Section III: General Test',
        weightage: 'Vocational / Management',
        questionCount: '50 Qs',
        highYieldTopics: ['Quantitative Reasoning (Class 8–10)', 'Logical & Analytical Reasoning', 'Current Affairs & GK'],
      },
    ],
    patternOverview: {
      questionFormat: 'NCERT Class 12 aligned objective MCQs (+5 / −1 marking).',
      sections: 'Up to 5 subjects selectable across Languages, 23 Domains, and General Aptitude Test.',
      languages: ['English', 'Hindi', '11 Regional Languages'],
      passCriteria: 'Normalized NTA subject scores mapped to specific university course eligibility combinations.',
    },
    strategyTips: [
      'Master every box, footnote, and summary table in NCERT Class 12 textbooks — CUET questions come verbatim from NCERT text.',
    ],
    faqs: [
      {
        question: 'Is Class 11 syllabus included in CUET UG Domain tests?',
        answer: 'No. CUET UG Domain subjects are strictly based on the Class 12 NCERT syllabus.',
      },
    ],
  },

  // =========================================================================
  // ADDITIONAL MEGA-MENU EXAMS (SSC, BANKING, TEACHING, STATE, POLICE, DEFENCE, RAIL)
  // =========================================================================
  {
    slug: 'ssc-mts',
    name: 'SSC MTS & Havaldar 2026',
    shortName: 'SSC MTS',
    tagline: 'Multi-Tasking (Non-Technical) Staff & Havaldar (CBIC & CBN)',
    category: 'SSC',
    categoryLabel: 'SSC Exams',
    conductingBody: 'Staff Selection Commission (SSC)',
    badge: '10th Level Govt',
    icon: '📋',
    accentColor: 'slate',
    bgGradient: 'from-slate-600 to-zinc-900',
    aspirantsCount: '35L+ Aspirants',
    mockCount: 310,
    pyqCount: 110,
    description: 'SSC MTS recruits Matriculation-pass candidates for Group C Non-Gazetted ministerial and Havaldar roles across Central Ministries.',
    specs: {
      totalQuestions: '90 Questions (Session 1 & 2)',
      durationMinutes: 90,
      durationText: '90 Minutes (45m per Session)',
      markingScheme: '+3 Correct • −1 Incorrect (Session 2 only)',
      positiveMark: 3.0,
      negativeMark: 1.0,
      negativePercentage: 'Session 1: 0% • Session 2: 33%',
      examMode: 'Computer Based Test (CBT)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'General Awareness & English (Session 2 Merit)', weightage: '100% of Merit', questionCount: '50 Qs (150 Marks)', highYieldTopics: ['Static GK & Culture', 'Vocabulary & Grammar', 'Current Affairs'] },
      { name: 'Maths & Reasoning (Session 1 Qualifying)', weightage: 'Qualifying', questionCount: '40 Qs (120 Marks)', highYieldTopics: ['Arithmetic Basics', 'Coding-Decoding & Series'] },
    ],
    patternOverview: {
      questionFormat: 'Two consecutive 45-minute sessions in one sitting.',
      sections: 'Session 1 (Math + Reasoning, no negative); Session 2 (GA + English, decides final merit).',
      languages: ['English', 'Hindi', '13 Regional Languages'],
      passCriteria: 'Clear Session 1 qualifying marks (30% UR) + top merit in Session 2.',
    },
    strategyTips: ['Focus 80% of your preparation on General Awareness and English since Session 2 exclusively decides final selection.'],
    faqs: [{ question: 'Is there negative marking in Session 1 of SSC MTS?', answer: 'No, Session 1 has zero negative marking; −1 applies only in Session 2.' }],
  },
  {
    slug: 'ssc-cpo',
    name: 'SSC CPO (SI) 2026',
    shortName: 'SSC CPO',
    tagline: 'Sub-Inspector in Delhi Police & Central Armed Police Forces (CAPFs)',
    category: 'SSC',
    categoryLabel: 'SSC Exams',
    conductingBody: 'Staff Selection Commission (SSC)',
    badge: 'Sub-Inspector',
    icon: '🎖️',
    accentColor: 'slate',
    bgGradient: 'from-zinc-700 to-slate-950',
    aspirantsCount: '8L+ Aspirants',
    mockCount: 240,
    pyqCount: 55,
    description: 'SSC CPO recruits Sub-Inspectors (Executive) in Delhi Police and Sub-Inspectors (GD) in BSF, CISF, CRPF, ITBP, and SSB.',
    specs: {
      totalQuestions: '200 Questions (Paper 1)',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+1 Correct • −0.25 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.25,
      negativePercentage: '25% Negative Penalty',
      examMode: 'CBT Paper 1 + PET/PST + Paper 2 (English)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'English Comprehension (Paper 1 & Paper 2)', weightage: '250 / 400 Total Marks', questionCount: '50 Qs (P1) + 200 Qs (P2)', highYieldTopics: ['Narration & Voice', 'Reading Comprehension', 'Idioms & Grammar'] },
      { name: 'Reasoning, Quant & General Awareness', weightage: '150 / 400 Total Marks', questionCount: '150 Qs (Paper 1)', highYieldTopics: ['Geometry & Arithmetic', 'Current Affairs & Polity'] },
    ],
    patternOverview: {
      questionFormat: 'Paper 1 (200 Qs all subjects) + Physical Test + Paper 2 (200 Qs English only).',
      sections: 'Reasoning (50), GK (50), Quant (50), English (50).',
      languages: ['English', 'Hindi'],
      passCriteria: 'Combined Paper 1 + Paper 2 merit (400 marks).',
    },
    strategyTips: ['English carries 250 out of 400 total marks across both papers — build strong reading speed and grammar mastery early.'],
    faqs: [{ question: 'Is Paper 2 in SSC CPO only English?', answer: 'Yes, Paper 2 tests exclusively English Language & Comprehension (200 questions / 200 marks).' }],
  },
  {
    slug: 'ssc-stenographer',
    name: 'SSC Stenographer Grade C & D',
    shortName: 'SSC Stenographer',
    tagline: 'Stenographer Recruitment in Central Govt Ministries (Zero Maths Exam)',
    category: 'SSC',
    categoryLabel: 'SSC Exams',
    conductingBody: 'Staff Selection Commission (SSC)',
    badge: 'Zero Maths',
    icon: '⌨️',
    accentColor: 'slate',
    bgGradient: 'from-slate-700 to-indigo-950',
    aspirantsCount: '5.5L+ Aspirants',
    mockCount: 180,
    pyqCount: 45,
    description: 'SSC Stenographer recruits Grade C & Grade D Stenographers across central ministries with NO Mathematics section in the written exam.',
    specs: {
      totalQuestions: '200 Questions',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+1 Correct • −0.25 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.25,
      negativePercentage: '25% Negative Penalty',
      examMode: 'CBT + Shorthand Skill Test',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'English Language & Comprehension', weightage: '50%', questionCount: '100 Qs (100 Marks)', highYieldTopics: ['Active/Passive & Direct/Indirect', 'Cloze Test (20 Qs)', 'Reading Comprehension'] },
      { name: 'Reasoning & General Awareness', weightage: '50%', questionCount: '100 Qs (100 Marks)', highYieldTopics: ['Analogy & Non-Verbal', 'Static GK & Science'] },
    ],
    patternOverview: {
      questionFormat: '200 MCQs across English (100), Reasoning (50), GA (50) — no Quant.',
      sections: '3 sections in 120 minutes.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Written CBT merit + Shorthand Transcription Skill Test (80/100 wpm).',
    },
    strategyTips: ['English alone contributes 50% of the total CBT score — aim for 88+ out of 100 in English.'],
    faqs: [{ question: 'Is Maths asked in SSC Stenographer?', answer: 'No, Quantitative Aptitude is not part of the SSC Stenographer CBT syllabus.' }],
  },
  {
    slug: 'ibps-rrb',
    name: 'IBPS RRB PO & Clerk 2026',
    shortName: 'IBPS RRB',
    tagline: 'Regional Rural Banks Officer Scale I & Office Assistant (No English in Prelims)',
    category: 'BANKING',
    categoryLabel: 'Banking & Insurance',
    conductingBody: 'Institute of Banking Personnel Selection (IBPS)',
    badge: 'Regional Rural Banks',
    icon: '🌾',
    accentColor: 'blue',
    bgGradient: 'from-blue-600 to-teal-900',
    aspirantsCount: '11L+ Aspirants',
    mockCount: 290,
    pyqCount: 60,
    description: 'IBPS RRB conducts recruitment for Officer Scale I (PO) and Office Assistant (Clerk) across India’s Regional Rural Banks with composite 45-minute Prelims.',
    specs: {
      totalQuestions: '80 Questions (Prelims)',
      durationMinutes: 45,
      durationText: '45 Minutes (Composite)',
      markingScheme: '+1 Correct • −0.25 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.25,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Online CBT',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'Reasoning Ability', weightage: '50%', questionCount: '40 Qs (40 Marks)', highYieldTopics: ['High-Speed Puzzles & Seating', 'Inequality & Syllogism', 'Alphabetical Series'] },
      { name: 'Quantitative Aptitude', weightage: '50%', questionCount: '40 Qs (40 Marks)', highYieldTopics: ['Simplification & Missing Series', 'DI Charts', 'Arithmetic'] },
    ],
    patternOverview: {
      questionFormat: '80 fast-paced 5-option MCQs in 45 minutes (No English in Prelims).',
      sections: 'Reasoning (40) + Quant (40); choice between English or Hindi in Mains.',
      languages: ['English', 'Hindi', 'Regional State Languages'],
      passCriteria: 'State-wise high cutoff (often 65–76/80 for Office Assistant).',
    },
    strategyTips: ['Practice maintaining 1.8 questions/minute in 45-minute composite mock tests.'],
    faqs: [{ question: 'Can I choose Hindi instead of English in IBPS RRB Mains?', answer: 'Yes, candidates can opt for either English Language or Hindi Language in IBPS RRB Mains.' }],
  },
  {
    slug: 'lic-aao',
    name: 'LIC AAO & Assistant 2026',
    shortName: 'LIC AAO',
    tagline: 'Life Insurance Corporation Assistant Administrative Officer Selection',
    category: 'INSURANCE',
    categoryLabel: 'Insurance Exams',
    conductingBody: 'Life Insurance Corporation of India (LIC)',
    badge: 'Insurance Officer',
    icon: '🛡️',
    accentColor: 'amber',
    bgGradient: 'from-amber-600 to-blue-950',
    aspirantsCount: '5L+ Aspirants',
    mockCount: 160,
    pyqCount: 24,
    description: 'LIC AAO recruits Assistant Administrative Officers (Generalist, IT, Actuarial, CA) with high salary packages and zero negative marking in Prelims.',
    specs: {
      totalQuestions: '100 Questions (Prelims)',
      durationMinutes: 60,
      durationText: '60 Minutes (20m per Section)',
      markingScheme: '+1 Correct • 0 Negative Marking',
      positiveMark: 1.0,
      negativeMark: 0.0,
      negativePercentage: '0% (No Negative Marking)',
      examMode: 'Online CBT',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      { name: 'Reasoning & Quantitative Aptitude (Merit)', weightage: '100% of Merit', questionCount: '70 Qs (70 Marks)', highYieldTopics: ['Puzzles & Data Interpretation', 'Arithmetic & Syllogism'] },
      { name: 'English Language (Qualifying)', weightage: 'Qualifying', questionCount: '30 Qs (30 Marks)', highYieldTopics: ['RC & Cloze Test', 'Error Spotting'] },
    ],
    patternOverview: {
      questionFormat: '5-option CBT where English marks are qualifying and Quant + Reasoning decide Prelims merit.',
      sections: 'Reasoning (35), Quant (35), English (30).',
      languages: ['English', 'Hindi'],
      passCriteria: 'Sectional minimum + aggregate merit out of 70 marks.',
    },
    strategyTips: ['Attempt all 100 questions because LIC AAO has no negative marking!'],
    faqs: [{ question: 'Do English marks count in LIC AAO Prelims merit?', answer: 'No, English Language is qualifying in nature; merit is based on Reasoning and Quant (70 marks).' }],
  },
  {
    slug: 'uptet',
    name: 'UPTET 2026 (Paper 1 & 2)',
    shortName: 'UPTET',
    tagline: 'Uttar Pradesh Teacher Eligibility Test for Primary & Upper Primary Schools',
    category: 'TEACHING',
    categoryLabel: 'Teaching Exams',
    conductingBody: 'UPESSC (UP Education Service Selection Commission)',
    badge: 'State TET',
    icon: '📖',
    accentColor: 'rose',
    bgGradient: 'from-rose-500 to-indigo-900',
    aspirantsCount: '18L+ Aspirants',
    mockCount: 210,
    pyqCount: 42,
    description: 'UPTET certifies candidates for Primary (Classes 1–5) and Junior High (Classes 6–8) teaching posts across Uttar Pradesh government & aided schools.',
    specs: {
      totalQuestions: '150 Questions',
      durationMinutes: 150,
      durationText: '2 Hours 30 Minutes',
      markingScheme: '+1 Correct • 0 Negative Marking',
      positiveMark: 1.0,
      negativeMark: 0.0,
      negativePercentage: '0% (No Negative Marking)',
      examMode: 'Offline OMR',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'Child Development & Hindi', weightage: '40%', questionCount: '60 Qs', highYieldTopics: ['Educational Psychologists & Laws', 'Hindi Grammar & Sahitya'] },
      { name: 'EVS, Maths & Language II', weightage: '60%', questionCount: '90 Qs', highYieldTopics: ['UP SCERT Books', 'Polity Basics in EVS'] },
    ],
    patternOverview: {
      questionFormat: 'Direct factual and NCERT/SCERT curriculum MCQs.',
      sections: '5 sections × 30 questions each (150 marks).',
      languages: ['English', 'Hindi'],
      passCriteria: '90/150 (General) and 82/150 (OBC/SC/ST).',
    },
    strategyTips: ['Unlike CTET’s pedagogy focus, UPTET tests direct factual memory from SCERT/NCERT textbooks and past UPTET papers.'],
    faqs: [{ question: 'Is there negative marking in UPTET?', answer: 'No, UPTET carries zero negative marking.' }],
  },
  {
    slug: 'rrb-je',
    name: 'RRB JE 2026 (CBT 1 & 2)',
    shortName: 'RRB JE',
    tagline: 'Railway Junior Engineer (Civil, Electrical, Mechanical, Electronics, IT)',
    category: 'RAILWAYS',
    categoryLabel: 'Railways (RRB)',
    conductingBody: 'Railway Recruitment Boards (RRBs)',
    badge: 'Technical Rail',
    icon: '🔧',
    accentColor: 'orange',
    bgGradient: 'from-orange-600 to-slate-900',
    aspirantsCount: '15L+ Aspirants',
    mockCount: 250,
    pyqCount: 55,
    description: 'RRB JE recruits engineering diploma and degree holders as Junior Engineers across Indian Railways technical departments.',
    specs: {
      totalQuestions: '100 (CBT 1) + 150 (CBT 2)',
      durationMinutes: 90,
      durationText: '90 Minutes (CBT 1)',
      markingScheme: '+1 Correct • −0.33 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.33,
      negativePercentage: '33.3% (1/3rd) Negative Penalty',
      examMode: 'CBT 1 + CBT 2',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      { name: 'Technical Abilities (CBT 2)', weightage: '67% of CBT 2', questionCount: '100 Qs (100 Marks)', highYieldTopics: ['Core Engineering Discipline Concepts', 'Standard Formulas & Codes'] },
      { name: 'General Science, Math & Reasoning (CBT 1)', weightage: '85% of CBT 1', questionCount: '85 Qs', highYieldTopics: ['NCERT Physics/Chem/Bio', 'Arithmetic & Analytical Reasoning'] },
    ],
    patternOverview: {
      questionFormat: 'CBT 1 (Non-Tech 100 Qs) qualifies for CBT 2 (Tech 100 + Non-Tech 50 Qs).',
      sections: 'CBT 1: Math (30), Reasoning (25), GA (15), Science (30).',
      languages: ['English', 'Hindi', '15 Regional Languages'],
      passCriteria: 'CBT 2 score solely decides final merit panel.',
    },
    strategyTips: ['Focus on General Science (30 Qs) and Maths (30 Qs) to cruise past CBT 1 cutoffs smoothly.'],
    faqs: [{ question: 'Are CBT 1 marks added to final RRB JE merit?', answer: 'No, CBT 1 is screening; final merit is prepared purely from CBT 2 marks.' }],
  },
  {
    slug: 'afcat',
    name: 'AFCAT 2026 (Indian Air Force)',
    shortName: 'AFCAT',
    tagline: 'Air Force Common Admission Test for Flying & Ground Duty Officer Branches',
    category: 'DEFENCE',
    categoryLabel: 'Defence & Police',
    conductingBody: 'Indian Air Force (IAF)',
    badge: 'IAF Officer',
    icon: '✈️',
    accentColor: 'sky',
    bgGradient: 'from-sky-600 to-indigo-950',
    aspirantsCount: '3L+ Aspirants',
    mockCount: 150,
    pyqCount: 32,
    description: 'AFCAT selects Commissioned Officers into Flying, Ground Duty (Technical), and Ground Duty (Non-Technical) branches of the Indian Air Force.',
    specs: {
      totalQuestions: '100 Questions',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+3 Correct • −1 Incorrect',
      positiveMark: 3.0,
      negativeMark: 1.0,
      negativePercentage: '33.3% Negative Penalty',
      examMode: 'Online CBT + AFSB Interview',
      frequency: 'Bi-annual (AFCAT 1 & 2)',
    },
    highYieldSubjects: [
      { name: 'Numerical Ability & Military Reasoning', weightage: '45%', questionCount: '45 Qs (135 Marks)', highYieldTopics: ['Time-Work, Boats & Averages', 'Venn Diagrams & Spatial Dot Situations'] },
      { name: 'English & General Awareness', weightage: '55%', questionCount: '55 Qs (165 Marks)', highYieldTopics: ['Defence Trivia & Sports', 'Idioms, Synonyms & Cloze Test'] },
    ],
    patternOverview: {
      questionFormat: '100 objective MCQs totaling 300 marks (+3 / −1).',
      sections: 'Verbal Ability, General Awareness, Numerical Ability, Reasoning & Military Aptitude.',
      languages: ['English'],
      passCriteria: 'AFCAT cutoff (~140–155/300) followed by AFSB testing.',
    },
    strategyTips: ['Spatial Dot Situation & Odd-One-Out questions are high-scoring giveaways — never drop marks in Military Aptitude.'],
    faqs: [{ question: 'Is EKT still conducted separately in AFCAT?', answer: 'No, Engineering Knowledge Test (EKT) was discontinued in the revised single-paper AFCAT pattern.' }],
  },
  {
    slug: 'bpsc-cce',
    name: 'BPSC CCE (71st) 2026',
    shortName: 'BPSC CCE',
    tagline: 'Bihar Public Service Commission Combined Competitive Exam (SDM, DySP)',
    category: 'STATE_GOVT',
    categoryLabel: 'State Govt. Exams',
    conductingBody: 'Bihar Public Service Commission (BPSC)',
    badge: 'Bihar State PCS',
    icon: '📜',
    accentColor: 'indigo',
    bgGradient: 'from-indigo-700 to-purple-950',
    aspirantsCount: '5L+ Aspirants',
    mockCount: 175,
    pyqCount: 35,
    description: 'BPSC Integrated CCE recruits top administrative, police, revenue, and finance officers across the Government of Bihar.',
    specs: {
      totalQuestions: '150 Questions (Prelims)',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+1 Correct • −0.33 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.33,
      negativePercentage: '33.3% (1/3rd) Negative Penalty',
      examMode: 'Offline OMR (Prelims + Mains)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'Modern History & Bihar Special', weightage: '30%', questionCount: '45 Qs', highYieldTopics: ['1857 Revolt & Champaran Satyagraha', 'Bihar Geography & Economy'] },
      { name: 'General Science & Current Affairs', weightage: '40%', questionCount: '60 Qs', highYieldTopics: ['NCERT Physics/Bio/Chem', 'National & Bihar Current Schemes'] },
    ],
    patternOverview: {
      questionFormat: 'Single 150-question GS Prelims paper with 4 options and 1/3rd negative marking.',
      sections: 'History, Science, Current Affairs, Polity, Economy, Bihar GK, 10 Maths Qs.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Category-wise Prelims cutoff (~95–105/150).',
    },
    strategyTips: ['History, Science, Bihar Special, and Current Affairs together make up 110+ of the 150 questions.'],
    faqs: [{ question: 'Does BPSC Prelims still have 5 options (Option E)?', answer: 'No, BPSC switched to standard 4 options (A–D) with 1/3rd negative marking.' }],
  },
  {
    slug: 'mpsc',
    name: 'MPSC Rajyaseva 2026',
    shortName: 'MPSC',
    tagline: 'Maharashtra State Services Examination (Deputy Collector, DySP, Tehsildar)',
    category: 'STATE_GOVT',
    categoryLabel: 'State Govt. Exams',
    conductingBody: 'Maharashtra Public Service Commission',
    badge: 'Maharashtra PCS',
    icon: '🦁',
    accentColor: 'amber',
    bgGradient: 'from-amber-600 to-red-900',
    aspirantsCount: '4L+ Aspirants',
    mockCount: 140,
    pyqCount: 28,
    description: 'MPSC State Services recruits Class-I and Class-II executive officers across Maharashtra state administrative departments.',
    specs: {
      totalQuestions: '100 Questions (GS Paper 1)',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+2 Correct • −0.50 Incorrect',
      positiveMark: 2.0,
      negativeMark: 0.5,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Offline OMR (Prelims + Descriptive Mains)',
      frequency: 'Annual',
    },
    highYieldSubjects: [
      { name: 'Maharashtra History, Geography & Polity', weightage: '45%', questionCount: '45 Qs', highYieldTopics: ['Social Reformers of Maharashtra', 'Sahyadri & River Systems', 'Panchayati Raj'] },
      { name: 'Environment, Science & Economy', weightage: '55%', questionCount: '55 Qs', highYieldTopics: ['State Economic Survey', 'Human Physiology & Ecology'] },
    ],
    patternOverview: {
      questionFormat: 'GS Paper 1 (100 Qs / 200 Marks) + Qualifying CSAT Paper 2 (33%).',
      sections: 'GS 1 + CSAT.',
      languages: ['Marathi', 'English'],
      passCriteria: 'GS Paper 1 cutoff + CSAT 33% qualifying.',
    },
    strategyTips: ['Solve MPSC Combined & Rajyaseva PYQs in Marathi/English to match the exact statement-framing style.'],
    faqs: [{ question: 'Is CSAT qualifying in MPSC Rajyaseva Prelims?', answer: 'Yes, candidates need 33% (66/200) in CSAT; GS Paper 1 determines Prelims qualification.' }],
  },
  {
    slug: 'delhi-police-constable',
    name: 'Delhi Police Constable 2026',
    shortName: 'Delhi Police Constable',
    tagline: 'Constable (Executive) Male & Female Recruitment via SSC',
    category: 'POLICE',
    categoryLabel: 'Police Exams',
    conductingBody: 'Staff Selection Commission (SSC) & Delhi Police',
    badge: 'Delhi Police',
    icon: '🚓',
    accentColor: 'blue',
    bgGradient: 'from-blue-700 to-zinc-950',
    aspirantsCount: '28L+ Aspirants',
    mockCount: 260,
    pyqCount: 70,
    isPopular: true,
    description: 'Delhi Police Constable (Executive) is one of North India’s largest uniform recruitments conducted by SSC with 50% weightage on GK/Current Affairs and 10 Computer questions.',
    specs: {
      totalQuestions: '100 Questions',
      durationMinutes: 90,
      durationText: '90 Minutes',
      markingScheme: '+1 Correct • −0.25 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.25,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Computer Based Test (CBT) + PE&MT',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      { name: 'General Knowledge & Current Affairs', weightage: '50%', questionCount: '50 Qs (50 Marks)', highYieldTopics: ['Static GK, Festivals & Dances', 'Constitution & Modern History', 'Sports & Schemes'] },
      { name: 'Reasoning, Maths & Computer Fundamentals', weightage: '50%', questionCount: '50 Qs (50 Marks)', highYieldTopics: ['MS Word & Excel Shortcuts (10 Qs)', 'Non-Verbal Reasoning (25 Qs)', 'Arithmetic (15 Qs)'] },
    ],
    patternOverview: {
      questionFormat: '100 objective MCQs (100 marks) without an English section.',
      sections: 'GK/CA (50), Reasoning (25), Numerical Ability (15), Computer Awareness (10).',
      languages: ['English', 'Hindi'],
      passCriteria: 'CBT score decides final selection after qualifying PE&MT.',
    },
    strategyTips: ['Practice MS Word, MS Excel formulas, and Internet protocols thoroughly for an easy 9/10 in the Computer section.'],
    faqs: [{ question: 'Is a driving license mandatory for Delhi Police Constable?', answer: 'Yes, male candidates must possess a valid LMV (Motor Cycle or Car) Driving License on the date of PE&MT.' }],
  },
  {
    slug: 'up-police-si',
    name: 'UP Police Constable & SI 2026',
    shortName: 'UP Police SI',
    tagline: 'Uttar Pradesh Police Sub-Inspector (Daroga) & Constable Recruitment',
    category: 'POLICE',
    categoryLabel: 'Police Exams',
    conductingBody: 'UPPRPB (Uttar Pradesh Police Recruitment & Promotion Board)',
    badge: 'State Police',
    icon: '🛡️',
    accentColor: 'indigo',
    bgGradient: 'from-indigo-800 to-zinc-950',
    aspirantsCount: '40L+ Aspirants',
    mockCount: 300,
    pyqCount: 65,
    description: 'UPPRPB conducts recruitment for UP Police Sub-Inspector (Civil Police, PAC, Fire) and Constable cadres covering Hindi, Mool Vidhi (Law), Constitution, Maths, and Reasoning.',
    specs: {
      totalQuestions: '160 Questions (UP SI)',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+2.5 Correct • 0 Negative Marking',
      positiveMark: 2.5,
      negativeMark: 0.0,
      negativePercentage: '0% (No Negative Marking)',
      examMode: 'Online CBT / OMR + PET',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      { name: 'Mool Vidhi (Law), Constitution & GK', weightage: '25%', questionCount: '40 Qs (100 Marks)', highYieldTopics: ['BNS / IPC & BNSS Basics', 'Indian Constitution Articles', 'Traffic, RTI & Environmental Acts'] },
      { name: 'General Hindi, Maths & Reasoning', weightage: '75%', questionCount: '120 Qs (300 Marks)', highYieldTopics: ['Hindi Sahitya & Vyakaran', 'Mensuration & Number System', 'Mental Aptitude & Police Scenarios'] },
    ],
    patternOverview: {
      questionFormat: '160 questions carrying 400 marks with NO negative marking.',
      sections: '4 equal sections × 40 questions (100 marks each); must clear 35% per section & 50% overall.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Sectional 35% + Aggregate 50% floor + Normalized cutoff.',
    },
    strategyTips: ['Do not neglect Mool Vidhi & Constitution — failing the 35% sectional threshold in any one section disqualifies the candidate.'],
    faqs: [{ question: 'What is the sectional qualifying requirement in UP Police SI?', answer: 'Candidates must score at least 35% in each of the 4 subjects and 50% overall.' }],
  },
  {
    slug: 'up-police-constable',
    name: 'UP Police Constable 2026',
    shortName: 'UP Police Constable',
    tagline: 'Uttar Pradesh Civil Police & PAC Constable Recruitment Examination',
    category: 'POLICE',
    categoryLabel: 'Police Exams',
    conductingBody: 'UPPRPB (Uttar Pradesh Police Recruitment & Promotion Board)',
    badge: 'UP Civil Police',
    icon: '👮',
    accentColor: 'blue',
    bgGradient: 'from-blue-800 to-indigo-950',
    aspirantsCount: '48L+ Aspirants',
    mockCount: 380,
    pyqCount: 85,
    isPopular: true,
    description:
      'UP Police Constable is India’s largest state police recruitment conducted by UPPRPB for Civil Police and PAC Constable posts through an offline OMR written exam followed by DV/PST and Physical Efficiency Test.',
    specs: {
      totalQuestions: '150 Questions',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+2 Correct • −0.50 Incorrect',
      positiveMark: 2.0,
      negativeMark: 0.5,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Offline OMR + PET/PST',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      { name: 'Mental Ability, IQ & Reasoning', weightage: '37%', questionCount: '55 Qs (110 Marks)', highYieldTopics: ['Police Decision Making & Law & Order Scenarios', 'Series, Coding & Non-Verbal'] },
      { name: 'General Knowledge & General Hindi', weightage: '50%', questionCount: '75 Qs (150 Marks)', highYieldTopics: ['UP Special GK, History & Polity', 'Hindi Vyakaran, Samas, Sandhi & Ras-Chhand-Alankar'] },
      { name: 'Numerical & Mental Ability', weightage: '13%', questionCount: '20 Qs (40 Marks)', highYieldTopics: ['Percentage, Profit/Loss & Mensuration'] },
    ],
    patternOverview: {
      questionFormat: '150 objective MCQs totaling 300 marks (+2 / −0.50).',
      sections: 'GK (38), Hindi (37), Numerical & Mental Ability (38), Mental Aptitude/IQ/Reasoning (37).',
      languages: ['English', 'Hindi'],
      passCriteria: 'Normalized written merit cutoff followed by 4.8 km (male) / 2.4 km (female) run.',
    },
    strategyTips: ['Reasoning & Mental Aptitude actually contribute ~55 questions across sections — maximize speed and accuracy there alongside General Hindi.'],
    faqs: [{ question: 'How many total marks is the UP Police Constable written exam?', answer: 'The written exam has 150 questions of 2 marks each for a total of 300 marks.' }],
  },
  {
    slug: 'delhi-police-head-constable',
    name: 'Delhi Police Head Constable (Min. & AWO/TPO)',
    shortName: 'Delhi Police HC',
    tagline: 'Head Constable Ministerial & Assistant Wireless Operator / Tele-Printer Operator',
    category: 'POLICE',
    categoryLabel: 'Police Exams',
    conductingBody: 'Staff Selection Commission (SSC) & Delhi Police',
    badge: 'Head Constable',
    icon: '📻',
    accentColor: 'sky',
    bgGradient: 'from-sky-700 to-slate-950',
    aspirantsCount: '12L+ Aspirants',
    mockCount: 190,
    pyqCount: 40,
    description:
      'Recruits Delhi Police Head Constables in Ministerial (clerical/typing) and AWO/TPO (wireless/science) cadres through SSC CBT followed by PE&MT and Computer Formatting/Typing Test.',
    specs: {
      totalQuestions: '100 Questions',
      durationMinutes: 90,
      durationText: '90 Minutes',
      markingScheme: '+1 Correct • −0.50 Incorrect (Min.)',
      positiveMark: 1.0,
      negativeMark: 0.5,
      negativePercentage: '50% Negative (Min.) / 0% (AWO/TPO)',
      examMode: 'CBT + PE&MT + Typing Test',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      { name: 'English Language & General Awareness', weightage: '45%', questionCount: '45 Qs', highYieldTopics: ['Vocabulary & Grammar (25 Qs)', 'Current Affairs & Static GK (20 Qs)'] },
      { name: 'Quant, Reasoning & Computer MS Office', weightage: '55%', questionCount: '55 Qs', highYieldTopics: ['Reasoning (25 Qs)', 'Quantitative Aptitude (20 Qs)', 'MS Excel & Word (10 Qs)'] },
    ],
    patternOverview: {
      questionFormat: '100 objective MCQs (100 marks) + 25 marks Typing Speed Test (Ministerial).',
      sections: 'GA, Quant, Reasoning, English, Computer Fundamentals.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Combined CBT (100) + Typing Test (25) merit.',
    },
    strategyTips: ['Watch negative marking closely in Ministerial (0.50 per wrong answer out of 1 mark) — avoid blind guesses.'],
    faqs: [{ question: 'Are marks awarded for typing test in Delhi Police HC Ministerial?', answer: 'Yes, the Typing Test carries up to 25 merit marks based on speed above 30 wpm (English) / 25 wpm (Hindi).' }],
  },
  {
    slug: 'bihar-police-constable',
    name: 'Bihar Police Constable 2026 (CSBC)',
    shortName: 'Bihar Police Constable',
    tagline: 'Central Selection Board of Constable (CSBC) Bihar Police Recruitment',
    category: 'POLICE',
    categoryLabel: 'Police Exams',
    conductingBody: 'Central Selection Board of Constable (CSBC)',
    badge: 'Zero Negative Marking',
    icon: '🚔',
    accentColor: 'amber',
    bgGradient: 'from-amber-700 to-zinc-950',
    aspirantsCount: '18L+ Aspirants',
    mockCount: 250,
    pyqCount: 55,
    isPopular: true,
    description:
      'CSBC Bihar Police Constable recruits District Police and Bihar Special Armed Police constables where the written exam screens candidates (5x vacancies) for the Physical Efficiency Test (PET) that decides final merit.',
    specs: {
      totalQuestions: '100 Questions',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+1 Correct • 0 Negative Marking',
      positiveMark: 1.0,
      negativeMark: 0.0,
      negativePercentage: '0% (No Negative Marking)',
      examMode: 'Offline OMR / CBT + PET',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      { name: 'General Knowledge & Social Studies', weightage: '45%', questionCount: '45 Qs', highYieldTopics: ['History, Geography & Polity (10th Level)', 'Bihar GK & Current Affairs'] },
      { name: 'General Science, Hindi, English & Maths', weightage: '55%', questionCount: '55 Qs', highYieldTopics: ['Class 9–10 Physics, Chem & Bio (30 Qs)', 'Hindi & English Grammar + Arithmetic'] },
    ],
    patternOverview: {
      questionFormat: '100 Matriculation-level MCQs with zero negative marking.',
      sections: 'GK, Current Affairs, General Science, Hindi, English, Maths.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Written CBT shortlists 5x candidates; final merit is 100% based on PET marks (100 marks).',
    },
    strategyTips: ['Attempt all 100 questions since there is no negative marking, and build strong physical stamina for the 100-mark PET.'],
    faqs: [{ question: 'Are written exam marks counted in final Bihar Police Constable merit?', answer: 'No, the written exam is qualifying (minimum 30% + top 5x shortlist); final merit depends entirely on PET score.' }],
  },
  {
    slug: 'bihar-police-si',
    name: 'Bihar Police SI / Daroga 2026 (BPSSC)',
    shortName: 'Bihar Police SI',
    tagline: 'Bihar Police Subordinate Services Commission Sub-Inspector Examination',
    category: 'POLICE',
    categoryLabel: 'Police Exams',
    conductingBody: 'Bihar Police Subordinate Services Commission (BPSSC)',
    badge: 'Bihar Daroga',
    icon: '🎖️',
    accentColor: 'indigo',
    bgGradient: 'from-indigo-700 to-slate-950',
    aspirantsCount: '7L+ Aspirants',
    mockCount: 220,
    pyqCount: 42,
    description:
      'BPSSC conducts Bihar Police Sub-Inspector (Daroga) and Sergeant recruitment across Prelims (100 Qs GK/CA), Mains (Hindi + GS), and Physical Efficiency Test.',
    specs: {
      totalQuestions: '100 Questions (Prelims)',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+2 Correct • −0.20 Incorrect',
      positiveMark: 2.0,
      negativeMark: 0.2,
      negativePercentage: '10% Negative Penalty',
      examMode: 'Offline OMR (Prelims + Mains) + PET',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      { name: 'Current Affairs & Static GK', weightage: '45%', questionCount: '45 Qs (90 Marks)', highYieldTopics: ['National/International Current Events', 'Sports, Indices & Military Exercises'] },
      { name: 'History, Polity, Geography & General Science', weightage: '55%', questionCount: '55 Qs (110 Marks)', highYieldTopics: ['Modern History & Bihar Freedom Struggle', 'Lucent / NCERT Biology & Polity'] },
    ],
    patternOverview: {
      questionFormat: 'Prelims (100 Qs / 200 Marks) + Mains Paper 1 Qualifying Hindi (200 Marks) & Paper 2 GS/Maths/Reasoning (200 Marks).',
      sections: 'Prelims: GK & Current Affairs; Mains Paper 2 decides merit.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Prelims (20x vacancies) + Mains Paper 2 merit cutoff + Qualifying PET.',
    },
    strategyTips: ['Negative marking is tiny (−0.20 out of 2 marks, just 1/10th) — high attempts with smart elimination give a major edge.'],
    faqs: [{ question: 'What is the negative marking in Bihar Daroga (SI)?', answer: 'Only 0.2 marks are deducted per wrong answer against 2 marks for a correct answer.' }],
  },
  {
    slug: 'rajasthan-police-constable',
    name: 'Rajasthan Police Constable 2026',
    shortName: 'Rajasthan Police',
    tagline: 'District Police, RAC, MBC & Telecommunications Constable Recruitment',
    category: 'POLICE',
    categoryLabel: 'Police Exams',
    conductingBody: 'Rajasthan Police Recruitment Board',
    badge: 'State Police',
    icon: '🏰',
    accentColor: 'orange',
    bgGradient: 'from-orange-700 to-red-950',
    aspirantsCount: '16L+ Aspirants',
    mockCount: 210,
    pyqCount: 48,
    description:
      'Rajasthan Police Constable recruits General Duty, Driver, Band, and Telecom Constables after CET (12th Level) qualification through CBT + Physical Efficiency Test.',
    specs: {
      totalQuestions: '150 Questions',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+1 Correct • −0.25 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.25,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Computer Based Test (CBT) + PET/PST',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      { name: 'Reasoning & Computer Knowledge', weightage: '40%', questionCount: '60 Qs (60 Marks)', highYieldTopics: ['Logical & Analytical Reasoning', 'MS Office, Hardware & Networking'] },
      { name: 'Rajasthan History, Culture, Geography & Polity', weightage: '30%', questionCount: '45 Qs (45 Marks)', highYieldTopics: ['Forts, Folk Dances & Rajasthani Literature', 'New Districts & Rivers of Rajasthan'] },
      { name: 'India GK, Science & Women/Child Laws', weightage: '30%', questionCount: '45 Qs (45 Marks)', highYieldTopics: ['General Science & Current Affairs', 'Crimes Against Women & Child Rights'] },
    ],
    patternOverview: {
      questionFormat: '150 objective MCQs totaling 150 marks.',
      sections: 'Reasoning & Computers (60), India GK/Science (45), Rajasthan GK (45).',
      languages: ['English', 'Hindi'],
      passCriteria: 'Combined CBT (150) + NCC/Home Guard bonus marks + Qualifying PET.',
    },
    strategyTips: ['Reasoning + Computer Knowledge accounts for 60/150 marks — mastering Computer fundamentals gives an easy 25+ boost.'],
    faqs: [{ question: 'Is Rajasthan CET required before Rajasthan Police Constable?', answer: 'Yes, qualifying Rajasthan CET (Senior Secondary Level) is required to shortlist for the Police Constable CBT.' }],
  },
  {
    slug: 'mp-police-constable',
    name: 'MP Police Constable & SI 2026 (MPESB)',
    shortName: 'MP Police',
    tagline: 'Madhya Pradesh Police Constable (GD/Radio) & Sub-Inspector Recruitment',
    category: 'POLICE',
    categoryLabel: 'Police Exams',
    conductingBody: 'MP Employees Selection Board (MPESB)',
    badge: 'Zero Negative Marking',
    icon: '🚨',
    accentColor: 'teal',
    bgGradient: 'from-teal-700 to-zinc-950',
    aspirantsCount: '12L+ Aspirants',
    mockCount: 195,
    pyqCount: 52,
    description:
      'MPESB conducts MP Police Constable and SI examinations with zero negative marking in the CBT followed by a 100-mark Physical Proficiency Test (50:50 final merit).',
    specs: {
      totalQuestions: '100 Questions',
      durationMinutes: 120,
      durationText: '2 Hours (120 Minutes)',
      markingScheme: '+1 Correct • 0 Negative Marking',
      positiveMark: 1.0,
      negativeMark: 0.0,
      negativePercentage: '0% (No Negative Marking)',
      examMode: 'Online CBT + Physical Proficiency Test',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      { name: 'Intellectual Ability & Mental Aptitude', weightage: '30%', questionCount: '30 Qs', highYieldTopics: ['Syllogism, Coding & Puzzles', 'Direction & Inequality'] },
      { name: 'Science, Simple Arithmetic & GK/MP Special', weightage: '70%', questionCount: '70 Qs', highYieldTopics: ['MP Geography, National Parks & Culture', 'Mensuration, CI/SI & Class 10 Science'] },
    ],
    patternOverview: {
      questionFormat: '100 objective MCQs (100 marks) with ZERO negative marking.',
      sections: 'GK & Reasoning (40), Intellectual & Mental Ability (30), Science & Simple Arithmetic (30).',
      languages: ['English', 'Hindi'],
      passCriteria: 'Final merit combines Written CBT (100 marks) + Physical Proficiency Test (100 marks).',
    },
    strategyTips: ['Because both Written (100) and Physical (100) carry equal weightage, aim for 78+ in CBT alongside sprint/shot-put practice.'],
    faqs: [{ question: 'Is there negative marking in MP Police Constable?', answer: 'No, MP Police Constable CBT has zero negative marking.' }],
  },
  {
    slug: 'rpf-constable-si',
    name: 'RPF Constable & SI 2026 (Railways)',
    shortName: 'RPF Constable / SI',
    tagline: 'Railway Protection Force Sub-Inspector & Constable Recruitment',
    category: 'POLICE',
    categoryLabel: 'Police Exams',
    conductingBody: 'Railway Recruitment Boards (RRB / RPF)',
    badge: 'Central Railway Police',
    icon: '🚂',
    accentColor: 'rose',
    bgGradient: 'from-rose-700 to-slate-950',
    aspirantsCount: '25L+ Aspirants',
    mockCount: 240,
    pyqCount: 60,
    isPopular: true,
    description:
      'RPF recruits Sub-Inspectors and Constables for Railway Protection Force & RPSF across India through a fast 90-minute CBT (120 questions) followed by PET/PMT.',
    specs: {
      totalQuestions: '120 Questions',
      durationMinutes: 90,
      durationText: '90 Minutes',
      markingScheme: '+1 Correct • −0.33 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.33,
      negativePercentage: '33.3% (1/3rd) Negative Penalty',
      examMode: 'Computer Based Test (CBT) + PET/PMT',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      { name: 'General Awareness', weightage: '42%', questionCount: '50 Qs (50 Marks)', highYieldTopics: ['Indian History, Polity & Geography', 'General Science & Current Affairs'] },
      { name: 'Arithmetic & General Intelligence', weightage: '58%', questionCount: '70 Qs (70 Marks)', highYieldTopics: ['35 Arithmetic Qs + 35 Reasoning Qs'] },
    ],
    patternOverview: {
      questionFormat: '120 objective MCQs in 90 minutes (45 seconds/question pace).',
      sections: 'General Awareness (50), Arithmetic (35), General Intelligence & Reasoning (35).',
      languages: ['English', 'Hindi', '13 Regional Languages'],
      passCriteria: 'CBT merit cutoff + Qualifying PET/PMT.',
    },
    strategyTips: ['Finish all 50 GA questions inside 18 minutes so you have 72 minutes for the 70 Arithmetic & Reasoning questions.'],
    faqs: [{ question: 'What is the negative marking in RPF Constable & SI?', answer: 'Every incorrect answer deducts 1/3rd (0.33) mark.' }],
  },
  {
    slug: 'haryana-police-constable',
    name: 'Haryana Police Constable 2026 (HSSC)',
    shortName: 'Haryana Police',
    tagline: 'HSSC Male & Female Police Constable Recruitment via CET',
    category: 'POLICE',
    categoryLabel: 'Police Exams',
    conductingBody: 'Haryana Staff Selection Commission (HSSC)',
    badge: 'State Police',
    icon: '🛡️',
    accentColor: 'blue',
    bgGradient: 'from-blue-700 to-indigo-950',
    aspirantsCount: '6L+ Aspirants',
    mockCount: 150,
    pyqCount: 32,
    description:
      'HSSC conducts Haryana Police Constable recruitment for CET-qualified candidates with 20% weightage on Haryana GK and 10% weightage on Basic Computer Knowledge.',
    specs: {
      totalQuestions: '100 Questions',
      durationMinutes: 105,
      durationText: '105 Minutes (1 Hr 45 Min)',
      markingScheme: '+0.945 Correct • 0 Negative (5th Option Mandatory)',
      positiveMark: 0.945,
      negativeMark: 0.0,
      negativePercentage: '−0.945 if ALL 5 bubbles left blank',
      examMode: 'OMR / CBT (5 Options) + PST/PMT',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      { name: 'Haryana GK & General Studies', weightage: '45%', questionCount: '45 Qs', highYieldTopics: ['Haryana History, Districts & Schemes (20%)', 'General Science, Agriculture & Animal Husbandry'] },
      { name: 'Maths, Reasoning & Computers', weightage: '55%', questionCount: '55 Qs', highYieldTopics: ['Computer Fundamentals (10%)', 'Numerical Ability & Reasoning'] },
    ],
    patternOverview: {
      questionFormat: '100 five-option MCQs (94.5% written weightage + NCC/Socio-Economic/PMT as notified).',
      sections: 'GS, Science, Current Affairs, Reasoning, Maths, Agriculture, Computer, Haryana GK.',
      languages: ['English', 'Hindi'],
      passCriteria: 'Qualifying PST/PMT + Knowledge Test Merit.',
    },
    strategyTips: ['Remember HSSC’s 5th-option rule: if you do not know an answer, fill option E instead of leaving the OMR row blank!'],
    faqs: [{ question: 'What is the 5th option rule in Haryana Police HSSC?', answer: 'If a candidate leaves all options unmarked, 0.945 marks are deducted; Option E must be darkened when skipping a question.' }],
  },
  {
    slug: 'maharashtra-police-constable',
    name: 'Maharashtra Police Bharti 2026',
    shortName: 'Maharashtra Police',
    tagline: 'Police Constable (Sipahi), SRPF Armed Police & Driver Recruitment',
    category: 'POLICE',
    categoryLabel: 'Police Exams',
    conductingBody: 'Maharashtra State Police Department',
    badge: 'Police Bharti',
    icon: '🦁',
    accentColor: 'amber',
    bgGradient: 'from-amber-700 to-slate-950',
    aspirantsCount: '17L+ Aspirants',
    mockCount: 230,
    pyqCount: 65,
    description:
      'Maharashtra Police Bharti selects Police Constables, SRPF Jawans, and Constable Drivers across district units via a 50-mark Physical Test followed by a 100-mark Written Exam.',
    specs: {
      totalQuestions: '100 Questions',
      durationMinutes: 90,
      durationText: '90 Minutes',
      markingScheme: '+1 Correct • 0 Negative Marking',
      positiveMark: 1.0,
      negativeMark: 0.0,
      negativePercentage: '0% (No Negative Marking)',
      examMode: 'Physical Test (50m) + Written OMR (100m)',
      frequency: 'Annual / Cycle',
    },
    highYieldSubjects: [
      { name: 'Marathi Grammar (मराठी व्याकरण)', weightage: '25%', questionCount: '25 Qs (25 Marks)', highYieldTopics: ['समास, अलंकार, संधी, प्रयोग व काळ', 'म्हणी, वाक्प्रचार व समानार्थी शब्द'] },
      { name: 'Mathematics & Intellectual Reasoning', weightage: '50%', questionCount: '50 Qs (50 Marks)', highYieldTopics: ['टक्केवारी, नफा-तोटा, काळ-काम-वेग', 'संख्यामाला, नातेसंबंध व वेन आकृती'] },
      { name: 'General Knowledge & Current Affairs', weightage: '25%', questionCount: '25 Qs (25 Marks)', highYieldTopics: ['महाराष्ट्र भूगोल, इतिहास व पोलीस प्रशासन', 'चालू घडामोडी व भारतीय संविधान'] },
    ],
    patternOverview: {
      questionFormat: '100 objective MCQs (100 marks) conducted in Marathi medium with zero negative marking.',
      sections: 'Mathematics (25), Intellectual Test (25), Marathi Grammar (25), GK/Current Affairs (25).',
      languages: ['Marathi'],
      passCriteria: 'Combined Physical Test (50 marks) + Written Exam (100 marks) = 150-mark district merit.',
    },
    strategyTips: ['Practice district-wise past Police Bharti papers thoroughly — Marathi Grammar and Arithmetic questions repeat district patterns every cycle.'],
    faqs: [{ question: 'Which happens first in Maharashtra Police Bharti: Physical or Written?', answer: 'Candidates first appear for the 50-mark Physical Test (1600m/800m run, 100m sprint, shot put), and top 1:10 candidates qualify for the 100-mark Written Exam.' }],
  },
  {
    slug: 'wb-police-constable',
    name: 'WB Police Constable & SI 2026 (WBPRB)',
    shortName: 'WB Police',
    tagline: 'West Bengal Police & Kolkata Police Constable / Sub-Inspector Recruitment',
    category: 'POLICE',
    categoryLabel: 'Police Exams',
    conductingBody: 'West Bengal Police Recruitment Board (WBPRB)',
    badge: 'WB & Kolkata Police',
    icon: '🚔',
    accentColor: 'cyan',
    bgGradient: 'from-cyan-700 to-slate-950',
    aspirantsCount: '10L+ Aspirants',
    mockCount: 185,
    pyqCount: 40,
    description:
      'WBPRB conducts recruitment for West Bengal Police and Kolkata Police Constables, Lady Constables, and Sub-Inspectors across written CBT/OMR, PMT/PET, and Interview stages.',
    specs: {
      totalQuestions: '85 Questions (Constable)',
      durationMinutes: 60,
      durationText: '60 Minutes',
      markingScheme: '+1 Correct • −0.25 Incorrect',
      positiveMark: 1.0,
      negativeMark: 0.25,
      negativePercentage: '25% Negative Penalty',
      examMode: 'Written OMR + PMT/PET + Interview (15 Marks)',
      frequency: 'Recruitment Cycle',
    },
    highYieldSubjects: [
      { name: 'General Awareness & GK', weightage: '30%', questionCount: '25 Qs (25 Marks)', highYieldTopics: ['West Bengal & Indian History, Geography', 'Science, Awards & Current Affairs'] },
      { name: 'Elementary Mathematics & Reasoning', weightage: '58%', questionCount: '50 Qs (50 Marks)', highYieldTopics: ['Madhyamik Level Arithmetic (25 Qs)', 'Logical Reasoning & Puzzles (25 Qs)'] },
      { name: 'English', weightage: '12%', questionCount: '10 Qs (10 Marks)', highYieldTopics: ['Prepositions, Voice, Narration & Synonyms'] },
    ],
    patternOverview: {
      questionFormat: 'Single 85-mark Written Exam + PMT/PET + 15-mark Interview (100 total marks).',
      sections: 'GA/GK (25), English (10), Elementary Maths (25), Reasoning (25).',
      languages: ['Bengali', 'Nepali'],
      passCriteria: 'Combined Written (85) + Interview (15) final merit.',
    },
    strategyTips: ['Elementary Maths and Reasoning together make up 50 out of 85 marks — strong speed in Madhyamik Arithmetic ensures a safe lead.'],
    faqs: [{ question: 'How many stages are in the revised WB Police Constable selection?', answer: 'Written Examination (85 marks), followed by Qualifying PMT/PET, and a 15-mark Interview.' }],
  },
];

interface CompactCatalogEntry {
  slug: string;
  shortName: string;
  name: string;
  category: ExamCategoryId;
  categoryLabel: string;
  conductingBody: string;
  totalQuestions: string;
  durationMinutes: number;
  positiveMark: number;
  negativeMark: number;
  badge: string;
  isPopular?: boolean;
  competeGoal?: 'MEDICAL_PG' | 'MBBS_1ST_PROF' | 'FMGE';
}

const DEFAULT_SUBJECTS_BY_CATEGORY: Record<string, ExamSubject[]> = {
  SSC: [
    { name: 'Quantitative Aptitude', weightage: '25%', questionCount: '25 Qs', highYieldTopics: ['Arithmetic & Percentages', 'Geometry & Mensuration', 'Trigonometry & DI'] },
    { name: 'General Intelligence & Reasoning', weightage: '25%', questionCount: '25 Qs', highYieldTopics: ['Coding-Decoding & Series', 'Syllogism & Analogy', 'Non-Verbal Figures'] },
    { name: 'English Comprehension', weightage: '25%', questionCount: '25 Qs', highYieldTopics: ['Error Spotting', 'Cloze Test & Comprehension', 'Idioms & Vocabulary'] },
    { name: 'General Awareness', weightage: '25%', questionCount: '25 Qs', highYieldTopics: ['Static GK & Polity', 'General Science', 'Current Affairs'] },
  ],
  BANKING: [
    { name: 'Reasoning Ability', weightage: '35%', questionCount: '35 Qs', highYieldTopics: ['Floor & Seating Puzzles', 'Syllogism & Inequality', 'Blood Relations & Coding'] },
    { name: 'Quantitative Aptitude & DI', weightage: '35%', questionCount: '35 Qs', highYieldTopics: ['Data Interpretation', 'Speed Math & Quadratic Eq', 'Arithmetic Word Problems'] },
    { name: 'English & Financial Awareness', weightage: '30%', questionCount: '30 Qs', highYieldTopics: ['Reading Comprehension', 'Error Detection', 'Banking & RBI Updates'] },
  ],
  INSURANCE: [
    { name: 'Reasoning & Numerical Ability', weightage: '70%', questionCount: '70 Qs', highYieldTopics: ['Puzzles & Seating', 'Data Interpretation', 'Simplification & Arithmetic'] },
    { name: 'English & Insurance Awareness', weightage: '30%', questionCount: '30 Qs', highYieldTopics: ['Insurance Principles & IRDAI', 'Reading Comprehension & Cloze'] },
  ],
  RAILWAYS: [
    { name: 'General Awareness & Science', weightage: '40%', questionCount: '40 Qs', highYieldTopics: ['NCERT Class 9–10 Science', 'Current Affairs & Polity', 'Railway Trivia & Static GK'] },
    { name: 'Mathematics', weightage: '30%', questionCount: '30 Qs', highYieldTopics: ['Number System & BODMAS', 'Time, Work, Speed & Mensuration'] },
    { name: 'General Intelligence & Reasoning', weightage: '30%', questionCount: '30 Qs', highYieldTopics: ['Statement-Conclusion', 'Analogy & Venn Diagrams'] },
  ],
  TEACHING: [
    { name: 'Child Development & Pedagogy', weightage: '25%', questionCount: '30 Qs', highYieldTopics: ['Piaget, Vygotsky & Kohlberg', 'Inclusive Education', 'NEP 2020 & NCF'] },
    { name: 'Languages (Hindi & English)', weightage: '35%', questionCount: '60 Qs', highYieldTopics: ['Unseen Passages', 'Language Pedagogy & Grammar'] },
    { name: 'Subject Domain / Content', weightage: '40%', questionCount: '60 Qs', highYieldTopics: ['NCERT Core Syllabus', 'Subject Teaching Methodology'] },
  ],
  CIVIL_SERVICES: [
    { name: 'Polity, Economy & Governance', weightage: '35%', questionCount: '35 Qs', highYieldTopics: ['Indian Constitution', 'Monetary Policy & Budgeting', 'International Relations'] },
    { name: 'History, Geography & Environment', weightage: '40%', questionCount: '40 Qs', highYieldTopics: ['Modern Freedom Struggle', 'Monsoon, Soils & Mapping', 'Ecology & Conventions'] },
    { name: 'Science, Tech & Current Affairs', weightage: '25%', questionCount: '25 Qs', highYieldTopics: ['Space, Biotech & AI', 'Government Schemes & PIB'] },
  ],
  STATE_GOVT: [
    { name: 'State Specific GK & General Studies', weightage: '45%', questionCount: '45–65 Qs', highYieldTopics: ['State History, Geography & Budget', 'Indian Polity & Constitution', 'Current Affairs'] },
    { name: 'General Hindi / Regional Language & Maths', weightage: '30%', questionCount: '30–45 Qs', highYieldTopics: ['Grammar & Comprehension', 'Elementary Arithmetic & DI'] },
    { name: 'Reasoning & General Science', weightage: '25%', questionCount: '25–40 Qs', highYieldTopics: ['Analytical Reasoning', 'Daily Science & Computers'] },
  ],
  POLICE: [
    { name: 'General Knowledge & Law/Constitution', weightage: '40%', questionCount: '40 Qs', highYieldTopics: ['Constitutional Articles & Current Affairs', 'State GK & Everyday Science'] },
    { name: 'Mental Aptitude & Reasoning', weightage: '35%', questionCount: '35 Qs', highYieldTopics: ['Police Decision Scenarios', 'Coding, Series & Non-Verbal'] },
    { name: 'Numerical Ability / Hindi', weightage: '25%', questionCount: '25 Qs', highYieldTopics: ['Arithmetic Basics & Mensuration', 'Language Grammar'] },
  ],
  ENGINEERING: [
    { name: 'Core Engineering / Technical Domain', weightage: '65%', questionCount: '65 Qs', highYieldTopics: ['Core Discipline Concepts', 'Standard Formulas & Problem Solving', 'Applied Engineering Design'] },
    { name: 'Engineering Mathematics & Reasoning', weightage: '20%', questionCount: '20 Qs', highYieldTopics: ['Linear Algebra, Calculus & Probability', 'Analytical & Spatial Reasoning'] },
    { name: 'General Awareness & Aptitude', weightage: '15%', questionCount: '15 Qs', highYieldTopics: ['Science Updates & Technical Codes', 'Verbal & Numerical Aptitude'] },
  ],
  DEFENCE: [
    { name: 'Mathematics & Numerical Ability', weightage: '35%', questionCount: '35 Qs', highYieldTopics: ['Trigonometry, Geometry & Algebra', 'Arithmetic & Mensuration'] },
    { name: 'English & Verbal Aptitude', weightage: '30%', questionCount: '30 Qs', highYieldTopics: ['Grammar, Idioms & Ordering of Sentences', 'Reading Comprehension'] },
    { name: 'General Knowledge & Defence Current Affairs', weightage: '35%', questionCount: '35 Qs', highYieldTopics: ['Physics/Science Basics', 'History, Geography & Defence Exercises'] },
  ],
  MEDICAL: [
    { name: 'Pre & Para-Clinical Sciences', weightage: '40%', questionCount: '40 Qs', highYieldTopics: ['Anatomy, Physiology & Biochemistry', 'Pathology, Pharmacology & Microbiology'] },
    { name: 'Clinical Medicine & Surgery', weightage: '60%', questionCount: '60 Qs', highYieldTopics: ['Clinical Vignette Management', 'OBG, Pediatrics & Emergency Protocols'] },
  ],
  NURSING: [
    { name: 'Medical-Surgical & Critical Care Nursing', weightage: '40%', questionCount: '40 Qs', highYieldTopics: ['ICU Protocols, Fluids & ABG', 'Perioperative & Cardiac Nursing', 'Drug Calculations'] },
    { name: 'OBG, Pediatrics & Community Health', weightage: '40%', questionCount: '40 Qs', highYieldTopics: ['Maternal & Neonatal Care', 'Immunization & National Health Programs'] },
    { name: 'Fundamentals, Aptitude & GK', weightage: '20%', questionCount: '20 Qs', highYieldTopics: ['Nursing Procedures & Instruments', 'Basic Reasoning & Healthcare GK'] },
  ],
  JUDICIARY: [
    { name: 'Substantive & Procedural Laws', weightage: '55%', questionCount: '80 Qs', highYieldTopics: ['BNS / IPC, BNSS / CrPC, BSA / Evidence', 'CPC, Contract Act & Constitutional Law'] },
    { name: 'Local Laws, Legal Reasoning & GK', weightage: '45%', questionCount: '70 Qs', highYieldTopics: ['Landmark Supreme Court Judgments', 'Legal Maxims, English & Current Affairs'] },
  ],
  REGULATORY: [
    { name: 'Quantitative Aptitude, Reasoning & English', weightage: '50%', questionCount: '50 Qs', highYieldTopics: ['DI & High-Level Reasoning', 'Reading Comprehension & Grammar'] },
    { name: 'Finance, Economics, GA & Domain Paper', weightage: '50%', questionCount: '50 Qs', highYieldTopics: ['SEBI/RBI/NABARD Regulations', 'Economic Survey, Budget & Management'] },
  ],
  MANAGEMENT: [
    { name: 'Verbal Ability & Reading Comprehension', weightage: '34%', questionCount: '24 Qs', highYieldTopics: ['Critical Reasoning & Inference RCs', 'Para Jumbles & Grammar'] },
    { name: 'Logical Reasoning & Data Interpretation', weightage: '33%', questionCount: '20 Qs', highYieldTopics: ['Arrangements, Sets & Caselets', 'Charts & Graphs'] },
    { name: 'Quantitative Aptitude / Domain', weightage: '33%', questionCount: '22 Qs', highYieldTopics: ['Arithmetic, Algebra & Geometry', 'Modern Math'] },
  ],
  PLACEMENT: [
    { name: 'Quantitative & Logical Aptitude', weightage: '45%', questionCount: '45 Qs', highYieldTopics: ['Time-Speed-Work, P&C, Probability', 'Data Sufficiency & Seating'] },
    { name: 'Domain / Coding / Accounting', weightage: '35%', questionCount: '35 Qs', highYieldTopics: ['DSA, DBMS, OS & SQL / Accounting Standards', 'Debugging & Pseudo-code'] },
    { name: 'Verbal & Communication', weightage: '20%', questionCount: '20 Qs', highYieldTopics: ['Business English & Comprehension', 'Sentence Correction'] },
  ],
};

function formatDuration(mins: number): string {
  if (mins >= 60 && mins % 60 === 0) {
    const hrs = mins / 60;
    return `${hrs} ${hrs === 1 ? 'Hour' : 'Hours'} (${mins} Minutes)`;
  }
  return `${mins} Minutes`;
}

function hydrateExamEntry(raw: CompactCatalogEntry): ExamItem {
  const negPct =
    raw.negativeMark <= 0
      ? '0% (No Negative Marking)'
      : `${Math.round((raw.negativeMark / raw.positiveMark) * 100)}% Negative Penalty`;

  const subjects =
    DEFAULT_SUBJECTS_BY_CATEGORY[raw.category] || DEFAULT_SUBJECTS_BY_CATEGORY.SSC;

  return {
    slug: raw.slug,
    name: raw.name,
    shortName: raw.shortName,
    tagline: `${raw.shortName} Mock Tests, Previous Year Papers, Pattern & Syllabus`,
    category: raw.category,
    categoryLabel: raw.categoryLabel,
    conductingBody: raw.conductingBody,
    badge: raw.badge,
    icon: raw.shortName.slice(0, 2).toUpperCase(),
    accentColor: 'blue',
    bgGradient: 'from-slate-800 to-slate-950',
    description: `${raw.name} conducted by ${raw.conductingBody}. Practice timed full-length mock tests, subject drills, and previous year question papers following the official ${raw.totalQuestions} (${raw.durationMinutes} min) pattern.`,
    aspirantsCount: raw.isPopular ? 'Active Cohort' : undefined,
    isPopular: raw.isPopular,
    specs: {
      totalQuestions: raw.totalQuestions,
      durationMinutes: raw.durationMinutes,
      durationText: formatDuration(raw.durationMinutes),
      markingScheme: `+${raw.positiveMark} Correct • ${raw.negativeMark > 0 ? `−${raw.negativeMark} Incorrect` : '0 Negative'}`,
      positiveMark: raw.positiveMark,
      negativeMark: raw.negativeMark,
      negativePercentage: negPct,
      examMode: 'CBT / Objective OMR',
      frequency: 'Annual / Recruitment Cycle',
    },
    highYieldSubjects: subjects,
    patternOverview: {
      questionFormat: `Objective MCQs following the official ${raw.shortName} exam pattern.`,
      sections: subjects.map((s) => s.name).join(', '),
      languages: ['English', 'Hindi'],
      passCriteria: `Category-wise merit cutoff declared by ${raw.conductingBody}.`,
    },
    strategyTips: [
      `Solve at least 5 recent ${raw.shortName} previous year papers under strict ${raw.durationMinutes}-minute timing before attempting full difficulty mocks.`,
      raw.negativeMark > 0
        ? `Manage negative marking (−${raw.negativeMark}) carefully by skipping uncertain two-way guesses in the first pass.`
        : `Because ${raw.shortName} has zero negative marking, ensure every single question is answered before final submission.`,
    ],
    faqs: [
      {
        question: `What is the marking scheme for ${raw.shortName}?`,
        answer: `Correct answers award +${raw.positiveMark} marks${raw.negativeMark > 0 ? `, while incorrect answers carry a deduction of ${raw.negativeMark} marks` : ' with zero negative marking'}.`,
      },
      {
        question: `Can I upload my own ${raw.shortName} PDF or DOCX paper on GrandTest?`,
        answer: `Yes! Click "Host ${raw.shortName} Test" to open Creator Studio with ${raw.shortName}'s timer and marking rules pre-configured.`,
      },
    ],
    ...(raw.competeGoal ? { competeGoal: raw.competeGoal } : {}),
  };
}

const detailedSlugSet = new Set(CORE_DETAILED_EXAMS.map((e) => e.slug.toLowerCase()));
const catalogEntries = catalogJson as CompactCatalogEntry[];

const hydratedExtras: ExamItem[] = catalogEntries
  .filter((c) => !detailedSlugSet.has(c.slug.toLowerCase()))
  .map(hydrateExamEntry);

export const ALL_EXAMS: ExamItem[] = [...CORE_DETAILED_EXAMS, ...hydratedExtras];

export const CORE_EXAM_SLUGS: string[] = CORE_DETAILED_EXAMS.map((e) => e.slug);

const EXAM_BY_SLUG_MAP = new Map<string, ExamItem>(
  ALL_EXAMS.map((e) => [e.slug.toLowerCase(), e])
);

/**
 * Helper to fetch exam by slug (O(1) lookup across all 700+ portals)
 */
export function getExamBySlug(slug: string): ExamItem | undefined {
  return EXAM_BY_SLUG_MAP.get(slug.toLowerCase());
}

/**
 * Helper to get exams by category
 */
export function getExamsByCategory(category: string): ExamItem[] {
  if (category === 'ALL') return ALL_EXAMS;
  return ALL_EXAMS.filter((e) => e.category === category);
}

/**
 * Build realistic Testbook-style Mock Test Series items for any Exam hub
 */
export function getExamMockSeries(exam: ExamItem): MockSeriesItem[] {
  if (exam.mockTestSeries && exam.mockTestSeries.length > 0) {
    return exam.mockTestSeries;
  }

  const totalQ = parseInt(exam.specs.totalQuestions, 10) || 100;
  const fullMarks = Math.round(totalQ * exam.specs.positiveMark);
  const topSubjects = exam.highYieldSubjects.slice(0, 2);

  return [
    {
      id: `${exam.slug}-live-1`,
      title: `${exam.shortName} All-India Live Grand Mock #1 (2026 Pattern)`,
      type: 'LIVE_RANK',
      typeLabel: 'Live All-India Test',
      questions: totalQ,
      durationMinutes: exam.specs.durationMinutes,
      marks: fullMarks,
      attemptsLabel: exam.aspirantsCount ? '42.5k Aspirants Enrolled' : '12.4k Aspirants',
      isFree: true,
      languages: exam.patternOverview.languages.slice(0, 2),
    },
    {
      id: `${exam.slug}-full-1`,
      title: `${exam.shortName} Full Length Mock Test #1 (Diagnostic)`,
      type: 'FULL_MOCK',
      typeLabel: 'Full Mock',
      questions: totalQ,
      durationMinutes: exam.specs.durationMinutes,
      marks: fullMarks,
      attemptsLabel: '28.9k Attempts',
      isFree: true,
      languages: exam.patternOverview.languages.slice(0, 2),
    },
    {
      id: `${exam.slug}-full-2`,
      title: `${exam.shortName} Full Length Mock Test #2 (High Difficulty)`,
      type: 'FULL_MOCK',
      typeLabel: 'Full Mock',
      questions: totalQ,
      durationMinutes: exam.specs.durationMinutes,
      marks: fullMarks,
      attemptsLabel: '19.2k Attempts',
      isFree: false,
      languages: exam.patternOverview.languages.slice(0, 2),
    },
    ...topSubjects.map((sub, idx) => ({
      id: `${exam.slug}-sec-${idx + 1}`,
      title: `${exam.shortName} Sectional Booster: ${sub.name}`,
      type: 'SECTIONAL' as const,
      typeLabel: 'Sectional Test',
      questions: Math.max(20, Math.round(totalQ / 4)),
      durationMinutes: Math.max(20, Math.round(exam.specs.durationMinutes / 3)),
      marks: Math.round(Math.max(20, Math.round(totalQ / 4)) * exam.specs.positiveMark),
      attemptsLabel: `${(14 - idx * 3).toFixed(1)}k Attempts`,
      isFree: idx === 0,
      languages: exam.patternOverview.languages.slice(0, 2),
    })),
    {
      id: `${exam.slug}-chap-1`,
      title: `${exam.shortName} High-Yield Speed Drill (Rapid 25)`,
      type: 'CHAPTER',
      typeLabel: 'Chapter / Speed Test',
      questions: 25,
      durationMinutes: 20,
      marks: Math.round(25 * exam.specs.positiveMark),
      attemptsLabel: '31.0k Attempts',
      isFree: true,
      languages: exam.patternOverview.languages.slice(0, 2),
    },
  ];
}

/**
 * Build Testbook-style Previous Year Papers (PYQs) for any Exam hub
 */
export function getExamPYQs(exam: ExamItem): PyqItem[] {
  if (exam.previousYearPapers && exam.previousYearPapers.length > 0) {
    return exam.previousYearPapers;
  }

  const totalQ = parseInt(exam.specs.totalQuestions, 10) || 100;
  return [
    {
      id: `${exam.slug}-pyq-2025`,
      year: '2025',
      title: `${exam.shortName} Official Memory-Based / Recall Paper 2025`,
      shift: 'Shift 1 • Official Pattern',
      questions: totalQ,
      durationMinutes: exam.specs.durationMinutes,
      isFree: true,
    },
    {
      id: `${exam.slug}-pyq-2024`,
      year: '2024',
      title: `${exam.shortName} Previous Year Paper 2024 (With Detailed Solutions)`,
      shift: 'Shift 1 & 2 Combined',
      questions: totalQ,
      durationMinutes: exam.specs.durationMinutes,
      isFree: true,
    },
    {
      id: `${exam.slug}-pyq-2023`,
      year: '2023',
      title: `${exam.shortName} Previous Year Paper 2023`,
      shift: 'Morning Session',
      questions: totalQ,
      durationMinutes: exam.specs.durationMinutes,
      isFree: false,
    },
    {
      id: `${exam.slug}-pyq-2022`,
      year: '2022',
      title: `${exam.shortName} Previous Year Paper 2022`,
      shift: 'Official Paper',
      questions: totalQ,
      durationMinutes: exam.specs.durationMinutes,
      isFree: false,
    },
  ];
}

/**
 * All 16 Exam Categories for Filters & Mega-Menu
 */
export const EXAM_CATEGORIES: { id: ExamCategoryId | 'ALL'; label: string; icon: string; tagline: string }[] = [
  { id: 'ALL', label: 'All Exams', icon: 'ALL', tagline: 'Every national & state exam portal' },
  { id: 'SSC', label: 'SSC Exams', icon: 'SSC', tagline: 'CGL, CHSL, GD, MTS, CPO, Steno' },
  { id: 'BANKING', label: 'Banking Exams', icon: 'BNK', tagline: 'IBPS PO, SBI PO, Clerk, RRB, RBI' },
  { id: 'INSURANCE', label: 'Insurance Exams', icon: 'INS', tagline: 'LIC AAO, ADO, NIACL, ESIC, UIIC' },
  { id: 'TEACHING', label: 'Teaching Exams', icon: 'TCH', tagline: 'CTET, KVS, DSSSB, BPSC TRE, UGC NET' },
  { id: 'CIVIL_SERVICES', label: 'Civil Services Exam', icon: 'IAS', tagline: 'UPSC CSE, EPFO, CAPF, IFoS' },
  { id: 'RAILWAYS', label: 'Railways Exams', icon: 'RLY', tagline: 'RRB NTPC, Group D, ALP, JE, Metro' },
  { id: 'ENGINEERING', label: 'Engineering Recruitment Exams', icon: 'ENG', tagline: 'JEE, GATE, SSC JE, ISRO, DRDO, PSUs' },
  { id: 'DEFENCE', label: 'Defence Exams', icon: 'DEF', tagline: 'NDA, CDS, AFCAT, Agniveer, CAPF' },
  { id: 'STATE_GOVT', label: 'State Govt. Exams', icon: 'PSC', tagline: 'UPPSC, BPSC, RPSC, MPSC, WBCS, TNPSC' },
  { id: 'POLICE', label: 'Police Exams', icon: 'POL', tagline: 'UP Police, Delhi Police, Bihar, RPF, MH' },
  { id: 'MEDICAL', label: 'Medical & Healthcare', icon: 'MED', tagline: 'NEET-PG, INI-CET, NEET-SS, CMS, USMLE' },
  { id: 'NURSING', label: 'Nursing Exams', icon: 'NRS', tagline: 'AIIMS NORCET, RRB Nurse, ESIC, CHO' },
  { id: 'JUDICIARY', label: 'Judiciary & Law Exams', icon: 'LAW', tagline: 'CLAT, AILET, AIBE, State Civil Judge' },
  { id: 'REGULATORY', label: 'Regulatory & Other Govt', icon: 'REG', tagline: 'SEBI, NABARD, FCI, EPFO, IB ACIO' },
  { id: 'MANAGEMENT', label: 'Management & CUET', icon: 'MBA', tagline: 'CAT, XAT, CUET UG/PG, IPMAT, JAM' },
  { id: 'PLACEMENT', label: 'Commerce & Placement', icon: 'JOB', tagline: 'CA, CS, CMA, TCS NQT, Tech Hiring' },
];
