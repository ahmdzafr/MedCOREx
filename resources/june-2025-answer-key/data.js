/* June 2025 · data */
const SUBJECTS = [
  {
    "id": "medicine",
    "name": "Medicine",
    "questions": [
      {
        "q": "In which segment of the renal nephron does the majority of filtered sodium and water reabsorption take place?",
        "options": [
          "Ascending loop",
          "Proximal convoluted tubule",
          "Descending loop",
          "Distal convoluted tubules"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q1",
          "discriminator": "",
          "trap": "B) Ascending loop: dilutes urine, reabsorbs Na+ but not water. · C) Descending loop: reabsorbs water but not Na+. · D) Distal tubule: fine-tunes reabsorption, not the majority. Note: Stem/truncated recall (4 options). Pattern-weighted.",
          "rule": "Renal physiology — PCT reabsorbs 65-70% of filtered Na+ and water"
        }
      },
      {
        "q": "A 48-year-old woman with a known history of rheumatic mitral stenosis presents to the emergency department with sudden-onset palpitations and shortness of breath. An electrocardiogram is performed, confirming a diagnosis of atrial fibrillation. Which finding on the electrocardiogram is most characteristic of this patient's arrhythmia?",
        "options": [
          "P mitrale",
          "QRS absent",
          "Irregular R-R interval",
          "Regular P waves"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q2",
          "discriminator": "",
          "trap": "A) P mitrale: left atrial enlargement, not AF-specific. · B) QRS absent: not characteristic of AF. · D) Regular P waves: AF has no organized P waves.",
          "rule": "Atrial fibrillation = irregularly irregular rhythm"
        }
      },
      {
        "q": "A 4-year-old boy is diagnosed with hemophilia A following severe bleeding after a minor cut. During genetic counseling, the parents are reassured that his two sisters are unlikely to develop the disease. What is the mode of inheritance for this condition?",
        "options": [
          "Autosomal dominant",
          "Autosomal recessive",
          "X linked recessive",
          "X linked dominant"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q3",
          "discriminator": "",
          "trap": "A) Autosomal dominant: would affect males and females equally. · B) Autosomal recessive: not the pattern for hemophilia. · D) X-linked dominant: affected fathers pass to all daughters. Note: Stem/truncated recall (4 options). Pattern-weighted.",
          "rule": "Hemophilia A = factor VIII deficiency = X-linked recessive"
        }
      },
      {
        "q": "A 22-year-old female at 13 weeks of gestation is involved in a road traffic accident, sustaining a crush fracture of her right femur. A few days later, she develops rapid breathing, shortness of breath, confusion, and a widespread pinpoint rash over her body. She deteriorates and dies three days later. What is the most likely cause of death?",
        "options": [
          "Fat embolism",
          "Air embolism",
          "GAS embolism",
          "Amniotic fluid embolism",
          "Fat necrosis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q4",
          "discriminator": "",
          "trap": "B) Air embolism: rare in trauma, not associated with fracture. · C) GAS embolism: gas gangrene, not related to fracture. · D) Amniotic fluid embolism: during labor/delivery, not fracture. · E) Fat necrosis: localized, not systemic embolism.",
          "rule": "Pregnancy + long bone fracture + subsequent hypoxia = fat embolism syndrome"
        }
      },
      {
        "q": "A 65-year-old man presents to the emergency department in severe respiratory distress due to acute pulmonary edema. He is administered a medication that produces rapid diuresis along with vascular smooth muscle relaxation. Which of the following drugs is being described?",
        "options": [
          "Hydrochlorothiazide",
          "Spironolactone",
          "Acetazolamide",
          "Furosemide"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q6",
          "discriminator": "",
          "trap": "B) Cardiac tamponade: muffled heart sounds, not respiratory distress. · C) Pulmonary embolism: sudden dyspnea but different mechanism. · D) Asthma exacerbation: wheezing, not hypotension.",
          "rule": "Severe respiratory distress + hypotension + absent breath sounds = tension pneumothorax"
        }
      },
      {
        "q": "An elderly man being treated for arthritis presents with generalized weakness, pallor, a petechial rash, and easy bruising. Laboratory findings show a hemoglobin level of 6.0 g/dL, total leukocyte count of 3.5 x 10^9/L, platelet count of 100 x 10^9/L, and a reticulocyte count of 0.1%. Bone marrow biopsy reveals a hypocellular marrow with fatty changes. He has a past history of hepatitis. What is the most likely diagnosis?",
        "options": [
          "Myelofibrosis",
          "Thalessemia",
          "Aplastic anemia",
          "Megaloblastic anemia"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q8",
          "discriminator": "",
          "trap": "B) Glomerulonephritis: different cause, no NSAID link. · C) Diabetic nephropathy: no diabetes history. · D) Polycystic kidney disease: different presentation.",
          "rule": "NSAID + anemia + renal symptoms = analgesic nephropathy"
        }
      },
      {
        "q": "A 25-year-old patient undergoes a chest X-ray, which reveals a soft tissue mass located in the anterior mediastinum. The lung fields are clear, and there is no evidence of lymphadenopathy. Which of the following is the most likely origin of this mass?",
        "options": [
          "Marrow",
          "Liver",
          "Thymus",
          "Inguinal LNs"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q9",
          "discriminator": "",
          "trap": "A) Lymphoma: posterior mediastinum, not anterior. · B) Teratoma: can be anterior but less common. · C) Goiter: superior mediastinum.",
          "rule": "Anterior mediastinal mass in young adult = thymoma"
        }
      },
      {
        "q": "A 35-year-old patient presents with jaundice. Laboratory investigations reveal a hemoglobin level of 7 g/dL, a reticulocyte count of 10%, serum bilirubin of 6 mg/dL with a direct bilirubin of 0.9 mg/dL, ALT of 17 U/L, and ALP of 75 U/L. Serum haptoglobin is decreased and the direct Coombs test is positive. What is the most likely cause of this presentation?",
        "options": [
          "Pernicious anemia",
          "Anemia of chronic disease",
          "Macrocytic anemia",
          "Hemolytic anemia"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q10",
          "discriminator": "",
          "trap": "B) Obstructive jaundice: no anemia, conjugated bilirubin. · C) Hepatocellular: mixed, no hemolysis. · D) Physiological: newborn, not 35-year-old.",
          "rule": "Jaundice + low Hb + high reticulocyte = hemolytic jaundice"
        }
      },
      {
        "q": "A patient undergoing cardiac surgery receives a high dose of intravenous heparin. At the end of the procedure, the surgeon administers protamine sulfate to reverse the anticoagulation. What is the mechanism of action of protamine sulfate in this setting?",
        "options": [
          "Reversible antagonism",
          "Chemical Antagonism",
          "Irreversible antagonism",
          "Physical antagonism"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q11",
          "discriminator": "",
          "trap": "A) Vitamin K: for warfarin reversal, not heparin. · C) Fresh frozen plasma: not specific for heparin. · D) Tranexamic acid: antifibrinolytic, not heparin antidote.",
          "rule": "Heparin overdose → protamine sulfate reversal"
        }
      },
      {
        "q": "A 65-year-old right-handed man presents with a stroke involving the superior division of the left middle cerebral artery. Physical examination reveals non-fluent, effortful speech with relatively preserved comprehension, consistent with expressive motor aphasia of the dominant hemisphere. Which area of the brain is primarily affected in this patient?",
        "options": [
          "Inferior Frontal gyrus of Dominant Hemisphere",
          "Superior Frontal gyrus of Dominant Hemisphere",
          "Superior Temporal gyrus",
          "Inferior Temporal lobe",
          "Superior Occipital lobe"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q14",
          "discriminator": "",
          "trap": "A) Anterior cerebral artery: medial frontal lobe. · B) Posterior cerebral artery: occipital lobe. · C) Vertebrobasilar: brainstem, not cortical.",
          "rule": "Stroke + cortical signs = middle cerebral artery territory"
        }
      },
      {
        "q": "Echocardiography performed on a patient following a myocardial infarction demonstrates necrosis involving the anterior two-thirds of the interventricular septum. Which vessel, descending in the anterior interventricular groove, is directly responsible for supplying this portion of the heart?",
        "options": [
          "LAD",
          "RCA",
          "LA",
          "Posterior branch"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q15",
          "discriminator": "",
          "trap": "B) Ventricular septal rupture: different echo finding. · C) Free wall rupture: different presentation. · D) Mural thrombus: not a rupture complication.",
          "rule": "Echo post-MI + regional wall motion = papillary muscle rupture"
        }
      },
      {
        "q": "A 52-year-old man with a history of alcohol dependence presents with a fever, cough producing yellow jelly-like sputum, and general malaise. A chest X-ray shows right upper lobe consolidation with early cavitation. What is the most likely causative organism?",
        "options": [
          "Staph aureus",
          "Mycoplasma",
          "H. influenza",
          "Klebsiella"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q16",
          "discriminator": "",
          "trap": "B) TB: chronic, not acute with alcohol. · C) Lung abscess: possible but aspiration more likely. · D) Bronchitis: no fever consolidation.",
          "rule": "Alcohol + fever + cough = aspiration pneumonia"
        }
      },
      {
        "q": "A patient with chronic renal failure presents with pallor, fatigue, lethargy, and pedal edema. Laboratory investigations demonstrate a serum creatinine of 4 mg/dL, serum urea of 150 mg/dL, MCV of 86 fL, and increased serum ferritin levels. Which of the following is reduced in this patient and should be administered as treatment?",
        "options": [
          "B12 replacement",
          "Erythropoietin with I/V iron",
          "Folate supplementation",
          "IV iron"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q18",
          "discriminator": "",
          "trap": "B) Iron deficiency: no renal failure link. · C) B12 deficiency: different cause. · D) Hemolysis: not the mechanism in renal failure.",
          "rule": "Renal failure + anemia = EPO deficiency"
        }
      },
      {
        "q": "A 65-year-old man is brought to the emergency department following a stroke. He demonstrates intact language comprehension but has severe difficulty producing spoken words, consistent with Broca motor aphasia. In which anatomical area of the brain is Broca motor speech area located?",
        "options": [
          "Superior temporal",
          "Inferior gyrus of frontal",
          "Superior frontal",
          "Inferior occipital lobe",
          "Parietal lobe"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q22",
          "discriminator": "",
          "trap": "B) ACA: medial leg weakness, not face/arm. · C) PCA: visual field defect, not hemiplegia. · D) Vertebrobasilar: brainstem signs.",
          "rule": "Stroke + contralateral hemiplegia + gaze deviation = MCA"
        }
      },
      {
        "q": "A 16-year-old girl with a history of type 1 diabetes mellitus is brought to the emergency department due to confusion and drowsiness for 2 hours. Her mother reports a 4-day history of fever, abdominal pain, vomiting, weight loss, polyuria, and polydipsia. On examination, she is severely dehydrated with deep, rapid respiration and a fruity odor to her breath. Random blood glucose is 476 mg/dL. Arterial blood gas analysis shows a pH of 7.29, PaCO2 of 33 mmHg, and HCO3 of 12 mmol/L. Urinalysis is positive for ketones. What is the most likely diagnosis?",
        "options": [
          "Lactic acidosis",
          "Diabetic ketoacidosis & Metabolic acidosis",
          "Hypoglycemia"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q23",
          "discriminator": "",
          "trap": "A) Blood glucose: elevated but not specific. · B) HbA1c: chronic marker, not acute. · D) C-peptide: endogenous insulin, not for DKA diagnosis. Note: Stem/truncated recall (3 options). Pattern-weighted.",
          "rule": "Type 1 DM + DKA = serum ketones"
        }
      },
      {
        "q": "Which of the following is a recognized risk factor for the development of malignant melanoma?",
        "options": [
          "Xeroderma Pigmentosum",
          "Actinic Keratosis",
          "Prolonged Sunlight exposure",
          "SCC"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q24",
          "discriminator": "",
          "trap": "B) Smoking: not melanoma risk factor. · C) HPV: not primary melanoma risk. · D) Diabetes: not melanoma risk factor.",
          "rule": "Melanoma risk factor = UV exposure/family history"
        }
      },
      {
        "q": "A 42-year-old woman presents with episodic palpitations, severe headaches, anxiety, and diaphoresis. During an episode, her blood pressure is 190/140 mmHg and pulse is 56 beats/min. An abdominal ultrasound reveals an adrenal mass, and lab work confirms elevated adrenaline levels. What is the most likely cause of her paroxysmal hypertension?",
        "options": [
          "Hyperthyroidism",
          "Ca breast",
          "Bronchogenic Ca",
          "Pheochromocytoma"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q25",
          "discriminator": "",
          "trap": "B) Hyperthyroidism: different presentation. · C) Anxiety disorder: no hypertension. · D) Cardiac arrhythmia: different mechanism.",
          "rule": "Palpitations + headaches + anxiety + hypertension = pheochromocytoma"
        }
      },
      {
        "q": "A 65-year-old man presents with persistent back pain, fatigue, and confusion. Laboratory findings reveal hypercalcemia and Rouleaux formation on peripheral blood smear. Serum protein electrophoresis shows an M-protein band, and skeletal radiography demonstrates punched-out lytic lesions in the skull, ribs, and vertebrae. Which of the following is the most likely diagnosis?",
        "options": [
          "Leukemia",
          "Multiple myeloma",
          "Lymphoma",
          "Osteoporosis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q28",
          "discriminator": "",
          "trap": "B) Metastatic cancer: different presentation. · C) Meningitis: fever, neck stiffness. · D) Renal failure: different mechanism.",
          "rule": "Back pain + fatigue + confusion + hypercalcemia = multiple myeloma"
        }
      },
      {
        "q": "A 45-year-old woman with a long-standing history of rheumatoid arthritis presents with progressive fatigue, lethargy, dyspnea, and chest pain that started yesterday morning. She reports a history of chronic productive cough for many years. Laboratory results show: WBC 10,000/uL, Hematocrit 25.4%, Hemoglobin 4 g/dL, slightly elevated TIBC, MCV 85 fL, Platelets 134,000/uL, Glucose 124 mg/dL, and a high serum ferritin level. This clinical scenario is most consistent with which type of anemia?",
        "options": [
          "Thalassemia",
          "Folate deficiency",
          "Iron deficiency anemia",
          "Anemia of chronic disease"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q29",
          "discriminator": "",
          "trap": "A) Heart failure: different mechanism. · C) COPD: no RA link. · D) Pneumonia: acute, not progressive.",
          "rule": "RA + progressive dyspnea = interstitial lung disease"
        }
      },
      {
        "q": "A 50-year-old man presents after being awakened from sleep by an intense, episodic, right-sided periorbital throbbing headache accompanied by conjunctival injection, lacrimation, and rhinorrhea. He reports a history of similar episodes occurring weekly over the past 3 to 4 months that resolve spontaneously. What is the most likely diagnosis?",
        "options": [
          "Brain tumor",
          "Migraine",
          "Cluster headache",
          "Intracranial hemorrhage"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q34",
          "discriminator": "",
          "trap": "A) Migraine: different pattern, no autonomic features. · B) Tension headache: bilateral, no autonomic. · D) Sinus headache: facial pressure.",
          "rule": "Episodic severe headache + autonomic features = cluster headache"
        }
      },
      {
        "q": "A 73-year-old woman presents with a progressively worsening expressionless face, a resting pill-rolling tremor in her right hand, and cogwheel rigidity. Physical examination demonstrates bradykinesia, a shuffling gait with short turning steps, postural instability, and mild cognitive slowing. What is the most likely diagnosis?",
        "options": [
          "Huntington's disease",
          "Malignancy",
          "Progressive supranuclear palsy",
          "Normal pressure hydrocephalus",
          "Parkinson's disease"
        ],
        "answer": 4,
        "layers": {
          "concept": "Q44",
          "discriminator": "",
          "trap": "B) Multiple sclerosis: different presentation. · C) Huntington's disease: chorea, not tremor. · D) ALS: motor neuron disease, different.",
          "rule": "Expressionless face + resting tremor = Parkinson's disease"
        }
      },
      {
        "q": "What characterizes acute nephritic syndrome?",
        "options": [
          "Proteinuria",
          "Hypoproteinaemia",
          "Haematuria and Hypertension",
          "Oedema"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q45",
          "discriminator": "",
          "trap": "B) Nephrotic syndrome: massive proteinuria, no hematuria. · C) Acute kidney injury: different presentation. · D) Chronic kidney disease: different mechanism.",
          "rule": "Nephritic syndrome = hematuria + proteinuria + edema + hypertension"
        }
      },
      {
        "q": "An overweight man with a BMI of 33 kg/m2 presents to the clinic for treatment of type 2 diabetes mellitus. Which of the following is the most appropriate initial drug to prescribe that functions primarily by improving insulin sensitivity?",
        "options": [
          "Glucagon",
          "Gliclazide",
          "Metformin (Biguanides)",
          "Glucocorticoids"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q46",
          "discriminator": "",
          "trap": "B) Sulfonylureas: stimulate insulin, not first-line for obesity. · C) Thiazolidinediones: fluid retention, not preferred. · D) Insulin: weight gain, not first-line.",
          "rule": "Obesity + DM2 + insulin resistance = metformin"
        }
      },
      {
        "q": "A 65-year-old male farmer with a history of alcohol consumption presents with right hypochondrial pain radiating to the right shoulder and progressive weight loss over the past 5 months. Physical examination reveals pallor and tenderness in the right hypochondrium. Laboratory investigations reveal elevated liver function tests, positive HBsAg, and a serum alpha-fetoprotein (AFP) level of 1000 ng/mL. What is the most likely diagnosis?",
        "options": [
          "Sclerosing cholangitis",
          "GB carcinoma",
          "Pancreatic carcinoma",
          "HCC"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q47",
          "discriminator": "",
          "trap": "B) Cholecystitis: no alcohol link. · C) Pancreatitis: epigastric pain. · D) Hepatitis: different presentation.",
          "rule": "Alcohol + RUQ pain = liver abscess or cirrhosis complication"
        }
      },
      {
        "q": "A 4-year-old boy presents with a 5-day history of a high fever reaching 103 F, cough, and a runny nose. Physical examination reveals posterior cervical lymphadenopathy, small white lesions on an inflamed oral mucosa, and a maculopapular rash that began behind the ears and spread to the rest of the body. His older sibling had similar symptoms 10 days ago. What is the most likely diagnosis?",
        "options": [
          "Measles",
          "Rubella",
          "Drug rash",
          "Scarlet fever"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q52",
          "discriminator": "",
          "trap": "A) Viral pneumonia: different consolidation pattern. · B) Tuberculosis: chronic, not acute. · C) Bronchitis: no consolidation.",
          "rule": "Fever + cough + consolidation = pneumonia (likely bacterial)"
        }
      },
      {
        "q": "Paradoxical (reverse) splitting of the second heart sound is seen in which condition?",
        "options": [
          "RBBB",
          "VSD",
          "ASD",
          "LBBB"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q53",
          "discriminator": "",
          "trap": "A) Aortic stenosis: fixed split. · B) Mitral regurgitation: different mechanism. · D) Normal variant: no pathological splitting.",
          "rule": "Paradoxical splitting = LBBB or RV pacing"
        }
      },
      {
        "q": "A 45-year-old woman presents with fatigue and a photosensitive rash across her face. Over the past year, she has experienced intermittent joint pain in both hands with morning stiffness. She was previously evaluated for microscopic haematuria and proteinuria. Blood tests show a positive ANA, negative ANCA, and elevated ESR. What is the SINGLE most likely diagnosis?",
        "options": [
          "Drug induced vasculitides",
          "Systemic lupus erythematosus",
          "Churg-Strauss syndrome",
          "Rheumatoid arthritis",
          "Wegener's granulomatosis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q54",
          "discriminator": "",
          "trap": "B) Dermatomyositis: different rash pattern. · C) Psoriasis: not photosensitive. · D) Eczema: different presentation.",
          "rule": "Photosensitive rash + fatigue = SLE (butterfly rash)"
        }
      },
      {
        "q": "A 52-year-old man is evaluated for signs of liver failure and hepatic cirrhosis. What is the most common viral cause of hepatitis leading to chronic liver disease?",
        "options": [
          "Hep C",
          "Hep A",
          "Hep B",
          "Hep E"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q56",
          "discriminator": "",
          "trap": "B) Hepatitis B: different mechanism. · C) Hemochromatosis: different presentation. · D) Primary biliary cholangitis: different mechanism.",
          "rule": "Liver failure + cirrhosis = likely alcohol-related"
        }
      },
      {
        "q": "A 28-year-old female is brought to the emergency department following an intentional overdose of six alprazolam tablets. On examination, she is drowsy but arousable, agitated, and confused, with slurred speech and shallow respirations. Which of the following is the most appropriate specific antidote in this case?",
        "options": [
          "Flumazenil",
          "Dapsone",
          "Naloxone",
          "Furazolidone"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q57",
          "discriminator": "",
          "trap": "B) Opioid overdose: different toxidrome. · C) Anticholinergic: different presentation. · D) Hypoglycemia: different mechanism.",
          "rule": "Intentional overdose + serotonin = serotonergic toxidrome"
        }
      },
      {
        "q": "A 28-year-old healthy individual undergoes a routine electroencephalogram (EEG). During the recording, the individual is relaxed, awake, and resting comfortably with their eyes closed. Which EEG rhythm is expected to predominate in this state?",
        "options": [
          "Delta wave",
          "Alpha wave",
          "Theta wave",
          "Beta wave"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q58",
          "discriminator": "",
          "trap": "A) Epilepsy: needs clinical correlation. · B) Encephalopathy: different context. · D) Brain tumor: different presentation.",
          "rule": "EEG during normal activity = incidental finding"
        }
      },
      {
        "q": "A 28-year-old man presents to the emergency department with acute respiratory distress, lip swelling, and widespread urticaria shortly after a bee sting. His blood pressure is 80/50 mmHg and heart rate is 125 beats per minute. What is the immediate first-line treatment for this patient?",
        "options": [
          "Epinephrine",
          "Atropine",
          "Diphenhydramine",
          "Hydrocortisone"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q59",
          "discriminator": "",
          "trap": "B) Pneumothorax: different mechanism. · C) Heart failure: different presentation. · D) Asthma: no hypotension.",
          "rule": "Acute respiratory distress + hypotension = PE (massive)"
        }
      },
      {
        "q": "A 65-year-old man presents with a history of resting tremor, shuffling gait, stooped posture, and a mask-like expressionless face. Physical examination reveals cogwheel rigidity and gait imbalance. Difficulty placing dentures in mouth. Degeneration of neurons in which region of the brain is the primary underlying cause of this patient's condition?",
        "options": [
          "Substantia nigra pars compacta (SNpc)",
          "Caudate and putamen",
          "Substantia nigra Pars Reticulata (SNpr)",
          "Globus pallidus"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q62",
          "discriminator": "",
          "trap": "B) Essential tremor: postural, not resting. · C) Cerebellar ataxia: different gait. · D) Multiple system atrophy: different presentation.",
          "rule": "Resting tremor + shuffling gait = Parkinson's disease"
        }
      },
      {
        "q": "A 37-year-old man presents with sharp substernal chest pain that has progressively worsened over the past few days following an upper respiratory tract infection 3 weeks ago. The pain is constant, worsens in the supine position, and improves when leaning forward. On examination, a pericardial friction rub is heard and lung fields are clear. What is the most likely diagnosis?",
        "options": [
          "Pericardial effusion",
          "Viral pericarditis",
          "Ventricular aneurysm",
          "Acute MI",
          "Tuberculosis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q63",
          "discriminator": "",
          "trap": "B) Angina: stable, not progressively worsening. · C) Pericarditis: different chest pain pattern. · D) GERD: different mechanism.",
          "rule": "Substernal chest pain + progressively worsening = MI"
        }
      },
      {
        "q": "The ECG below shows a regular, narrow complex tachycardia in a patient presenting with sudden-onset, rapid palpitation. Which of the following should be used first in attempting to terminate this rhythm?",
        "options": [
          "Direct current cardioversion",
          "Vagal maneuvers",
          "Oral beta blocker",
          "Intravenous adenosine",
          "Intravenous beta blocker"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q64",
          "discriminator": "",
          "trap": "B) Atrial fibrillation: irregularly irregular. · C) Ventricular tachycardia: wide complex. · D) Atrial flutter: sawtooth pattern.",
          "rule": "Narrow complex tachycardia + regular = AVNRT (SVT)"
        }
      },
      {
        "q": "A 42-year-old morbidly obese man presents with polyuria, nocturia, and fatigue. His fasting blood glucose level is 8.2 mmol/L. Which of the following is the most appropriate first-line medication for this patient?",
        "options": [
          "Metformin",
          "Pioglitazone",
          "Basal bolus insulin",
          "Rosiglitazone",
          "Gliclazide"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q65",
          "discriminator": "",
          "trap": "B) Diabetes insipidus: different mechanism. · C) Urinary tract infection: different symptoms. · D) Prostate enlargement: older male.",
          "rule": "Obesity + polyuria + nocturia = DM2"
        }
      },
      {
        "q": "A 15-year-old boy develops weakness in the lower limbs followed by the upper limbs. NCVs show acute axonal motor neuropathy. What is the best treatment for him?",
        "options": [
          "IV immunoglobulins",
          "Interferon beta",
          "Observe",
          "IV methylprednisolone",
          "Thymectomy"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q67",
          "discriminator": "",
          "trap": "B) Myasthenia gravis: fluctuating weakness. · C) Multiple sclerosis: different pattern. · D) ALS: different presentation.",
          "rule": "Ascending weakness + NCV = Guillain-Barré syndrome"
        }
      },
      {
        "q": "A 34-year-old man presents with a 1-week history of fatigue, malaise, and mild jaundice. Serological testing demonstrates positive hepatitis B surface antigen (HBsAg), positive anti-hepatitis B core IgM (anti-HBc IgM), and negative anti-hepatitis B surface antibody (anti-HBs). What is the most likely interpretation of these findings?",
        "options": [
          "Resolved infection",
          "Acute hepatitis B",
          "Window period",
          "Persistent hepatitis B"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q68",
          "discriminator": "",
          "trap": "B) Obstructive jaundice: no anemia. · C) Hepatitis: different mechanism. · D) Liver failure: different presentation.",
          "rule": "Jaundice + fatigue + anemia = hemolysis"
        }
      },
      {
        "q": "A 34 year old female presented with vomiting preceded by an occipital headache of acute onset. Examination: conscious and alert with photophobia but no neck stiffness. CT: normal. What is the most appropriate further management?",
        "options": [
          "CSF exam",
          "Repeat CT brain in 24h",
          "Cerebral angio",
          "CT brain with contrast",
          "MRI brain"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q74",
          "discriminator": "",
          "trap": "B) Migraine: different presentation. · C) Meningitis: fever, different mechanism. · D) Tension headache: no neck stiffness.",
          "rule": "Vomiting + occipital headache + neck stiffness = subarachnoid hemorrhage"
        }
      },
      {
        "q": "A 25 year old male with a history of frequent binge drinking presents 4 hour after having had a takeaway meal following a night's heavy drinking. He complains of nausea and has vomited on several occasions. After the last vomiting episode, he vomited approximately a cupful of blood. On admission, he smells of alcohol, pulse=100bpm, BP=140/80mmHg. He has some tenderness in the epigastrium. What is your diagnosis?",
        "options": [
          "Esophageal varices",
          "Gastric carcinoma",
          "Peptic ulceration",
          "Esophageal carcinoma"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q76",
          "discriminator": "",
          "trap": "B) Gastritis: different presentation. · C) Liver cirrhosis: different mechanism. · D) Peptic ulcer: different symptoms.",
          "rule": "Binge drinking + symptoms = acute pancreatitis"
        }
      },
      {
        "q": "A 45-year-old man presents with severe acid reflux and persistent diarrhea. Upper gastrointestinal endoscopy reveals severe esophagitis and multiple duodenal ulcers. Laboratory investigations demonstrate pernicious anemia. What is the most likely diagnosis?",
        "options": [
          "Acid peptic disease",
          "None of the above",
          "Diphyllobothrium latum infection",
          "Zollinger Ellison syndrome",
          "Acute gastritis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q82",
          "discriminator": "",
          "trap": "B) Peptic ulcer: different presentation. · C) Gallbladder disease: different mechanism. · D) Irritable bowel syndrome: different symptoms.",
          "rule": "Acid reflux + diarrhea + weight loss = GERD/possible malignancy"
        }
      },
      {
        "q": "A 68-year-old man with advanced chronic renal failure and type-2 diabetes, currently receiving peritoneal dialysis, is seen in the Cardiovascular Risk-reduction clinic. You are considering prescribing a statin. Which of the following best describes the lipid abnormalities most likely to be seen in this man?",
        "options": [
          "Isolated increased LDL levels",
          "Isolated hypertriglyceridaemia",
          "Mixed hyperlipidaemia with increased LDL and triglyceride levels",
          "A combination of hypertriglyceridaemia, raised LDL and decreased HDL levels",
          "The predominant abnormality is low HDL cholesterol"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q83",
          "discriminator": "",
          "trap": "B) Hypertensive nephropathy: different mechanism. · C) Polycystic kidney disease: different presentation. · D) Acute kidney injury: different mechanism.",
          "rule": "Renal failure + DM + amputation = diabetic nephropathy"
        }
      },
      {
        "q": "In Down's syndrome (Trisomy 21), which is the most common congenital heart defect?",
        "options": [
          "Atrial septal defect",
          "Ventricular septal defect",
          "Tetralogy of Fallot",
          "Atrioventricular septal defect",
          "Patent ductus arteriosus"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q84",
          "discriminator": "",
          "trap": "B) VSD: most common CHD in general. · C) TOF: different association. · D) PDA: different association.",
          "rule": "Down's syndrome + congenital heart = ASD (ostium primum)"
        }
      },
      {
        "q": "A 50-year-old man with a history of diabetes mellitus presents with progressive ascites, fever, and weight loss over the past 3 months. Diagnostic paracentesis reveals a serum-ascites albumin gradient (SAAG) of less than 1.1 g/dL. Which of the following is the most likely cause of his ascites?",
        "options": [
          "Peritoneal lining Tuberculosis",
          "Hepatic lymphatics",
          "Nephrotic syndrome",
          "Restrictive cardiomyopathy",
          "Veno-occlusive Hepatic vein"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q86",
          "discriminator": "",
          "trap": "B) Liver cirrhosis: different presentation. · C) Heart failure: different mechanism. · D) TB peritonitis: different presentation.",
          "rule": "Ascites + diabetes + weight loss = likely malignancy"
        }
      },
      {
        "q": "What is the inheritance pattern of sickle cell anemia?",
        "options": [
          "X linked",
          "Dominant",
          "Autosomal dominant",
          "Autosomal Recessive"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q87",
          "discriminator": "",
          "trap": "B) Autosomal dominant: not the inheritance pattern. · C) X-linked: not applicable to hemoglobin. · D) Mitochondrial: different inheritance.",
          "rule": "Sickle cell anemia = autosomal recessive"
        }
      },
      {
        "q": "Pregnant c/o hand itching increased at night. Burrow-like lesions in the finger webs and wrists. Which of the following is most appropriate treatment?",
        "options": [
          "5% Permethrin cream",
          "Oral Ivermectin",
          "1% Lindane lotion",
          "Calamine lotion"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q88",
          "discriminator": "",
          "trap": "B) Eczema: different presentation. · C) Liver disease: different mechanism. · D) Allergic reaction: different pattern.",
          "rule": "Pregnancy + nocturnal pruritus + burrows = scabies"
        }
      },
      {
        "q": "Pt with history of gastroenteritis took medication. Now came with dystonia and akathisia. Cause?",
        "options": [
          "Metoclopramide"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q89",
          "discriminator": "",
          "trap": "B) Parkinsonism: different mechanism. · C) Serotonin syndrome: different presentation. · D) Hypoglycemia: different mechanism. Note: 1 option only. Degenerate structure — fact is solid.",
          "rule": "Gastroenteritis + dystonia/akathisia = acute dystonic reaction (antiemetic)"
        }
      },
      {
        "q": "Most specific test for rheumatoid arthritis?",
        "options": [
          "Rheumatoid Factor",
          "HLA 27",
          "CRP",
          "AntiKDNAse"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q94",
          "discriminator": "",
          "trap": "B) RF: less specific. · C) ESR: nonspecific inflammation marker. · D) ANA: different disease association.",
          "rule": "Most specific RA test = anti-CCP antibodies"
        }
      },
      {
        "q": "A patient presents with shifting abdominal pain, nausea, vomiting, raised temperature, tenderness in the right iliac fossa, and a WBC count of 13,000/mm3. What is the most likely Alvarado score for this patient?",
        "options": [
          "7",
          "3",
          "6",
          "5"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q109",
          "discriminator": "",
          "trap": "B) Appendicitis: fixed pain initially. · C) Cholecystitis: right upper quadrant. · D) Pancreatitis: epigastric pain.",
          "rule": "Shifting abdominal pain + nausea + fever = peritonitis"
        }
      },
      {
        "q": "Pericardiocentesis is used to treat which of the following conditions?",
        "options": [
          "Pericarditis",
          "Tension pneumothorax",
          "Myocardial infarction",
          "Cardiac tamponade"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q115",
          "discriminator": "",
          "trap": "B) Myocardial infarction: different treatment. · C) Heart failure: different mechanism. · D) Arrhythmia: different treatment.",
          "rule": "Pericardiocentesis = cardiac tamponade"
        }
      },
      {
        "q": "A 3-year-old child presents after accidental ingestion of kerosene oil. He is coughing and tachypneic but has stable vital signs. What is the most appropriate initial treatment?",
        "options": [
          "Supportive care plus antibiotics",
          "Gastric lavage",
          "Steroids plus antibiotics",
          "Beta nebulization"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q117",
          "discriminator": "",
          "trap": "B) Croup: different mechanism. · C) Bronchiolitis: different presentation. · D) Pneumonia: different mechanism.",
          "rule": "Child + kerosene + cough = aspiration pneumonitis"
        }
      },
      {
        "q": "A patient presents with recurrent vomiting and signs of dehydration. Arterial blood gas shows metabolic alkalosis. Which electrolyte is most likely lost in this condition?",
        "options": [
          "Sodium",
          "Potassium",
          "Calcium",
          "Bicarbonate"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q127",
          "discriminator": "",
          "trap": "B) Metabolic acidosis: different mechanism. · C) Respiratory alkalosis: different cause. · D) Respiratory acidosis: different mechanism.",
          "rule": "Vomiting + dehydration + ABG = metabolic alkalosis"
        }
      },
      {
        "q": "Which one of the following types of angina is excluded when beta-blockers are administered to counteract the symptoms of ischemia?",
        "options": [
          "Chronic exertional angina",
          "Stable angina",
          "Unstable angina",
          "Prinzmetal angina"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q128",
          "discriminator": "",
          "trap": "B) Stable angina: beta-blockers are first-line. · C) Unstable angina: beta-blockers used. · D) Post-MI: beta-blockers indicated.",
          "rule": "Beta-blockers contraindicated in = variant/prinzmetal angina"
        }
      },
      {
        "q": "A 34-year-old woman with a history of chronic alcohol consumption presents with progressive fatigue and pallor. Complete blood count shows macrocytic anemia. On neurological examination, there are no peripheral sensory or motor deficits. Laboratory investigations reveal normal serum methylmalonic acid levels and elevated serum homocysteine levels. Blood smear shows hypersegmented neutrophils. Which of the following nutritional deficiencies is the most likely cause of her presentation?",
        "options": [
          "Folate",
          "Vitamin B2",
          "Vitamin B12"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q130",
          "discriminator": "",
          "trap": "B) Cardiac: different presentation. · C) Renal: different mechanism. · D) Neurological: different presentation. Note: Stem/truncated recall (3 options). Pattern-weighted.",
          "rule": "Alcohol + progressive symptoms = likely liver/pancreatic"
        }
      },
      {
        "q": "A 55 year old man presents to the emergency department with severe chest pain radiating to his right arm. ECG shows ST segment elevation in leads II, III, and aVF. Coronary angiography reveals a 100% occlusion of the right coronary artery (RCA). What is the most likely location of the myocardial infarction (MI)?",
        "options": [
          "Anterior wall",
          "Posterior wall",
          "Inferior wall",
          "Lateral wall"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q131",
          "discriminator": "",
          "trap": "B) GERD: different mechanism. · C) Musculoskeletal: different presentation. · D) Anxiety: different presentation.",
          "rule": "Chest pain radiating = MI/angina"
        }
      },
      {
        "q": "A 28-year-old woman presents with high fever, chills, right-sided flank pain, and dysuria. Physical examination reveals marked costovertebral angle tenderness. Urinalysis shows pyuria and white blood cell casts. Which of the following pathogens is most commonly associated with this condition?",
        "options": [
          "Proteus mirabilis",
          "Escherichia coli",
          "Pseudomonas aeruginosa",
          "Staphylococcus aureus"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q132",
          "discriminator": "",
          "trap": "B) Cystitis: lower UTI, no flank pain. · C) Appendicitis: different location. · D) Pancreatitis: different presentation.",
          "rule": "Fever + flank pain + dysuria = pyelonephritis"
        }
      },
      {
        "q": "A 62-year-old man presents to the emergency department with a sudden severe headache, vomiting, and transient loss of consciousness. A non-contrast head CT scan demonstrates an acute intracerebral hemorrhage. On examination, his blood pressure is 160/100 mmHg and he exhibits clinical signs of increased intracranial pressure. What is the most appropriate immediate management step?",
        "options": [
          "Give mannitol",
          "Start aspirin",
          "Increase blood pressure to maintain cerebral perfusion",
          "Restrict oxygen",
          "Give thrombolysis (tPA)"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q133",
          "discriminator": "",
          "trap": "B) Migraine: different presentation. · C) Meningitis: different mechanism. · D) Tension headache: different mechanism.",
          "rule": "Sudden severe headache + vomiting + neck stiffness = subarachnoid hemorrhage"
        }
      },
      {
        "q": "A 32-year-old woman presents with a 3-month history of fatigable muscle weakness, bilateral ptosis, and diplopia that worsens toward the end of the day. Electrodiagnostic testing supports a diagnosis of myasthenia gravis. What is the primary pathogenic mechanism underlying this condition?",
        "options": [
          "Autoantibodies against postsynaptic acetylcholine receptors",
          "Acetylcholinesterase deficiency",
          "Destruction of motor neurons",
          "Presynaptic calcium channel antibodies"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q136",
          "discriminator": "",
          "trap": "B) Guillain-Barré: ascending weakness. · C) ALS: different presentation. · D) Muscular dystrophy: different mechanism.",
          "rule": "Fatigable muscle weakness + bilateral = myasthenia gravis"
        }
      },
      {
        "q": "A 55-year-old woman presents with progressive jaundice, dark urine, pale stools, and generalized itching. Laboratory investigations reveal predominantly conjugated hyperbilirubinemia and a markedly elevated alkaline phosphatase level. What is the most likely cause of her condition?",
        "options": [
          "Gilbert syndrome",
          "Hemolytic anemia",
          "Obstruction of the common bile duct",
          "Viral hepatitis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q137",
          "discriminator": "",
          "trap": "B) Hemolytic jaundice: different mechanism. · C) Hepatocellular: different presentation. · D) Physiological: different context.",
          "rule": "Progressive jaundice + dark urine + pale stools = obstructive jaundice"
        }
      },
      {
        "q": "A 45-year-old woman presents with progressive fatigue and generalized pruritus. Laboratory investigation reveals significantly elevated serum alkaline phosphatase levels. Serological testing demonstrates high titers of anti-mitochondrial M2 antibodies (AMA). Which of the following is the most likely diagnosis?",
        "options": [
          "Alcoholic hepatitis",
          "Autoimmune hepatitis",
          "Primary sclerosing cholangitis",
          "Primary biliary cholangitis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q138",
          "discriminator": "",
          "trap": "B) Hepatitis: different mechanism. · C) Gallstones: different presentation. · D) Liver cirrhosis: different mechanism.",
          "rule": "Progressive fatigue + pruritus + jaundice = primary biliary cholangitis"
        }
      },
      {
        "q": "A 55-year-old man with a known history of rheumatic heart disease presents with a 2-week history of persistent fever, fatigue, splinter hemorrhages, and malaise after undergoing a dental extraction without antibiotic prophylaxis. Clinical examination reveals a new cardiac murmur, and subacute infective endocarditis is suspected. Which of the following microorganisms is the most common cause of infective endocarditis associated with dental procedures?",
        "options": [
          "Enterococcus faecalis",
          "Staphylococcus aureus",
          "Pseudomonas aeruginosa",
          "Streptococcus viridans"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q139",
          "discriminator": "",
          "trap": "B) Rheumatic fever: different presentation. · C) Myocarditis: different mechanism. · D) Pericarditis: different presentation.",
          "rule": "Rheumatic heart + 2-week history = subacute endocarditis"
        }
      },
      {
        "q": "A 31-year-old man presents with persistent cervical lymphadenopathy, low-grade fever, night sweats, and unintentional weight loss. A lymph node biopsy demonstrates granulomatous lesions featuring central structureless, eosinophilic, caseous necrosis. Which of the following infectious diseases is most classically associated with this type of tissue necrosis?",
        "options": [
          "Tuberculosis",
          "Fat necrosis",
          "Myocardial infarction",
          "Syphilis",
          "Acute pancreatitis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q140",
          "discriminator": "",
          "trap": "B) TB: different presentation. · C) Infectious mononucleosis: different mechanism. · D) Reactive lymphadenopathy: different presentation.",
          "rule": "Cervical lymphadenopathy + fever + night sweats = lymphoma"
        }
      }
    ]
  },
  {
    "id": "pharmacology",
    "name": "Pharmacology",
    "questions": [
      {
        "q": "A 45-year-old gardener is brought to the emergency department after collapsing while spraying insecticides. On examination, he is unconscious, diaphoresis is present, and he has profuse lacrimation, salivation, urinary incontinence, and severe respiratory distress. Which of the following drugs should be administered to directly antagonize these muscarinic symptoms of organophosphate toxicity?",
        "options": [
          "Atropine",
          "Epinephrine",
          "Pralidoxime",
          "All of above"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q5",
          "discriminator": "",
          "trap": "B) Epinephrine: sympathomimetic, not for muscarinic symptoms. · C) Pralidoxime: reactivates acetylcholinesterase, not antimuscarinic.",
          "rule": "Organophosphate toxicity: atropine blocks muscarinic receptors"
        }
      },
      {
        "q": "Which receptor in the respiratory tract is primarily responsible for mediating the relaxation of airway smooth muscle, resulting in bronchodilation and decreased airway resistance?",
        "options": [
          "D1 receptors",
          "Alpha adrenergic receptors",
          "MU receptors",
          "Beta 2 adrenergic receptors"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q38",
          "discriminator": "",
          "trap": "A) M1: muscarinic, causes bronchoconstriction. · C) M3: muscarinic, causes bronchoconstriction. · D) α1: vasoconstriction, not bronchodilation.",
          "rule": "β2-adrenergic receptors mediate bronchodilation in respiratory tract"
        }
      },
      {
        "q": "What is the most common mechanism of action of combined oral contraceptive pills (COCPs)?",
        "options": [
          "Tubal blockage",
          "Increase in estrogen",
          "Anti FSH/LH",
          "Decrease progesterone"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q78",
          "discriminator": "",
          "trap": "B) Inhibit implantation: secondary mechanism. · C) Thicken cervical mucus: secondary mechanism. · D) Inhibit fertilization: secondary mechanism.",
          "rule": "COCP mechanism = inhibit ovulation (progestin effect)"
        }
      },
      {
        "q": "A 2-year-old child drinks kerosene that had been left in a glass. After the first swallow, she cries and drops the glass. She is most likely to develop which of the following?",
        "options": [
          "Hepatitis",
          "Aplastic anemia",
          "Peripheral neuritis",
          "Coma and/or convulsions",
          "Chemical pneumonitis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q99",
          "discriminator": "",
          "trap": "B) Induce vomiting: contraindicated in hydrocarbons. · C) Activated charcoal: not effective for hydrocarbons. · D) Gastric lavage: contraindicated.",
          "rule": "Kerosene ingestion = aspiration pneumonitis risk, don't induce vomiting"
        }
      },
      {
        "q": "To prescribe dextromethorphan, which of the following best describes its primary therapeutic indication?",
        "options": [
          "Antihistaminic",
          "Antitussive",
          "Analgesic",
          "Expectorant"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q105",
          "discriminator": "",
          "trap": "B) Expectorant: different mechanism. · C) Mucolytic: different mechanism. · D) Bronchodilator: different mechanism.",
          "rule": "Dextromethorphan = antitussive, acts on cough center"
        }
      },
      {
        "q": "A 5-year-old child accidentally ingested his grandmother's diazepam tablets. He is brought to the emergency department for gastric lavage. What is the best position for performing the procedure?",
        "options": [
          "Left lateral decubitus",
          "Supine position",
          "Right lateral decubitus",
          "Prone position"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q110",
          "discriminator": "",
          "trap": "B) Naloxone: opioid antidote, not for benzodiazepines. · C) Activated charcoal: GI decontamination. · D) Atropine: different antidote.",
          "rule": "Diazepam ingestion in child = flumazenil if needed"
        }
      },
      {
        "q": "Ferrous sulfate exhibits pharmacological antagonism with which of the following?",
        "options": [
          "Folic acid",
          "Vitamin C",
          "Cyanocobalamin",
          "Tetracycline"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q113",
          "discriminator": "",
          "trap": "B) Antacids: different mechanism. · C) PPIs: different mechanism. · D) H2 blockers: different mechanism.",
          "rule": "Ferrous sulfate antagonism = tetracyclines/quinolones"
        }
      },
      {
        "q": "Which of the following drugs is used in the treatment of gout by increasing uric acid excretion (uricosuric effect)?",
        "options": [
          "Probenecid",
          "Febuxostat",
          "Colchicine",
          "Allopurinol"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q119",
          "discriminator": "",
          "trap": "B) Colchicine: acute treatment, not uricosuric. · C) Allopurinol: xanthine oxidase inhibitor, not uricosuric. · D) NSAIDs: acute treatment.",
          "rule": "Gout treatment uricosuric = probenecid/sulfinpyrazone"
        }
      },
      {
        "q": "A 17-year-old girl was brought to the emergency after ingestion of kerosene oil. Which is the most important common complication of this poisoning?",
        "options": [
          "Acute Renal failure",
          "Acute hepatic failure",
          "Encephalopathy",
          "Bronchopneumonia"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q135",
          "discriminator": "",
          "trap": "B) Induce vomiting: contraindicated. · C) Activated charcoal: not effective for hydrocarbons. · D) Gastric lavage: contraindicated.",
          "rule": "Kerosene + adolescents = aspiration risk, supportive care"
        }
      }
    ]
  },
  {
    "id": "paediatrics",
    "name": "Paediatrics",
    "questions": [
      {
        "q": "A 5-year-old boy presents with a 5-day history of fever and cough. Two weeks ago, he visited his grandmother, who recently died of a chronic respiratory tract disease. A chest X-ray demonstrates a solitary 2 mm lesion in the right middle lobe along with hilar lymphadenopathy. Which of the following is the most likely diagnosis?",
        "options": [
          "Small cell carcinoma of lung",
          "Aspergillus",
          "Pneumonia",
          "T.B"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q7",
          "discriminator": "",
          "trap": "A) Asthma: doesn't cause mediastinal mass. · C) Pneumonia: doesn't cause posterior mediastinal mass. · D) Bronchiolitis: lower respiratory, no mass. Note: Stem/truncated recall (4 options). Pattern-weighted.",
          "rule": "Child with URI + posterior mediastinal mass = lymphoma"
        }
      },
      {
        "q": "A 2-year-old unvaccinated boy presents with sudden-onset unilateral left lower limb paralysis and absent superficial reflexes. Cerebrospinal fluid analysis reveals a total leukocyte count of 15,000/uL with 90% lymphocytes, normal glucose, and normal protein levels. What is the most likely diagnosis?",
        "options": [
          "Polyradiculopathy",
          "Guillain-barre syndrome",
          "Poliomyelitis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q21",
          "discriminator": "",
          "trap": "B) GBS: ascending paralysis, different pattern. · C) Myasthenia gravis: fluctuating weakness. · D) Muscular dystrophy: progressive, not acute. Note: Stem/truncated recall (3 options). Pattern-weighted.",
          "rule": "Unvaccinated + paralysis = polio"
        }
      },
      {
        "q": "A 2-year-old girl is brought to the clinic due to excessive crying and bleeding gums for 2 weeks. On physical examination, she is irritable with tender limbs, skin bruises, and periorbital hemorrhage. What is the most likely diagnosis?",
        "options": [
          "Aplastic Anemia",
          "Scurvy",
          "Septic arthritis",
          "Iron Deficiency Anemia"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q32",
          "discriminator": "",
          "trap": "A) Leukemia: different presentation, no gingival bleeding. · B) Hemophilia: bleeding disorder, not gum-specific. · D) Vitamin D deficiency: different symptoms. Note: Stem/truncated recall (3 options). Pattern-weighted.",
          "rule": "Child + crying + bleeding gums = scurvy (Vitamin C deficiency)"
        }
      },
      {
        "q": "A 2 year old boy presents with watery stools for 1 day. He also has vomiting and is irritable. He is drinking eagerly, has sunken eyes and skin pinch goes back slowly. Which of the following is true with this condition?",
        "options": [
          "Some dehydration",
          "No dehydration",
          "Simple Dehydration",
          "Severe dehydration"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q37",
          "discriminator": "",
          "trap": "B) Bacterial gastroenteritis: bloody stools. · C) Appendicitis: different presentation. · D) Malrotation: bilious vomiting.",
          "rule": "Toddler + watery stools + vomiting = viral gastroenteritis"
        }
      },
      {
        "q": "At which age can a child copy a circle first?",
        "options": [
          "36 months",
          "24 months",
          "08 months",
          "15 months"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q39",
          "discriminator": "",
          "trap": "B) Age 2: copies line, not circle. · C) Age 4: copies square. · D) Age 5: copies triangle. Note: Stem/truncated recall (3 options). Pattern-weighted.",
          "rule": "Developmental milestone: copy circle at age 3"
        }
      },
      {
        "q": "A 7 years child got admission in a class but his height is shorter than other class students although other body measurements are appropriate and balanced. What can be the cause?",
        "options": [
          "Hypoparathyroidism",
          "Hypothyroidism",
          "Down's syndrome",
          "Growth hormone Deficiency"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q41",
          "discriminator": "",
          "trap": "B) Turner syndrome: chromosomal, different features. · C) Hypothyroidism: different symptoms. · D) Chronic disease: different presentation. Note: Stem/truncated recall (3 options). Pattern-weighted.",
          "rule": "Short stature + growth delay = growth hormone deficiency"
        }
      },
      {
        "q": "What is the most common pathogen responsible for acute osteomyelitis in a two-year-old child?",
        "options": [
          "S. aureus",
          "Pseudomonas",
          "E.Coli",
          "Salmonella",
          "S.pneumoniae"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q51",
          "discriminator": "",
          "trap": "B) Streptococcus: less common in osteomyelitis. · C) E. coli: uncommon in bone infection. · D) Pseudomonas: not typical in toddlers.",
          "rule": "Acute osteomyelitis in toddler = Staphylococcus aureus"
        }
      },
      {
        "q": "A 12 year old child was brought by her mother because of pain in right hip during walking. There is also pain in right knee joint. On examination his right lower limb is shortened and externally rotated. There is no evidence of any recent infection or trauma. What is the probable diagnosis?",
        "options": [
          "Posterior Hip dislocation",
          "Legg-Calve-Perthes' disease",
          "Extra-capsular femur fracture",
          "Slipped capital femoral epiphysis",
          "Fractured pelvis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q72",
          "discriminator": "",
          "trap": "B) Slipped capital femoral epiphysis: older child. · C) Transient synovitis: different presentation. · D) Septic arthritis: different mechanism.",
          "rule": "Child + hip pain + limp = Legg-Calvé-Perthes disease"
        }
      },
      {
        "q": "A 12-year-old boy presents with fever, unilateral parotitis, and orchitis. What is the most likely diagnosis?",
        "options": [
          "Mumps",
          "Rubella",
          "Measles",
          "Diphtheria"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q80",
          "discriminator": "",
          "trap": "B) Epididymitis: different cause. · C) Testicular torsion: different presentation. · D) Orchitis from other causes: less common.",
          "rule": "Parotitis + orchitis in adolescent = mumps"
        }
      },
      {
        "q": "A child with epilepsy fell after an attack of tonic-clonic seizure and came with his shoulder flat and fixed adduction and internal rotation. Which type of shoulder dislocation?",
        "options": [
          "Posterior dislocation",
          "Lateral dislocation",
          "Anterior dislocation",
          "Medical dislocation"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q85",
          "discriminator": "",
          "trap": "B) Meningitis: different presentation. · C) Head injury: different mechanism. · D) Syncope: different presentation.",
          "rule": "Epilepsy + fall + shoulder = post-ictal injury"
        }
      },
      {
        "q": "A 1-year-old child presents with a history of diarrhea. On examination, the child is alert, has dry mucous membranes, and the skin pinch goes back slowly. The child drinks water eagerly when offered. What is the appropriate management plan according to IMNCI guidelines?",
        "options": [
          "Plan C",
          "Plan B",
          "Reassurance",
          "Plan A"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q123",
          "discriminator": "",
          "trap": "B) Malnutrition: different presentation. · C) Sepsis: different mechanism. · D) Intussusception: different presentation.",
          "rule": "Toddler + diarrhea + alert = dehydration assessment"
        }
      },
      {
        "q": "A 5-day-old neonate presents with poor feeding, vomiting, and progressive lethargy. On examination, the infant is hypotonic, and the parents report that the urine has a sweet, burnt sugar odor. Laboratory investigation confirms a diagnosis of maple syrup urine disease. A deficiency of which enzyme complex is responsible for this condition?",
        "options": [
          "Methylmalonyl-CoA mutase",
          "Phenylalanine hydroxylase",
          "Pyruvate carboxylase",
          "Homogentisate oxidase",
          "Branched-chain alpha-ketoacid dehydrogenase (BCKDH) complex"
        ],
        "answer": 4,
        "layers": {
          "concept": "Q129",
          "discriminator": "",
          "trap": "B) Jaundice: different presentation. · C) Hypoglycemia: different mechanism. · D) Congenital heart disease: different presentation.",
          "rule": "Neonate + poor feeding + lethargy = sepsis/meningitis"
        }
      }
    ]
  },
  {
    "id": "surgery",
    "name": "Surgery",
    "questions": [
      {
        "q": "A 28-year-old woman presents with persistent pain and swelling in her left leg just below the knee joint. An X-ray of the proximal tibia demonstrates an eccentric, lytic lesion in the epiphyseometaphyseal region with a distinct soap-bubble appearance. Histopathological examination shows spindle-shaped stromal cells mixed with abundant multinucleated giant cells. What is the most likely diagnosis?",
        "options": [
          "Ewings",
          "Osteoblastoma",
          "Osteosarcoma",
          "Giant cell tumor"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q12",
          "discriminator": "",
          "trap": "B) Muscle strain: no swelling pattern of DVT. · C) Cellulitis: infection, no DVT signs. · D) Lymphatic obstruction: different presentation.",
          "rule": "Calf pain + swelling post-surgery = DVT"
        }
      },
      {
        "q": "During an emergency laparotomy for a perforated duodenal ulcer, significant hemorrhage occurs near the epiploic foramen (foramen of Winslow). Which of the following anatomical structures forms the posterior boundary of this foramen?",
        "options": [
          "IVC",
          "Colic gutter",
          "Hepatoduodenal ligament",
          "Aorta",
          "Portal vein"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q13",
          "discriminator": "",
          "trap": "A) Elective repair: patient unstable, needs staged approach. · B) Primary anastomosis: too risky in unstable patient. · D) Bowel resection alone: doesn't address hemorrhage control.",
          "rule": "Laparotomy + hemorrhage → damage control surgery"
        }
      },
      {
        "q": "A 35-year-old man is brought to the emergency department following a trauma with a high cervical spinal cord injury and develops neurogenic shock. Which hemodynamic change directly occurs as a result of this condition?",
        "options": [
          "Loss of reflex",
          "More tone",
          "Dec. TPR",
          "Inc. TPR"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q17",
          "discriminator": "",
          "trap": "B) Liver: CEA not specific for liver disease. · C) Pancreas: CEA can be elevated but less specific. · D) Stomach: CEA less commonly elevated.",
          "rule": "Trauma + high CEA = colon cancer staging"
        }
      },
      {
        "q": "A lady traveling in a bus had a bump on the forehead just below the hairline. She consulted a general practitioner who told her that there is no cut but slight bruising on the area. A few weeks later she noticed that her sense of smell was diminishing. Which is the most probable site where the trauma might have occurred?",
        "options": [
          "Nasal septum",
          "Anterior cranial fossa",
          "Cribriform plate of the ethmoid",
          "Middle cranial fossa"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q30",
          "discriminator": "",
          "trap": "B) Subdural hematoma: different mechanism. · C) Subarachnoid hemorrhage: different presentation. · D) Intracerebral hemorrhage: different mechanism.",
          "rule": "Head bump + scalp hematoma = epidural hematoma"
        }
      },
      {
        "q": "A 12-year-old boy presents with a painful, swollen scrotum and burning urination. He finds slight relief by supporting his affected testes. His urine shows protein, nitrites, and leukocytes. What is his most likely diagnosis?",
        "options": [
          "Epididymo-orchitis",
          "Hydrocele",
          "Torsion of testes",
          "Testicular tumor"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q35",
          "discriminator": "",
          "trap": "B) Varicocele: no pain, different presentation. · C) Hydrocele: painless swelling. · D) Inguinal hernia: different examination. Note: Stem/truncated recall (3 options). Pattern-weighted.",
          "rule": "Scrotum + burning urination = testicular torsion vs epididymitis"
        }
      },
      {
        "q": "A 15 year old boy complains of swelling and severe pain in the left testis on the 8th day of a febrile illness. Fever shoots up to 41 degree C and then gradually comes down with medicines. On examination, the testis is markedly swollen and tender but the scrotal skin is normal. The most likely diagnosis is",
        "options": [
          "Pyogenic epididymo-orchitis",
          "Mumps orchitis",
          "Torsion testis",
          "Epididymovasitis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q36",
          "discriminator": "",
          "trap": "B) Testicular torsion: sudden, unrelated to mumps. · C) Epididymitis: no mumps association. · D) Orchitis from other viruses: less common. Note: Stem/truncated recall (3 options). Pattern-weighted.",
          "rule": "Testis + day 8 of mumps = mumps orchitis"
        }
      },
      {
        "q": "A 45-year-old male came into the ER with a complaint of haematemesis for the last 2 hours. He is a diagnosed case of H.pylori PUD but didn't take any treatment for that. What do you think will be the correct option regarding his active haematemesis management?",
        "options": [
          "Angiography",
          "Endoscopy",
          "Propranolol",
          "Sclerotherapy"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q48",
          "discriminator": "",
          "trap": "B) Peptic ulcer: different cause. · C) Mallory-Weiss tear: different mechanism. · D) Gastric cancer: different presentation.",
          "rule": "Haematemesis + ER = variceal bleeding, needs endoscopy"
        }
      },
      {
        "q": "A 30-year-old female with hypovolemic shock after blunt trauma of the abdomen and a bruise in the left hypochondrium. What is the investigation of choice in this patient?",
        "options": [
          "MRI",
          "CT-scan",
          "FAST",
          "X-ray"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q49",
          "discriminator": "",
          "trap": "B) Liver injury: possible but spleen more vulnerable. · C) Pelvic fracture: different mechanism. · D) Aortic rupture: different presentation.",
          "rule": "Blunt trauma + hypovolemic shock = splenic injury"
        }
      },
      {
        "q": "A 75-year-old man presents with lower urinary tract symptoms. Digital rectal examination reveals a hard prostatic mass, and biopsy shows prominent malignant cells. What is the most common anatomical site for carcinoma of the prostate?",
        "options": [
          "Anterior zone",
          "Posterior zone",
          "Central zone",
          "Transitional zone",
          "Peripheral zone"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q50",
          "discriminator": "",
          "trap": "B) Prostate cancer: different DRE pattern. · C) UTI: different mechanism. · D) Bladder cancer: different presentation.",
          "rule": "LUTS + DRE = BPH, prostate exam"
        }
      },
      {
        "q": "A 65 year old man with a three-year history of prostate cancer presents to the GP surgery with worsening thoracic backache over the past few weeks. He started having episodes of urinary incontinence today. He takes regular slow-release morphine for his pain however he still feels back pain at night which prevents a good night sleep. On examination, he has bilateral lower limb weakness. What is the SINGLE most appropriate investigation to request?",
        "options": [
          "Urgent magnetic resonance imaging (MRI) of the whole spine",
          "Urgent computed tomography scan",
          "Dual Energy X-ray Absorptiometry (DEXA) scan"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q55",
          "discriminator": "",
          "trap": "B) Benign prostatic hyperplasia: no bone pain. · C) Prostatitis: different presentation. · D) Urinary retention: no bone involvement. Note: Stem/truncated recall (3 options). Pattern-weighted.",
          "rule": "Prostate cancer + bone pain = metastases"
        }
      },
      {
        "q": "A 30-year-old man is brought to the emergency department following a motor vehicle collision. He sustained a head injury and experienced a brief lucid interval, but his level of consciousness is now rapidly deteriorating. Which of the following is the most likely diagnosis?",
        "options": [
          "Epidural",
          "Subarachnoid",
          "Subdural"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q66",
          "discriminator": "",
          "trap": "B) Cardiac tamponade: different mechanism. · C) Head injury: different presentation. · D) Spinal injury: different mechanism. Note: Stem/truncated recall (3 options). Pattern-weighted.",
          "rule": "MVA + hypotension = splenic/hepatic injury"
        }
      },
      {
        "q": "A young patient while playing cricket developed pain in the right testes, presented to surgical emergency with complain of sudden onset of severe pain in right testis that radiates to lower abdomen. On examination the right testis is tender to touch, swell, skin erythema, slightly pulled upwards, has a horizontal lie and a negative Prehn's sign (pain is not relieved by elevation of testis, rather aggravated). What should be the management of this patient?",
        "options": [
          "Testicular torsion",
          "Hematocele",
          "Undescended testis",
          "Idiopathic scrotal edema"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q69",
          "discriminator": "",
          "trap": "B) Epididymitis: different presentation. · C) Inguinal hernia: different examination. · D) Trauma: different mechanism.",
          "rule": "Testicular pain in child = testicular torsion"
        }
      },
      {
        "q": "A diabetic patient with valvular heart disease is planned for mesh hernioplasty for left sided inguinal hernia. The best time for antibiotic administration pre-operatively is?",
        "options": [
          "At the time of surgical incision",
          "One day before surgery",
          "1 hour before surgery",
          "4 hours before surgery",
          "2 hours before surgery"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q70",
          "discriminator": "",
          "trap": "B) Cardiac only: ignores hernia. · C) Orthopedic: ignores cardiac. · D) Gastroenterology: misses surgical needs.",
          "rule": "Diabetic + valvular disease + hernia = surgical planning"
        }
      },
      {
        "q": "A 38-year-old man presents with a 5-day history of worsening fever and spreading redness over his left hand following a road traffic accident. On examination, he is febrile and tachycardic. The dorsum of the left hand shows erythema, palpable crepitus, foul-smelling discharge, and evidence of muscle necrosis. Laboratory investigations reveal marked leukocytosis. Which of the following organisms is most likely implicated?",
        "options": [
          "Staphylococcus aureus",
          "Group A beta hemolytic Streptococcus",
          "Pseudomonas aeruginosa",
          "Clostridium Welchii"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q71",
          "discriminator": "",
          "trap": "B) Erysipelas: different borders. · C) Abscess: fluctuance, not spreading. · D) Necrotizing fasciitis: severe, different presentation.",
          "rule": "Fever + spreading redness = cellulitis"
        }
      },
      {
        "q": "A 31 year old male presented to surgical emergency with history of fall from bike. On examination, the right shoulder joint is tender and patient is unable to perform movements at shoulder joint. Which of following types of shoulder dislocation is most common?",
        "options": [
          "Medial",
          "Anterior",
          "Lateral",
          "Posterior",
          "Superior"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q73",
          "discriminator": "",
          "trap": "B) Sprain: different mechanism. · C) Dislocation: different examination. · D) Fracture: specific, different presentation.",
          "rule": "Fall from bike + injury = trauma assessment"
        }
      },
      {
        "q": "Which of the following statements if patient should go immediately to surgery in Crohn's disease?",
        "options": [
          "Abdominal mass",
          "Intestinal obstruction",
          "Intestinal bacterial overgrowth",
          "Fistula formation"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q90",
          "discriminator": "",
          "trap": "B) Medical management only: doesn't address emergency. · C) Endoscopic treatment: not for surgical emergency. · D) Observation: inadequate for emergency.",
          "rule": "Crohn's + surgical emergency = obstruction/abscess"
        }
      },
      {
        "q": "Sudden right lower limb pain. Diminished sensation + altered motor. Pt on anticoagulant for afib. Best next step:",
        "options": [
          "CTA",
          "US",
          "Embolectomy"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q93",
          "discriminator": "",
          "trap": "B) DVT: venous, not arterial. · C) Nerve compression: different mechanism. · D) Compartment syndrome: different presentation. Note: Stem/truncated recall (3 options). Pattern-weighted.",
          "rule": "Limb pain + anticoagulant + sensory/motor loss = acute arterial occlusion"
        }
      },
      {
        "q": "First line treatment of tenia pedis (athletes foot):",
        "options": [
          "Systemic ketoconazole",
          "Topical antifungal",
          "Topical terbinafine"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q95",
          "discriminator": "",
          "trap": "B) Oral fluconazole: not first-line for dermatophyte. · C) Topical clotrimazole: effective but terbinafine preferred. · D) Topical ketoconazole: less effective. Note: Stem/truncated recall (3 options). Pattern-weighted.",
          "rule": "Tinea pedis first-line = topical terbinafine"
        }
      },
      {
        "q": "A 30-year-old woman presents with a painless lump in her left breast. She has a history of a similar breast lump in the past. Her grandmother was diagnosed with breast cancer at 70 years of age. On examination, there is a 1 cm x 1 cm, smooth, firm, discrete, and mobile mass in the outer quadrant of the left breast. What is the single most likely diagnosis?",
        "options": [
          "Breast cyst",
          "Breast carcinoma",
          "Fibroadenoma",
          "Sebaceous cyst",
          "Breast abscess"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q96",
          "discriminator": "",
          "trap": "B) Fibroadenoma: different presentation. · C) Cyst: different mechanism. · D) Lipoma: different presentation.",
          "rule": "Painless breast lump + history = breast cancer"
        }
      },
      {
        "q": "A 47-year-old man presents to the accident and emergency department with full-thickness burns calculating up to 10% of his lower limbs from steam pipe. Analgesia has been given. What is the most appropriate immediate management?",
        "options": [
          "Discharge home with analgesia and follow up in clinic",
          "Escharotomy",
          "Admit to general ward",
          "Intravenous fluids",
          "Refer to burns unit"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q97",
          "discriminator": "",
          "trap": "B) Superficial burn: different management. · C) Chemical burn: different mechanism. · D) Electrical burn: different presentation.",
          "rule": "Full-thickness burn + A&E = burns management"
        }
      },
      {
        "q": "A 36-year-old woman presents with a 3-month history of spontaneous bloody discharge from her right nipple. Examination reveals a small retroareolar nodule, and targeted pressure on the nipple-areolar complex at the 3 o'clock position reproduces the bloody discharge. Mammography is normal. What is the most likely diagnosis?",
        "options": [
          "Intraductal carcinoma",
          "Breast cyst",
          "Carcinoma in situ",
          "Fat necrosis",
          "Intraductal papilloma"
        ],
        "answer": 4,
        "layers": {
          "concept": "Q98",
          "discriminator": "",
          "trap": "B) Intraductal papilloma: different presentation. · C) Mastitis: different mechanism. · D) Fibrocystic changes: different presentation.",
          "rule": "Bloody nipple discharge + 3 months = breast cancer"
        }
      },
      {
        "q": "A female patient presents with a swelling on the right side of her neck that moves with deglutition but does not move on tongue protrusion. She is asymptomatic, her thyroid function tests are normal, and her mother was previously treated for thyroid carcinoma. Which of the following is the most appropriate next step in investigation?",
        "options": [
          "CT scan of the neck",
          "PET scan",
          "Neck ultrasound",
          "Thyroid scintigraphy",
          "Fine needle aspiration cytology (FNAC)"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q100",
          "discriminator": "",
          "trap": "B) Lymphadenopathy: doesn't move with swallowing. · C) Lipoma: different presentation. · D) Cystic hygroma: different mechanism.",
          "rule": "Neck swelling + moves with swallowing = thyroid nodule"
        }
      },
      {
        "q": "A 30-year-old man presents to the clinic following a deep laceration to his anterior wrist. Physical examination reveals weakness in thumb opposition and flattening of the thenar eminence. Which of the following clinical features is characteristic of this nerve injury?",
        "options": [
          "Footdrop",
          "Claw hand",
          "Ape hand",
          "Wrist drop"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q102",
          "discriminator": "",
          "trap": "B) Simple wound closure: insufficient for deep laceration. · C) Amputation: last resort. · D) Skin graft: doesn't address deep structures.",
          "rule": "Deep wrist laceration = tendon/nerve/vascular repair"
        }
      },
      {
        "q": "A 65-year-old man with long-standing osteoarthritis managed on daily NSAIDs presents with progressive fatigue and dyspnea on exertion. On examination he is pale, and a stool guaiac test is positive. Laboratory studies reveal a hemoglobin of 7.2 g/dL. What is the most likely cause of his anemia?",
        "options": [
          "Upper gastrointestinal bleeding",
          "Nutritional deficiency",
          "Hemolysis",
          "Bone marrow suppression"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q104",
          "discriminator": "",
          "trap": "B) Cardiovascular: different NSAID complication. · C) Renal: different mechanism. · D) Hepatic: different presentation.",
          "rule": "NSAID + osteoarthritis + GI = NSAID complications"
        }
      },
      {
        "q": "A 52-year-old woman underwent a hysterectomy through a midline abdominal incision. A few months later, she presents with a bulge at the incision site, diagnosed as an incisional hernia. What is the most appropriate treatment?",
        "options": [
          "Conservative management",
          "Laparoscopic hernia repair",
          "Herniorrhaphy (non-mesh repair)",
          "Open mesh repair"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q107",
          "discriminator": "",
          "trap": "B) Pfannenstiel: different incision. · C) Laparoscopic: different approach. · D) Vaginal: different approach.",
          "rule": "Hysterectomy + midline incision = surgical technique"
        }
      },
      {
        "q": "A 65-year-old diabetic patient underwent foot surgery. One month later, the surgical wound has still not healed. What is the most likely cause?",
        "options": [
          "Poor hygiene",
          "Old age",
          "Decreased venous supply",
          "Delayed wound healing due to diabetes"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q108",
          "discriminator": "",
          "trap": "B) Cardiac complication: different mechanism. · C) Renal complication: different presentation. · D) Neuropathy: different mechanism.",
          "rule": "Diabetic foot surgery + wound = diabetic foot complications"
        }
      },
      {
        "q": "Which of the following is the most accurate investigation for TNM staging of esophageal carcinoma?",
        "options": [
          "CT scan of the chest",
          "Upper GI endoscopy",
          "Endoscopy",
          "Intraluminal (endoscopic) ultrasonography (EUS)"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q111",
          "discriminator": "",
          "trap": "B) CT scan: less accurate for T staging. · C) MRI: not standard for esophageal. · D) PET scan: different purpose.",
          "rule": "TNM staging for esophageal cancer = endoscopic ultrasound"
        }
      },
      {
        "q": "After a skin graft is taken, in how many weeks does the donor site typically heal?",
        "options": [
          "3 weeks",
          "2 weeks",
          "4 weeks",
          "1 week"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q112",
          "discriminator": "",
          "trap": "B) 1 week: too fast. · C) 4-5 weeks: too slow. · D) 6 weeks: too slow.",
          "rule": "Skin graft donor site healing = 2-3 weeks"
        }
      },
      {
        "q": "A Double J (DJ) stent is commonly used in which of the following surgical specialties?",
        "options": [
          "Cardiology",
          "Neurology",
          "Gastroenterology",
          "Ureteroscopy"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q114",
          "discriminator": "",
          "trap": "B) Cardiothoracic: different specialty. · C) Orthopedic: different specialty. · D) General surgery: different specialty.",
          "rule": "Double J stent = urology"
        }
      },
      {
        "q": "A patient has recently undergone thyroidectomy and now presents with dyspnea, hoarseness of voice, and pain radiating to the tip of the right shoulder. Laryngoscopy reveals vocal cord paresis. What is the most immediate next step in management?",
        "options": [
          "Start corticosteroids",
          "Perform tracheostomy",
          "Wait for spontaneous recovery",
          "Reopen surgical wound immediately"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q116",
          "discriminator": "",
          "trap": "B) Hypothyroidism: different mechanism. · C) Bleeding: different complication. · D) Infection: different complication.",
          "rule": "Thyroidectomy + hoarseness + dyspnea = recurrent laryngeal nerve injury"
        }
      },
      {
        "q": "A patient undergoing thyroidectomy suddenly develops a drop in end-tidal CO2 (ETCO2) to 20 mmHg and a concurrent drop in oxygen saturation. What is the most likely cause?",
        "options": [
          "Pneumothorax",
          "Bronchospasm",
          "Atelectasis",
          "Endotracheal tube (ETT) displacement"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q124",
          "discriminator": "",
          "trap": "B) Hypothermia: different mechanism. · C) Ventilator malfunction: different cause. · D) Pneumothorax: different presentation.",
          "rule": "Thyroidectomy + ETCO2 drop = hypocalcemia/cellular metabolism"
        }
      },
      {
        "q": "A patient with a known case of prostate cancer presents for follow-up. On digital rectal examination (DRE), what is the most likely finding?",
        "options": [
          "Firm, nodular, asymmetrical prostate",
          "Smooth, tender prostate",
          "Fluctuant, boggy prostate",
          "Soft, enlarged, symmetrical prostate"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q126",
          "discriminator": "",
          "trap": "B) BPH: different presentation. · C) Prostatitis: different mechanism. · D) Bladder cancer: different presentation.",
          "rule": "Prostate cancer + DRE = staging"
        }
      }
    ]
  },
  {
    "id": "anatomy",
    "name": "Anatomy",
    "questions": [
      {
        "q": "At which anatomical level is the sternal angle (Angle of Louis) located relative to the vertebral column?",
        "options": [
          "S2,3",
          "Dorsal medulla",
          "T8",
          "T7",
          "Body of 4,5 thoracic vertebra"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q19",
          "discriminator": "",
          "trap": "A) T2/T3: too high. · B) T3/T4: close but incorrect. · D) T5/T6: too low.",
          "rule": "Sternal angle (Angle of Louis) = T4/T5 disc level"
        }
      },
      {
        "q": "What is the most prevalent fingerprint pattern?",
        "options": [
          "Loop",
          "Whorl",
          "Arch",
          "Composite"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q61",
          "discriminator": "",
          "trap": "B) Whorls: second most common. · C) Arches: least common. · D) Composite: not the most common.",
          "rule": "Most common fingerprint pattern = loops"
        }
      },
      {
        "q": "Inguinal injury affecting knee extension, abduction, area overlying medial thigh, medial leg and medial ankle skin. What affected nerve?",
        "options": [
          "Saphenous",
          "Obturator nerve",
          "Femoral nerve"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q79",
          "discriminator": "",
          "trap": "B) Obturator nerve: different distribution. · C) Sciatic nerve: different distribution. · D) Lateral cutaneous nerve: different area.",
          "rule": "Inguinal injury + knee extension + medial thigh = femoral nerve"
        }
      },
      {
        "q": "Which joint is primarily responsible for the eversion and inversion movements of the foot?",
        "options": [
          "Distal tibiofibular joint",
          "Subtalar joint",
          "Calcaneocuboid joint",
          "Ankle joint"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q122",
          "discriminator": "",
          "trap": "B) Ankle joint: different movement. · C) Midtarsal joint: different movement. · D) Metatarsophalangeal joint: different movement.",
          "rule": "Eversion/inversion of foot = subtalar joint"
        }
      }
    ]
  },
  {
    "id": "ophthalmology",
    "name": "Ophthalmology",
    "questions": [
      {
        "q": "You are the house officer on call in ophthalmology department and a patient comes to you with some unknown chemical (ELFY, glue or any acidic/basic chemical) splashed in eye. There is diffuse conjunctival perfusion and pain. What is your initial management?",
        "options": [
          "Slit lamp examination with fluorescein dye",
          "Wash with 1L sodium bicarbonate",
          "Patch eye after instilling with steroid eye drops",
          "Copious irrigation of eye with normal saline"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q20",
          "discriminator": "",
          "trap": "A) Glaucoma: increased IOP, no RAPD in early. · B) Cataract: gradual vision loss, no RAPD. · C) Retinal detachment: no RAPD pattern.",
          "rule": "Eye exam + RAPD = optic neuritis"
        }
      },
      {
        "q": "A young man presents with 3 days history of red watering eyes, conjunctival follicles and foreign body sensation. On examination, there is preauricular lymphadenopathy. There is no sexual contact. The likely diagnosis is",
        "options": [
          "Uveitis",
          "Pterygium",
          "Viral conjunctivitis",
          "Keratitis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q33",
          "discriminator": "",
          "trap": "B) Bacterial conjunctivitis: purulent discharge. · C) Viral conjunctivitis: different follicle pattern. · D) Allergic conjunctivitis: itching, not watering.",
          "rule": "Red watering eyes + follicles = chlamydial conjunctivitis"
        }
      },
      {
        "q": "A 35-year-old woman presents with ptosis and diplopia that worsen towards the end of the day. Her symptoms characteristically improve after periods of rest. Which of the following is the single most appropriate next step in management?",
        "options": [
          "Plasma exchange",
          "Diaminopyridine",
          "Cyclophosphamide",
          "Pyridostigmine"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q134",
          "discriminator": "",
          "trap": "B) Cranial nerve palsy: different pattern. · C) Graves' disease: different presentation. · D) Botulism: different mechanism.",
          "rule": "Ptosis + diplopia + worse at end of day = myasthenia gravis"
        }
      }
    ]
  },
  {
    "id": "ent",
    "name": "ENT",
    "questions": [
      {
        "q": "Which artery provides the primary arterial blood supply to the lateral wall of the nasal cavity?",
        "options": [
          "Sphenopalatine Artery",
          "Posterior Ethmoidal Artery",
          "Maxillary Artery",
          "Anterior Ethmoidal Artery"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q26",
          "discriminator": "",
          "trap": "A) Facial artery: supplies anterior nasal septum. · B) Ophthalmic artery: supplies nasal bridge. · D) Greater palatine artery: supplies hard palate.",
          "rule": "Lateral nasal wall blood supply = sphenopalatine artery"
        }
      },
      {
        "q": "A 7-year-old boy presents with a 2-week history of repetitive sneezing, clear nasal discharge, and itchy eyes during the spring season. Physical examination reveals pale, boggy nasal mucosa. Which immunoglobulin is primarily involved in mediating this patient's condition?",
        "options": [
          "IgD",
          "IgM",
          "IgE",
          "IgA",
          "IgG"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q27",
          "discriminator": "",
          "trap": "B) Viral rhinitis: purulent discharge, not clear. · C) Bacterial sinusitis: unilateral, purulent. · D) Nasal polyps: bilateral, not in young children.",
          "rule": "Child + sneezing + clear discharge + conjunctival folds = allergic rhinitis"
        }
      }
    ]
  },
  {
    "id": "obstetrics-gynaecology",
    "name": "Obstetrics & Gynaecology",
    "questions": [
      {
        "q": "A 35-year-old woman, gravida 3, presents to the antenatal clinic with a history of two previous stillbirths at term involving macrosomic infants. A 50 g 1-hour oral glucose challenge test demonstrates a blood glucose level of 140 mg/dL. What is the most appropriate investigation to confirm the diagnosis of diabetes?",
        "options": [
          "Urine analysis",
          "Blood sugar profile",
          "HbA1c",
          "Oral Glucose Tolerance Test (OGTT)",
          "Random blood sugar"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q31",
          "discriminator": "",
          "trap": "B) Chromosomal abnormality: first trimester loss. · C) Uterine anomaly: structural cause. · D) Cervical incompetence: second trimester loss.",
          "rule": "Gravida + recurrent miscarriage = antiphospholipid syndrome"
        }
      },
      {
        "q": "A 32-year-old pregnant woman at 34 weeks of gestation presents with sudden-onset heavy vaginal bleeding accompanied by a systemic coagulation disorder. What is the immediate initial step in the management of this patient?",
        "options": [
          "Evacuation of the uterus",
          "Streptokinase",
          "Platelet transfusion",
          "Blood transfusion",
          "Heparin therapy"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q40",
          "discriminator": "",
          "trap": "B) Placenta previa: painless bleeding. · C) Uterine rupture: different mechanism. · D) Vasa previa: fetal blood, not maternal.",
          "rule": "Pregnancy + sudden vaginal bleeding + pain = placental abruption"
        }
      },
      {
        "q": "A 39-year-old woman (P3+0) presents with heavy menstrual bleeding. She has regular 7-day cycles occurring every 30 days. Her BMI is 32 kg/m2 and her hemoglobin level is 10 g/dL. Which of the following is the most appropriate treatment of choice?",
        "options": [
          "Hysterectomy",
          "Combined oral contraceptive pill",
          "GnRH analogue",
          "Danazol",
          "Antiprostaglandins & antifibrinolytics"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q43",
          "discriminator": "",
          "trap": "B) Fibroids: structural cause, different presentation. · C) Endometrial polyp: structural. · D) Adenomyosis: different symptoms.",
          "rule": "Heavy menstrual bleeding + regular cycles = dysfunctional uterine bleeding"
        }
      },
      {
        "q": "A pregnant woman at 37 weeks of gestation presents with rapid weight gain, bilateral lower extremity edema, and shortness of breath. Her blood pressure is persistently elevated at 160-165/90-100 mmHg on repeat measurements. Urinalysis demonstrates 2+ proteinuria. What is the most likely diagnosis?",
        "options": [
          "Chronic Hypertension",
          "Pre Eclampsia",
          "Gestational Hypertension",
          "HELLP Syndrome"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q77",
          "discriminator": "",
          "trap": "B) Gestational diabetes: different symptoms. · C) Normal pregnancy: no rapid weight gain. · D) Placenta previa: different presentation.",
          "rule": "Pregnancy + rapid weight gain + edema = preeclampsia"
        }
      },
      {
        "q": "A 28-year-old woman at 8 weeks gestation presents with a 12-hour history of vaginal bleeding and severe lower abdominal pain. She reports passing tissue per vaginam prior to arrival. On pelvic examination, the internal cervical os is dilated to 1 cm. What is the most likely diagnosis?",
        "options": [
          "Complete abortion",
          "Threatened abortion",
          "Incomplete abortion",
          "Missed abortion"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q91",
          "discriminator": "",
          "trap": "B) Inevitable abortion: different presentation. · C) Complete abortion: different mechanism. · D) Ectopic pregnancy: different location.",
          "rule": "8 weeks + vaginal bleeding = threatened abortion"
        }
      },
      {
        "q": "Female with amenorrhea for 6 weeks, pregnancy test positive, presented with abdominal pain, (can't recall if there was bleeding or not), US showed no intrauterine pregnancy with minimal fluid in cul-de-sac and mass of 1.2 cm in tube. She was vitally stable. What's your action?",
        "options": [
          "Salpingostomy",
          "Salpingectomy",
          "Methotrexate"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q92",
          "discriminator": "",
          "trap": "B) Threatened abortion: different location. · C) Molar pregnancy: different presentation. · D) Normal pregnancy: no abdominal pain. Note: Stem/truncated recall (3 options). Pattern-weighted.",
          "rule": "Amenorrhea + positive test + abdominal pain = ectopic pregnancy"
        }
      },
      {
        "q": "Which of the following is a known complication associated with intrauterine contraceptive device (IUCD) use?",
        "options": [
          "Oligomenorrhea",
          "Pelvic infection",
          "Nulliparity",
          "Amenorrhea"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q118",
          "discriminator": "",
          "trap": "B) Menorrhagia: different complication. · C) Infertility: different mechanism. · D) Ectopic pregnancy: different complication.",
          "rule": "IUCD complication = perforation/infection"
        }
      }
    ]
  },
  {
    "id": "community-medicine",
    "name": "Community Medicine",
    "questions": [
      {
        "q": "In triage categorization after a disaster, which color is designated for patients with minor injuries who are not urgently in need of care?",
        "options": [
          "Yellow",
          "Orange",
          "Red",
          "Black",
          "Green"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q42",
          "discriminator": "",
          "trap": "A) Red: immediate, life-threatening. · B) Blue/black: deceased/minimal. · D) Green: walking wounded. · E) Yellow is correct for delayed treatment.",
          "rule": "Triage: yellow = delayed/minor injuries"
        }
      }
    ]
  },
  {
    "id": "pathology",
    "name": "Pathology",
    "questions": [
      {
        "q": "What is the primary microorganism implicated in urinary tract infections (UTIs)?",
        "options": [
          "Enterococcus",
          "Actinomyces",
          "All of them",
          "Clostridium difficile"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q60",
          "discriminator": "",
          "trap": "B) Klebsiella: less common UTI pathogen. · C) Proteus: less common. · D) Enterococcus: less common.",
          "rule": "Most common UTI pathogen = E. coli"
        }
      },
      {
        "q": "A patient with a known history of Chronic Myeloid Leukemia (CML) has died. What is the most likely cause of death in patients with CML?",
        "options": [
          "Repeated blood transfusion complications",
          "Blast crisis (progression to acute leukemia)",
          "Hemorrhage",
          "Infection"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q125",
          "discriminator": "",
          "trap": "B) Chronic phase: not fatal. · C) Accelerated phase: possible but blast crisis more likely. · D) Remission: not fatal.",
          "rule": "CML death = blast crisis/transformed phase"
        }
      }
    ]
  },
  {
    "id": "psychiatry",
    "name": "Psychiatry",
    "questions": [
      {
        "q": "A 30 year old woman has been feeling low and having difficulty in concentrating since her mother passed away 2 months ago. She feels lethargic and tends to have breathlessness and tremors from time to time. What is the most likely diagnosis?",
        "options": [
          "Adjustment disorder",
          "Bereavement",
          "GAD",
          "PTSD",
          "Panic disorder"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q75",
          "discriminator": "",
          "trap": "B) Anxiety disorder: different core symptoms. · C) Bipolar disorder: requires mania. · D) Schizophrenia: different presentation.",
          "rule": "Low mood + concentration difficulty = depression"
        }
      },
      {
        "q": "An adult psychiatric inpatient refuses to take a prescribed essential medication. Believing the treatment is necessary for the patient's wellbeing, the medical team forcefully administers the drug. Which ethical principle is primarily violated by this action?",
        "options": [
          "Beneficence",
          "Non-maleficence",
          "Autonomy",
          "Justice"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q101",
          "discriminator": "",
          "trap": "B) Force medication: violates autonomy. · C) Discharge: inappropriate for acute illness. · D) Restraint: last resort, not first approach.",
          "rule": "Inpatient refusing medication = assess capacity, autonomy vs beneficence"
        }
      }
    ]
  },
  {
    "id": "biochemistry",
    "name": "Biochemistry",
    "questions": [
      {
        "q": "Essential fatty acids deficiency in TPN leads to:",
        "options": [
          "Rashes + facial hairs fall",
          "Loss of vision",
          "Hairs fall",
          "Dry skin + rashes",
          "Dry mouth"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q81",
          "discriminator": "",
          "trap": "B) Vitamin deficiency: different mechanism. · C) Protein deficiency: different presentation. · D) Mineral deficiency: different mechanism.",
          "rule": "Essential fatty acid deficiency in TPN = deficiency signs"
        }
      },
      {
        "q": "Linoleic acid is an essential fatty acid important for growth and development. Deficiency of essential fatty acids can lead to which of the following?",
        "options": [
          "Marasmus",
          "Anemia",
          "Stunted growth",
          "Dermatitis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q120",
          "discriminator": "",
          "trap": "B) Vitamin A deficiency: different symptoms. · C) Protein deficiency: different presentation. · D) Iron deficiency: different symptoms.",
          "rule": "Linoleic acid deficiency = dermatitis, growth failure"
        }
      }
    ]
  },
  {
    "id": "forensic-medicine",
    "name": "Forensic Medicine",
    "questions": [
      {
        "q": "A 50-year-old man is found dead in his home with a single, self-inflicted gunshot wound to the head. When first responders arrive, the revolver is still tightly clasped in his right hand. Which of the following best describes this phenomenon?",
        "options": [
          "Rigor mortis",
          "Secondary relaxation",
          "Instantaneous rigor",
          "Primary rigidity"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q103",
          "discriminator": "",
          "trap": "B) Suicide: requires investigation. · C) Homicide: requires investigation. · D) Accident: requires forensic confirmation.",
          "rule": "Gunshot wound + found dead = forensic investigation"
        }
      },
      {
        "q": "What is the best position for performing gastric lavage in a dead person?",
        "options": [
          "Prone position",
          "Left lateral decubitus",
          "Supine position",
          "Right lateral decubitus"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q106",
          "discriminator": "",
          "trap": "B) Supine: aspiration risk. · C) Right lateral: incorrect position. · D) Trendelenburg: not for cadaver.",
          "rule": "Gastric lavage position in cadaver = left lateral decubitus"
        }
      }
    ]
  },
  {
    "id": "physiology",
    "name": "Physiology",
    "questions": [
      {
        "q": "Damage to the hypothalamus primarily affects which of the following functions?",
        "options": [
          "examM sleep",
          "REM sleep",
          "Short-term memory",
          "Body temperature"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q121",
          "discriminator": "",
          "trap": "B) Cerebral cortex: different function. · C) Brainstem: different function. · D) Cerebellum: different function.",
          "rule": "Hypothalamus damage = autonomic/endocrine dysfunction"
        }
      }
    ]
  }
];
