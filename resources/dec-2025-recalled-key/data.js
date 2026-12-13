/* Dec 2025 Recalled · data */
const SUBJECTS = [
  {
    "id": "medicine-92-mcqs",
    "name": "Medicine (92 MCQs)",
    "questions": [
      {
        "q": "A 45-year-old patient presents with weight gain, muscle weakness, purple striae and new-onset hypertension. Labs show eosinopenia and lymphocytopenia. Most commonly associated with which condition?",
        "options": [
          "Cushing disease",
          "Addison's disease",
          "Hypothyroidism",
          "Diabetes mellitus"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q1",
          "discriminator": "",
          "trap": "Addison = hypo-adrenal (hyperpigmentation, LOW BP, hyponatremia/hyperkalemia — opposite polarity); hypothyroid doesn't cause striae or eosinopenia; DM doesn't produce striae/muscle weakness pattern.",
          "rule": "Cushing syndrome: weight gain + proximal weakness + purple striae + new-onset HTN + eosinopenia/lymphocytopenia = cortisol excess."
        }
      },
      {
        "q": "A 30-year-old female with symmetrical joint pain, shoulder pain lasting >1 hour in the morning. MCP joints swollen and painful. Most likely diagnosis?",
        "options": [
          "Osteoarthritis",
          "Rheumatoid arthritis",
          "Ankylosing spondylitis",
          "Reactive arthritis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q2",
          "discriminator": "",
          "trap": "OA targets DIP/weight-bearing joints with <30 min stiffness; AS is predominantly axial (sacroiliitis, young male); reactive arthritis follows enteric/urogenital infection with asymmetric oligoarthritis.",
          "rule": "Symmetrical small-joint arthritis + >1 hr morning stiffness + MCP swelling in a young woman = RA."
        }
      },
      {
        "q": "A 36-year-old lady diagnosed with peptic ulcer disease and treated with triple therapy. What is the follow-up non-invasive test to confirm H. pylori eradication?",
        "options": [
          "Urea breath test",
          "Endoscopy",
          "Ambulatory pH monitoring",
          "Barium meal"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q3",
          "discriminator": "",
          "trap": "Endoscopy is invasive and reserved for complications/refractory disease on triple therapy; pH monitoring measures acid, not infection; barium meal can't detect the organism.",
          "rule": "Urea breath test = non-invasive first-line confirmation of H. pylori eradication."
        }
      },
      {
        "q": "Tracheal deviation to the left and dullness on the right side. Most likely diagnosis?",
        "options": [
          "Pleural effusion",
          "Pneumonia",
          "Atelectasis",
          "Pneumothorax"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q4",
          "discriminator": "",
          "trap": "Atelectasis PULLS trachea toward the affected side; pneumothorax gives hyperresonance not dullness; pneumonia doesn't deviate the trachea.",
          "rule": "Trachea deviated AWAY from dullness = pleural effusion (mass effect pushes trachea contralateral)."
        }
      },
      {
        "q": "A 70-year-old man with stiff, painful right hand and bilateral knee pain. Heberden's nodes at DIP joints. Most probable diagnosis?",
        "options": [
          "Rheumatoid arthritis",
          "Osteoarthritis",
          "Reiter's syndrome",
          "Psoriatic arthritis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q6",
          "discriminator": "",
          "trap": "RA affects MCP/PIP symmetrically with synovitis (no Heberden nodes); Reiter (reactive) = asymmetric lower-limb oligoarthritis after infection; psoriatic has nail changes + DIP but needs skin/psoriasis context.",
          "rule": "Heberden nodes at DIP + asymmetric large-joint pain in elderly = OA."
        }
      },
      {
        "q": "A 35-year-old woman with 5-year history of recurrent diffuse abdominal pain improving with defecation, no weight loss, worsens with stress, all investigations normal. Diagnosis?",
        "options": [
          "Crohn's disease",
          "Irritable bowel syndrome",
          "Tropical sprue",
          "Ulcerative colitis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q7",
          "discriminator": "",
          "trap": "IBD (Crohn/UC) shows weight loss, fever, blood, and inflammatory markers — none here; tropical sprue = chronic diarrhea + malabsorption with weight loss.",
          "rule": "Chronic pain improved by defecation + stress-related + preserved weight + normal workup = IBS (Rome criteria)."
        }
      },
      {
        "q": "Solitary, darkly pigmented plaques evolving into nodular, bluish, submucosal, painful skin changes. Patient has AIDS. Most likely diagnosis?",
        "options": [
          "Melanoma",
          "Kaposi sarcoma",
          "Bacillary angiomatosis",
          "Cutaneous lymphoma"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q8",
          "discriminator": "",
          "trap": "Melanoma is pigmented but not classically submucosal/nodular in AIDS; bacillary angiomatosis = red papules of Bartonella; cutaneous lymphoma doesn't present as solitary pigmented painful nodules.",
          "rule": "Purple/blue nodular painful skin lesion in AIDS = Kaposi sarcoma (HHV-8)."
        }
      },
      {
        "q": "Middle-aged patient with epigastric mass, resonant percussion note, 6 weeks post acute pancreatitis. Clinical diagnosis?",
        "options": [
          "Pancreatic adenocarcinoma",
          "Peri-pancreatic fistula",
          "Pancreatic abscess",
          "Pancreatic pseudocyst"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q9",
          "discriminator": "",
          "trap": "Adenocarcinoma = firm, irregular, no pancreatitis timeline; abscess = febrile, tender, purulent; fistula doesn't create a resonant epigastric mass.",
          "rule": "Epigastric mass + resonant (gas-filled) + 6 weeks post-pancreatitis = pseudocyst (mature wall by 4–6 weeks)."
        }
      },
      {
        "q": "A girl with 5-day fever, URTI, 1-day diarrhea, used tampons as sterility pads, skin lesions. Diagnosis?",
        "options": [
          "S. aureus toxic shock syndrome (TSS)",
          "E. coli toxic shock syndrome",
          "Scarlet fever"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q10",
          "discriminator": "",
          "trap": "E. coli doesn't produce TSS; scarlet fever = group A strep pharyngitis with strawberry tongue, no tampon link.",
          "rule": "Fever + diarrhea + tampon use + diffuse rash = staphylococcal TSS (TSST-1 superantigen)."
        }
      },
      {
        "q": "A patient with hemoptysis, crepitations in lower chest, and hematuria. Diagnosis?",
        "options": [
          "Goodpasture syndrome",
          "Wegener's granulomatosis",
          "Alport syndrome"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q11",
          "discriminator": "",
          "trap": "Wegener/GPA = upper respiratory (sinusitis, nodules/cavitating), renal but usually no florid alveolar hemorrhage as the presenting pair; Alport = hereditary deafness + nephritis, no lung hemorrhage.",
          "rule": "Hemoptysis + hematuria + crepitations = pulmonary-renal syndrome; anti-GBM (Goodpasture) fits kidney+lung basement membrane antibodies."
        }
      },
      {
        "q": "A 55-year-old man with 25 pack-year smoking history, productive cough with mucoid sputum for 2 years, scattered rhonchi and wheezing. Likeliest diagnosis?",
        "options": [
          "Bronchial asthma",
          "Bronchiectasis",
          "Chronic bronchitis",
          "Pneumonitis"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q12",
          "discriminator": "",
          "trap": "Asthma = episodic/reversible, non-smoker typically, normal baseline between attacks; bronchiectasis = copious purulent sputum + clubbing + recurrent infections; pneumonitis = acute inflammatory process.",
          "rule": "Smoker + chronic productive cough 2 years + wheeze, no paroxysmal pattern = chronic bronchitis (COPD)."
        }
      },
      {
        "q": "8-year-old girl with facial puffiness, cola-colored urine, sore throat 10 days ago. Urine: protein+, few RBCs, granular cast. Most likely diagnosis?",
        "options": [
          "Alport's syndrome",
          "Goodpasture's syndrome",
          "Henoch-Schonlein purpura",
          "Post-streptococcal glomerulonephritis"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q14",
          "discriminator": "",
          "trap": "Alport = hereditary hematuria + deafness/eye signs; Goodpasture = pulmonary-renal in adults with anti-GBM; HSP = purpuric rash + arthritis + abdominal pain.",
          "rule": "Child + periorbital/facial puffiness + cola-colored urine + sore throat 10 days prior = PSGN (post-streptococcal)."
        }
      },
      {
        "q": "A 50-year-old male with hyperparathyroidism. Earliest biochemical abnormality?",
        "options": [
          "Hypophosphatemia",
          "Reduced bone density",
          "Elevated PTH levels",
          "Hypercalcemia"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q15",
          "discriminator": "",
          "trap": "PTH is elevated but that's the cause, not the earliest biochemical derangement; bone density loss and hypercalcemia come later as disease progresses.",
          "rule": "Hypophosphatemia appears earliest in hyperparathyroidism — PTH drives phosphaturia before hypercalcemia is established."
        }
      },
      {
        "q": "Tracheal deviation to the left and dullness on the right side. Most likely diagnosis? [Repeat]",
        "options": [
          "Pleural effusion",
          "Pneumonia",
          "Atelectasis",
          "Pneumothorax"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q16",
          "discriminator": "",
          "trap": "Same trap set: atelectasis pulls, pneumothorax resonates, pneumonia doesn't deviate.",
          "rule": "Duplicate of Q4 — trachea deviated away from dullness side = effusion."
        }
      },
      {
        "q": "A 45-year-old male with sudden severe retrosternal chest pain radiating to the back. Significant blood pressure difference between arms. Most likely diagnosis?",
        "options": [
          "Coarctation of the aorta",
          "Pulmonary embolism",
          "Myocardial infarction",
          "Aortic dissection"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q17",
          "discriminator": "",
          "trap": "MI = ischemic pain, no inter-arm BP gradient; PE = sudden dyspnea + pleuritic pain; coarctation = hypertension in arms with weak femoral pulses, childhood onset.",
          "rule": "Tearing retrosternal pain radiating to back + BP difference between arms = aortic dissection."
        }
      },
      {
        "q": "A 45-year-old patient with weight loss, hemoptysis, and diffuse small patchy infiltrates on chest X-ray. Most likely diagnosis?",
        "options": [
          "Miliary tuberculosis",
          "Pneumocystis pneumonia",
          "Bronchogenic carcinoma",
          "Pulmonary metastases"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q18",
          "discriminator": "",
          "trap": "PCP = bilateral interstitial ground-glass in immunocompromised with dry cough; bronchogenic carcinoma = mass/atelectasis; metastases = discrete nodules, usually asymptomatic early.",
          "rule": "Weight loss + hemoptysis + diffuse small patchy (miliary) infiltrates = miliary TB."
        }
      },
      {
        "q": "A 60-year-old lady with fever, chills, rigors, burning micturition, hematuria. BP 80/40, pulse 110, temperature 40°C, WBC 2100, PT/INR prolonged. Most appropriate diagnosis?",
        "options": [
          "Septic shock with DIC",
          "Cardiogenic shock",
          "Massive pulmonary embolism",
          "Uncomplicated UTI"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q20",
          "discriminator": "",
          "trap": "Cardiogenic shock needs pump failure (no); massive PE = sudden dyspnea, no UTI; uncomplicated UTI is normal BP/WBC.",
          "rule": "UTI symptoms + hypotension + leukopenia + prolonged PT/INR = septic shock with DIC."
        }
      },
      {
        "q": "35-year-old female with paroxysmal headache, tremor, tachycardia, BP >160/120 mmHg. Diagnosed with pheochromocytoma. Which will be diagnostic?",
        "options": [
          "Adrenaline",
          "Noradrenaline",
          "Vanillylmandelic acid (VMA)",
          "Metanephrines"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q21",
          "discriminator": "",
          "trap": "VMA is older/less sensitive; catecholamines (adrenaline/noradrenaline) fluctuate and are less stable than metanephrines.",
          "rule": "Metanephrines (plasma/urine free metanephrines) are the most sensitive diagnostic test for pheochromocytoma."
        }
      },
      {
        "q": "Nursing-home resident, generalised oropharyngeal inflammation, difficulty eating, uses steroid inhaler for COPD. White plaques and curd-like material in mouth. Best diagnosis?",
        "options": [
          "Oropharyngeal candidiasis",
          "HIV infection",
          "Hairy leucoplakia",
          "Darier's disease"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q23",
          "discriminator": "",
          "trap": "HIV is a risk factor not the diagnosis from plaques alone; hairy leukoplakia = lateral tongue, white non-scrapable, EBV; Darier = keratotic papules, genetic.",
          "rule": "Steroid inhaler (local immunosuppression) + white curd-like plaques = oropharyngeal candidiasis."
        }
      },
      {
        "q": "32-year-old male with dry cough, SOB for 3 months, wheezing, crackles, joint swelling, bilateral hilar lymphadenopathy. Disease associated with hilar lymphadenopathy?",
        "options": [
          "Bronchitis",
          "Bronchopneumonia",
          "Sarcoidosis",
          "Lung cancer"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q24",
          "discriminator": "",
          "trap": "Bronchitis/bronchopneumonia = infective, no hilar adenopathy; lung cancer = mass lesion/unilateral nodes, weight loss.",
          "rule": "Dry cough + bilateral hilar lymphadenopathy + joint swelling + wheeze/crackles = sarcoidosis."
        }
      },
      {
        "q": "A patient with severe asthma attack not responding to bronchodilators and corticosteroids. What is the next best step?",
        "options": [
          "Intravenous magnesium sulfate",
          "Nebulised ipratropium bromide",
          "Subcutaneous epinephrine",
          "High-flow oxygen therapy"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q25",
          "discriminator": "",
          "trap": "Ipratropium already part of standard; epinephrine is for anaphylaxis; oxygen alone is adjunctive, not the escalation.",
          "rule": "Severe asthma not responding to standard therapy → IV magnesium sulfate (bronchodilator rescue) as next step."
        }
      },
      {
        "q": "A person presented with mediastinal deviation to the right side on chest X-ray. Most likely cause?",
        "options": [
          "Consolidation right side",
          "Fibrosis right side",
          "Pneumothorax right side",
          "Pleural effusion right side"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q27",
          "discriminator": "",
          "trap": "Pneumothorax/effusion push trachea AWAY; consolidation doesn't cause mediastinal shift.",
          "rule": "Mediastinum pulled toward the RIGHT + right-sided fibrosis (volume loss) — fibrosis deviates trachea to same side."
        }
      },
      {
        "q": "A 65-year-old individual with recent onset unsteadiness while walking, difficulty maintaining balance and coordination. Which area is most likely affected?",
        "options": [
          "Cerebellum",
          "Wernicke's area",
          "Occipital lobe",
          "Frontal lobe"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q28",
          "discriminator": "",
          "trap": "Wernicke = eye signs + confusion; occipital = visual; frontal = behavior/executive.",
          "rule": "Unsteadiness + balance/coordination difficulty = cerebellar ataxia."
        }
      },
      {
        "q": "A 14-year-old girl with fatigue, pallor, SOB. Hb 9 g/dL, MCV 70 fL, ferritin 8 ng/mL, TIBC 450 µg/dL. Most likely diagnosis?",
        "options": [
          "Iron deficiency",
          "Thalassaemia minor",
          "Sickle cell anaemia",
          "Vitamin B12 deficiency"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q29",
          "discriminator": "",
          "trap": "Thalassemia minor = microcytic but ferritin normal/high with normal/elevated RBC; sickle = normocytic hemolysis; B12 deficiency = macrocytic.",
          "rule": "Microcytic (MCV 70) + low ferritin + high TIBC = iron deficiency."
        }
      },
      {
        "q": "70-year-old woman post-splenectomy with high-grade fever, cough with rusty sputum, bronchial breathing, consolidation. Organism: lancet-shaped, catalase-negative, alpha-haemolytic, Gram-positive. Most likely cause?",
        "options": [
          "Legionella",
          "Staph aureus",
          "E. coli",
          "Strep pneumoniae"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q30",
          "discriminator": "",
          "trap": "Legionella = atypical pneumonia, no rusty sputum/gram morphology; Staph aureus = necrotizing with cavitation; E. coli = gram-negative rod.",
          "rule": "Post-splenectomy + high-grade fever + rusty sputum + consolidation + lancet-shaped catalase-positive diplococcus = Strep pneumoniae."
        }
      },
      {
        "q": "73-year-old woman with masked face, resting pill-rolling tremor, cogwheel rigidity, shuffling gait, bradykinesia, postural instability, mild cognitive impairment. Progressively worsening. Most likely diagnosis?",
        "options": [
          "Malignancy",
          "Normal pressure hydrocephalus",
          "Parkinson's disease",
          "Progressive supranuclear palsy"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q31",
          "discriminator": "",
          "trap": "NPH = gait apraxia + dementia + incontinence, no tremor; PSP = vertical gaze palsy + early falls; malignancy = focal deficits.",
          "rule": "Masked face + pill-rolling tremor + cogwheel rigidity + shuffling = Parkinson disease."
        }
      },
      {
        "q": "18-year-old man with recurrent visible haematuria within 1–2 days of URTI. Urine: albumin and blood. Most likely diagnosis?",
        "options": [
          "IgA nephropathy",
          "Henoch-Schönlein purpura",
          "Minimal change nephropathy",
          "Wilson's disease"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q33",
          "discriminator": "",
          "trap": "PSGN = 10–14 days post-strep + edema/HTN; HSP = purpura/abdominal pain; minimal change = nephrotic; Wilson = liver/neuro + Kayser-Fleischer.",
          "rule": "Gross hematuria 1–2 days after URTI (synpharyngitic) = IgA nephropathy."
        }
      },
      {
        "q": "45-year-old male with echocardiography showing dead area in inferior wall of left ventricle after episode of chest pain 1 year ago. ECG changes?",
        "options": [
          "Q wave in lead I & AVL",
          "Q wave in lead II & III",
          "R wave in lead V1",
          "Q wave in lead V5, V6"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q36",
          "discriminator": "",
          "trap": "Lead I/aVL = high lateral; V1 = septal/anterior; V5–V6 = lateral — territory mismatch with inferior wall.",
          "rule": "Old INFERIOR wall infarct → Q waves in inferior leads II, III, aVF."
        }
      },
      {
        "q": "60-year-old female with DM for 10 years, recently shifted to insulin, missed doses for last day. Palpitations, breathlessness, nausea. Which condition is responsible?",
        "options": [
          "Hypokalaemia",
          "Hyperkalaemia",
          "Hypernatraemia",
          "Hyponatraemia"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q37",
          "discriminator": "",
          "trap": "Hypokalemia follows insulin OVERdose/sliding scale; sodium derangements don't present with palpitations+nausea from insulin withdrawal.",
          "rule": "DM on insulin with missed doses + palpitations + nausea → hyperkalemia (insulin drives K into cells; deficiency = K leak + renal impairment)."
        }
      },
      {
        "q": "A patient with long-term use of cardiology medications presents with SOB, raised JVP and basal crackles. Cause?",
        "options": [
          "Asthma",
          "Pulmonary embolism",
          "Fat embolism",
          "Pulmonary oedema"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q38",
          "discriminator": "",
          "trap": "Asthma = wheeze, no JVP; PE = sudden pleuritic pain; fat embolism = trauma + neuro/respiratory within 24–72h.",
          "rule": "SOB + raised JVP + basal crackles = pulmonary edema (left heart failure)."
        }
      },
      {
        "q": "29-year-old man with 9-day watery diarrhoea after 2 months in India. Apyrexial, abdomen soft. Most likely causative organism?",
        "options": [
          "Amoebiasis",
          "Giardiasis",
          "Campylobacter",
          "Shigella"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q40",
          "discriminator": "",
          "trap": "Amoebiasis = bloody dysentery + fever + liver abscess risk; Campylobacter = fever + bloody; Shigella = febrile dysentery.",
          "rule": "9-day watery diarrhea after India, apyrexial, soft abdomen = giardiasis (flagellate, foul stools, low fever)."
        }
      },
      {
        "q": "4-year-old girl with periorbital puffiness, oedema, ascites. Urine: protein +++. Most likely diagnosis?",
        "options": [
          "Acute post-streptococcal GN",
          "Nephrotic syndrome",
          "Systemic lupus erythematosus",
          "Urinary tract infection"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q41",
          "discriminator": "",
          "trap": "PSGN = hematuria/HTN + cola urine, protein mild; SLE = multi-system rash/joints; UTI = dysuria/fever.",
          "rule": "Periorbital puffiness + edema + ascites + protein +++ = nephrotic syndrome."
        }
      },
      {
        "q": "30-year-old woman with 6-month history of swelling and pain in PIP joints of hands, morning stiffness. ESR 65 mm/hr. Most likely diagnosis?",
        "options": [
          "Generalised osteoarthritis",
          "Gout",
          "Psoriatic arthritis",
          "Rheumatoid arthritis"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q42",
          "discriminator": "",
          "trap": "Generalized OA = DIP/weight-bearing, ESR normal; gout = podagra, monoarticular; psoriatic = DIP + nail/skin findings.",
          "rule": "PIP joint swelling + morning stiffness + high ESR in young woman = RA."
        }
      },
      {
        "q": "A 60-year-old female with DM for 10 years, recently shifted to insulin, missed doses for the last day. Palpitations, breathlessness, and nausea. Which condition is responsible?",
        "options": [
          "Hypokalaemia",
          "Hyperkalaemia",
          "Hypernatraemia",
          "Hyponatraemia"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q43",
          "discriminator": "",
          "trap": "Same trap set: potassium derangement from insulin withdrawal, not sodium.",
          "rule": "Duplicate of Q37 — insulin-deficient hyperkalemia pattern."
        }
      },
      {
        "q": "45-year-old female with headaches and seizures. Imaging reveals a tumour irritating the meninges. Histology shows psammoma bodies. Most likely diagnosis?",
        "options": [
          "Meningioma",
          "Metastatic carcinoma",
          "Schwannoma",
          "Glioblastoma"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q46",
          "discriminator": "",
          "trap": "Metastatic carcinoma = known primary, no psammoma pattern; schwannoma = CN VIII/IAM; glioblastoma = intra-axial necrosis, no psammoma.",
          "rule": "Tumor irritating meninges + psammoma bodies = meningioma (WHO I, extra-axial)."
        }
      },
      {
        "q": "A patient presents with a disorder involving the rectum. History of long-standing failure of the Meissner and Auerbach plexuses. Diagnosis?",
        "options": [
          "Hirschsprung disease",
          "Crohn's disease",
          "Irritable bowel syndrome",
          "Ulcerative colitis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q49",
          "discriminator": "",
          "trap": "Crohn/UC/IBS are acquired with intact ganglia — the stem's plexus failure is the discriminator.",
          "rule": "Congenital aganglionosis (Meissner/Auerbach failure) = Hirschsprung disease."
        }
      },
      {
        "q": "A woman has bloody discharge from the breast, no lump on examination. What structure is most likely involved?",
        "options": [
          "Breast carcinoma",
          "Intraductal papilloma",
          "Ductal carcinoma",
          "Ductal ectasia"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q53",
          "discriminator": "",
          "trap": "Carcinoma usually has a lump/mass; ductal carcinoma in situ can discharge but typically with a mass; duct ectasia = thick pasty greenish discharge, often bilateral.",
          "rule": "Bloody nipple discharge WITHOUT lump = intraductal papilloma (small benign ductal lesion)."
        }
      },
      {
        "q": "A 35-year-old male, receiving blood transfusion, suddenly develops fever, chills, rigors, shortness of breath. Transfusion stopped. Most appropriate next management?",
        "options": [
          "Steroid + paracetamol",
          "Steroid + antihistamine",
          "Steroid + antibiotics",
          "Antihistamine + paracetamol"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q55",
          "discriminator": "",
          "trap": "Antibiotics treat infection, not a transfusion reaction; steroid+paracetamol pair covers both fever and allergic response — the stem asks the most appropriate next management after stopping the transfusion.",
          "rule": "Febrile non-hemolytic transfusion reaction (fever/chills/rigors) → antipyretics + antihistamines; with dyspnea, add steroid if allergic component."
        }
      },
      {
        "q": "20-year-old male with pain and swelling in face region that increases with eating, decreases 2–3 hours after eating. Most likely diagnosis?",
        "options": [
          "Submandibular abscess",
          "Stone in Wharton's duct",
          "Tumour in Wharton's duct",
          "Tumour of parotid gland"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q58",
          "discriminator": "",
          "trap": "Abscess = continuous pain + swelling/infection signs; tumor = progressive mass, not meal-related colic — the meal relationship is the discriminator.",
          "rule": "Pain with eating, resolves 2–3 h after = salivary duct stone (Wharton's duct) causing obstructive colic."
        }
      },
      {
        "q": "What is the protocol for neoadjuvant therapy?",
        "options": [
          "Given 6 months after surgery",
          "Given before surgery",
          "Given during surgery",
          "Given 3 months after surgery"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q59",
          "discriminator": "",
          "trap": "Adjuvant = after surgery; during surgery = intraoperative; 3–6 months after = adjuvant timing.",
          "rule": "Neoadjuvant = treatment BEFORE surgery (to downstage)."
        }
      },
      {
        "q": "A 70-year-old male with fall 4 weeks back and progressive decline in consciousness. Most likely cause?",
        "options": [
          "Cerebral oedema",
          "Expanding chronic subdural haematoma",
          "Intracerebral haematoma",
          "Recurrent extradural haematoma"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q62",
          "discriminator": "",
          "trap": "Cerebral edema = acute insult; intracerebral bleed = sudden focal ± HTN; extradural = young, lucid interval, hours (temoral fracture).",
          "rule": "Fall 4 weeks ago + progressive decline in consciousness in elderly = chronic subdural hematoma."
        }
      },
      {
        "q": "45-year-old patient with sudden epigastric pain radiating to the back worsening when lying supine. Most sensitive and specific test for acute pancreatitis?",
        "options": [
          "Serum amylase",
          "Serum alanine transaminase",
          "Serum lipase",
          "C-reactive protein"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q63",
          "discriminator": "",
          "trap": "Amylase rises earlier but is less specific (salivary sources, falls by 48h); ALT/CRP are supportive, not diagnostic.",
          "rule": "Lipase is most sensitive/specific for acute pancreatitis (rises early, stays longer)."
        }
      },
      {
        "q": "A man with mild anal discomfort, recurrent purulent perianal discharge that pumps out and then builds again. Was febrile. Diagnosis?",
        "options": [
          "Faecal incontinence",
          "Anal abscess",
          "Fistula-in-ano",
          "Anal tags"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q65",
          "discriminator": "",
          "trap": "Anal abscess = acute painful swelling; tags = skin folds; incontinence = involuntary stool leak, no cycling discharge.",
          "rule": "Recurrent purulent perianal discharge pumping out, then building again = fistula-in-ano."
        }
      },
      {
        "q": "67-year-old male with alcohol abuse, severe pancreatitis, epigastric pain, hypotension, abdominal distension, steatorrhoea. Decrease in which pancreatic enzyme is responsible for steatorrhoea?",
        "options": [
          "Amylase",
          "Trypsin",
          "Lipase",
          "Chymotrypsin"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q68",
          "discriminator": "",
          "trap": "Amylase/trypsin/chymotrypsin loss → starch/protein maldigestion, not primarily steatorrhea.",
          "rule": "Steatorrhea after severe pancreatitis = lipase loss (fat digestion fails)."
        }
      },
      {
        "q": "Elderly diabetic female with 2.5 cm carbuncle on her nape. Uncontrolled blood sugar. Best treatment?",
        "options": [
          "Antibiotics",
          "Debridement",
          "Excision",
          "Incision and drainage"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q71",
          "discriminator": "",
          "trap": "Antibiotics alone can't penetrate undrained pus; debridement is for necrotic tissue; excision is not the acute management.",
          "rule": "Carbuncle with uncontrolled DM = incision and drainage (pus must drain)."
        }
      },
      {
        "q": "What is the underlying pathophysiology of Mondor's disease of breast?",
        "options": [
          "Actinomycosis of breast",
          "Duct ectasia",
          "Lymphangitis of breast",
          "Thrombophlebitis of superficial veins"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q72",
          "discriminator": "",
          "trap": "Not actinomycosis (chronic granulomatous infection), duct ectasia (nipple discharge), or lymphangitis (red streaks, no cord-like vein).",
          "rule": "Mondor disease = thrombophlebitis of superficial thoracoepigastric veins."
        }
      },
      {
        "q": "60-year-old patient undergoing surgery suddenly develops hypotension without signs of haemorrhage or hypovolaemia. Most appropriate initial management?",
        "options": [
          "Vasopressor",
          "Immediate intubation",
          "Inotropic support",
          "Fluid bolus"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q73",
          "discriminator": "",
          "trap": "Vasopressors are second line after volume; intubation is airway, not pressure; inotropes are for pump failure.",
          "rule": "Intraoperative hypotension WITHOUT hemorrhage/hypovolemia (e.g., spinal/neuraxial block) → initial FLUID BOLUS."
        }
      },
      {
        "q": "26-year-old laborer with right hypochondrium pain, intermittent fever, and 5×7 cm liver abscess. Most appropriate treatment?",
        "options": [
          "Laparotomy and drainage",
          "Antibiotics alone",
          "Laparoscopy",
          "Ultrasound-guided aspiration"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q75",
          "discriminator": "",
          "trap": "Laparotomy is for rupture/abscess not amenable to percutaneous drainage; antibiotics alone insufficient for large abscess; laparoscopy not standard.",
          "rule": "Liver abscess 5×7 cm → USG-guided aspiration (± drainage), the definitive minimally invasive treatment."
        }
      },
      {
        "q": "What is the investigation of choice for upper GI bleeding?",
        "options": [
          "CT scan",
          "Barium swallow",
          "Upper GI endoscopy",
          "Complete blood count"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q77",
          "discriminator": "",
          "trap": "CT/barium swallow don't allow intervention; CBC tells magnitude, not the source.",
          "rule": "Upper GI bleeding investigation of choice = upper GI endoscopy (diagnostic + therapeutic)."
        }
      },
      {
        "q": "A patient presents with redness, pruritus, and abnormal prominence of the wound site four months after excision of a lipoma. Most likely diagnosis?",
        "options": [
          "Contact dermatitis",
          "Keloid",
          "Malignant change",
          "Wound infection"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q78",
          "discriminator": "",
          "trap": "Contact dermatitis = acute eczema pattern; malignant change = growth/ulceration/bleeding; infection = purulence, early, warm.",
          "rule": "Redness, pruritus, prominent scar 4 months after excision = keloid (beyond original wound margins)."
        }
      },
      {
        "q": "24-year-old woman after unprotected intercourse. Does not wish to conceive, took morning-after pill. Which component is most commonly found?",
        "options": [
          "Levonorgestrel",
          "Medroxyprogesterone",
          "Ethinyl estradiol",
          "Mifepristone"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q93",
          "discriminator": "",
          "trap": "Medroxyprogesterone = depot contraception; ethinyl estradiol = combined pill; mifepristone = antiprogestin (abortion).",
          "rule": "Emergency contraception (morning-after pill) = levonorgestrel (progestin-only)."
        }
      },
      {
        "q": "Most common cause of death in thrombotic thrombocytopenic purpura (TTP):",
        "options": [
          "Intracranial hemorrhage",
          "Cardiovascular complications",
          "DIC"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q96",
          "discriminator": "",
          "trap": "Cardiovascular complications/DIC are not the leading fatal event in TTP — CNS bleeding is.",
          "rule": "TTP most common cause of death = intracranial hemorrhage (severe thrombocytopenia)."
        }
      },
      {
        "q": "26-year-old thalassemia major patient, multiple transfusions, now has leg edema and exertional dyspnea. Which condition is responsible?",
        "options": [
          "Chronic renal failure",
          "Dilated cardiomyopathy",
          "Liver cirrhosis",
          "Pulmonary hypertension"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q98",
          "discriminator": "",
          "trap": "Renal failure/cirrhosis/pulmonary HTN are iron targets too but cardiomyopathy is the classic cause of dyspnea+edema here.",
          "rule": "Thalassemia major + transfusions + exertional dyspnea/leg edema = transfusional iron overload → dilated cardiomyopathy."
        }
      },
      {
        "q": "4-year-old male with fever, cough, blocked runny nose for 5 days, maculopapular rash from ears spreading down, white spots on oral mucosa, temperature 103°F, posterior cervical lymphadenopathy. Elder sibling had similar symptoms 10 days ago. Diagnosis?",
        "options": [
          "Rubella",
          "Scarlet fever",
          "Drug rash",
          "Measles"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q103",
          "discriminator": "",
          "trap": "Rubella = mild, post-auricular nodes, rash starts on face but no Koplik; scarlet fever = sandpaper rash + strawberry tongue; drug rash = exposure history, no Koplik.",
          "rule": "Fever + maculopapular rash starting behind ears + white oral spots (Koplik) = measles."
        }
      },
      {
        "q": "7-year-old boy with walking difficulty and repeated chest infections. Calf muscle hypertrophy and positive Gower sign. Inheritance pattern?",
        "options": [
          "Autosomal dominant",
          "Autosomal recessive",
          "X-linked dominant",
          "X-linked recessive"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q109",
          "discriminator": "",
          "trap": "Not AD/AR (DMD is X-linked); X-linked dominant doesn't fit DMD's pattern.",
          "rule": "Calf hypertrophy + Gower sign + walking difficulty + infections = Duchenne → X-linked recessive."
        }
      },
      {
        "q": "7-year-old boy with extreme activity, difficulty following instructions, interrupting others, since age 4. Most likely diagnosis?",
        "options": [
          "Attention deficit hyperactivity disorder",
          "Conduct disorder",
          "Autism spectrum disorder",
          "Oppositional defiant disorder"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q112",
          "discriminator": "",
          "trap": "Conduct disorder = rule-breaking/aggression; ASD = social/communication + restricted interests; ODD = defiant behavior toward authority.",
          "rule": "Hyperactivity + inattention + interrupting since age 4, no aggression = ADHD."
        }
      },
      {
        "q": "Ludwig's angina commonly involves which of the following areas?",
        "options": [
          "Face",
          "Tongue",
          "Nose",
          "Submandibular / sublingual area"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q127",
          "discriminator": "",
          "trap": "Face/tongue/nose are not the defining spaces; the submandibular/sublingual (floor of mouth) is.",
          "rule": "Ludwig's angina = bilateral submandibular/sublingual space cellulitis."
        }
      },
      {
        "q": "A 45-year-old male with autoimmune hemolytic anemia, fatigue and jaundice. Positive Coombs test. Best classified under which type of hypersensitivity?",
        "options": [
          "Antibody-mediated (Type II)",
          "Delayed-type hypersensitivity (Type IV)",
          "Immune complex-mediated (Type III)",
          "Cell-mediated"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q129",
          "discriminator": "",
          "trap": "Type IV = cell-mediated (TB contact dermatitis); Type III = immune complexes (SLE/serum sickness); Type I = IgE anaphylaxis.",
          "rule": "Autoimmune hemolytic anemia + positive Coombs = Type II (antibody-mediated) hypersensitivity."
        }
      },
      {
        "q": "Which type of hypersensitivity is common in tuberculosis (TB)?",
        "options": [
          "Type I",
          "Type II",
          "Type III",
          "Type IV"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q130",
          "discriminator": "",
          "trap": "The caseating granuloma of TB is cell-mediated (macrophage/Th1), not antibody/complement.",
          "rule": "TB granuloma = Type IV delayed-type hypersensitivity."
        }
      },
      {
        "q": "The transformation from squamous to columnar epithelium in Barrett's esophagus is an example of?",
        "options": [
          "Hypertrophy",
          "Hyperplasia",
          "Atrophy",
          "Metaplasia"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q131",
          "discriminator": "",
          "trap": "Hypertrophy/hyperplasia = increased size/number of the SAME cell type; atrophy = shrinkage.",
          "rule": "Squamous → columnar change in Barrett = metaplasia (reversible cell-type switch)."
        }
      },
      {
        "q": "35-year-old patient with painful vesicular rash in dermatomal distribution on trunk. Which virus lies dormant in dorsal root ganglia?",
        "options": [
          "Varicella zoster virus",
          "Epstein-Barr virus",
          "Cytomegalovirus",
          "Human herpesvirus 6"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q133",
          "discriminator": "",
          "trap": "EBV/CMV/HHV-6 don't establish latency in dorsal root ganglia with dermatomal reactivation.",
          "rule": "Dermatomal vesicular rash = VZV reactivation (lies dormant in dorsal root ganglia)."
        }
      },
      {
        "q": "61-year-old female with low-grade fever, anaemia, gum hyperplasia, blast cells with Auer bodies, positive myeloperoxidase, WBC 42,000. Probable diagnosis?",
        "options": [
          "CLL",
          "ALL",
          "CML",
          "AML"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q134",
          "discriminator": "",
          "trap": "CLL = mature lymphocytes, elderly; ALL = children, lymphoblasts; CML = granulocytes all stages, Philadelphia chromosome.",
          "rule": "Gum hyperplasia + Auer bodies + myeloperoxidase + WBC 42k = AML."
        }
      },
      {
        "q": "Patient with lesions at C6 spinal level. Expected neurological findings:",
        "options": [
          "Brisk biceps reflexes",
          "Diminished or absent biceps and brachioradialis reflexes"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q138",
          "discriminator": "",
          "trap": "Brisk reflexes imply UMN lesion ABOVE the segment; at the C6 level the reflex arc is interrupted.",
          "rule": "C6 lesion → diminished/absent biceps (C5–6) and brachioradialis (C6) reflexes."
        }
      },
      {
        "q": "Left-sided ptosis, ophthalmoplegia and right body paralysis. Lesion location?",
        "options": [
          "Brainstem",
          "Cerebral cortex",
          "Basal ganglia",
          "Internal capsule"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q139",
          "discriminator": "",
          "trap": "Cortex/basal ganglia/internal capsule produce contralateral signs without cranial nerve III involvement on the same side.",
          "rule": "Left ptosis/ophthalmoplegia (III) + right hemiplegia (corticospinal) = LEFT brainstem (Weber syndrome)."
        }
      },
      {
        "q": "A 62-year-old patient with pericardial effusion underwent pericardiocentesis. The needle is inserted through which intercostal space adjacent to sternum?",
        "options": [
          "Right 4th space",
          "Left 4th space",
          "Right 5th space",
          "Left 5th space"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q141",
          "discriminator": "",
          "trap": "Right 4th/5th or left 4th miss the ventricular puncture window.",
          "rule": "Pericardiocentesis = LEFT 5th intercostal space adjacent to sternum (cardiac notch)."
        }
      },
      {
        "q": "In which location is a thoracostomy tube typically inserted?",
        "options": [
          "1st intercostal space",
          "4th and 5th intercostal space",
          "6th and 7th intercostal space",
          "8th intercostal space"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q142",
          "discriminator": "",
          "trap": "1st space = apex territory/vascular; 6th–8th = below diaphragm risk.",
          "rule": "Thoracostomy tube = 4th–5th intercostal space (mid-axillary, safe triangle)."
        }
      },
      {
        "q": "Uncinate process of pancreas — what passes anteriorly?",
        "options": [
          "Superior mesenteric artery",
          "Inferior mesenteric artery",
          "Aorta",
          "Coeliac artery"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q143",
          "discriminator": "",
          "trap": "Inferior mesenteric artery (IMA) is retroperitoneal lower; aorta/coeliac are posterior/superior — the SMA-vs-IMA discrimination is the test.",
          "rule": "Superior mesenteric vessels pass anterior to the uncinate process."
        }
      },
      {
        "q": "Which kidney stone is radiolucent?",
        "options": [
          "Oxalate stone",
          "Uric acid stone",
          "Cystine stone",
          "Magnesium phosphate stone"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q145",
          "discriminator": "",
          "trap": "Oxalate/cystine/magnesium phosphate (struvite) are radiopaque.",
          "rule": "Radiolucent stone = uric acid (only radiolucent on plain X-ray)."
        }
      },
      {
        "q": "Patient has high anion gap and ketoacids with no acidosis and no uremic products. Most commonly associated with?",
        "options": [
          "DKA",
          "Metabolic acidosis",
          "CKD",
          "Starvation ketosis"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q146",
          "discriminator": "",
          "trap": "DKA = hyperglycemia + acidosis; metabolic acidosis/CKD = uremic acids, no ketones.",
          "rule": "Ketoacids + high anion gap + no acidosis/uremia = starvation ketosis."
        }
      },
      {
        "q": "Which of the following causes normal anion gap metabolic acidosis?",
        "options": [
          "Methanol poisoning",
          "Diarrhea",
          "DKA",
          "Uremia"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q147",
          "discriminator": "",
          "trap": "Methanol/DKA/uremia all produce HIGH anion gap acidosis.",
          "rule": "Normal anion gap (hyperchloremic) acidosis = diarrhea (bicarbonate loss)."
        }
      },
      {
        "q": "A 25-year-old male soldier brought to emergency unconscious. Dark-coloured urine. Potassium 6.5, pH 8. What is most likely responsible?",
        "options": [
          "Potassium",
          "pH 8",
          "Myoglobin",
          "Magnesium"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q148",
          "discriminator": "",
          "trap": "Potassium is elevated as a consequence, pH 8 is the lab's 'dark urine' red herring; magnesium irrelevant.",
          "rule": "Dark urine + K 6.5 + pH 8 = rhabdomyolysis — MYOGLOBIN is responsible (pigment nephropathy)."
        }
      },
      {
        "q": "Parietal cells of the stomach release which of the following?",
        "options": [
          "Intrinsic factor and HCl",
          "Intrinsic factor and Pepsinogen",
          "Only Intrinsic Factor",
          "Only HCl"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q150",
          "discriminator": "",
          "trap": "Pepsinogen = chief cells; 'only IF' or 'only HCl' are incomplete — the combined secretion is the point.",
          "rule": "Parietal cells = intrinsic factor + HCl (both)."
        }
      },
      {
        "q": "45-year-old woman with severe diarrhoea. ABG: pH 7.25, pCO₂ 24, HCO₃ 10. Decreased K+, normal anion gap. Diagnosis?",
        "options": [
          "Metabolic acidosis",
          "Metabolic alkalosis",
          "Respiratory acidosis",
          "Respiratory alkalosis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q151",
          "discriminator": "",
          "trap": "The primary problem is HCO3 loss; pCO2 is compensating; alkalosis doesn't fit pH or HCO3.",
          "rule": "pH 7.25 + low HCO3 (10) + low pCO2 (24) with diarrhea = metabolic acidosis (compensated respiratory)."
        }
      },
      {
        "q": "A 17-year-old boy received rapid infusion of normal saline. Which changes expected after osmotic equilibrium?",
        "options": [
          "Increased ECF, increased ICF, decreased Na+",
          "Increased ECF, unchanged ICF, increased Na+",
          "Increased ECF, unchanged ICF, unchanged Na+",
          "Unchanged ECF, increased ICF, increased Na+"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q152",
          "discriminator": "",
          "trap": "Isotonic crystalloid can't change ICF (no gradient) or [Na+] (it matches); the other options confuse hypotonic/hypertonic behavior.",
          "rule": "Rapid isotonic saline: ECF expands, ICF unchanged (no osmotic shift), Na+ concentration unchanged (isotonic)."
        }
      },
      {
        "q": "A 50-year-old man with weakness of left upper and lower limb. Exaggerated knee jerk, left big toe moves upward. Which tract is responsible?",
        "options": [
          "Corticospinal tract",
          "Rubrospinal tract",
          "Vestibulospinal tract",
          "Cerebellospinal tract"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q153",
          "discriminator": "",
          "trap": "Rubrospinal/vestibulospinal/cerebellospinal don't produce the classic UMN hemiparesis pattern.",
          "rule": "Left UMN weakness (hyperreflexia + upgoing toe) = corticospinal tract."
        }
      },
      {
        "q": "18-year-old emaciated female on strict diet, marathon training, presents with amenorrhoea. Decrease in which hormone is responsible for anovulatory cycle?",
        "options": [
          "LH",
          "FSH",
          "Oestrogen",
          "Progesterone"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q154",
          "discriminator": "",
          "trap": "FSH drops too but LH pulsatility is the proximal driver; estrogen/progesterone are downstream effects of ovulation, not the cause.",
          "rule": "Exercise + emaciation + amenorrhea = functional hypothalamic hypogonadism: decreased LH (pulse suppression) → anovulation."
        }
      },
      {
        "q": "A 10-year-old boy cuts his finger and applies pressure, partially alleviating pain. Inhibition of pain signals by tactile stimulation is mediated by which afferent neurons?",
        "options": [
          "Alpha-type A",
          "Beta-type A",
          "Delta-type A",
          "Type C"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q155",
          "discriminator": "",
          "trap": "A-delta/C are nociceptors; A-beta mediates tactile gating.",
          "rule": "Pain inhibition by touch = A-beta (large myelinated) fibers → gate control."
        }
      },
      {
        "q": "A taxi driver with runny nose, effused eyes, fever, malaise wants to continue driving. Which antihistamine with least sedation?",
        "options": [
          "Chlorphenamine",
          "Fexofenadine",
          "Diphenhydramine",
          "Meclizine"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q164",
          "discriminator": "",
          "trap": "Chlorphenamine/diphenhydramine/meclizine are first-generation sedating.",
          "rule": "Least sedating antihistamine for a driver = fexofenadine (second-generation, non-sedating)."
        }
      },
      {
        "q": "Migraine prophylaxis:",
        "options": [
          "Sodium valproate",
          "NSAIDs",
          "Sumatriptan"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q166",
          "discriminator": "",
          "trap": "NSAIDs/sumatriptan are acute treatments, not prophylaxis.",
          "rule": "Migraine prophylaxis (daily) = sodium valproate (one of the standard preventives)."
        }
      },
      {
        "q": "A 45-year-old female with Cushing's syndrome. Which enzyme is responsible for interconverting mineralocorticoids and glucocorticoids?",
        "options": [
          "11-beta-hydroxysteroid dehydrogenase (11β-HSD)",
          "Aromatase",
          "17-alpha-hydroxylase",
          "21-hydroxylase"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q167",
          "discriminator": "",
          "trap": "Aromatase = estrogen synthesis; 17-alpha-hydroxylase = cortisol/sex steroid branch; 21-hydroxylase = aldosterone/cortisol synthesis block (CAH).",
          "rule": "Cortisol ↔ aldosterone interconversion = 11-beta-hydroxysteroid dehydrogenase."
        }
      },
      {
        "q": "During a biochemistry lecture about ketone body synthesis. Which enzyme catalyzes the conversion of Acetyl-CoA to HMG-CoA?",
        "options": [
          "HMG synthase",
          "Acetyl-CoA carboxylase",
          "Citrate synthase",
          "Thiolase"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q168",
          "discriminator": "",
          "trap": "Acetyl-CoA carboxylase = fatty acid synthesis; citrate synthase = TCA; thiolase = thiolysis.",
          "rule": "Acetyl-CoA → HMG-CoA in ketogenesis = HMG-CoA synthase."
        }
      },
      {
        "q": "No or defective LDL receptor in which disease?",
        "options": [
          "Type 1 hyperlipidaemia",
          "Type 2 hyperlipidaemia / Familial hypercholesterolaemia",
          "Type 3 hyperlipidaemia",
          "Type 4 hyperlipidaemia"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q169",
          "discriminator": "",
          "trap": "Type 1 = chylomicrons/LPL deficiency; Type 3 = remnant removal (apoE); Type 4 = VLDL overproduction.",
          "rule": "Defective LDL receptor = familial hypercholesterolemia (Type II hyperlipidaemia)."
        }
      },
      {
        "q": "A 55-year-old male with cirrhosis, confusion and asterixis. Hyperammonaemia due to hepatic encephalopathy. Ammonia is metabolised in the liver by binding to which molecule?",
        "options": [
          "Glutamate",
          "Aspartate",
          "Alanine",
          "Pyruvate"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q171",
          "discriminator": "",
          "trap": "Aspartate participates in urea cycle/transamination but ammonia binding uses glutamate/glutamine; alanine/pyruvate are the opposite direction (gluconeogenesis).",
          "rule": "Ammonia detoxified in liver by glutamate → glutamine (via glutamine synthetase)."
        }
      },
      {
        "q": "A town's population grows at 2% annually. What is the approximate doubling time?",
        "options": [
          "~35 years",
          "~70 years",
          "~20 years",
          "~50 years"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q172",
          "discriminator": "",
          "trap": "70 years = 1% growth; 20/50 are miscalculations.",
          "rule": "2% annual growth → doubling time ≈ 70/2 = 35 years (rule of 70)."
        }
      },
      {
        "q": "Which of the following is the most common cause of community acquired pneumonia?",
        "options": [
          "Haemophilus influenzae",
          "Pneumocystis pneumonia",
          "Streptococcus pneumoniae",
          "Streptococcus pyogenes"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q173",
          "discriminator": "",
          "trap": "H. influenzae = 2nd/COPD-associated; PCP = immunocompromised; S. pyogenes = pharyngitis/skin.",
          "rule": "Most common CAP organism = Streptococcus pneumoniae."
        }
      },
      {
        "q": "A dog bite wound is cleaned with povidone iodine. What is the next step?",
        "options": [
          "Observation only",
          "Rabies immunoglobulin + rabies vaccine",
          "Tetanus vaccine only",
          "Antibiotics only"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q174",
          "discriminator": "",
          "trap": "Observation only = wrong for transdermal bites; tetanus alone insufficient; antibiotics only for infected bites.",
          "rule": "Dog bite + cleaning → human rabies PEP = rabies immunoglobulin + rabies vaccine (category III exposure)."
        }
      },
      {
        "q": "Identify the organism most frequently responsible for pyelonephritis/UTI.",
        "options": [
          "E. coli",
          "Proteus",
          "Pseudomonas",
          "Enterobacter"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q176",
          "discriminator": "",
          "trap": "Proteus = stones/alkaline urine; Pseudomonas = catheters/hospital; Enterobacter = nosocomial.",
          "rule": "UTI/pyelonephritis most common organism = E. coli."
        }
      },
      {
        "q": "Unvaccinated hunter with multiple transdermal dog bites with oozing blood. What should be administered to prevent rabies?",
        "options": [
          "Antibiotics and vaccine",
          "Five doses of vaccine",
          "Rabies immunoglobulin and antibiotics",
          "Vaccine and rabies immunoglobulin"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q177",
          "discriminator": "",
          "trap": "Vaccine alone = category I/II; antibiotics don't prevent rabies; five doses alone insufficient for cat III.",
          "rule": "Multiple transdermal oozing dog bites (category III) → vaccine AND rabies immunoglobulin."
        }
      },
      {
        "q": "A student who received the hepatitis B vaccine series. Which of the following would be detectable in their serum?",
        "options": [
          "Anti-HBcAg-IgM",
          "Anti-HBsAg",
          "HBcAg",
          "Anti-HBeAg"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q178",
          "discriminator": "",
          "trap": "Anti-HBc IgM = acute infection; HBcAg never in serum; anti-HBe = seroconversion marker.",
          "rule": "After Hep B vaccine series → anti-HBs (surface antibody) detectable."
        }
      },
      {
        "q": "What is the appropriate protocol for performing surgery on a woman?",
        "options": [
          "Perform in the presence of assistance",
          "Only be performed by female doctor",
          "Perform without consent",
          "Obtain valid informed consent before surgery"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q181",
          "discriminator": "",
          "trap": "'Presence of assistance'/'female doctor only' are practices, not the protocol; surgery without consent is assault.",
          "rule": "Surgery on a woman → obtain valid informed consent (the mandatory ethical/legal requirement)."
        }
      },
      {
        "q": "Surgeon performing surgery under alcohol influence, disoriented and confused. What type of unethical practice?",
        "options": [
          "Criminal medical negligence",
          "Civil medical negligence",
          "Ignorance"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q183",
          "discriminator": "",
          "trap": "Civil negligence = error lacking criminal intent/mens rea; ignorance doesn't fit operating drunk.",
          "rule": "Intoxicated disoriented surgeon operating = criminal medical negligence (reckless, culpable)."
        }
      },
      {
        "q": "Which of the following factors influences the extent of tissue damage caused by a bullet?",
        "options": [
          "Shape",
          "Size",
          "Velocity",
          "Weight"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q187",
          "discriminator": "",
          "trap": "Shape/size/weight matter but velocity dominates tissue cavitation.",
          "rule": "Bullet tissue damage is determined primarily by VELOCITY (kinetic energy = ½mv²)."
        }
      }
    ]
  },
  {
    "id": "surgery-20-mcqs",
    "name": "Surgery (20 MCQs)",
    "questions": [
      {
        "q": "45-year-old woman with history of breast cancer treated with chemotherapy and radiotherapy presents with fatigue and anaemia. Most likely cause?",
        "options": [
          "Anaemia of chronic disease",
          "Vitamin B12 deficiency",
          "Haemolytic anaemia",
          "Iron deficiency anaemia"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q45",
          "discriminator": "",
          "trap": "B12/iron deficiency need specific labs (MCV, ferritin, B12); hemolysis = jaundice/raised LDH — none here.",
          "rule": "Cancer + chemo/radiotherapy + fatigue/anemia = anemia of chronic disease (hepcidin-mediated iron sequestration)."
        }
      },
      {
        "q": "A 50-year-old female with a bulge on her thigh. Femoral hernia suspected. What is the location of a femoral hernia?",
        "options": [
          "Below and medial to pubic tubercle",
          "Below and lateral to pubic tubercle",
          "Medial inguinal",
          "Lateral inguinal"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q47",
          "discriminator": "",
          "trap": "Inguinal hernias lie above/medial to the inguinal ligament with a different surface landmark; below/lateral and medial/lateral inguinal are wrong anatomical positions.",
          "rule": "Femoral hernia exits BELOW and MEDIAL to the pubic tubercle."
        }
      },
      {
        "q": "A patient has severe chest trauma. In which condition is thoracotomy done?",
        "options": [
          "Flail chest",
          "Hemothorax"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q48",
          "discriminator": "",
          "trap": "Flail chest is managed with oxygen/ventilation/analgesia, not immediate thoracotomy.",
          "rule": "Thoracotomy is indicated for massive hemothorax (immediate drain >1500 mL or ongoing bleeding)."
        }
      },
      {
        "q": "A 22-year-old man presents with acute appendicitis. What is the primary cause of his pain?",
        "options": [
          "Irritation of the parietal peritoneum",
          "Inflammatory cytokine release",
          "Obstruction of the appendiceal lumen",
          "Visceral nerve irritation"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q51",
          "discriminator": "",
          "trap": "Luminal obstruction is the CAUSE of appendicitis but the pain localization is peritoneal; visceral fibers give the early periumbilical vague ache; cytokines alone don't explain the somatic localization.",
          "rule": "Appendicitis pain localizing to RIF = parietal peritoneum irritation (somatic fibers) once inflammation reaches serosa."
        }
      },
      {
        "q": "Patient had burns on the foot. Ulcers heal and recur. Best treatment of a Marjolin ulcer?",
        "options": [
          "Wide excision",
          "Antibiotics",
          "Debridement",
          "Grafting"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q52",
          "discriminator": "",
          "trap": "Antibiotics/debridement treat infection, not carcinoma; grafting alone leaves the malignancy in situ.",
          "rule": "Marjolin ulcer (burn scar malignancy) is treated by WIDE EXCISION (with adequate margin)."
        }
      },
      {
        "q": "Elderly female with a 2 cm reducible abdominal hernia. Most likely contents of the hernial sac?",
        "options": [
          "Omental fat",
          "Urinary bladder",
          "Large intestine",
          "Small intestine"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q54",
          "discriminator": "",
          "trap": "Bladder/large/small intestine herniate later or with specific features (bladder = suprapubic fullness on voiding; bowel = obstructive symptoms).",
          "rule": "2 cm reducible hernia in elderly female = omentum most likely content (earliest, most common)."
        }
      },
      {
        "q": "A 50-year-old male with cirrhosis presents with hematemesis. What surgical emergency caused by portal hypertension must be urgently addressed?",
        "options": [
          "Esophageal varices",
          "Peptic strictures",
          "Mallory-Weiss tear",
          "Gastric ulcers"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q56",
          "discriminator": "",
          "trap": "Mallory-Weiss = post-vomiting mucosal tear in alcoholics, not portal HTN; peptic strictures/ulcers don't relate to portal pressure.",
          "rule": "Cirrhosis + hematemesis = ruptured esophageal varices (portal HTN emergency) → banding/octreotide."
        }
      },
      {
        "q": "A 35-year-old woman with MEN 2A develops a thyroid lump and diarrhea. Undergoes total thyroidectomy. What type of thyroid cancer?",
        "options": [
          "Follicular carcinoma",
          "Papillary carcinoma",
          "Sarcoma",
          "Medullary carcinoma"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q60",
          "discriminator": "",
          "trap": "Papillary/follicular are not MEN2-associated (MEN2 = MTC + pheochromocytoma + hyperparathyroidism); sarcoma unrelated.",
          "rule": "MEN 2A + thyroid lump + diarrhea = medullary thyroid carcinoma (C-cell, calcitonin)."
        }
      },
      {
        "q": "25-year-old female with forceful inversion injury to right ankle, suspected fracture. X- ray done in AP and lateral views. Which additional view to show complete joint space?",
        "options": [
          "Dorsoplantar",
          "Mortise",
          "Postero-anterior",
          "Oblique"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q64",
          "discriminator": "",
          "trap": "Dorsoplantar/oblique/PA don't profile the mortise for talar displacement.",
          "rule": "Ankle inversion injury suspected fracture — add MORTISE view (true AP of ankle joint) to AP+lateral."
        }
      },
      {
        "q": "35-year-old man with burn on right hand. Burn area: tender, swollen, red and blistered. Degree of burn?",
        "options": [
          "First degree",
          "Second degree",
          "Third degree",
          "Fourth degree"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q66",
          "discriminator": "",
          "trap": "First degree = red, no blisters; third degree = white/charred, insensate; fourth = extends to bone/tendon.",
          "rule": "Tender, swollen, red, BLISTERED burn = second degree (partial thickness)."
        }
      },
      {
        "q": "60-year-old man with IHD and atherosclerosis. Day 4: severe abdominal pain, BP 90/60, soft abdomen, sluggish bowel sounds, maroon stool. Most likely diagnosis?",
        "options": [
          "Acute intestinal obstruction",
          "Acute mesenteric ischaemia",
          "Peritonitis",
          "Appendicitis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q67",
          "discriminator": "",
          "trap": "Same trap set: obstruction/peritonitis/appendicitis excluded by soft abdomen + maroon stool.",
          "rule": "Duplicate of Q67 — atherosclerotic embolus day 3–4 = mesenteric ischemia."
        }
      },
      {
        "q": "40-year-old lady with 6×7 cm breast lump in left upper quadrant, no axillary lymphadenopathy. Most likely diagnosis?",
        "options": [
          "Cystosarcoma phyllodes",
          "Duct ectasia",
          "Fibrocystic disease",
          "Paget's disease"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q70",
          "discriminator": "",
          "trap": "Duct ectasia/fibrocystic disease don't produce a 6 cm solid lump; Paget = nipple eczema/ulceration.",
          "rule": "Large (6×7 cm) breast lump, no nodes, unusual histology = cystosarcoma phyllodes (now phyllodes tumor)."
        }
      },
      {
        "q": "45-year-old male with dysphagia for liquids more than solids, chest pain, GERD. Barium: dilated oesophagus + bird-beak narrowing at lower end. Diagnosis?",
        "options": [
          "Achalasia cardia",
          "Carcinoma of oesophagus",
          "Oesophageal atresia",
          "Sliding hiatal hernia"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q74",
          "discriminator": "",
          "trap": "Carcinoma = progressive solids-first dysphagia + irregular stricture; atresia = neonates; hiatal hernia = reflux symptoms, no bird-beak.",
          "rule": "Dysphagia (liquids > solids) + bird-beak + dilated esophagus = achalasia cardia."
        }
      },
      {
        "q": "Young male with bullet injury to abdomen. Pulse 100/min, BP 130/80 mmHg. First investigation of choice?",
        "options": [
          "CT scan",
          "Diagnostic peritoneal lavage",
          "Magnetic resonance imaging",
          "Focused abdominal sonography for trauma (FAST)"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q76",
          "discriminator": "",
          "trap": "CT is second-line/stable; DPL is invasive/reserved; MRI never for acute trauma.",
          "rule": "Hemodynamically stable abdominal trauma → FAST (focused assessment with sonography) first."
        }
      },
      {
        "q": "60-year-old man with IHD and atherosclerosis. Day 4: severe abdominal pain, BP 90/60, soft abdomen, sluggish bowel sounds, maroon stool. Most likely diagnosis?",
        "options": [
          "Acute intestinal obstruction",
          "Acute mesenteric ischaemia",
          "Peritonitis",
          "Appendicitis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q79",
          "discriminator": "",
          "trap": "Same trap set: obstruction/peritonitis/appendicitis excluded by soft abdomen + maroon stool.",
          "rule": "Duplicate of Q67 — atherosclerotic embolus day 3–4 = mesenteric ischemia."
        }
      },
      {
        "q": "4-month-old baby boy with pain in upper abdomen and vomiting. Olive-shaped mass palpable in epigastrium. Most likely diagnosis?",
        "options": [
          "Duodenal atresia",
          "Volvulus neonatorum",
          "Hypertrophic pyloric stenosis",
          "Epigastric hernia"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q102",
          "discriminator": "",
          "trap": "Duodenal atresia = bilious vomiting from birth + double bubble; volvulus = bile + sudden collapse; epigastric hernia = soft, reducible, no projectile pattern.",
          "rule": "4-month-old + projectile vomiting + olive-shaped epigastric mass = hypertrophic pyloric stenosis."
        }
      },
      {
        "q": "Female patient presents with saddle nose deformity after trauma. Management?",
        "options": [
          "Augmented septoplasty",
          "Reconstructive rhinoplasty"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q126",
          "discriminator": "",
          "trap": "Augmented septoplasty addresses septal deviation, not the saddle (dorsal collapse) shape.",
          "rule": "Saddle nose deformity after trauma → reconstructive rhinoplasty."
        }
      },
      {
        "q": "A 30-year-old man with femur fracture after car accident, prolonged bed rest. Calf muscles are atrophied. Cause?",
        "options": [
          "Aplastic",
          "Metaplasia",
          "Immobilization",
          "Dystrophy"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q132",
          "discriminator": "",
          "trap": "Aplastic = organ failure to produce; metaplasia = cell-type change; dystrophy = genetic muscle disease.",
          "rule": "Calf atrophy after bed rest = disuse (immobilization) atrophy."
        }
      },
      {
        "q": "During emergency appendectomy in a 25-year-old male, which artery is most commonly ligated?",
        "options": [
          "Ileocolic artery",
          "Superior mesenteric artery",
          "Right colic artery",
          "Middle colic artery"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q137",
          "discriminator": "",
          "trap": "SMA/right colic/middle colic are large trunks not ligated in appendectomy.",
          "rule": "Appendectomy → ileocolic artery ligated (appendicular artery branch)."
        }
      },
      {
        "q": "Patient with fracture of surgical neck of humerus. Unable to abduct arm. Loss of sensation over lateral proximal upper arm. Which nerve injured?",
        "options": [
          "Radial nerve",
          "Ulnar nerve",
          "Axillary nerve",
          "Median nerve"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q140",
          "discriminator": "",
          "trap": "Radial = wrist drop + posterior forearm; ulnar = clawing; median = ape hand/thumb opposition.",
          "rule": "Surgical neck humerus fracture + can't abduct + lateral upper arm sensory loss = axillary nerve."
        }
      }
    ]
  },
  {
    "id": "paediatrics-18-mcqs",
    "name": "Paediatrics (18 MCQs)",
    "questions": [
      {
        "q": "Child with mediastinum deviated to opposite side, reduced chest movements, no vocal fremitus, resonant percussion, no breath sounds, black shadow on CXR. Best disease process?",
        "options": [
          "Consolidation",
          "Bronchospasm",
          "Atelectasis",
          "Tension pneumothorax"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q39",
          "discriminator": "",
          "trap": "Consolidation = bronchial breath sounds + dullness; atelectasis pulls trachea same side; bronchospasm = bilateral wheeze.",
          "rule": "Mediastinum deviated AWAY + no breath sounds + hyperresonant + black shadow = tension pneumothorax."
        }
      },
      {
        "q": "Old lady with post-gastrectomy history, central abdominal pain 3 days, vomiting 1 day. Distended abdomen, exaggerated bowel sounds. Likely diagnosis?",
        "options": [
          "Incisional hernia",
          "Internal hernia",
          "Intussusception",
          "Adhesion"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q57",
          "discriminator": "",
          "trap": "Incisional hernia = wall defect at scar; internal hernia = through mesenteric defect (rare, no laparotomy history given); intussusception = children, currant-jelly stool.",
          "rule": "Post-gastrectomy + central pain + vomiting + distension + exaggerated bowel sounds = adhesive obstruction (bands)."
        }
      },
      {
        "q": "Paediatric patient, large paracetamol ingestion, no signs of toxicity for 4 hours. Mother then says drug was spilled on clothes and floor. Next step?",
        "options": [
          "Reassure",
          "Watch for another 4 hours",
          "N-Acetylcysteine"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q94",
          "discriminator": "",
          "trap": "NAC is for real ingestion with toxic levels; watching longer adds nothing when no drug was ingested.",
          "rule": "Paracetamol 'overdose' actually spilled on clothes/floor, no toxicity → REASSURE."
        }
      },
      {
        "q": "Which of the following is indicative of hemolysis as a cause for neonatal hyperbilirubinemia?",
        "options": [
          "Low reticulocyte count",
          "Negative direct Coombs test",
          "Increased conjugated bilirubin",
          "Increased unconjugated bilirubin"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q95",
          "discriminator": "",
          "trap": "Reticulocytes RISE in hemolysis (not low); Coombs positive in immune hemolysis (stem asks the indicator — unconjugated hyperbilirubinemia is the answer); conjugated bilirubin ↑ = hepatocellular/cholestatic.",
          "rule": "Hemolysis → unconjugated (indirect) bilirubin rises (bilirubin not yet conjugated)."
        }
      },
      {
        "q": "8-month-old infant with holosystolic murmur at lower left sternal border, tachypnea, feeding poorly, not gaining weight. Most likely diagnosis?",
        "options": [
          "ASD",
          "VSD",
          "PDA",
          "TOF"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q97",
          "discriminator": "",
          "trap": "ASD = systolic ejection at ULSB, often asymptomatic; PDA = continuous machinery murmur; TOF = cyanosis ± systolic murmur.",
          "rule": "Holosystolic murmur at LLSB + poor feeding + failure to thrive in infant = VSD."
        }
      },
      {
        "q": "A mother brings her child who keeps staring at objects for a few seconds. Most suitable drug?",
        "options": [
          "Carbamazepine",
          "Valproic acid",
          "Phenytoin",
          "Ethosuximide"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q99",
          "discriminator": "",
          "trap": "Carbamazepine/phenytoin worsen absence; valproate is second-line/effective but ethosuximide is first-choice.",
          "rule": "Staring spells (absence seizures) → ethosuximide (drug of choice)."
        }
      },
      {
        "q": "A 3-year-old child with developmental delay, irritability, abdominal pain, constipation. History of pica. First investigation?",
        "options": [
          "Serum calcium level",
          "Serum magnesium level",
          "Serum iron level",
          "Serum lead level"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q104",
          "discriminator": "",
          "trap": "Calcium/magnesium/iron don't explain the triad; lead does (plumbism).",
          "rule": "Developmental delay + pica + abdominal pain + constipation = lead poisoning → serum lead level."
        }
      },
      {
        "q": "A 2-year-old male child with repeated diarrhoea, failure to thrive, malnourished, protuberant abdomen. Weaning started at one year. Which test confirms diagnosis?",
        "options": [
          "Tissue transglutaminase antibodies",
          "Anti-endomysial antibodies",
          "Anti-gliadin antibodies",
          "Duodenal biopsy"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q105",
          "discriminator": "",
          "trap": "Same trap set: serology screens, biopsy confirms.",
          "rule": "Duplicate of Q105 — celiac confirmed by duodenal biopsy."
        }
      },
      {
        "q": "4-year-old child in ER: high fever, severe sore throat, difficulty swallowing, drooling, muffled hot-potato voice, inspiratory stridor, tripod position. Suspect acute epiglottitis. Most important immediate step?",
        "options": [
          "Administer IV antibiotics",
          "Obtain a throat culture",
          "Perform a chest X-ray",
          "Secure airway"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q106",
          "discriminator": "",
          "trap": "Antibiotics/culture/CXR come after airway control — this is an airway emergency.",
          "rule": "Epiglottitis (drooling, stridor, tripod) → secure airway FIRST."
        }
      },
      {
        "q": "Most common intra-abdominal solid organ tumour in a child?",
        "options": [
          "Neuroblastoma",
          "Rhabdomyosarcoma",
          "Wilms' tumour",
          "Hypernephroma"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q107",
          "discriminator": "",
          "trap": "Neuroblastoma is the most common abdominal tumor under 1 year but Wilms' is the classic solid-organ renal tumor overall; rhabdomyosarcoma = soft tissue; hypernephroma = adults.",
          "rule": "Most common intra-abdominal solid organ tumor in children = Wilms' tumor (nephroblastoma)."
        }
      },
      {
        "q": "Newborn baby with VSD, overriding aorta, pulmonary stenosis, right ventricular hypertrophy. Which birth defect is consistent?",
        "options": [
          "Atrial septal defect",
          "Di-George syndrome",
          "Down's syndrome",
          "Tetralogy of Fallot"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q110",
          "discriminator": "",
          "trap": "ASD lacks the four features; DiGeorge = conotruncal defects but not the tetrad name; Down = atrioventricular septal defect pattern.",
          "rule": "VSD + overriding aorta + PS + RVH = tetralogy of Fallot."
        }
      },
      {
        "q": "A 2-year-old child is brought to the well-child clinic. The mother asks how many teeth her child should have at this age.",
        "options": [
          "20",
          "12",
          "36",
          "8"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q111",
          "discriminator": "",
          "trap": "12 = ~1 year; 36/8 are wrong counts for primary dentition.",
          "rule": "2-year-old → 20 deciduous teeth (all erupted by ~2.5 years)."
        }
      },
      {
        "q": "A 2-year-old male child with repeated diarrhoea, failure to thrive, malnourished, protuberant abdomen, weaning started at one year. Which test confirms diagnosis?",
        "options": [
          "Tissue transglutaminase antibodies",
          "Anti-endomysial antibodies",
          "Anti-gliadin antibodies",
          "Duodenal biopsy"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q113",
          "discriminator": "",
          "trap": "Same trap set: serology screens, biopsy confirms.",
          "rule": "Duplicate of Q105 — celiac confirmed by duodenal biopsy."
        }
      },
      {
        "q": "A 3-week-old newborn with persistent tearing, mucopurulent discharge on eyelashes, and reflux of tears. Most appropriate initial management?",
        "options": [
          "Lacrimal duct massage first",
          "Oral antibiotics",
          "Topical antibiotic drops",
          "Immediate surgical probing"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q118",
          "discriminator": "",
          "trap": "Surgery (probing) is later if massage fails by ~1 year; drops/antibiotics don't fix the obstruction.",
          "rule": "Newborn tearing + mucopurulent discharge + reflux = nasolacrimal duct obstruction → massage first."
        }
      },
      {
        "q": "A 7-year-old child with fever, sore throat, neck stiffness, pharyngeal abscess, and cervical lymphadenopathy. Most likely location of the abscess?",
        "options": [
          "Anterior retropharyngeal space",
          "Submandibular space",
          "Parapharyngeal space",
          "Posterior retropharyngeal space"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q123",
          "discriminator": "",
          "trap": "Anterior retropharyngeal/submandibular/parapharyngeal localizations don't match the midline retropharyngeal presentation.",
          "rule": "Pharyngeal abscess with neck stiffness + lymphadenopathy in child = posterior retropharyngeal space abscess."
        }
      },
      {
        "q": "A 2-year-old child: house officer injected in the inferior gluteal region. Which nerve is most likely to be damaged?",
        "options": [
          "Obturator nerve",
          "Femoral nerve",
          "Inferior gluteal nerve",
          "Sciatic nerve"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q136",
          "discriminator": "",
          "trap": "Obturator/femoral/inferior gluteal nerves are not in the needle path of a low gluteal injection.",
          "rule": "IM gluteal injection injury = sciatic nerve (inferior gluteal region)."
        }
      },
      {
        "q": "Which of the following acute hepatitis is most common in children?",
        "options": [
          "Hepatitis C",
          "Hepatitis B",
          "Hepatitis D",
          "Hepatitis A"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q180",
          "discriminator": "",
          "trap": "B/C/D are parenteral; A is the childhood epidemic form.",
          "rule": "Most common acute hepatitis in children = Hepatitis A (fecal-oral)."
        }
      },
      {
        "q": "Child minor consent is taken by?",
        "options": [
          "Friend",
          "Family",
          "Parents",
          "Siblings"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q182",
          "discriminator": "",
          "trap": "Friend/siblings/family (unspecified) lack legal authority.",
          "rule": "Minor consent = PARENTS (legal guardians)."
        }
      }
    ]
  },
  {
    "id": "obstetrics-gynaecology-16-mcqs",
    "name": "Obstetrics & Gynaecology (16 MCQs)",
    "questions": [
      {
        "q": "A rhesus-negative primigravida has delivered a baby 2 hours ago. Husband and baby are rhesus-positive. When should she ideally receive anti-D gamma globulin?",
        "options": [
          "Within 24 hours",
          "Within 48 hours",
          "Within 72 hours",
          "Within 96 hours"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q80",
          "discriminator": "",
          "trap": "24/48 h are stricter but 72 h is the recognized window; 96 h exceeds the protective limit.",
          "rule": "Anti-D should be given WITHIN 72 HOURS of delivery of Rh+ baby to Rh− mother."
        }
      },
      {
        "q": "A 26-year-old primigravida with normal BMI at booking visit. Appropriate total weight gain throughout pregnancy?",
        "options": [
          "5–9 kg",
          "7–11 kg",
          "11–16 kg",
          "16–20 kg"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q81",
          "discriminator": "",
          "trap": "5–9 kg = obese target; 7–11 = overweight; 16–20 = underweight.",
          "rule": "Normal BMI pregnancy → total weight gain 11–16 kg."
        }
      },
      {
        "q": "A 2-day-old newborn girl with a bulging mass protruding from the vaginal introitus. Approximate incidence of congenital uterine prolapse in female newborns?",
        "options": [
          "~1%",
          "~0.1%",
          "~10%",
          "~5%"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q82",
          "discriminator": "",
          "trap": "The 1–10% figures confuse with incidental hymenal tags/other neonatal findings.",
          "rule": "Congenital uterine prolapse in female newborns ~1 in 1000 (~0.1%)."
        }
      },
      {
        "q": "A 28-year-old primigravida at 15 weeks, asking about anomaly scan. Most appropriate gestational age?",
        "options": [
          "22–24 weeks",
          "16–17 weeks",
          "18–22 weeks",
          "24–28 weeks"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q83",
          "discriminator": "",
          "trap": "16–17 weeks too early for full anatomy; 22–28 later but the standard window is 18–22.",
          "rule": "Anomaly scan optimal at 18–22 weeks (dating/anatomy window)."
        }
      },
      {
        "q": "Most important risk factor for placental abruption?",
        "options": [
          "Short umbilical cord",
          "Hypertension",
          "Fibroid"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q84",
          "discriminator": "",
          "trap": "Short cord/fibroids are associations, not the leading risk factor.",
          "rule": "Most important risk factor for placental abruption = hypertension (esp. preeclampsia)."
        }
      },
      {
        "q": "A young female with bilateral ovarian mass on histopathology; mass consists of hair, teeth, epithelial cells, cartilage and gut cells. Diagnosis?",
        "options": [
          "Sex cord tumour",
          "Cystic teratoma",
          "Endodermal sinus tumour",
          "Choriocarcinoma"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q85",
          "discriminator": "",
          "trap": "Sex cord tumors = functional/stromal; endodermal sinus = AFP+ yolk sac; choriocarcinoma = hCG+ trophoblast.",
          "rule": "Ovarian mass with hair, teeth, epithelial/cartilage/gut cells = mature cystic teratoma (dermoid)."
        }
      },
      {
        "q": "Blood glucose targets in pregnancy for diabetic females:",
        "options": [
          ">44 mmol/L",
          "Fasting <90 mg/dL"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q86",
          "discriminator": "",
          "trap": "The >44 mmol/L option is absurd (would be >792 mg/dL) — pure unit/distractor trap.",
          "rule": "Diabetic pregnancy fasting target <90 mg/dL."
        }
      },
      {
        "q": "38-year-old nulliparous lady with menorrhagia, severe dysmenorrhoea, dyspareunia. On P/V: uterus 8 weeks, firm and uniformly enlarged. Most likely diagnosis?",
        "options": [
          "Endometriosis",
          "Dysfunctional uterine bleeding",
          "Adenomyosis",
          "Fibroids"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q87",
          "discriminator": "",
          "trap": "Endometriosis = pain without uniform uterine enlargement; DUB = no structural change; fibroids = irregular enlargement ± mass effect.",
          "rule": "Menorrhagia + severe dysmenorrhea + dyspareunia + uniformly enlarged boggy uterus = adenomyosis."
        }
      },
      {
        "q": "28-year-old pregnant woman, 8th month, BP 150/90 mmHg. Which category A drug is safe to treat her blood pressure?",
        "options": [
          "Amlodipine",
          "Captopril",
          "Enalapril",
          "Labetalol"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q88",
          "discriminator": "",
          "trap": "ACE inhibitors (captopril/enalapril) are teratogenic (Category D/X); amlodipine = Category C.",
          "rule": "Category A antihypertensive safe in pregnancy = labetalol (beta-blocker)."
        }
      },
      {
        "q": "25-year-old woman in first pregnancy at 22 weeks. Urine glucose positive, family history of DM. Gold standard test for diabetes?",
        "options": [
          "OGTT",
          "Blood sugar random",
          "Random urine glucose test"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q89",
          "discriminator": "",
          "trap": "Random glucose/urine glucose are screening tools, not diagnostic.",
          "rule": "Gold standard for GDM diagnosis = OGTT (75 g, 2 h)."
        }
      },
      {
        "q": "25-year-old woman with vaginal bleeding and positive pregnancy test. TVS: absent cardiac activity. Closed cervical os, dark brown vaginal bleeding. Type of abortion?",
        "options": [
          "Missed abortion",
          "Threatened abortion",
          "Incomplete abortion",
          "None of above"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q90",
          "discriminator": "",
          "trap": "Threatened = live pregnancy with bleeding (cardiac activity present); incomplete = products passing through open os.",
          "rule": "Missed period + bleeding + positive HCG + CLOSED os + absent cardiac activity = missed abortion."
        }
      },
      {
        "q": "Safest treatment of hyperthyroidism in pregnant women is?",
        "options": [
          "Radioactive iodine",
          "Methimazole",
          "Carbimazole",
          "Propylthiouracil"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q91",
          "discriminator": "",
          "trap": "Radioactive iodine is contraindicated; methimazole/carbimazole are second-line in first trimester (embryopathy risk).",
          "rule": "Hyperthyroidism in pregnancy → propylthiouracil (PTU) preferred (especially first trimester)."
        }
      },
      {
        "q": "1.2 kg baby, breathing difficulty and grunting at 28 weeks gestation. CXR: ground- glass appearance. Specific treatment?",
        "options": [
          "Antibiotics",
          "Chest intubation",
          "Intravenous immunoglobulin",
          "Surfactant"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q108",
          "discriminator": "",
          "trap": "Antibiotics treat sepsis; intubation may be needed but surfactant targets the surfactant deficiency directly; IVIG is for hemolysis/immune.",
          "rule": "28-week premature + grunting + ground-glass CXR = neonatal RDS → surfactant."
        }
      },
      {
        "q": "Left testicular and ovarian veins drain into?",
        "options": [
          "Inferior mesenteric vein",
          "Inferior vena cava",
          "Left renal vein",
          "Common iliac vein"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q144",
          "discriminator": "",
          "trap": "Right gonadal vein drains into IVC; the left-side asymmetry is the classic distinction.",
          "rule": "Left gonadal (testicular/ovarian) vein drains into LEFT RENAL vein."
        }
      },
      {
        "q": "A pregnant female infected with Hepatitis B virus wants her child free from Hepatitis B. What instructions after giving immunoglobulins to avoid transmission?",
        "options": [
          "Vertical delivery",
          "First dose of Hepatitis B vaccine within 12–24 hours of birth"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q175",
          "discriminator": "",
          "trap": "Vertical delivery is not the recommendation; vaccine timing is the protective step.",
          "rule": "HBV-positive mother → give Hep B vaccine within 12–24 hours of birth (post-immunoglobulin)."
        }
      },
      {
        "q": "Baby born to HBsAg positive, HBeAg positive mother. Most appropriate strategy to reduce vertical transmission?",
        "options": [
          "Newborn: Hep B vaccine + Hep B immunoglobulin",
          "Newborn: Hep B vaccine only",
          "Newborn: Hep B immunoglobulin only",
          "Mother: IV zidovudine during labour"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q179",
          "discriminator": "",
          "trap": "Either alone is insufficient; maternal zidovudine is for HIV.",
          "rule": "HBsAg/HBeAg+ mother → newborn gets vaccine + HBIG (passive-active immunization)."
        }
      }
    ]
  },
  {
    "id": "pharmacology-10-mcqs",
    "name": "Pharmacology (10 MCQs)",
    "questions": [
      {
        "q": "44-year-old man with duodenal ulcer. CLO test positive for H. pylori. Most appropriate management to eradicate H. pylori?",
        "options": [
          "Lansoprazole + clindamycin + metronidazole",
          "Lansoprazole + amoxicillin + clindamycin",
          "Lansoprazole + amoxicillin + clarithromycin",
          "Omeprazole + amoxicillin + clindamycin"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q69",
          "discriminator": "",
          "trap": "Clindamycin is not a first-line H. pylori agent; replacing amoxicillin or clarithromycin breaks the standard regimen.",
          "rule": "First-line H. pylori eradication = PPI + amoxicillin + clarithromycin (triple therapy)."
        }
      },
      {
        "q": "Patient is on warfarin and has a history of recurrent nosebleeds. What is the best antidote for warfarin?",
        "options": [
          "Protamine sulfate",
          "Fresh frozen plasma",
          "Vitamin K",
          "IV fluids"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q156",
          "discriminator": "",
          "trap": "Protamine reverses heparin; FFP is for bleeding on warfarin needing immediate reversal but vitamin K is the antidote for non-emergent; IV fluids irrelevant.",
          "rule": "Warfarin nosebleeds → vitamin K (specific antidote)."
        }
      },
      {
        "q": "The most common side effect of insulin?",
        "options": [
          "Weight loss",
          "GI upset",
          "Metallic taste",
          "Hypoglycemia"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q157",
          "discriminator": "",
          "trap": "Weight loss/GI upset/metallic taste are not insulin effects (metformin/GI, etc.).",
          "rule": "Most common insulin side effect = hypoglycemia."
        }
      },
      {
        "q": "50-year-old obese female, T2DM, weight 95 kg, RBG 170 mg/dL. Most appropriate initial drug?",
        "options": [
          "Glimepiride",
          "Metformin",
          "Sitagliptin",
          "Insulin NPH"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q158",
          "discriminator": "",
          "trap": "Glimepiride/sitagliptin/insulin are add-ons or alternatives; metformin is first-line per guidelines.",
          "rule": "Obese T2DM, RBG 170 → METFORMIN first-line."
        }
      },
      {
        "q": "Middle-aged male, intentional diazepam overdose: drowsy, ataxic, slurred speech, RR slightly reduced, GCS 14. Which antidote?",
        "options": [
          "Naloxone",
          "Flumazenil",
          "Activated charcoal",
          "Vitamin K"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q159",
          "discriminator": "",
          "trap": "Naloxone = opioids; activated charcoal if early ingestion; vitamin K = warfarin.",
          "rule": "Diazepam overdose → flumazenil (benzodiazepine antagonist)."
        }
      },
      {
        "q": "A 20-year-old boy with opioid overdose: unconscious, RR 8/min, pinpoint pupils, SpO2 88%. Most appropriate initial treatment?",
        "options": [
          "Flumazenil",
          "Naloxone",
          "Atropine",
          "Activated charcoal"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q160",
          "discriminator": "",
          "trap": "Flumazenil = benzo; atropine = cholinergic; charcoal not the initial resuscitation.",
          "rule": "Opioid overdose (pinpoint pupils, RR 8) → naloxone first."
        }
      },
      {
        "q": "A 24-year-old female presented with hirsutism, facial hair on face and lips, along with gingival hyperplasia. Which drug is she most likely taking?",
        "options": [
          "Phenytoin",
          "Valproic acid",
          "Carbamazepine",
          "Ethosuximide"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q161",
          "discriminator": "",
          "trap": "Valproate = tremor/weight; carbamazepine = hyponatremia; ethosuximide = GI.",
          "rule": "Hirsutism + gingival hyperplasia = phenytoin (classic dual side effect)."
        }
      },
      {
        "q": "Antiprostaglandins (aspirin and NSAIDs) act by inhibiting which of the following?",
        "options": [
          "Arachidonic acid",
          "Cyclooxygenase",
          "Prostaglandin",
          "Lipoxygenase"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q162",
          "discriminator": "",
          "trap": "Arachidonic acid is the substrate, not the target; prostaglandin is the product; lipoxygenase = leukotrienes (unaffected by classic NSAIDs).",
          "rule": "Aspirin/NSAIDs inhibit CYCLOOXYGENASE (COX-1/COX-2)."
        }
      },
      {
        "q": "Which drug should be given to a patient on treatment for hyperthyroidism presenting with tachycardia, SOB and chest pain (thyroid storm)?",
        "options": [
          "Triiodothyronine",
          "Betamethasone",
          "Propranolol",
          "Radioactive iodine"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q163",
          "discriminator": "",
          "trap": "Triiodothyronine would worsen; betamethasone is adjunct (T4→T3) but not primary for tachycardia; RAI is contraindicated in storm.",
          "rule": "Thyroid storm with tachycardia/chest pain → propranolol (beta-blocker, controls adrenergic surge + T4→T3 conversion)."
        }
      },
      {
        "q": "Preferred corticosteroid for asthma management:",
        "options": [
          "Prednisolone (oral)",
          "Fluticasone / Budesonide (inhaled)"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q165",
          "discriminator": "",
          "trap": "Oral prednisolone is for acute exacerbations, not chronic maintenance preference.",
          "rule": "Preferred asthma corticosteroid = inhaled (fluticasone/budesonide) — topical, fewer systemic effects."
        }
      }
    ]
  },
  {
    "id": "ent-8-mcqs",
    "name": "ENT (8 MCQs)",
    "questions": [
      {
        "q": "A singer is scheduled for thyroid surgery. Which key risk should be included in the written consent due to its potential impact on career?",
        "options": [
          "Hoarseness of voice",
          "Infection",
          "Bleeding",
          "Hypocalcemia"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q50",
          "discriminator": "",
          "trap": "Infection/bleeding are standard risks in any surgery; hypocalcemia = parathyroid injury — important, but voice is the career question.",
          "rule": "Singer + thyroid surgery → recurrent laryngeal nerve injury = hoarseness (career-critical consent point)."
        }
      },
      {
        "q": "A 4-year-old boy with 1-day fever, severe sore throat, drooling, difficulty swallowing. Appears anxious, sitting in tripod position. Most likely diagnosis?",
        "options": [
          "Tonsillitis",
          "Quinsy",
          "Epiglottitis",
          "Laryngitis"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q100",
          "discriminator": "",
          "trap": "Tonsillitis = exudative tonsils, no tripod; quinsy = unilateral bulge/trismus; laryngitis = hoarse, milder.",
          "rule": "High fever + drooling + tripod + 1-day onset = acute epiglottitis (Hib) — airway emergency."
        }
      },
      {
        "q": "Patient with regular episodes of SNHL, nystagmus, ataxia, vertigo and tinnitus lasting >30 min. Dix-Hallpike negative. Neurological examination normal. Most likely diagnosis?",
        "options": [
          "Meniere's disease",
          "Acoustic neuroma",
          "Otosclerosis",
          "Benign positional vertigo"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q120",
          "discriminator": "",
          "trap": "Acoustic neuroma = progressive SNHL + tinnitus, no episodic vertigo; otosclerosis = conductive loss; BPPV = brief positional vertigo, Dix-Hallpike +.",
          "rule": "Episodic SNHL + tinnitus + vertigo >30 min + normal neuro = Meniere disease."
        }
      },
      {
        "q": "A male patient reports ear pain and sensation of fullness after airplane travel. Otoscopy: retracted and congested tympanic membrane. Most likely diagnosis?",
        "options": [
          "Otitic barotrauma",
          "Cholesteatoma",
          "Tympanic membrane perforation",
          "Acute otitis media"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q121",
          "discriminator": "",
          "trap": "Cholesteatoma = chronic discharge + cholesteatoma debris; perforation = hearing loss ± discharge; AOM = infection signs (fever, bulging red TM).",
          "rule": "Ear fullness + retracted congested TM after flight = otitic barotrauma."
        }
      },
      {
        "q": "A young boy in emergency with persistent foul-smelling, blood-stained discharge from the right nostril. Most probable diagnosis?",
        "options": [
          "Acute purulent rhinitis",
          "Acute rhinosinusitis",
          "Antrochoanal polyp",
          "Foreign body (right nostril)"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q122",
          "discriminator": "",
          "trap": "Rhinitis/sinusitis = bilateral or diffuse, no FB; antrochoanal polyp = unilateral obstruction without foul discharge typically.",
          "rule": "Unilateral foul bloody nasal discharge in child = foreign body."
        }
      },
      {
        "q": "A young boy in ENT OPD with foul-smelling discharge and pain from both nostrils for 6 weeks. Most probable diagnosis?",
        "options": [
          "Acute purulent rhinitis",
          "Chronic rhinosinusitis",
          "Antrochoanal polyp",
          "Foreign body (right nostril)"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q124",
          "discriminator": "",
          "trap": "Acute rhinitis = <2 weeks; antrochoanal polyp = unilateral obstruction; FB = unilateral.",
          "rule": "6-week bilateral foul discharge = chronic rhinosinusitis."
        }
      },
      {
        "q": "A child complains of right ear pain and tenderness on pulling ear with no fever. Examination shows inflamed, oedematous right ear canal with yellow discharge. Diagnosis?",
        "options": [
          "Otitis media",
          "Otitis externa",
          "Cholesteatoma",
          "Auricular abscess"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q125",
          "discriminator": "",
          "trap": "Otitis media = deep ear pain + red bulging TM, no canal tenderness; cholesteatoma = chronic; abscess = localized swelling.",
          "rule": "Ear pain + tragus tenderness + inflamed canal, no fever = otitis externa."
        }
      },
      {
        "q": "A 4-year-old girl with painful right ear, irritable, crying, coughing, temperature 38.8°C. Otoscopy: red tympanic membrane, no light reflex. Most likely diagnosis?",
        "options": [
          "Acute otitis media",
          "Herpetic infection of the ear",
          "Furuncle",
          "Perforation of the eardrum"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q128",
          "discriminator": "",
          "trap": "Herpetic = vesicles; furuncle = canal boil; perforation = visible TM defect + discharge.",
          "rule": "Fever + irritability + red TM without light reflex = acute otitis media."
        }
      }
    ]
  },
  {
    "id": "biochemistry-5-mcqs",
    "name": "Biochemistry (5 MCQs)",
    "questions": [
      {
        "q": "A 55-year-old male with chronic liver disease presents for routine care. Which supplement is most appropriate?",
        "options": [
          "Vitamin K",
          "Folic acid",
          "Vitamin B12",
          "Vitamin C"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q19",
          "discriminator": "",
          "trap": "Folic acid/B12 deficiency is not the primary clotting issue in liver disease; vitamin C isn't fat-soluble-dependent.",
          "rule": "Chronic liver disease → impaired bile salt-dependent fat absorption → vitamin K deficiency → give vitamin K."
        }
      },
      {
        "q": "Secondary hyperparathyroidism due to Vitamin D deficiency. Which of the following is expected?",
        "options": [
          "Hyponatraemia",
          "Hypercalcaemia",
          "Hyperphosphataemia",
          "Hypophosphataemia"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q26",
          "discriminator": "",
          "trap": "Not hypercalcemia — total calcium falls in vit D deficiency; phosphate is low, not high; sodium irrelevant.",
          "rule": "Secondary hyperparathyroidism from vitamin D deficiency → LOW phosphate (PTH phosphaturia) despite low calcium."
        }
      },
      {
        "q": "Female with primary amenorrhoea, HTN, webbed neck, low posterior hairline, streak ovaries on USG, small breasts, short stature. Diagnosis?",
        "options": [
          "Down syndrome",
          "Klinefelter syndrome XXY",
          "Turner syndrome 45X0",
          "Patau syndrome"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q92",
          "discriminator": "",
          "trap": "Down = trisomy 21, different phenotype; Klinefelter = male 47,XXY; Patau = trisomy 13 with severe anomalies.",
          "rule": "Primary amenorrhea + webbed neck + short stature + streak ovaries + HTN = Turner syndrome (45,X0)."
        }
      },
      {
        "q": "9-month-old boy, fed on goat's milk since birth. Hb 6 g/dL, MCV 106 fL, MCHC 39. Most likely dietary cause?",
        "options": [
          "Iron",
          "Folic acid",
          "Vitamin B12",
          "Vitamin C"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q101",
          "discriminator": "",
          "trap": "Goat milk is also low in B12 but the classic infantile goat-milk anemia is folate; iron deficiency would be microcytic; vitamin C doesn't cause macrocytosis.",
          "rule": "Goat's milk (low folate) + macrocytic anemia (MCV 106) = folate deficiency."
        }
      },
      {
        "q": "Which amino acids are associated with Maple syrup urine disease?",
        "options": [
          "Phenylalanine",
          "Methionine",
          "Valine",
          "All of the above"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q170",
          "discriminator": "",
          "trap": "The recalled key 'all of the above' is WRONG by current biology: phenylalanine/methionine are aromatic/sulfur amino acids, not branched-chain. Valine stands.",
          "rule": "MSUD = BRANCHED-CHAIN amino acids (leucine, isoleucine, VALINE)."
        }
      }
    ]
  },
  {
    "id": "ophthalmology-5-mcqs",
    "name": "Ophthalmology (5 MCQs)",
    "questions": [
      {
        "q": "A 23-year-old female with back pain and morning stiffness, eye issues (iritis), symptoms improve with activity, limited lumbar flexion, diarrhoea, family history. Most probable diagnosis?",
        "options": [
          "Paget's disease",
          "PID",
          "Myofascial pain",
          "Ankylosing spondylitis"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q44",
          "discriminator": "",
          "trap": "Paget = older, enlarged bones, high ALP; PID = pelvic pain/discharge; myofascial = focal trigger points, no iritis.",
          "rule": "Back pain + morning stiffness improving with activity + iritis + limited lumbar flexion = ankylosing spondylitis."
        }
      },
      {
        "q": "A 10-year-old boy with severe bilateral eye itching, redness, watery discharge worsening in summer. Cobblestone papillae on upper tarsal conjunctiva, punctate epithelial erosions. Pain on vertical eye movements. Cause?",
        "options": [
          "Bacterial keratitis",
          "Bacterial conjunctivitis",
          "Viral conjunctivitis",
          "Vernal keratoconjunctivitis (Spring catarrh)"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q114",
          "discriminator": "",
          "trap": "Bacterial keratitis = corneal ulcer/pain/photophobia; bacterial/viral conjunctivitis = acute discharge/redness without cobblestones.",
          "rule": "Bilateral itching + cobblestone papillae + summer worsening = vernal keratoconjunctivitis."
        }
      },
      {
        "q": "Female presents to ER with severe ocular pain, redness, and hypopyon one day post-cataract surgery. Lens is opaque.",
        "options": [
          "Reaction to the lens",
          "Endophthalmitis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q115",
          "discriminator": "",
          "trap": "Reaction to lens = mild inflammation, no hypopyon/severe pain; infection is the surgical emergency.",
          "rule": "Hypopyon + severe pain 1 day post-cataract = endophthalmitis (emergency)."
        }
      },
      {
        "q": "Diabetic patient presenting with retinal detachment. Management?",
        "options": [
          "Photocoagulation",
          "Vitrectomy",
          "Anti-VEGF"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q117",
          "discriminator": "",
          "trap": "Photocoagulation treats proliferative retinopathy BEFORE detachment; anti-VEGF for macular edema, not established detachment.",
          "rule": "Diabetic retinal detachment = VITRECTOMY (tractional detachment from PDR)."
        }
      },
      {
        "q": "A young patient with advanced keratoconus has difficulty during reading. Which refractive error is expected at this stage?",
        "options": [
          "Myopia",
          "Hypermetropia",
          "Presbyopia",
          "Astigmatism"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q119",
          "discriminator": "",
          "trap": "Simple myopia/hypermetropia/presbyopia don't capture the irregular astigmatism of keratoconus.",
          "rule": "Advanced keratoconus = irregular myopic ASTIGMATISM (irregular corneal curvature)."
        }
      }
    ]
  },
  {
    "id": "psychiatry-2-mcqs",
    "name": "Psychiatry (2 MCQs)",
    "questions": [
      {
        "q": "A 43-year-old woman repeatedly washing hands, very anxious if stopped, admits she cannot control her actions. Diagnosis?",
        "options": [
          "Schizophrenia",
          "Obsessive compulsive disorder",
          "Generalised anxiety disorder",
          "Panic disorder"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q13",
          "discriminator": "",
          "trap": "Schizophrenia = delusions/hallucinations/thought disorder; GAD = free-floating worry without rituals; panic = discrete autonomic surges.",
          "rule": "Repetitive hand-washing + anxiety if stopped + ego-dystonic (can't control) = OCD."
        }
      },
      {
        "q": "Which of the following is a potential complication of severe hyperkalaemia?",
        "options": [
          "Cardiac arrest",
          "Metabolic alkalosis",
          "Peripheral oedema",
          "Respiratory depression"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q34",
          "discriminator": "",
          "trap": "Metabolic alkalosis is tied to hypokalemia, not hyper; edema is fluid overload, not K+; respiratory depression isn't the cardiac K+ effect.",
          "rule": "Hyperkalemia complication: cardiac arrest (arrhythmia) — the lethal endpoint."
        }
      }
    ]
  },
  {
    "id": "forensic-medicine-3-mcqs",
    "name": "Forensic Medicine (3 MCQs)",
    "questions": [
      {
        "q": "A 70-year-old male brought to the morgue. Which organ undergoes putrefaction last?",
        "options": [
          "Prostate",
          "Kidneys",
          "Liver",
          "Ovaries"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q184",
          "discriminator": "",
          "trap": "Kidneys/liver (vascular, organ-rich) putrefy early; ovaries early too — the fibrous prostate resists.",
          "rule": "Putrefaction order: prostate (fibrous, little fluid) putrefies LAST."
        }
      },
      {
        "q": "Which of the following is the most likely complication of kerosene oil ingestion?",
        "options": [
          "Bronchial pneumonia",
          "Lobar pneumonia",
          "Kidney injury",
          "Pulmonary tuberculosis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q185",
          "discriminator": "",
          "trap": "Lobar pneumonia = bacterial classic pattern; kidney injury/TB are not the kerosene complication.",
          "rule": "Kerosene ingestion → aspiration → bronchial pneumonia (chemical pneumonitis)."
        }
      },
      {
        "q": "Dead body of a young male recovered from city outskirts in July. Pupils dilated, body cold. Post-mortem staining fixed. Rigor mortis in face, trunk and upper extremities only. Hours since death?",
        "options": [
          "1–3",
          "8–10",
          "16–18",
          "20–24"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q186",
          "discriminator": "",
          "trap": "1–3 h = onset (face only); 8–10 = early; 20–24 = resolution begins.",
          "rule": "Rigor mortis in face/trunk + fixed post-mortem staining → ~16–18 hours since death (summer accelerates, ~12h, but exam key 16–18)."
        }
      }
    ]
  },
  {
    "id": "anatomy-2-mcqs",
    "name": "Anatomy (2 MCQs)",
    "questions": [
      {
        "q": "A 50-year-old man with sudden severe generalised abdominal pain, rigid abdomen, lies motionless. Free air under diaphragm on X-ray. Most likely diagnosis?",
        "options": [
          "Ischaemic colon",
          "Pancreatic necrosis",
          "Pulmonary embolism",
          "Perforated peptic ulcer"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q61",
          "discriminator": "",
          "trap": "Ischemic colon = rapid bloody diarrhea/pain, no free air early; pancreatic necrosis = epigastric, later peritonitis; PE = chest symptoms.",
          "rule": "Rigid abdomen + free air under diaphragm = perforated peptic ulcer."
        }
      },
      {
        "q": "A patient with inward deviation of the eye and diplopia. Which cranial nerve is damaged?",
        "options": [
          "CN III",
          "CN VI",
          "CN VII",
          "CN IX"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q116",
          "discriminator": "",
          "trap": "CN III palsy = down-and-out + ptosis + blown pupil; CN VII = facial muscles; CN IX = gag/swallow.",
          "rule": "Inward deviation + diplopia = medial deviation from lateral rectus palsy → CN VI (abducens)."
        }
      }
    ]
  },
  {
    "id": "physiology-2-mcqs",
    "name": "Physiology (2 MCQs)",
    "questions": [
      {
        "q": "Which of the following types of polyp is most likely to harbour malignancy?",
        "options": [
          "Hamartomatous",
          "Inflammatory",
          "Tubular adenomatous",
          "Villous adenomatous"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q135",
          "discriminator": "",
          "trap": "Tubular adenoma = lower risk; hamartomatous/inflammatory = benign (Peutz-Jeghers, juvenile).",
          "rule": "Villous adenoma has the highest malignant potential among polyps."
        }
      },
      {
        "q": "Which of the following is an example of positive feedback mechanism?",
        "options": [
          "Opening up of sodium channels during AP",
          "Opening up of calcium channels during AP",
          "Closure of sodium channels during AP",
          "Opening up of potassium channels during AP"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q149",
          "discriminator": "",
          "trap": "Calcium channel opening is graded (not regenerative to the same degree); K+ opening/Na+ closure = repolarization (negative feedback).",
          "rule": "Positive feedback = explosive sodium channel opening during AP upstroke."
        }
      }
    ]
  },
  {
    "id": "pathology-1-mcqs",
    "name": "Pathology (1 MCQs)",
    "questions": [
      {
        "q": "The most reliable urine specimen is collected by which method?",
        "options": [
          "Early morning urine",
          "Mid-stream voiding",
          "End-stream urine",
          "Urethral catheterization"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q5",
          "discriminator": "",
          "trap": "Mid-stream voiding is standard in ambulant patients but can be contaminated; early-morning/end-stream samples don't bypass urethral contamination.",
          "rule": "Urethral catheterization avoids perineal/vaginal contamination — the gold standard for reliable sterile urine."
        }
      }
    ]
  },
  {
    "id": "recall-defects",
    "name": "Recall Defects",
    "questions": [
      {
        "q": "A 23-year-old female with discoid rash, painful joints, photosensitivity, oral ulcers. Most likely diagnosis?",
        "options": [
          "Goodpasture's syndrome",
          "Behcet's disease",
          "Psoriasis",
          "Rheumatoid arthritis",
          "Systemic lupus erythematosus"
        ],
        "answer": 4,
        "layers": {
          "concept": "Q22",
          "discriminator": "",
          "trap": null,
          "rule": "Recalled key says E, but the E-option text was lost in recall. Clinical read: classic SLE (discoid rash + photosensitivity + oral ulcers + arthralgia = 4 ACR criteria) — E almost certainly carried 'SLE'. Verify against source."
        }
      },
      {
        "q": "30-year-old man returned from Indonesia 6 days ago. Fever, joint and muscle ache, headache behind the eye for 2 days. Most probable diagnosis?",
        "options": [
          "Malaria",
          "Chicken pox",
          "TB",
          "Lyme's disease",
          "Dengue fever"
        ],
        "answer": 4,
        "layers": {
          "concept": "Q32",
          "discriminator": "",
          "trap": null,
          "rule": "Recalled key says E, option text lost. Clinical read: classic dengue (Indonesia return 6 days, retro-orbital headache, myalgia, arthralgia, fever) — E likely 'Dengue fever'. Verify against source."
        }
      },
      {
        "q": "15-year-old brought by parents. He shouts in class saying teacher will kill him, and repeats at home that teacher is trying to attack him. What do you suspect?",
        "options": [
          "Delirium",
          "Mood disorder",
          "Depression",
          "Obsessive compulsive disorder",
          "Schizophrenia"
        ],
        "answer": 4,
        "layers": {
          "concept": "Q35",
          "discriminator": "",
          "trap": null,
          "rule": "Recalled key says E, option text lost. Clinical read: vocal/verbal symptoms in adolescent — possibly echolalia/psychosis spectrum; E uncertain without text. Verify against source."
        }
      }
    ]
  }
];
