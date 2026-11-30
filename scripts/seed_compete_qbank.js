const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const COMPETE_QUESTIONS = [
  // 1st Prof - Anatomy (Easy)
  {
    goal: 'MBBS_1ST_PROF',
    prof: '1st Prof',
    difficulty: 'EASY',
    subject: 'Anatomy',
    topic: 'Upper Limb',
    questionText: 'Which nerve is most commonly injured in fractures of the surgical neck of the humerus?',
    options: JSON.stringify([
      { key: 'A', text: 'Axillary nerve' },
      { key: 'B', text: 'Radial nerve' },
      { key: 'C', text: 'Median nerve' },
      { key: 'D', text: 'Ulnar nerve' }
    ]),
    correctOption: 'A',
    explanation: 'The axillary nerve and posterior circumflex humeral artery wind around the surgical neck of the humerus, making it vulnerable in fractures.'
  },
  // 1st Prof - Physiology (Medium)
  {
    goal: 'MBBS_1ST_PROF',
    prof: '1st Prof',
    difficulty: 'MEDIUM',
    subject: 'Physiology',
    topic: 'Cardiovascular System',
    questionText: 'What is the primary pacemaker of the human heart due to having the steepest phase 4 prepotential depolarization?',
    options: JSON.stringify([
      { key: 'A', text: 'Atrioventricular (AV) Node' },
      { key: 'B', text: 'Sinoatrial (SA) Node' },
      { key: 'C', text: 'Bundle of His' },
      { key: 'D', text: 'Purkinje Fibers' }
    ]),
    correctOption: 'B',
    explanation: 'The SA node acts as the normal pacemaker because its cells have the highest intrinsic rate of automaticity (phase 4 prepotential via funny currents).'
  },
  // 1st Prof - Biochemistry (Medium)
  {
    goal: 'MBBS_1ST_PROF',
    prof: '1st Prof',
    difficulty: 'MEDIUM',
    subject: 'Biochemistry',
    topic: 'Carbohydrate Metabolism',
    questionText: 'Which enzyme catalyzes the committed and primary rate-limiting step of glycolysis?',
    options: JSON.stringify([
      { key: 'A', text: 'Hexokinase' },
      { key: 'B', text: 'Phosphofructokinase-1 (PFK-1)' },
      { key: 'C', text: 'Pyruvate kinase' },
      { key: 'D', text: 'Glucose-6-phosphatase' }
    ]),
    correctOption: 'B',
    explanation: 'Phosphofructokinase-1 (PFK-1) catalyzes the conversion of fructose-6-phosphate to fructose-1,6-bisphosphate, which is the primary rate-limiting step.'
  },
  // 1st Prof - Anatomy (Medium)
  {
    goal: 'MBBS_1ST_PROF',
    prof: '1st Prof',
    difficulty: 'MEDIUM',
    subject: 'Anatomy',
    topic: 'Neuroanatomy',
    questionText: 'Occlusion of the anterior spinal artery typically causes infarction of which spinal cord region?',
    options: JSON.stringify([
      { key: 'A', text: 'Posterior 1/3rd of the spinal cord' },
      { key: 'B', text: 'Anterior 2/3rds of the spinal cord' },
      { key: 'C', text: 'Dorsal columns selectively' },
      { key: 'D', text: 'Substantia gelatinosa only' }
    ]),
    correctOption: 'B',
    explanation: 'The anterior spinal artery supplies the anterior 2/3rds of the spinal cord, including the corticospinal tracts and spinothalamic tracts.'
  },
  // 1st Prof - Biochemistry (Hard)
  {
    goal: 'MBBS_1ST_PROF',
    prof: '1st Prof',
    difficulty: 'HARD',
    subject: 'Biochemistry',
    topic: 'Inborn Errors of Metabolism',
    questionText: 'A 2-month-old infant presents with severe lactic acidosis, hyperalaninemia, and microcephaly. A defect in which of the following cofactors is linked to Pyruvate Dehydrogenase Complex E1 subunit deficiency?',
    options: JSON.stringify([
      { key: 'A', text: 'Thiamine pyrophosphate (TPP)' },
      { key: 'B', text: 'Lipoic acid' },
      { key: 'C', text: 'Flavin adenine dinucleotide (FAD)' },
      { key: 'D', text: 'Pyridoxal phosphate (PLP)' }
    ]),
    correctOption: 'A',
    explanation: 'The E1 (pyruvate decarboxylase) component of the pyruvate dehydrogenase complex strictly requires Thiamine Pyrophosphate (TPP) as its prosthetic group.'
  },

  // Medical PG / 2nd Prof - Pharmacology (Easy)
  {
    goal: 'MEDICAL_PG',
    prof: '2nd Prof',
    difficulty: 'EASY',
    subject: 'Pharmacology',
    topic: 'Autonomic Nervous System',
    questionText: 'What is the specific competitive antidote for acute organophosphate poisoning to reverse muscarinic hyperstimulation?',
    options: JSON.stringify([
      { key: 'A', text: 'Atropine' },
      { key: 'B', text: 'Neostigmine' },
      { key: 'C', text: 'Physostigmine' },
      { key: 'D', text: 'Pilocarprine' }
    ]),
    correctOption: 'A',
    explanation: 'Atropine competitively blocks muscarinic receptors and is the immediate life-saving drug for organophosphate pesticide poisoning.'
  },
  // Medical PG / 2nd Prof - Pathology (Medium)
  {
    goal: 'MEDICAL_PG',
    prof: '2nd Prof',
    difficulty: 'MEDIUM',
    subject: 'Pathology',
    topic: 'Neoplasia',
    questionText: 'The Philadelphia chromosome, characterized by t(9;22)(q34;q11) translocation, leads to the BCR-ABL fusion protein in which condition?',
    options: JSON.stringify([
      { key: 'A', text: 'Chronic Myeloid Leukemia (CML)' },
      { key: 'B', text: 'Burkitt Lymphoma' },
      { key: 'C', text: 'Acute Promyelocytic Leukemia' },
      { key: 'D', text: 'Follicular Lymphoma' }
    ]),
    correctOption: 'A',
    explanation: 'The t(9;22) translocation creates the BCR-ABL oncoprotein with constitutive tyrosine kinase activity, pathognomonic for CML.'
  },
  // Medical PG / 2nd Prof - Microbiology (Medium)
  {
    goal: 'MEDICAL_PG',
    prof: '2nd Prof',
    difficulty: 'MEDIUM',
    subject: 'Microbiology',
    topic: 'Bacteriology',
    questionText: 'Which test is the standard gold method to differentiate Staphylococcus aureus from other Staphylococcal species?',
    options: JSON.stringify([
      { key: 'A', text: 'Catalase test' },
      { key: 'B', text: 'Coagulase test' },
      { key: 'C', text: 'Oxidase test' },
      { key: 'D', text: 'Bile solubility test' }
    ]),
    correctOption: 'B',
    explanation: 'Staphylococcus aureus produces coagulase (coagulase-positive), distinguishing it from coagulase-negative staphylococci (CONS) like S. epidermidis.'
  },
  // Medical PG / 2nd Prof - Forensic Medicine (Medium)
  {
    goal: 'MEDICAL_PG',
    prof: '2nd Prof',
    difficulty: 'MEDIUM',
    subject: 'Forensic Medicine',
    topic: 'Thanatology',
    questionText: 'Post-mortem hypostasis (livor mortis) becomes fixed and does not blanch upon pressure after approximately how many hours?',
    options: JSON.stringify([
      { key: 'A', text: '1 to 2 hours' },
      { key: 'B', text: '3 to 4 hours' },
      { key: 'C', text: '6 to 8 hours' },
      { key: 'D', text: '24 to 36 hours' }
    ]),
    correctOption: 'C',
    explanation: 'Livor mortis becomes fixed by 6 to 8 hours due to hemolyzed red cells staining surrounding perivascular tissues.'
  },
  // Medical PG / 2nd Prof - Pharmacology (Hard)
  {
    goal: 'MEDICAL_PG',
    prof: '2nd Prof',
    difficulty: 'HARD',
    subject: 'Pharmacology',
    topic: 'Chemotherapy',
    questionText: 'Which antineoplastic agent is an inhibitor of topoisomerase II and carries a dose-dependent risk of irreversible dilated cardiomyopathy?',
    options: JSON.stringify([
      { key: 'A', text: 'Doxorubicin' },
      { key: 'B', text: 'Vincristine' },
      { key: 'C', text: 'Cyclophosphamide' },
      { key: 'D', text: 'Bleomycin' }
    ]),
    correctOption: 'A',
    explanation: 'Doxorubicin intercalates DNA and inhibits topoisomerase II, generating free radicals that cause cumulative dose-dependent dilated cardiomyopathy.'
  },

  // Medical PG / 3rd & Final Prof - Medicine (Easy)
  {
    goal: 'MEDICAL_PG',
    prof: '3rd Prof',
    difficulty: 'EASY',
    subject: 'Medicine',
    topic: 'Cardiology',
    questionText: 'What is the single most definitive first-line investigation for confirming acute ST-elevation myocardial infarction (STEMI)?',
    options: JSON.stringify([
      { key: 'A', text: '12-lead Electrocardiogram (ECG)' },
      { key: 'B', text: 'Chest X-ray' },
      { key: 'C', text: 'Echocardiogram' },
      { key: 'D', text: 'Serum amylase' }
    ]),
    correctOption: 'A',
    explanation: 'A 12-lead ECG is the rapid, primary diagnostic tool that confirms ST elevation and directs immediate reperfusion therapy.'
  },
  // Medical PG / 3rd & Final Prof - Surgery (Medium)
  {
    goal: 'MEDICAL_PG',
    prof: '3rd Prof',
    difficulty: 'MEDIUM',
    subject: 'Surgery',
    topic: 'Gastrointestinal Surgery',
    questionText: 'What clinical sign is characterized by tenderness in the right lower quadrant when palpating and releasing the left lower quadrant?',
    options: JSON.stringify([
      { key: 'A', text: 'Murphy sign' },
      { key: 'B', text: 'Rovsing sign' },
      { key: 'C', text: 'Psoas sign' },
      { key: 'D', text: 'Grey Turner sign' }
    ]),
    correctOption: 'B',
    explanation: 'Rovsing sign is pain referred to McBurney point upon pressing the left lower quadrant, classic for acute appendicitis.'
  },
  // Medical PG / 3rd & Final Prof - Pediatrics (Medium)
  {
    goal: 'MEDICAL_PG',
    prof: 'Final Prof',
    difficulty: 'MEDIUM',
    subject: 'Pediatrics',
    topic: 'Infectious Diseases',
    questionText: 'Koplik spots on the buccal mucosa opposite the second molar teeth are pathognomonic of which viral exanthem?',
    options: JSON.stringify([
      { key: 'A', text: 'Rubella (German Measles)' },
      { key: 'B', text: 'Rubeola (Measles)' },
      { key: 'C', text: 'Roseola infantum' },
      { key: 'D', text: 'Erythema infectiosum' }
    ]),
    correctOption: 'B',
    explanation: 'Koplik spots are bluish-white spots on an erythematous base inside the mouth, pathognomonic for Rubeola (Measles).'
  },
  // Medical PG / 3rd & Final Prof - OBG (Medium)
  {
    goal: 'MEDICAL_PG',
    prof: 'Final Prof',
    difficulty: 'MEDIUM',
    subject: 'Obstetrics & Gynecology',
    topic: 'Obstetrics',
    questionText: 'Which drug is the gold standard drug of choice for the prevention and treatment of eclamptic seizures in pregnancy?',
    options: JSON.stringify([
      { key: 'A', text: 'Diazepam' },
      { key: 'B', text: 'Phenytoin' },
      { key: 'C', text: 'Magnesium Sulfate (MgSO4)' },
      { key: 'D', text: 'Sodium Valproate' }
    ]),
    correctOption: 'C',
    explanation: 'Magnesium sulfate is the drug of choice for both prophylaxis and treatment of eclamptic seizures using the Pritchard regimen.'
  },
  // Medical PG / 3rd & Final Prof - Medicine (Hard)
  {
    goal: 'MEDICAL_PG',
    prof: 'Final Prof',
    difficulty: 'HARD',
    subject: 'Medicine',
    topic: 'Nephrology',
    questionText: 'A 45-year-old male presents with recurrent hemoptysis, hematuria, and crescentic glomerulonephritis. Serology detects anti-GBM antibodies directed against which collagen domain?',
    options: JSON.stringify([
      { key: 'A', text: 'NC1 domain of alpha-3 chain of Type IV collagen' },
      { key: 'B', text: 'Alpha-1 chain of Type I collagen' },
      { key: 'C', text: 'Triple helix domain of Type III collagen' },
      { key: 'D', text: 'Alpha-5 chain of Type IV collagen' }
    ]),
    correctOption: 'A',
    explanation: 'Goodpasture syndrome (Anti-GBM disease) involves autoantibodies targeting the non-collagenous (NC1) domain of the alpha-3 chain of Type IV collagen.'
  },

  // FMGE Goal Questions (Marking: +1 for correct, 0 for wrong)
  {
    goal: 'FMGE',
    prof: 'All Profs',
    difficulty: 'EASY',
    subject: 'Microbiology',
    topic: 'Virology',
    questionText: 'Which Hepatitis virus requires concurrent or prior infection with Hepatitis B virus (HBsAg envelope) to replicate?',
    options: JSON.stringify([
      { key: 'A', text: 'Hepatitis A' },
      { key: 'B', text: 'Hepatitis C' },
      { key: 'C', text: 'Hepatitis D (Delta virus)' },
      { key: 'D', text: 'Hepatitis E' }
    ]),
    correctOption: 'C',
    explanation: 'Hepatitis D is a defective circular RNA virus that uses Hepatitis B surface antigen (HBsAg) as its viral envelope.'
  },
  {
    goal: 'FMGE',
    prof: 'All Profs',
    difficulty: 'MEDIUM',
    subject: 'PSM / Community Medicine',
    topic: 'Epidemiology',
    questionText: 'In a diagnostic test, the ability of the test to correctly identify those who truly do NOT have the disease is termed as:',
    options: JSON.stringify([
      { key: 'A', text: 'Sensitivity' },
      { key: 'B', text: 'Specificity' },
      { key: 'C', text: 'Positive Predictive Value' },
      { key: 'D', text: 'Likelihood Ratio' }
    ]),
    correctOption: 'B',
    explanation: 'Specificity is the true negative rate, defined as the probability that a test is negative given that the person does not have the condition.'
  },
  {
    goal: 'FMGE',
    prof: 'All Profs',
    difficulty: 'MEDIUM',
    subject: 'Pathology',
    topic: 'Hematology',
    questionText: 'Reed-Sternberg cells with prominent owl-eye nucleoli are the diagnostic microscopic hallmark of:',
    options: JSON.stringify([
      { key: 'A', text: 'Hodgkin Lymphoma' },
      { key: 'B', text: 'Non-Hodgkin Lymphoma' },
      { key: 'C', text: 'Multiple Myeloma' },
      { key: 'D', text: 'Infectious Mononucleosis' }
    ]),
    correctOption: 'A',
    explanation: 'Classic Reed-Sternberg cells are giant binucleate cells with eosinophilic inclusion-like nucleoli, diagnostic for Hodgkin Lymphoma.'
  },
  {
    goal: 'FMGE',
    prof: 'All Profs',
    difficulty: 'MEDIUM',
    subject: 'Ophthalmology',
    topic: 'Cornea',
    questionText: 'Dendritic corneal ulcers with terminal bulbs staining bright green under cobalt blue filter with fluorescein are caused by:',
    options: JSON.stringify([
      { key: 'A', text: 'Herpes Simplex Virus-1 (HSV-1)' },
      { key: 'B', text: 'Pseudomonas aeruginosa' },
      { key: 'C', text: 'Acanthamoeba' },
      { key: 'D', text: 'Adenovirus' }
    ]),
    correctOption: 'A',
    explanation: 'Dendritic ulcers with true terminal end-bulbs are characteristic of Herpes Simplex epithelial keratitis.'
  },
  {
    goal: 'FMGE',
    prof: 'All Profs',
    difficulty: 'HARD',
    subject: 'Pharmacology',
    topic: 'Chemotherapy',
    questionText: 'A patient on treatment for multi-drug resistant tuberculosis (MDR-TB) develops QT prolongation on ECG. Which agent is most notorious for causing QT prolongation?',
    options: JSON.stringify([
      { key: 'A', text: 'Bedaquiline' },
      { key: 'B', text: 'Linezolid' },
      { key: 'C', text: 'Cycloserine' },
      { key: 'D', text: 'Ethambutol' }
    ]),
    correctOption: 'A',
    explanation: 'Bedaquiline (ATP synthase inhibitor) carries a black-box warning for cardiac QT prolongation and ventricular arrhythmias.'
  }
];

async function seed() {
  console.log('Seeding Compete Question Bank...');
  await prisma.competeQuestion.deleteMany({});

  for (const q of COMPETE_QUESTIONS) {
    await prisma.competeQuestion.create({ data: q });
  }

  const count = await prisma.competeQuestion.count();
  console.log(`Seeded ${count} high-yield Compete questions successfully!`);
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
