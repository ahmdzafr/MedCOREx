/* May 2026 · data */
const SUBJECTS = [
  {
    "id": "pharmacology-therapeutics",
    "name": "Pharmacology & Therapeutics",
    "questions": [
      {
        "q": "A 12-year-old boy presents to a neurologist. His mother tells that his child suddenly stops talking and keeps on staring. These episodes last from a few seconds to minutes. Which one of the following drugs would be the best choice to treat the patient?",
        "options": [
          "Carbamazepine",
          "Diazepam",
          "Ethosuximide",
          "Phenytoin"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q1",
          "discriminator": "",
          "trap": "Carbamazepine: First-line for focal seizures and trigeminal neuralgia; may worsen absence seizures. - Diazepam: Used to abort status epilepticus, not for chronic control of absence seizures. - Phenytoin: Used for tonic-clonic and focal seizures; not effective for absence seizures.",
          "rule": "The child has absence (petit mal) seizures characterized by brief staring spells with abrupt loss of awareness lasting seconds. Ethosuximide is the drug of choice for absence seizures; it blocks T-type calcium channels in thalamic neurons responsible for the 3-Hz spike-and-wave discharges."
        }
      },
      {
        "q": "The most common complication of insulin therapy is:",
        "options": [
          "Increased bleeding tendency",
          "Hypoglycemia",
          "Pancreatitis",
          "Severe hypertension"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q2",
          "discriminator": "",
          "trap": "- Increased bleeding tendency: Not a recognised complication of insulin therapy. - Pancreatitis: Associated with GLP-1 agonists and DPP-4 inhibitors, not insulin. - Severe hypertension: Insulin does not cause hypertension; it may cause mild sodium retention.",
          "rule": "Hypoglycemia is by far the most common and clinically significant adverse effect of insulin therapy. It can result from an excess dose, skipped meals, or unexpected physical activity, and presents with sweating, tremors, palpitations, confusion, and in severe cases seizures or loss of consciousness."
        }
      },
      {
        "q": "A 40-year-old lady suffering from duodenal ulcer has been prescribed a drug once daily that effectively reduces acid secretion for 24 hours. Which of the following drugs is most likely prescribed to her?",
        "options": [
          "Pirenzepine",
          "Cimetidine",
          "Esomeprazole",
          "Sucralfate"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q3",
          "discriminator": "",
          "trap": "- Pirenzepine: Selective M1 antimuscarinic; less potent and not used as a once-daily acid suppressor. - Cimetidine: H2-blocker; less potent than PPIs and usually requires multiple daily doses. - Sucralfate: Mucosal protectant; does not reduce acid secretion and needs multiple daily doses.",
          "rule": "Esomeprazole is a proton-pump inhibitor that irreversibly blocks H+/K+-ATPase on parietal cells, producing sustained acid suppression for 24 hours. This long duration makes it suitable for once-daily dosing in peptic ulcer disease and GERD."
        }
      },
      {
        "q": "A 15-year-old girl with a childhood history of asthma is brought to emergency room with complaints of cough, and difficulty in breathing. On examination she has dyspnea and widespread rhonchi over her chest. Which one of the following inhaled drugs can be given to rapidly reverse her symptoms?",
        "options": [
          "Albuterol",
          "Cromolyn",
          "Prednisone",
          "Theophylline"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q4",
          "discriminator": "",
          "trap": "- Cromolyn: Mast-cell stabiliser used for prophylaxis, not acute relief. - Prednisone: Systemic corticosteroid; anti-inflammatory effect takes several hours. - Theophylline: Narrow therapeutic index; not first-line and slow in onset compared with SABA.",
          "rule": "Albuterol (salbutamol) is a short-acting beta-2 agonist (SABA) and the first-line reliever for acute asthma exacerbations. Inhaled SABA acts within minutes to relax bronchial smooth muscle and reverse bronchospasm."
        }
      },
      {
        "q": "A female patient of epilepsy is well controlled with one of the antiepileptic agents, but the adverse effects are manifested in the form of coarse facial features, hirsutism, gingival hyperplasia & osteomalacia. Which of the following drugs is responsible for these adverse effects?",
        "options": [
          "Carbamazepine",
          "Phenytoin",
          "Primidone",
          "Valproate"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q5",
          "discriminator": "",
          "trap": "- Carbamazepine: Causes SIADH, agranulocytosis, and Stevens-Johnson syndrome. - Primidone: Causes sedation and behavioural changes, not these cosmetic effects. Valproate: Causes hepatotoxicity, weight gain, alopecia, and neural tube defects.",
          "rule": "Phenytoin classically causes gingival hyperplasia, hirsutism, coarse facial features, and osteomalacia (through induction of vitamin D metabolism). Other recognised adverse effects include megaloblastic anaemia and cerebellar ataxia at toxic levels."
        }
      },
      {
        "q": "Which of the following drugs is suitable for a taxi driver to be taken in the morning for control of repeated sneezing?",
        "options": [
          "Diphenhydramine",
          "Fexofenadine",
          "Chlorpheniramine",
          "Promethazine"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q6",
          "discriminator": "",
          "trap": "- Diphenhydramine: First-generation; strongly sedating. - Chlorpheniramine: First-generation; causes sedation. - Promethazine: First-generation; profoundly sedating, contraindicated for driving.",
          "rule": "Fexofenadine is a second-generation non-sedating H1 antihistamine. It does not cross the blood-brain barrier appreciably and so does not impair alertness, making it appropriate for drivers and operators of machinery."
        }
      },
      {
        "q": "A 22-year-old man, who frequently backpacks, complains of diarrhea and fatigue. Examination of stool specimens shows bi-nucleate organisms with four flagella. Which one of the following drugs would be effective in treating this patient's infestation?",
        "options": [
          "Metronidazole",
          "Quinidine",
          "Sulfadoxine",
          "Stibogluconate"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q7",
          "discriminator": "",
          "trap": "- Quinidine: Antiarrhythmic, historically used for severe malaria; no role in Giardia. - Sulfadoxine: Used in combination for malaria prophylaxis. Stibogluconate: Pentavalent antimony for leishmaniasis.",
          "rule": "The description fits Giardia lamblia infection (pear-shaped binucleate flagellate) acquired from contaminated water during backpacking. Metronidazole is the drug of choice; it is activated to a reactive intermediate in anaerobic organisms and damages parasite DNA."
        }
      },
      {
        "q": "An 18-year-old girl presents to emergency room with history of suicidal attempt with Alprazolam. An antidote is administered along with gastric lavage and other supportive measures. Which of the following drugs is most likely to be given in this patient?",
        "options": [
          "Flumazenil",
          "Fomepizole",
          "Naltrexone",
          "Varenicline"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q8",
          "discriminator": "",
          "trap": "- Fomepizole: Antidote for methanol or ethylene glycol poisoning. - Naltrexone: Opioid antagonist used in opioid and alcohol dependence. Varenicline: Partial nicotinic agonist for smoking cessation.",
          "rule": "Alprazolam is a benzodiazepine. Flumazenil is a competitive benzodiazepine receptor antagonist used as a specific antidote for benzodiazepine overdose, especially when respiratory depression is present. It must be used cautiously because it can precipitate seizures in chronic users."
        }
      },
      {
        "q": "During general anesthesia, a patient develops malignant hyperthermia. The drug of choice is:",
        "options": [
          "Dantrolene",
          "Succinylcholine",
          "Propofol",
          "Atropine"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q56",
          "discriminator": "",
          "trap": "- Succinylcholine: A TRIGGER of malignant hyperthermia, not the treatment. - Propofol: Safe to use but does not treat the crisis. - Atropine: An antimuscarinic; no role in malignant hyperthermia.",
          "rule": "Dantrolene is the specific antidote for malignant hyperthermia - a life-threatening hypermetabolic crisis triggered by volatile anaesthetics and succinylcholine in susceptible individuals (ryanodine receptor mutation). Dantrolene inhibits calcium release from the sarcoplasmic reticulum. Management also includes stopping the trigger, active cooling, and treating hyperkalaemia and acidosis."
        }
      },
      {
        "q": "A 40-year-old man has been started ATT for pulmonary tuberculosis. He developed joint pains 3-weeks after starting treatment. Which of the following drug is responsible?",
        "options": [
          "INH",
          "Rifampin",
          "Pyrazinamide",
          "Ethambutol"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q127",
          "discriminator": "",
          "trap": "- INH: Peripheral neuropathy (give pyridoxine prophylactically) and hepatotoxicity. - Rifampin: Hepatotoxicity, orange discoloration of body fluids, drug interactions. - Ethambutol: Optic neuritis (red-green colour vision impairment).",
          "rule": "Pyrazinamide commonly causes hyperuricaemia by inhibiting renal urate excretion, which may precipitate gout-like arthralgia or, in predisposed individuals, an acute gouty attack. Other adverse effects include hepatotoxicity. Symptoms usually respond to NSAIDs; offending drug is continued if disease severity dictates."
        }
      },
      {
        "q": "A 65-year-old man with chronic stable angina is started on a new medication to prevent anginal attacks. He reports fatigue and mild bradycardia on follow-up. Which class of drugs is most likely responsible?",
        "options": [
          "Beta-blockers",
          "Nitrates",
          "ACE inhibitors",
          "Ranolazine"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q137",
          "discriminator": "",
          "trap": "- Nitrates: Cause headache and hypotension, not bradycardia. - ACE inhibitors: Cause cough and hyperkalaemia, not bradycardia. Ranolazine: Modulates late sodium current; does not affect heart rate significantly.",
          "rule": "Beta-blockers (e.g., bisoprolol, atenolol) are first-line antianginal agents. They reduce heart rate and myocardial oxygen demand, but cause fatigue, bradycardia, cold extremities, and bronchospasm. They are contraindicated in severe asthma and decompensated heart failure."
        }
      },
      {
        "q": "Cough is a typical side effect of:",
        "options": [
          "Angiotensin receptor blockers",
          "ACE Inhibitors",
          "Beta blockers",
          "Loop Diuretics"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q142",
          "discriminator": "",
          "trap": "- ARBs: Do NOT cause cough - they are alternatives when ACEi-induced cough develops. - Beta-blockers: Cause bronchospasm in asthmatics, not characteristic cough. Loop diuretics: Cause hypokalaemia and hypovolaemia; no cough.",
          "rule": "ACE inhibitors (e.g., ramipril, lisinopril) cause dry cough in 5-20% of users by reducing bradykinin breakdown, leading to accumulation in the lungs. Substitution with an ARB (which does not affect bradykinin) usually resolves the cough."
        }
      },
      {
        "q": "A patient of Pulmonary Tuberculosis is prescribed Anti Tuberculous Therapy. Which of the following vitamins should he be advised in addition to the improvement in nutrition?",
        "options": [
          "Niacin",
          "Pyridoxine",
          "Riboflavin",
          "Thiamine"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q147",
          "discriminator": "",
          "trap": "- Niacin: For pellagra; not specifically needed in ATT. - Riboflavin: Not depleted by ATT. - Thiamine: Not depleted by ATT.",
          "rule": "Isoniazid (INH), a key component of ATT, causes pyridoxine (vitamin B6) deficiency by interfering with its metabolism, leading to peripheral neuropathy. Prophylactic pyridoxine (10-25 mg/day) is given to all patients on INH, especially in those at risk (diabetics, alcoholics, malnourished, pregnant women)."
        }
      },
      {
        "q": "Activated charcoal is frequently used in the management of poisoning cases. Its mechanism of action is:",
        "options": [
          "Hydrolysis of poison",
          "Dilution of poison",
          "Adsorption of poison",
          "Neutralization of poison"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q181",
          "discriminator": "",
          "trap": "- Hydrolysis: Chemical breakdown - not the mechanism. - Dilution: Not by charcoal (water/milk does that). - Neutralisation: Acid-base concept; not charcoal's action.",
          "rule": "Activated charcoal acts by adsorption - the toxin sticks to the large surface area of charcoal particles in the GI tract, reducing systemic absorption. It is most effective within 1-2 hours of ingestion. It does NOT bind iron, lithium, alcohols, hydrocarbons, strong acids/alkalis or cyanide."
        }
      }
    ]
  },
  {
    "id": "ophthalmology",
    "name": "Ophthalmology",
    "questions": [
      {
        "q": "A middle aged worker presents to you with accidental exposure of eye to battery acid. What immediate step would you take?",
        "options": [
          "Take detailed history",
          "Complete physical examination",
          "Checking visual acuity",
          "Copious irrigation of eye"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q9",
          "discriminator": "",
          "trap": "- Take detailed history: Important but never before initiating irrigation. - Complete physical examination: Delays sight-saving irrigation. - Checking visual acuity: Done after irrigation has started.",
          "rule": "Chemical injury of the eye is an ophthalmic emergency. Immediate copious irrigation with normal saline (or clean water if unavailable) for at least 15-30 minutes is the single most important step to dilute and remove the chemical and minimise damage. History and examination follow once irrigation has begun."
        }
      },
      {
        "q": "Decreased near vision after the age of 40 years is most commonly caused by:",
        "options": [
          "Myopia",
          "Macular Degeneration",
          "Presbyopia",
          "Keratoconus"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q10",
          "discriminator": "",
          "trap": "- Myopia: Difficulty with distance vision, not specifically age-related. - Macular degeneration: Affects central vision generally, more common over 60 and causes distortion. - Keratoconus: Progressive corneal thinning, usually in young adults; causes irregular astigmatism.",
          "rule": "Presbyopia is the age-related loss of accommodation due to reduced lens elasticity. It typically begins around age 40 and causes progressive difficulty with near work, corrected with reading glasses (convex lenses)."
        }
      },
      {
        "q": "A myopic patient presents with curtain falling in front of vision, preceded by flashes of light. What is the most likely diagnosis?",
        "options": [
          "Age related Macular Degeneration",
          "Myopic Degeneration",
          "Retinal Detachment",
          "Central Retinal Vein Occlusion"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q11",
          "discriminator": "",
          "trap": "- ARMD: Causes central scotoma and metamorphopsia, not a curtain effect. - Myopic degeneration: Causes gradual central visual loss, not sudden curtain. - Central retinal vein occlusion: Sudden painless loss of vision with 'blood and thunder' fundus, no curtain or flashes.",
          "rule": "Photopsia (flashes) followed by a curtain or shadow falling across the visual field is the classic presentation of rhegmatogenous retinal detachment. Myopes are at increased risk because of peripheral retinal thinning. Urgent ophthalmology referral is required."
        }
      },
      {
        "q": "A patient comes to you with pain, redness and photophobia in right eye. Examination shows circum-corneal congestion. Which condition is most likely?",
        "options": [
          "Blepharitis",
          "Bacterial Conjunctivitis",
          "Uveitis",
          "Orbital cellulitis"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q12",
          "discriminator": "",
          "trap": "- Blepharitis: Affects lid margins; not associated with circum-corneal congestion. Bacterial conjunctivitis: Diffuse redness with mucopurulent discharge, not ciliary injection. - Orbital cellulitis: Proptosis, restricted eye movements, fever - not isolated ciliary injection.",
          "rule": "The triad of pain, photophobia, and circum-corneal (ciliary) injection strongly suggests anterior uveitis (iritis). Other features may include miosis and a poorly reactive pupil. Treatment includes topical steroids and cycloplegics."
        }
      },
      {
        "q": "A young boy complains of difficulty in reading white board in the class but has no problem in reading books. What is the most appropriate diagnosis?",
        "options": [
          "Myopia",
          "Hypermetropia",
          "Astigmatism",
          "Presbyopia"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q13",
          "discriminator": "",
          "trap": "- Hypermetropia: Difficulty with near vision in young patients; distance preserved. - Astigmatism: Distortion at all distances, not a clear near vs. distance pattern. - Presbyopia: Age-related near vision loss after 40; not in a young boy.",
          "rule": "Myopia (short-sightedness) causes difficulty seeing distant objects clearly while near vision remains good. The image focuses anterior to the retina due to an excessively long globe or steep cornea, and is corrected with concave (minus) lenses."
        }
      },
      {
        "q": "Which of the following medication immediately lowers intraocular pressure in an attack of acute congestive glaucoma?",
        "options": [
          "Pilocarpine",
          "Timolol",
          "Mannitol",
          "Atropine"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q14",
          "discriminator": "",
          "trap": "- Pilocarpine: Miotic that opens the drainage angle, but its onset is slower than mannitol. - Timolol: Reduces aqueous production but has a more gradual effect. - Atropine: A mydriatic that worsens angle closure - contraindicated.",
          "rule": "IV mannitol is a hyperosmotic agent that draws fluid out of the vitreous and produces rapid, marked reduction of intraocular pressure within minutes. It is used in acute angle-closure glaucoma as part of emergency treatment along with topical pilocarpine, beta-blockers, and acetazolamide."
        }
      },
      {
        "q": "Commonest cause of blindness in Pre-school children is:",
        "options": [
          "Maternal Rubella",
          "Vit A deficiency",
          "Accidental injury",
          "Congenital cataract"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q145",
          "discriminator": "",
          "trap": "Maternal rubella: Causes congenital cataract; less prevalent than VAD globally. - Accidental injury: Important but lower incidence than VAD. - Congenital cataract: Important cause but less common than VAD.",
          "rule": "Vitamin A deficiency is the commonest cause of preventable childhood blindness worldwide, especially in low- and middle-income countries. It causes xerophthalmia (night blindness, conjunctival/corneal dryness, Bitot spots, keratomalacia). WHO recommends vitamin A supplementation programmes."
        }
      }
    ]
  },
  {
    "id": "paediatrics",
    "name": "Paediatrics",
    "questions": [
      {
        "q": "A 10-month-old child is brought to the primary health care center with a history of cough for 3 days. On examination, the child has fast breathing (RR = 56/min), chest in-drawing, and is able to drink normally. There are no danger signs. What is the most appropriate classification and management according to IMNCI?",
        "options": [
          "Severe pneumonia - Refer urgently and give first dose of injectable antibiotics",
          "Pneumonia - Treat with oral antibiotics at home",
          "No pneumonia - Give only symptomatic treatment",
          "Very severe disease - Admit and give IV fluid"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q15",
          "discriminator": "",
          "trap": "- Pneumonia (home treatment) applies only when there is fast breathing without chest in-drawing or danger signs. - No pneumonia would require absence of fast breathing and chest in-drawing. - Very severe disease requires a danger sign such as inability to drink, convulsions, or unconsciousness.",
          "rule": "In IMNCI, chest in-drawing in a child 2 months to 5 years (with fast breathing) classifies as severe pneumonia regardless of normal feeding. Management is urgent referral with the first dose of injectable antibiotics (e.g., ampicillin or benzylpenicillin) before transfer. [Resolved Nov 2026 — guideline-dependent] This paper's key is A (severe pneumonia → refer + first dose of injectable antibiotics), which follows the pre-2014 IMCI chart that still teaches chest in-drawing = severe pneumonia. The 2014 IMCI revision reclassifies isolated chest in-drawing WITHOUT danger signs as non-severe pneumonia, treated with oral amoxicillin at home. Both schemes are in current circulation; the key here follows the paper."
        }
      },
      {
        "q": "A 3-year-old boy presents in OPD with short stature, pallor, lean build and abdominal distension. He has a history of chronic diarrhea since late infancy. His height and weight are below the 3rd percentile. Which of the following is the most likely diagnosis?",
        "options": [
          "Abdominal tuberculosis",
          "Celiac disease",
          "Giardiasis",
          "Lactose intolerance"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q16",
          "discriminator": "",
          "trap": "- Abdominal tuberculosis: Usually presents with fever, weight loss, and ascites in older children. - Giardiasis: Causes intermittent diarrhoea but not typically lifelong failure to thrive of this severity. - Lactose intolerance: Diarrhoea relates to dairy intake; does not typically cause profound short stature.",
          "rule": "Chronic diarrhoea since late infancy (typically starting after introduction of wheat/cereals), failure to thrive, abdominal distension, and pallor in a young child are classic features of coeliac disease. Confirmation is by anti-tissue transglutaminase IgA antibodies and small-bowel biopsy."
        }
      },
      {
        "q": "2-year boy presents with sudden onset of weakness of left lower limb following an episode of febrile illness. On examination tone, power and reflexes in the affected limb are diminished. He has not received regular vaccines. Rest of the systemic examination is unremarkable. The most likely diagnosis is:",
        "options": [
          "Encephalitis",
          "Guillain-Barre Syndrome",
          "Poliomyelitis",
          "Transverse myelitis"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q17",
          "discriminator": "",
          "trap": "- Encephalitis: Causes altered consciousness, seizures, focal neurology - not isolated single-limb flaccid weakness. - Guillain-Barre: Symmetric ascending weakness, not single-limb. - Transverse myelitis: Bilateral limb involvement with a sensory level.",
          "rule": "Acute flaccid paralysis (asymmetric, of one limb), preceded by a febrile illness, with reduced tone and absent reflexes in an unvaccinated child, is the classic presentation of paralytic poliomyelitis. Sensation is preserved."
        }
      },
      {
        "q": "Which one of the following vaccines is recommended at birth?",
        "options": [
          "BCG",
          "DPT",
          "Measles vaccine",
          "Rota virus vaccine"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q18",
          "discriminator": "",
          "trap": "- DPT: Given starting at 6 weeks. - Measles: Given at 9 months. - Rotavirus: Given starting at 6 weeks.",
          "rule": "BCG (Bacille Calmette-Guerin) along with OPV-0 and hepatitis B birth dose are given at birth in the EPI schedule. BCG protects against severe forms of childhood tuberculosis such as miliary TB and tubercular meningitis."
        }
      },
      {
        "q": "16-month-old child presented with history of sudden onset of noisy breathing and cough while playing in his play room. On examination he is in respiratory distress, has stridor, respiratory rate 55 breaths/min, temp of 98.6 degF. Chest auscultation revealed wheeze and decreased air entry over the right side of chest. What is the most likely diagnosis?",
        "options": [
          "Acute laryngotracheobronchitis",
          "Acute severe asthma",
          "Foreign body inhalation",
          "Acute epiglottis"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q19",
          "discriminator": "",
          "trap": "- Laryngotracheobronchitis (croup): Preceded by URTI symptoms and barking cough. - Acute asthma: Bilateral wheeze, history of recurrent episodes. - Acute epiglottitis: Toxic child with high fever, drooling and inability to swallow.",
          "rule": "Sudden onset of respiratory distress while playing, with stridor and unilateral decreased air entry in a previously well child, is classic for foreign body inhalation. The absence of fever distinguishes it from infective causes. Urgent rigid bronchoscopy is required."
        }
      },
      {
        "q": "A 6-month child was brought by his mother to emergency department with episode of generalized seizures and fever for last 2 days. On examination temperature is 101 deg F with bulging anterior fontanelle and marked irritability. What is the investigation of choice?",
        "options": [
          "Blood CP",
          "Blood culture",
          "Blood sugar random",
          "Lumbar puncture"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q20",
          "discriminator": "",
          "trap": "- Blood CP: Supportive only; does not confirm meningitis. - Blood culture: Useful but secondary to CSF analysis. - Blood sugar: Routine but does not confirm diagnosis.",
          "rule": "Fever with seizures, bulging anterior fontanelle, and irritability in an infant strongly suggests bacterial meningitis. Lumbar puncture for CSF analysis is the investigation of choice for confirmation; empirical antibiotics should be started without delay."
        }
      },
      {
        "q": "A 5-year-old girl presented in emergency room with history of vomiting, hematemesis and pain   abdomen. She has accidentally taken few iron tablets of her mother yesterday. What is the best treatment modality in this case?",
        "options": [
          "Desferrioxamine",
          "Gastric lavage",
          "Oral activated charcoal",
          "Diuretics"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q21",
          "discriminator": "",
          "trap": "- Gastric lavage: Limited value beyond 1-2 hours; iron tablets often visible on X-ray and may need whole bowel irrigation, not lavage. - Activated charcoal: Does NOT bind iron, lithium or alcohols - ineffective in iron overdose. - Diuretics: Not indicated for iron poisoning.",
          "rule": "Desferrioxamine is the specific chelating antidote for iron poisoning. It binds free iron in plasma forming ferrioxamine, which is excreted in urine. Iron tablet overdose is one of the most serious paediatric poisonings, causing GI haemorrhage, shock and hepatic necrosis."
        }
      },
      {
        "q": "A 2-year-old child is brought with delayed walking and bowing of legs. On examination, there is widening of wrists and a rachitic rosary. Laboratory investigations show low serum calcium, low phosphate, and elevated alkaline phosphatase. What is the most likely underlying cause?",
        "options": [
          "Primary hyperparathyroidism",
          "Vitamin D deficiency",
          "Chronic renal failure causing hypercalcemia",
          "Excess dietary calcium intake"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q22",
          "discriminator": "",
          "trap": "- Primary hyperparathyroidism: Causes hypercalcaemia, not hypocalcaemia. - CRF: Causes renal osteodystrophy with hyperphosphataemia. - Excess dietary calcium: Would cause hypercalcaemia, not rickets.",
          "rule": "Vitamin D deficiency causes nutritional rickets - bowing of legs, widened wrists, rachitic rosary, delayed walking, with low calcium, low phosphate, and elevated alkaline phosphatase. Causes include inadequate sun exposure, low dietary intake, and exclusive breastfeeding without supplementation."
        }
      },
      {
        "q": "A 3-year-old child with cerebral palsy (CP) has limping gait and increased tone in right upper and lower limbs. How would you classify his illness?",
        "options": [
          "Diplegic CP",
          "Hemiplegic CP",
          "Monoplegic CP",
          "Quadriplegic CP"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q23",
          "discriminator": "",
          "trap": "- Diplegic: Both lower limbs primarily affected. - Monoplegic: Only one limb affected. Quadriplegic: All four limbs affected.",
          "rule": "Hemiplegic cerebral palsy involves the upper and lower limb on one side of the body, with the upper limb usually more severely affected than the lower. Common causes include perinatal stroke or unilateral cerebral injury."
        }
      },
      {
        "q": "A neonate was delivered after a difficult and prolonged labor. The mother noticed that the child is not moving the left arm. On examination the left arm is held close to the body with the wrist facing backwards. What is the most likely diagnosis?",
        "options": [
          "Klumpke's paralysis",
          "Fracture of humerus",
          "Erb's Palsy",
          "Shoulder dislocation"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q24",
          "discriminator": "",
          "trap": "- Klumpke's palsy: Lower trunk (C8-T1) injury - produces claw hand; rare. - Humeral fracture: Causes localised swelling and crepitus, not waiter's tip posture. - Shoulder dislocation: Rare in neonates from birth trauma.",
          "rule": "Erb's palsy results from injury to the upper trunk of the brachial plexus (C5-C6 roots), typically from excessive lateral traction during delivery. The arm hangs adducted, internally rotated, with the forearm pronated the classic 'waiter's tip' posture."
        }
      },
      {
        "q": "2-year boy presented with acute watery diarrhoea and profuse vomiting for the last 2 days. He is drowsy and unable to drink. Optimal treatment option is:",
        "options": [
          "Oral rehydration therapy",
          "I/V Ringer Lactate",
          "I/V antibiotics",
          "Reassurance and follow-up"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q25",
          "discriminator": "",
          "trap": "- ORT: Suitable only when the child is alert and able to drink. IV antibiotics: Most acute watery diarrhoea is viral and does not need antibiotics. - Reassurance: Inappropriate for severe dehydration.",
          "rule": "Drowsiness and inability to drink indicate severe dehydration. The child cannot tolerate oral rehydration safely. IV Ringer Lactate at 100 mL/kg over 6 hours (3 hours for older children) is the WHO/IMNCI Plan C protocol for severe dehydration."
        }
      },
      {
        "q": "A child with Down syndrome was brought in OPD for a routine examination. He is pink and active, however cardiac auscultation revealed a pansystolic murmur at lower left sternal edge. What can be the underlying cardiac defect?",
        "options": [
          "Atrial septal defect",
          "Mitral regurgitation",
          "Ventricular septal defect",
          "Patent ductus arteriosus"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q26",
          "discriminator": "",
          "trap": "- ASD: Ejection systolic murmur at upper left sternal edge with fixed split S2. - Mitral regurgitation: Pansystolic murmur but at apex, radiating to axilla. - PDA: Continuous 'machinery' murmur at left infraclavicular area.",
          "rule": "A pansystolic murmur at the lower left sternal edge is classic for a ventricular septal defect. VSD is among the commonest congenital cardiac defects in children with Down syndrome (along with AV septal defect)."
        }
      },
      {
        "q": "What is the ratio of chest compressions to breath during the resuscitation of newborn?",
        "options": [
          "5 compressions to 1 breath",
          "3 compressions to 1 breath",
          "7 compressions to 1 breath",
          "9 compressions to 1 breath"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q27",
          "discriminator": "",
          "trap": "- 5:1 is the older paediatric ratio (no longer recommended). - 7:1 is not a guideline ratio. - 9:1 is not a guideline ratio.",
          "rule": "In neonatal resuscitation, the ratio of chest compressions to ventilations is 3:1, giving 90 compressions and 30 breaths per minute (120 events per minute). This differs from adult CPR (30:2) because neonatal arrests are predominantly respiratory in origin."
        }
      },
      {
        "q": "An 8-year-old girl presents in OPD with facial puffiness for two days. She has cola colored urine. She has some periorbital swelling and edema feet. Urine examination reveals proteinuria +, WBCs 3-4/HPF, few RBCs and granular casts. Which one of the following is the most likely diagnosis?",
        "options": [
          "Hemolytic uremic syndrome",
          "Acute post-streptococcal glomerulonephritis",
          "IgA nephropathy",
          "Nephrotic syndrome"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q28",
          "discriminator": "",
          "trap": "- Haemolytic uraemic syndrome: Triad of microangiopathic haemolytic anaemia, thrombocytopenia and AKI, usually after bloody diarrhoea. - IgA nephropathy: Haematuria occurring during or right after a URTI (synpharyngitic), without the latent period of PSGN. - Nephrotic syndrome: Heavy proteinuria, hypoalbuminaemia and gross oedema, without cola-coloured urine or RBC casts.",
          "rule": "Cola-coloured (smoky) urine, periorbital puffiness, oedema, mild proteinuria, RBCs and granular casts in a school-aged child is classic for acute post-streptococcal glomerulonephritis (PSGN). It follows a streptococcal throat or skin infection by 1-3 weeks. Investigations show raised ASO titre and low C3. Management is mainly supportive (salt/fluid restriction, antihypertensives)."
        }
      },
      {
        "q": "Most common congenital abdominal wall defect is:",
        "options": [
          "Gastroschisis",
          "Omphalocele",
          "Umbilical hernia",
          "Diaphragmatic hernia"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q54",
          "discriminator": "",
          "trap": "Prep due to failure of complete closure of the umbilical ring after birth, causing abdominal contents to bulge through the umbilicus. It is especially common in premature and low-birth-weight babies. Most cases close spontaneously by Gastroschisis: Bowel loops protrude through a defect usually to the right of the umbilicus; there is no protective membrane or sac. It is an important neonatal surgical emergency but less common than umbilical hernia. Omphalocele: Abdominal organs herniate through the umbilical ring and are covered by a membranous sac. It is often associated with chromosomal abnormalities and congenital anomalies, but is less common than umbilical hernia. Congenital diaphragmatic hernia: This is a defect in the diaphragm, not the abdominal wall. Abdominal organs move into the thoracic cavity causing respiratory distress.",
          "rule": "An umbilical hernia is the most common congenital abdominal wall defect seen in newborns and infants. It occurs 2-5 years of age."
        }
      },
      {
        "q": "A mother brings her 5-week-old son to the paediatric outpatient clinic. She is concerned as he has been having episodes of forceful vomiting after feeds for the last 2 weeks. She says her son always seems hungry and now is beginning to appear lethargic. Examination reveals mild dehydration and a smooth, firm, non-tender mass in the right upper quadrant of the abdomen. What biochemical abnormalities would you expect to find?",
        "options": [
          "Hyperchloraemic, respiratory alkalosis",
          "Hypochloraemic, hyperkalaemic, metabolic alkalosis",
          "Hypochloraemic, hypokalaemic, metabolic alkalosis",
          "Hyponatraemic, metabolic acidosis"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q55",
          "discriminator": "",
          "trap": "- Hyperchloraemic respiratory alkalosis: Opposite chloride change and wrong acid-base disturbance. - Hyperkalaemic: Potassium is LOW, not high, in pyloric stenosis. - Hyponatraemic metabolic acidosis: Wrong; the disturbance is an alkalosis.",
          "rule": "The infant has hypertrophic pyloric stenosis - projectile non-bilious vomiting at 3-6 weeks, a hungry baby, and a palpable 'olive' mass. Loss of gastric HCl through vomiting produces a hypochloraemic, hypokalaemic metabolic alkalosis. Diagnosis is confirmed by ultrasound; treatment is rehydration followed by Ramstedt's pyloromyotomy."
        }
      },
      {
        "q": "A 5-year-old boy presents with intellectual disability, upward slanting eyes, and a single palmar crease. Which chromosomal abnormality is most likely responsible?",
        "options": [
          "Trisomy 13",
          "Trisomy 18",
          "Trisomy 21",
          "Monosomy X"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q97",
          "discriminator": "",
          "trap": "- Trisomy 13 (Patau): Holoprosencephaly, polydactyly, cleft lip/palate; usually lethal in infancy. - Trisomy 18 (Edwards): Clenched fists with overlapping fingers, rocker-bottom feet. - Monosomy X (Turner): Female with short stature, webbed neck, lymphoedema.",
          "rule": "Trisomy 21 (Down syndrome) features intellectual disability, upslanting palpebral fissures, single transverse palmar crease (simian crease), epicanthic folds, brachycephaly, and increased risk of cardiac defects (AV canal), duodenal atresia, leukaemia and Alzheimer disease."
        }
      },
      {
        "q": "A 7-year-old boy presents with progressive muscle weakness, difficulty climbing stairs, and calf muscle enlargement. His maternal uncle had a similar illness. What is the most likely mode of inheritance?",
        "options": [
          "Autosomal dominant",
          "Autosomal recessive",
          "X-linked recessive",
          "Mitochondrial inheritance"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q98",
          "discriminator": "",
          "trap": "Autosomal dominant: Affects both sexes equally with vertical transmission. - Autosomal recessive: Both parents are carriers; sex ratio equal. - Mitochondrial: Inherited from mother to all children; affects both sexes.",
          "rule": "The features describe Duchenne muscular dystrophy - a progressive myopathy with proximal weakness, calf pseudohypertrophy, and onset in early childhood. Inheritance is X-linked recessive (dystrophin gene); only males are affected, and the maternal uncle's involvement supports this pattern."
        }
      },
      {
        "q": "A 04 years old child has coarse facial features, protruding tongue and umbilical hernia. Profound mental retardation is also becoming apparent. A deficiency of which of the following hormones is most likely to cause this disease?",
        "options": [
          "Cortisol",
          "Insulin",
          "Somatostatin",
          "Thyroxine"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q156",
          "discriminator": "",
          "trap": "Cortisol deficiency: Causes adrenal insufficiency, not cretinism. - Insulin deficiency: Causes diabetes mellitus. Somatostatin: Inhibitory hormone; deficiency does not cause this picture.",
          "rule": "Congenital hypothyroidism (cretinism) - untreated thyroxine deficiency from birth - leads to coarse facial features, macroglossia (protruding tongue), umbilical hernia, hoarse cry, hypotonia, and profound intellectual disability. It is prevented through neonatal screening and treated with lifelong levothyroxine."
        }
      }
    ]
  },
  {
    "id": "surgery-allied",
    "name": "Surgery & Allied",
    "questions": [
      {
        "q": "A 30-year-old male patient suffered a gunshot injury to the abdomen. On examination, the abdomen is generalized tender, and fecal matter is coming out of the wound. How will you classify the wound?",
        "options": [
          "Clean",
          "Clean contaminated",
          "Contaminated",
          "Dirty"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q29",
          "discriminator": "",
          "trap": "- Clean: An uninfected operative wound with no entry into the GI/respiratory/GU tracts. - Clean-contaminated: Controlled entry into a hollow viscus with minimal spillage. - Contaminated: Fresh traumatic wounds or major break in sterile technique without established pus/faeces.",
          "rule": "A wound with gross spillage of faecal/intestinal content and established contamination is classified as dirty (or infected). Such wounds have the highest risk of surgical site infection and require broad-spectrum antibiotics, thorough lavage and often delayed primary closure."
        }
      },
      {
        "q": "A 60-year-old diabetic patient presents with a postoperative wound infection. Which factor most significantly impairs wound healing?",
        "options": [
          "Increased collagen synthesis",
          "Enhanced angiogenesis",
          "Poor tissue perfusion",
          "Increased fibroblast activity"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q30",
          "discriminator": "",
          "trap": "- Increased collagen synthesis: Would aid healing, not impair it. - Enhanced angiogenesis: Promotes healing. - Increased fibroblast activity: Promotes healing.",
          "rule": "In diabetics, poor tissue perfusion (microvascular and macrovascular disease) reduces oxygen and nutrient delivery to the wound, impairing all phases of healing and predisposing to infection. Hyperglycaemia also impairs neutrophil function and collagen cross-linking."
        }
      },
      {
        "q": "A burn patient has erythema and blistering involving the epidermis and part of dermis. Burn type?",
        "options": [
          "First-degree",
          "Superficial partial thickness",
          "Full thickness",
          "Fourth-degree"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q32",
          "discriminator": "",
          "trap": "- First-degree: Epidermis only; erythema without blistering (e.g., sunburn). - Full thickness: Destroys entire dermis; painless, white/leathery, non-blanching. - Fourth-degree: Extends to muscle and bone.",
          "rule": "Burns with erythema and blistering involving the epidermis and the superficial (papillary) dermis are superficial partial-thickness burns. They are painful, blanch with pressure, and usually heal within 2-3 weeks without scarring."
        }
      },
      {
        "q": "A 14-year-old girl presents with complaints of a soft, cystic, and rubbery swelling on the lateral side of her left eyebrow since birth. What is the probable clinical diagnosis?",
        "options": [
          "Dermoid cyst",
          "Desmoid tumor",
          "Lipoma",
          "Sebaceous cyst"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q33",
          "discriminator": "",
          "trap": "- Desmoid tumour: Firm fibrous tumour, usually of the abdominal wall. Lipoma: Soft, lobulated and slip sign positive; not typically congenital at this site. - Sebaceous cyst: Has a punctum and is attached to skin; not present from birth.",
          "rule": "A soft cystic swelling present since birth at the lateral end of the eyebrow (outer angle of the orbit) is a classic external angular dermoid cyst - a sequestration dermoid arising at a line of embryonic fusion. It is treated by surgical excision."
        }
      },
      {
        "q": "A patient presents with hip fracture and externally rotated shortened limb. What is the likely diagnosis?",
        "options": [
          "Femoral shaft fracture",
          "Intertrochanteric fracture",
          "Pelvic fracture",
          "Acetabular fracture"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q35",
          "discriminator": "",
          "trap": "- Femoral shaft fracture: Deformity at mid-thigh with swelling, not the classic externally rotated shortened hip. - Pelvic fracture: Associated with high-energy trauma and haemodynamic instability. Acetabular fracture: Usually after dashboard injury; pain on hip movement without the classic shortening/rotation.",
          "rule": "A shortened, externally rotated lower limb after a fall is the classic presentation of a proximal femoral (intertrochanteric or neck of femur) fracture. The external rotation occurs because of the pull of the short external rotators on the distal fragment. Intertrochanteric fractures are extracapsular and typically treated with a dynamic hip screw."
        }
      },
      {
        "q": "A patient presents to his orthopedic surgeon, complaining of a swelling on his wrist. On examination, there is a focal swelling on the dorsal aspect of the wrist. It is smooth and non-tender. The overlying skin is normal and moves freely over the mass, however it seems to be fixed to the tendon. What is the likely diagnosis?",
        "options": [
          "Sebaceous cyst",
          "Lipoma",
          "Ganglion",
          "Fibroma"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q36",
          "discriminator": "",
          "trap": "- Sebaceous cyst: Attached to skin with a punctum, not to tendon. - Lipoma: Soft and lobulated, in the subcutaneous plane. - Fibroma: Firm fibrous nodule, not cystic.",
          "rule": "A smooth, non-tender swelling on the dorsum of the wrist that is fixed to underlying tendon/joint capsule but with freely mobile overlying skin is a ganglion - a cystic swelling containing gelatinous fluid arising from a joint capsule or tendon sheath. It may transilluminate. Many resolve spontaneously; persistent ones can be aspirated or excised."
        }
      },
      {
        "q": "A 44-year-old male presents to A&E with an open fracture of the right tibia. There is extensive soft tissue loss. Which one of the following will be the preferred method for bone stabilization?",
        "options": [
          "Bone grafting",
          "Cast immobilization",
          "External fixator",
          "Internal fixation"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q37",
          "discriminator": "",
          "trap": "- Bone grafting: Addresses bone defects later; not the initial stabilisation method. - Cast immobilisation: Inadequate for unstable open fractures and obscures wound monitoring. - Internal fixation: Risk of deep infection when placed in a contaminated open wound with soft tissue loss.",
          "rule": "For an open fracture with extensive soft tissue loss, an external fixator is preferred. It provides skeletal stabilisation while allowing access for wound care, monitoring of soft tissues, and avoids placing metalwork in a contaminated field (reducing infection risk). Definitive internal fixation may follow once soft tissues recover."
        }
      },
      {
        "q": "A 28-year-old male motorcyclist is brought into the emergency department. You are asked to assess his consciousness as part of the primary survey. He is unresponsive when you speak to him, but on rubbing his sternum, opens his eyes and tries to push your hand away. During assessment he also mutters something that you are unable to understand. His Glasgow Coma Scale score is:",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q41",
          "discriminator": "",
          "trap": "- 7: Underestimates the motor score; localising is 5, not lower. - 8: Incorrect summation of the components. - 10: Overestimates one of the components.",
          "rule": "Glasgow Coma Scale = Eyes + Verbal + Motor. Eyes open to pain = 2; Verbal incomprehensible sounds (muttering) = 2; Motor localises to pain (pushes hand away) = 5. Total = 2 + 2 + 5 = 9."
        }
      },
      {
        "q": "A 68-year-old man presents with a 10-week history of a rapidly growing mass in the midline of the neck. Over the past 10 weeks, he has begun to feel exhausted and is unable to walk without getting shortness of breath. He has hoarseness of voice in the last 2 weeks. The presentation is likely to be with:",
        "options": [
          "Recurrent laryngeal nerve damage",
          "Medullary carcinoma of thyroid",
          "Anaplastic carcinoma of the thyroid",
          "Papillary carcinoma of the thyroid"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q48",
          "discriminator": "",
          "trap": "Recurrent laryngeal nerve damage: A consequence (causing hoarseness) rather than the underlying diagnosis. Medullary carcinoma: Arises from parafollicular C cells, secretes calcitonin; slower course. - Papillary carcinoma: Commonest, slow-growing, excellent prognosis; not rapidly enlarging.",
          "rule": "A rapidly enlarging thyroid mass in an elderly patient with hoarseness (recurrent laryngeal nerve invasion) and compressive symptoms is characteristic of anaplastic (undifferentiated) carcinoma of the thyroid. It is highly aggressive with a very poor prognosis and frequently presents with local invasion."
        }
      },
      {
        "q": "A patient with flail chest will most likely present with:",
        "options": [
          "Increased chest expansion",
          "Paradoxical chest movement",
          "Bradycardia",
          "Hyper-resonance"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q49",
          "discriminator": "",
          "trap": "- Increased chest expansion: The flail segment shows reduced and paradoxical, not increased, expansion. - Bradycardia: Not a feature; tachycardia from pain/hypoxia is more likely. - Hyper-resonance: Suggests pneumothorax, not flail chest itself.",
          "rule": "Flail chest occurs when two or more adjacent ribs are fractured in two or more places, creating a free-floating segment. This segment moves paradoxically - inward during inspiration and outward during expiration - opposite to the rest of the chest wall. Management focuses on analgesia, oxygenation and treatment of the underlying pulmonary contusion."
        }
      },
      {
        "q": "A 25-year-old cook is brought into the emergency department following an accident in the kitchen. A pan of hot cooking oil had spilled over half of his back and over both his legs and he has sustained extensive burns in this distribution. He weighs 70 kg. Calculate the additional volume of crystalloid this patient will require in the first 8 hours (from the time of his burn) using the Parkland formula and the Wallace Rule of Nines.",
        "options": [
          "250 mL",
          "3,150 mL",
          "6,300 mL",
          "12,600 mL"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q50",
          "discriminator": "",
          "trap": "- 250 mL: Far too small for a 45% burn. - 3,150 mL: This is a quarter of the total, not the first 8-hour volume. - 12,600 mL: This is the total 24-hour volume, not the first 8-hour portion.",
          "rule": "Burn area = half of back (9%) + both legs (18% each = 36%) = 45% TBSA. Parkland formula = 4 mL x body weight (kg) x %TBSA = 4 x 70 x 45 = 12,600 mL total over 24 hours. Half of this is given in the first 8 hours = 6,300 mL."
        }
      },
      {
        "q": "Which of the following techniques does not provide a definitive airway?",
        "options": [
          "Cricothyroidotomy",
          "Nasotracheal tube",
          "Laryngeal mask airway",
          "Endotracheal tube"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q51",
          "discriminator": "",
          "trap": "Cricothyroidotomy: A surgical definitive airway with a cuffed tube in the trachea. - Nasotracheal tube: Cuffed tube placed in the trachea - definitive. - Endotracheal tube: The prototypical definitive airway.",
          "rule": "A definitive airway is defined as a cuffed tube placed in the trachea below the vocal cords. A laryngeal mask airway (LMA) sits in the hypopharynx above the glottis (supraglottic) and does not protect against aspiration, so it is NOT a definitive airway. It is a useful temporising or rescue device."
        }
      },
      {
        "q": "Which one of the following is called a SURGICAL airway?",
        "options": [
          "Endotracheal tube",
          "Guedel airway",
          "Laryngeal Mask Airway",
          "Tracheostomy"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q57",
          "discriminator": "",
          "trap": "- Endotracheal tube: A definitive but non-surgical (orotracheal) airway. - Guedel airway: An oropharyngeal airway adjunct. - LMA: A supraglottic, non-surgical airway.",
          "rule": "A surgical airway requires an incision through the skin into the trachea. Tracheostomy (or cricothyroidotomy in an emergency) is the classic surgical airway. It is indicated when intubation fails (the 'can't intubate, can't oxygenate' scenario) or when prolonged ventilation is needed."
        }
      },
      {
        "q": "A 48-year-old man is due for an open abdominal incisional hernia repair. The anaesthetist tells you that a high dependency unit bed has been booked for the patient as he falls under ASA 3. From the list below, choose the definition that best describes an ASA grading of 3:",
        "options": [
          "A moribund patient who is not expected to survive without an operation",
          "A patient with mild systemic disease",
          "A patient with severe systemic disease that is a constant threat to life",
          "A patient with severe systemic disease"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q58",
          "discriminator": "",
          "trap": "- Describes ASA V. - Describes ASA II. - Describes ASA IV.",
          "rule": "ASA grading: I - normal healthy; II - mild systemic disease; III - severe systemic disease (substantive functional limitations); IV - severe systemic disease that is a constant threat to life; V - moribund, not expected to survive without operation; VI - declared brain-dead organ donor."
        }
      },
      {
        "q": "Frey's syndrome is a complication of:",
        "options": [
          "Mandibulectomy",
          "Parotidectomy",
          "SMR",
          "Thyroidectomy"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q59",
          "discriminator": "",
          "trap": "- Mandibulectomy: Not associated with Frey's syndrome. - SMR (submucous resection): A nasal procedure unrelated to parotid nerves. - Thyroidectomy: Complications include nerve injury and hypocalcaemia, not Frey's.",
          "rule": "Frey's syndrome (auriculotemporal syndrome) follows parotid surgery and is caused by aberrant regeneration of parasympathetic fibres (originally destined for the parotid) into severed sympathetic fibres supplying skin sweat glands. The result is gustatory sweating and flushing over the parotid area when eating."
        }
      },
      {
        "q": "A 45-year-old woman teacher is diagnosed with a submandibular calculus, having presented with a tender lump below the jaw on eating. Which structure is likely to be obstructed?",
        "options": [
          "Warthin's duct",
          "Stensen's duct",
          "Lingual nerve",
          "Facial nerve"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q60",
          "discriminator": "",
          "trap": "- Stensen's duct: Drains the parotid gland. - Lingual nerve: A nerve, not a duct. - Facial nerve: A nerve unrelated to salivary calculi.",
          "rule": "Warthin's (submandibular) duct drains the submandibular gland and is the commonest site for salivary calculi (about 80% of all sialolithiasis) because of its long upward course and the gland's mucinous, calcium-rich secretion. Pain and swelling typically occur at mealtimes."
        }
      },
      {
        "q": "Most common benign breast tumor in young females:",
        "options": [
          "Fibroadenoma",
          "Lipoma",
          "Carcinoma",
          "Cyst"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q61",
          "discriminator": "",
          "trap": "- Lipoma: Possible but much less common in breast. - Carcinoma: A malignant tumour, not benign, and uncommon in young women. - Cyst: Common in perimenopausal women, not young females.",
          "rule": "Fibroadenoma is the commonest benign breast tumour in women under 30. It presents as a smooth, firm, mobile, painless mass ('breast mouse'). Most can be observed; large or growing lesions are excised."
        }
      },
      {
        "q": "A 16-year-old girl presents with a smooth, round and painless lump in the midline of the neck. On examination, it is firm, transilluminates and is painless to palpation. It moves up when the patient is asked to protrude her tongue. This is likely to be:",
        "options": [
          "Papillary carcinoma of the thyroid",
          "Thyroglossal cyst",
          "Lingual thyroid",
          "Sebaceous cyst"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q62",
          "discriminator": "",
          "trap": "- Papillary carcinoma: Hard mass with possible lymphadenopathy; does not move on tongue protrusion. - Lingual thyroid: Located at the base of the tongue, not in the midline neck. Sebaceous cyst: Attached to skin with a punctum; doesn't move with tongue protrusion.",
          "rule": "A midline neck swelling that rises with tongue protrusion is pathognomonic of thyroglossal cyst. It arises from a persistent thyroglossal duct remnant. Treatment is Sistrunk's procedure (excision including the central portion of the hyoid bone)."
        }
      },
      {
        "q": "A patient presents with irreducible painful hernia with vomiting. What is the most likely diagnosis?",
        "options": [
          "Reducible hernia",
          "Obstructed hernia",
          "Strangulated hernia",
          "Direct hernia"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q64",
          "discriminator": "",
          "trap": "- Reducible hernia: Goes back without pain. - Obstructed hernia: Bowel obstruction without ischaemia - usually less severe pain. - Direct hernia: A type of inguinal hernia; not a complication category.",
          "rule": "Strangulated hernia means the blood supply to the contents is compromised. Features include severe pain, tense and tender swelling that is irreducible, with vomiting and signs of bowel obstruction or peritonism. It is a surgical emergency requiring immediate operative intervention."
        }
      },
      {
        "q": "Littre's hernia — the hernia sac contains:",
        "options": [
          "Appendix",
          "Meckel's diverticulum",
          "Testis",
          "Ovary"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q65",
          "discriminator": "",
          "trap": "- Appendix in the sac = Amyand's hernia. - Testis: Not a defining content. - Ovary: Not the defining content.",
          "rule": "Littre's hernia is defined by the presence of a Meckel's diverticulum within the hernial sac. Other named hernias by content: Amyand's hernia contains the appendix, Richter's hernia contains a partial circumference of the bowel wall."
        }
      },
      {
        "q": "A 40-year-old man presents with recurrent bulge in the left groin 2 years after open left inguinal hernia repair without a mesh. He states he has some discomfort in the area and is unable to work out at the gym as per his routine. The physical examination shows a moderately dilated external inguinal ring with a small bulge produced by Valsalva maneuver. Which of the following is the most appropriate treatment approach?",
        "options": [
          "Obtain a CT scan to rule out a femoral hernia, followed by elective repair.",
          "Schedule the patient for a left groin exploration and hernia repair with mesh placement.",
          "Advise the patient to limit his physical activities and reevaluate in 6 months.",
          "Schedule the patient for bilateral inguinal exploration."
        ],
        "answer": 1,
        "layers": {
          "concept": "Q66",
          "discriminator": "",
          "trap": "- Clinical findings already indicate a recurrent inguinal hernia; CT is unnecessary. - Conservative management leaves the patient at risk of incarceration. - Bilateral exploration is not indicated without contralateral symptoms.",
          "rule": "A recurrent inguinal hernia after non-mesh repair is best managed by repeat repair using a mesh (tension-free repair, e.g., Lichtenstein) to reduce the recurrence rate. A symptomatic recurrence in a young active man should not be left untreated."
        }
      },
      {
        "q": "A 69-year-old woman with rheumatoid arthritis has had 4h of severe epigastric pain and abdominal tenderness. She takes regular ibuprofen and has recently been taking oral steroids. An erect chest X-ray is taken in the emergency department which revealed free air under the diaphragm. Which is the single most likely diagnosis?",
        "options": [
          "Acute pancreatitis",
          "Acute gastric erosions",
          "Perforated peptic ulcer",
          "Right lower lobe pneumonia"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q71",
          "discriminator": "",
          "trap": "- Acute pancreatitis: Raised amylase/lipase, no free air. - Acute gastric erosions: Cause bleeding but rarely perforation. - RLL pneumonia: Consolidation on X-ray, no free air.",
          "rule": "Free air under the diaphragm (pneumoperitoneum) indicates perforation of a hollow viscus. In a patient on NSAIDs and steroids - both strong risk factors for peptic ulcer - a perforated peptic ulcer is the most likely cause. Immediate resuscitation and surgical repair are required."
        }
      },
      {
        "q": "Which statement is specific for Meckel's diverticulum?",
        "options": [
          "Is present in 20 per cent of the population",
          "Arises from the mesenteric border of the jejunum",
          "May contain heterotropic gastric mucosa",
          "Is present only in boys"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q72",
          "discriminator": "",
          "trap": "- It is present in 2% (not 20%) of the population. - It arises from the antimesenteric border of the ileum, not jejunum. - It occurs in both sexes; commoner in males but not 'only in boys'.",
          "rule": "Meckel's diverticulum is a remnant of the vitelline duct following the 'rule of 2s': present in 2% of population, twice as common in males, located 2 feet from the ileocaecal valve, about 2 inches long, often presents before age 2, and may contain 2 types of heterotopic mucosa - most commonly gastric, sometimes pancreatic. The ectopic gastric mucosa causes bleeding ulceration."
        }
      },
      {
        "q": "A 39-year-old man comes to your office with the complaint that he has noticed a mucus-like discharge on his underwear. He denies any pain associated with this process and reports that the problem has been going on for 2 to 3 weeks. When questioned regarding past history of anorectal complaints, the man indicates that several years ago, he had some severe pain in his anal area that spontaneously resolved after several days. Which of the following is the most likely diagnosis in this patient?",
        "options": [
          "Crohn's disease",
          "Chronic perirectal abscess",
          "Anal fissure",
          "Fistula-in-Ano"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q73",
          "discriminator": "",
          "trap": "- Crohn's: Usually associated with diarrhoea, weight loss; perianal disease typically with multiple fistulae and skin tags. - Chronic perirectal abscess: Would be painful and tender, not painless. - Anal fissure: Painful defaecation with bright bleeding; no chronic mucus discharge.",
          "rule": "A history of a previous painful perianal episode (likely a perianal abscess) followed by chronic painless mucus discharge from a perianal opening is classic for fistula-in-ano. The fistula tract forms after spontaneous drainage of the abscess and continues to discharge. Investigation includes examination under anaesthesia and MRI/endoanal ultrasound; treatment is surgical."
        }
      },
      {
        "q": "A 30-year-old housewife visited a gynecologist for her prenatal checkup. Her mother died of breast cancer and she is worried about inheriting the disease. What would be the most appropriate advice for her?",
        "options": [
          "Annual Mammography",
          "Regular breast self-examination",
          "Fine needle aspiration",
          "Thermography"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q143",
          "discriminator": "",
          "trap": "- Annual mammography: Not yet indicated at age 30 unless very strong family history/genetic risk. - FNA: Diagnostic, not screening; only if a lump is found. - Thermography: Not validated for routine breast cancer screening.",
          "rule": "A young woman with family history of breast cancer should be advised regular monthly breast self-examination as a screening practice. Mammography is generally recommended from age 40-50 (earlier with high-risk family history per genetic counselling guidance). Awareness of breast changes facilitates early detection."
        }
      },
      {
        "q": "45-year-old woman presents with a painless lump in the upper outer quadrant of the breast. On examination, the lump is hard, irregular, and fixed. There is associated skin dimpling. A biopsy reveals malignant cells arranged in cords and nests infiltrating the surrounding stroma with a desmoplastic   reaction. What is the most likely diagnosis?",
        "options": [
          "Fibroadenoma",
          "Invasive ductal carcinoma",
          "Ductal carcinoma in situ",
          "Fat necrosis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q158",
          "discriminator": "",
          "trap": "- Fibroadenoma: Smooth, mobile, in young women - benign. - DCIS: Confined within the basement membrane (no stromal invasion). - Fat necrosis: Painful lump after trauma; biopsy shows fat necrosis with foamy macrophages.",
          "rule": "Invasive ductal carcinoma (no special type) is the commonest type of breast cancer. Clinical features include a hard, irregular, fixed mass with skin dimpling (peau d'orange) and nipple retraction. Histology shows malignant cells in cords and nests with desmoplastic stromal reaction."
        }
      },
      {
        "q": "The most common site of osteosarcoma is:",
        "options": [
          "Skull",
          "Spine",
          "Knee",
          "Hip bone"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q166",
          "discriminator": "",
          "trap": "- Skull: Less common; chondrosarcoma or metastases more typical. - Spine: Site for myeloma or metastases. - Hip bone: Uncommon for osteosarcoma.",
          "rule": "Osteosarcoma classically arises at the metaphysis of long bones around the knee - distal femur (most common), proximal tibia, or proximal humerus. It is the commonest primary malignant bone tumour in adolescents. Presents with pain and swelling; radiograph shows Codman's triangle and sunburst pattern."
        }
      },
      {
        "q": "A 35-year-old male presents with complaints of early baldness and is diagnosed as having a testicular tumor. Which one of the following is the most likely site of origin for this tumor?",
        "options": [
          "Spermatogonia",
          "Sertoli Cells",
          "Leydig Cells",
          "Myoid Cells"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q170",
          "discriminator": "",
          "trap": "- Spermatogonia: Origin of seminomas - present with painless testicular mass, not endocrine features. Sertoli cell tumour: Often hormonally inactive; may rarely cause gynaecomastia. - Myoid cells: Smooth muscle cells; not associated with this tumour.",
          "rule": "Leydig cell tumours secrete testosterone (and sometimes oestrogen), leading to endocrine effects in adults, virilising features like early baldness, or, paradoxically, gynaecomastia from oestrogen production. In boys they cause precocious puberty. They are usually benign in children but malignant in 10% of adults."
        }
      },
      {
        "q": "A patient presents with a midline neck swelling that moves upward on protrusion of the tongue. What is the most likely diagnosis?",
        "options": [
          "Branchial cyst",
          "Thyroglossal duct cyst",
          "Dermoid cyst",
          "Cystic Hygroma"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q175",
          "discriminator": "",
          "trap": "- Branchial cyst: Lateral neck, along the anterior border of sternomastoid. - Dermoid cyst: Midline but doesn't move with tongue protrusion. - Cystic hygroma: Soft, transilluminant swelling typically in the posterior triangle.",
          "rule": "A midline neck swelling that ascends with tongue protrusion or deglutition is pathognomonic of a thyroglossal duct cyst. It results from a persistent thyroglossal tract between the foramen caecum of the tongue and the thyroid gland. Treatment is Sistrunk's procedure (excision with the central portion of hyoid bone)."
        }
      },
      {
        "q": "A young boy had a fracture of left shoulder after which he had loss of sensation on the upper lateral side of arm, the nerve involved is:",
        "options": [
          "Axillary",
          "Median",
          "Radial",
          "Musculocutaneous"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q176",
          "discriminator": "",
          "trap": "- Median: Forearm and hand; involved in supracondylar fractures. - Radial: Mid-shaft humeral fractures; causes wrist drop. - Musculocutaneous: Supplies anterior arm; sensation lateral forearm.",
          "rule": "The axillary nerve (C5-C6) passes around the surgical neck of the humerus and is commonly injured by humeral neck fractures or anterior shoulder dislocation. It supplies the deltoid (motor) and the 'regimental badge' area of the lateral upper arm (sensory). Injury causes deltoid weakness and loss of sensation in this patch."
        }
      },
      {
        "q": "CT scan of a 45-year old women with carcinoma head of pancreas showed a local spread. Which of the following structure is most likely to be involved?",
        "options": [
          "Celiac artery",
          "Bile duct",
          "Right kidney",
          "Greater sac"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q177",
          "discriminator": "",
          "trap": "- Coeliac artery: Lies superior to the pancreas; involved in body/tail tumours later. - Right kidney: Separated by retroperitoneum; not typically involved early. - Greater sac: Spread to greater omentum/sac is a late finding.",
          "rule": "The common bile duct passes through the head of the pancreas, so carcinoma of the pancreatic head commonly compresses or invades it, causing obstructive (painless) jaundice - a classic early presentation. Courvoisier's sign (palpable non-tender gallbladder with jaundice) suggests pancreatic head malignancy rather than gallstone obstruction."
        }
      },
      {
        "q": "A 65-year-old man presents with a history of pancreatic cancer which is noted to have spread to adjacent structures. Which anatomical structure is most likely associated with this spread mechanism?",
        "options": [
          "Common Bile Duct",
          "Lymphatic channels",
          "Blood vessels",
          "Mesenteric tissues"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q200",
          "discriminator": "",
          "trap": "A) Common Bile Duct: this is an adjacent structure itself (direct extension), not a spread mechanism · C) Blood vessels: hematogenous spread occurs later (liver mets), but is not the primary route to adjacent structures · D) Mesenteric tissues: direct extension, not a distinct anatomical spread mechanism",
          "rule": "Pancreatic cancer spreads primarily via lymphatic channels to peripancreatic, celiac, and para-aortic lymph nodes. The question states \"spread to adjacent structures\" — this occurs through rich lymphatic networks that permeate the retroperitoneum. Lymphatic invasion is present in >70% of resected pancreatic cancers."
        }
      }
    ]
  },
  {
    "id": "haematology-oncology",
    "name": "Haematology & Oncology",
    "questions": [
      {
        "q": "A male baby has presented with prolonged bleeding after circumcision. His two elder brothers had similar complaints. Which of the following is deficient in this patient?",
        "options": [
          "Calcium",
          "Factor VIII",
          "Factor X",
          "Iron"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q31",
          "discriminator": "",
          "trap": "- Calcium: Although involved in coagulation, isolated deficiency does not cause this hereditary bleeding pattern. - Factor X deficiency: Rare autosomal recessive disorder; not the classic X-linked family pattern. - Iron: Causes anaemia, not a bleeding disorder.",
          "rule": "Prolonged bleeding after circumcision in a male child with affected brothers indicates haemophilia A an X-linked recessive deficiency of factor VIII. It presents with prolonged APTT, normal PT and platelet count. Treatment is factor VIII replacement (or desmopressin in mild cases)."
        }
      },
      {
        "q": "A 47-year-old man is having recurrent renal stones and nephrolithiasis. On investigations, he is found to be having pepper and salt type of lytic lesions in skull radiographs. He is likely suffering from which one of the following conditions?",
        "options": [
          "Paget disease of the bone",
          "Hyperthyroidism",
          "Hyper-parathyroidism",
          "Osteogenesis imperfecta"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q76",
          "discriminator": "",
          "trap": "- Paget's: Shows mosaic 'cotton-wool' skull, not salt-and-pepper. Hyperthyroidism: Causes osteopenia but not these specific findings. - Osteogenesis imperfecta: Multiple fractures with blue sclerae; not nephrolithiasis with salt-and-pepper skull.",
          "rule": "The combination of recurrent renal calculi and 'salt-and-pepper' skull is characteristic of primary hyperparathyroidism. Elevated PTH causes increased bone resorption (giving the radiographic pattern) and hypercalcaemia/hypercalciuria predisposing to stones. Other features include subperiosteal bone resorption and brown tumours."
        }
      },
      {
        "q": "A 50-year-old woman presents with fatigue and pallor. Laboratory tests reveal microcytic hypochromic anemia. Deficiency of which nutrient is the most likely cause?",
        "options": [
          "Vitamin B12",
          "Folic acid",
          "Iron",
          "Vitamin C"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q95",
          "discriminator": "",
          "trap": "- B12 deficiency: Macrocytic megaloblastic anaemia. - Folate deficiency: Macrocytic megaloblastic anaemia. - Vitamin C: Scurvy, not the typical microcytic anaemia.",
          "rule": "Iron deficiency causes microcytic hypochromic anaemia and is the commonest anaemia worldwide, especially in women of reproductive age due to menstrual blood loss. Iron studies show low ferritin, low serum iron, and raised TIBC."
        }
      },
      {
        "q": "A 6-year-old boy presents with pallor, fatigue, and easy bruising. Laboratory reveal pancytopenia and bone marrow shows hypercellularity with abundant lymphoblasts. What is the most likely diagnosis?",
        "options": [
          "Aplastic anemia",
          "Acute lymphoblastic leukemia",
          "Chronic myelogenous leukemia",
          "Hemolytic anemia"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q113",
          "discriminator": "",
          "trap": "- Aplastic anaemia: Hypocellular bone marrow (not hypercellular). - CML: Disease of adults; bone marrow shows myeloid hyperplasia. - Haemolytic anaemia: Reticulocytosis, normal WBC and platelets.",
          "rule": "Acute lymphoblastic leukaemia (ALL) is the commonest paediatric malignancy. Presents with bone marrow failure (pallor, infections, bleeding), bone pain, and lymphadenopathy. Bone marrow shows >20% lymphoblasts. Treatment is multi-agent chemotherapy; prognosis in children is favourable (>85% cure)."
        }
      },
      {
        "q": "A 25-year-old man presents with hematuria and flank pain. Peripheral smear shows sickle-shaped red blood cells. He reports episodes of painful crises since childhood. What is the most likely underlying defect?",
        "options": [
          "Autosomal recessive mutation in beta-globin gene",
          "Autosomal dominant mutation in alpha-globin gene",
          "Acquired hemoglobin mutation",
          "Vitamin B12 deficiency"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q114",
          "discriminator": "",
          "trap": "Alpha-globin mutations cause alpha-thalassaemia, not sickle cell. - Sickle cell disease is genetic, not acquired. B12 deficiency causes macrocytic anaemia, not sickling.",
          "rule": "Sickle cell disease is an autosomal recessive disorder caused by a point mutation (Glu->Val at codon 6) in the beta-globin gene, producing HbS. Deoxygenated HbS polymerises causing red cell sickling, vaso-occlusion (pain crises, renal papillary necrosis with haematuria), and chronic haemolysis."
        }
      },
      {
        "q": "A 60-year-old man presents with painless, firm, non-tender cervical lymphadenopathy. He also reports night sweats, weight loss, and fever. Excisional biopsy shows Reed-Sternberg cells. What is the most likely diagnosis?",
        "options": [
          "Hodgkin lymphoma",
          "Non-Hodgkin lymphoma",
          "Chronic lymphocytic leukemia",
          "Tuberculosis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q129",
          "discriminator": "",
          "trap": "- Non-Hodgkin: No Reed-Sternberg cells. - CLL: Lymphocytosis on blood film, not specifically Reed-Sternberg. - TB: Caseating granulomas, not Reed-Sternberg cells.",
          "rule": "Reed-Sternberg cells are pathognomonic for Hodgkin lymphoma. Presentation is with painless cervical lymphadenopathy and B-symptoms (fever, drenching night sweats, weight loss >10%). The disease has a bimodal age distribution and is highly curable with combination chemotherapy."
        }
      },
      {
        "q": "A 55-year-old woman presents with fatigue and recurrent infections. Laboratory tests reveal pancytopenia. Bone marrow biopsy shows hypercellularity with >=20% blasts. What is the most likely diagnosis?",
        "options": [
          "Acute myeloid leukemia",
          "Chronic myeloid leukemia",
          "Myelodysplastic syndrome",
          "Aplastic anemia"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q130",
          "discriminator": "",
          "trap": "- CML: Mature myeloid cells with basophilia, Philadelphia chromosome. - MDS: Cytopenias with <20% blasts and dysplasia. - Aplastic anaemia: Hypocellular bone marrow.",
          "rule": "Acute myeloid leukaemia is defined by >=20% myeloblasts in the bone marrow or peripheral blood (WHO 2016 criteria). Presents with bone marrow failure (anaemia, infections, bleeding) and may show Auer rods on blood film. Treatment is intensive chemotherapy ± stem cell transplant."
        }
      },
      {
        "q": "A 65-year-old man presents with bone pain, recurrent infections, and easy bruising. Laboratory tests show normocytic anemia, hypercalcemia, and monoclonal spike on serum protein electrophoresis. Bone marrow biopsy shows >10% plasma cells. Which of the following is the most appropriate treatment?",
        "options": [
          "Bortezomib",
          "Rituximab",
          "Imatinib",
          "Cyclophosphamide"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q131",
          "discriminator": "",
          "trap": "Rituximab: Anti-CD20 used in B-cell lymphoma/CLL. - Imatinib: BCR-ABL tyrosine kinase inhibitor for CML. Cyclophosphamide: Used in some regimens but not first-line monotherapy.",
          "rule": "Findings define multiple myeloma - CRAB criteria (hyperCalcaemia, Renal impairment, Anaemia, Bone lesions) with monoclonal protein and >10% plasma cells in marrow. Bortezomib (a proteasome inhibitor) is first-line therapy, often combined with dexamethasone and an immunomodulator (lenalidomide)."
        }
      },
      {
        "q": "A man is rushed to casualty after a road traffic accident with massive blood loss needing   emergency transfusion. There is no time for cross-match. Patient can receive any of the four blood groups. What is the patient's blood group?",
        "options": [
          "AB negative",
          "AB positive",
          "O negative",
          "O positive"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q139",
          "discriminator": "",
          "trap": "- AB negative: Can receive AB-, A-, B-, O- only (lacks Rh). - O negative: Universal DONOR, not recipient. - O positive: Has anti-A and anti-B antibodies; cannot receive A, B, or AB blood.",
          "rule": "AB positive is the universal recipient - it has both A and B antigens on red cells and Rh antigen, so the recipient's plasma lacks anti-A, anti-B, and anti-D antibodies and can receive any ABO/Rh blood group. (O negative is the universal donor, not recipient.)"
        }
      },
      {
        "q": "A 70-year-old patient presented with easy fatigability, exertional dyspnea and difficulty in walking. His CBC showed Hb 8 g/dL, TLC 2.7 and platelets 100 with MCV 125 FL. What is the most probable diagnosis?",
        "options": [
          "B12 deficiency anemia",
          "Sideroblastic anemia",
          "Hemolytic anemia",
          "Anemia of chronic disease"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q140",
          "discriminator": "",
          "trap": "- Sideroblastic anaemia: Usually microcytic with ringed sideroblasts. - Haemolytic: Normocytic, reticulocytosis, indirect hyperbilirubinaemia. - Anaemia of chronic disease: Normocytic or microcytic, not macrocytic.",
          "rule": "Macrocytic anaemia (MCV >100) with pancytopenia and neurological symptoms (difficulty walking likely subacute combined degeneration) is classic for vitamin B12 deficiency. Causes include pernicious anaemia, ileal disease, dietary insufficiency. Treatment is parenteral B12 (hydroxocobalamin)."
        }
      },
      {
        "q": "Which of the following tumors is spread by hematogenous route?",
        "options": [
          "Carcinoma lung",
          "Sarcoma",
          "Fibroma",
          "Carcinoma ovary"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q157",
          "discriminator": "",
          "trap": "- Carcinoma lung: Spreads by both lymphatic and haematogenous, but lymphatic spread is prominent. - Fibroma: Benign - does not metastasise. Carcinoma ovary: Spreads transcoelomically (peritoneal seeding) and via lymphatics.",
          "rule": "Sarcomas (tumours of mesenchymal origin - bone, soft tissue) spread predominantly via the haematogenous route, most often to the lungs. Carcinomas (epithelial origin) usually spread via lymphatics first. Fibroma is a benign tumour and does not metastasise."
        }
      },
      {
        "q": "A 46-year-old woman presents with menorrhagia and increasing fatigue. Blood CP shows hypochromic microcytic red cells with some pencil cells in her peripheral smear. Which of the following tests will confirm your diagnosis?",
        "options": [
          "Haptaglobin level",
          "Hb electrophoresis",
          "Serum Transferrin level",
          "Serum ferritin level"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q161",
          "discriminator": "",
          "trap": "- Haptoglobin: Decreased in haemolytic anaemia, not iron deficiency. - Hb electrophoresis: For thalassaemia and haemoglobinopathies. Serum transferrin: Elevated in iron deficiency but ferritin is more specific.",
          "rule": "Menorrhagia with microcytic hypochromic anaemia and pencil cells is iron deficiency anaemia. Serum ferritin is the most sensitive and specific test to confirm iron deficiency; low ferritin <30 ng/mL (or <15 ng/mL by older criteria) indicates depleted iron stores even before frank anaemia develops. Note: ferritin is an acute-phase reactant and may be falsely elevated in inflammation."
        }
      },
      {
        "q": "30-year-old female has a history of frequent nosebleeds and increased menstrual flow. On physical examination, petechiae and purpura are present on the skin of her extremities. Laboratory studies show normal prothrombin time and platelet count but decreased Von Willebrand factor activity. This patient most likely has a derangement in which of the following steps in hemostasis?",
        "options": [
          "Platelet adhesion",
          "Platelet aggregation",
          "Prothrombin inhibition",
          "Vasoconstriction"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q164",
          "discriminator": "",
          "trap": "- Platelet aggregation: Mediated by GpIIb/IIIa-fibrinogen; affected in Glanzmann thrombasthenia. - Prothrombin inhibition: Not relevant to this mechanism. - Vasoconstriction: Earliest haemostatic response; not impaired in vWD.",
          "rule": "Von Willebrand factor (vWF) is essential for platelet adhesion to subendothelial collagen (via platelet GpIb receptor) at the site of vascular injury. Von Willebrand disease (the commonest inherited bleeding disorder) presents with mucocutaneous bleeding, menorrhagia and epistaxis. Normal platelet count and PT with prolonged PTT (vWF stabilises factor VIII) are characteristic."
        }
      },
      {
        "q": "A new born starts to bleed from the umbilical cord and nostrils two days after delivery. This condition is due to deficiency of which of the following?",
        "options": [
          "Vitamin A",
          "Vitamin C",
          "Vitamin D",
          "Vitamin K"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q188",
          "discriminator": "",
          "trap": "- Vitamin A: Causes xerophthalmia and night blindness, not bleeding. - Vitamin C: Scurvy; rare in neonates. - Vitamin D: Rickets, not bleeding. mixed SKIPPED",
          "rule": "Haemorrhagic disease of the newborn (vitamin K deficiency bleeding) presents with bleeding from umbilical stump, nostrils, GI tract, or intracranially in the first days of life. Newborns are at risk because of low placental transfer, sterile gut (no bacterial vitamin K synthesis), and low vitamin K in breast milk. Universal IM vitamin K at birth is the standard preventive measure."
        }
      }
    ]
  },
  {
    "id": "dermatology",
    "name": "Dermatology",
    "questions": [
      {
        "q": "A 34-year-old African developed an ugly scar over his left shoulder after a burn injury. The scar grew beyond the original site of injury, accompanied by severe pruritus. What is the probable diagnosis?",
        "options": [
          "Basal cell carcinoma",
          "Keloid",
          "Lipoma",
          "Sebaceous cyst"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q34",
          "discriminator": "",
          "trap": "- Basal cell carcinoma: A slow-growing skin malignancy with rolled pearly edge; not a scar overgrowth. Lipoma: Benign fatty swelling; not related to scarring. - Sebaceous cyst: Cystic skin swelling with punctum.",
          "rule": "A keloid is an excessive scar that extends beyond the original wound margins, does not regress, and is often pruritic. It is commoner in darker-skinned individuals and at sites such as the shoulder, sternum and earlobes. Management includes intralesional steroids, silicone gel, pressure therapy and sometimes radiation."
        }
      },
      {
        "q": "A 22-year-old female presents with itchy, erythematous lesions in the flexural areas of her elbows and knees. She reports a history of similar episodes since childhood and has a personal history of allergic rhinitis. What is the most likely diagnosis?",
        "options": [
          "Psoriasis",
          "Atopic dermatitis",
          "Contact dermatitis",
          "Seborrheic dermatitis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q91",
          "discriminator": "",
          "trap": "- Psoriasis: Extensor surfaces with thick silvery scales, not flexures. - Contact dermatitis: Localised to area of allergen contact. - Seborrheic dermatitis: Scalp, face, and seborrheic areas.",
          "rule": "Atopic dermatitis (eczema) classically affects the flexural surfaces (antecubital and popliteal fossae) in older children and adults, presents with itch, and is part of the 'atopic march' along with allergic rhinitis and asthma. Treatment includes emollients, topical steroids, and avoidance of triggers."
        }
      },
      {
        "q": "A 30-year-old man presents with well-demarcated, erythematous plaques covered with silvery scales on the extensor surfaces of his elbows. Which of the following is the most likely diagnosis?",
        "options": [
          "Lichen planus",
          "Tinea corporis",
          "Psoriasis",
          "Vitiligo"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q92",
          "discriminator": "",
          "trap": "Lichen planus: Pruritic violaceous polygonal papules with Wickham's striae. - Tinea corporis: Annular lesion with central clearing and active border. - Vitiligo: Depigmented patches without scale.",
          "rule": "Plaque psoriasis classically appears as well-demarcated erythematous plaques covered with silvery (micaceous) scales over extensor surfaces - elbows, knees, scalp, and sacrum. Auspitz sign (pinpoint bleeding after scale removal) is characteristic. Treatment ranges from topical agents to systemic biologics."
        }
      },
      {
        "q": "A 10-year-old child presents with circular, scaly lesions with central clearing on the trunk. The lesions are mildly itchy. On examination, the margins are raised and erythematous. What is the most likely diagnosis?",
        "options": [
          "Eczema",
          "Tinea corporis",
          "Impetigo",
          "Urticaria"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q93",
          "discriminator": "",
          "trap": "- Eczema: Pruritic, no central clearing; ill-defined. - Impetigo: Golden-crusted lesions; bacterial. - Urticaria: Transient wheals, no scale.",
          "rule": "Tinea corporis (ringworm) presents with annular plaques showing central clearing and an active, raised, erythematous, scaly margin. Caused by dermatophyte fungi (Trichophyton, Microsporum). Diagnosis is confirmed by KOH microscopy of skin scrapings; treatment is topical or oral antifungals."
        }
      },
      {
        "q": "A 20-year-old man was stabbed on the upper arm. He received emergency treatment and his wound healed. He developed a raised hypertrophic scar with borders extending beyond the original wound, and it did not regress. Which of the following best describes this condition?",
        "options": [
          "Cicatrix",
          "Keloid",
          "Callus",
          "Granulation tissue"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q167",
          "discriminator": "",
          "trap": "- Cicatrix: Normal mature scar. - Callus: Provisional fibrocartilaginous tissue in fracture healing. - Granulation tissue: Early phase of wound healing with new capillaries and fibroblasts.",
          "rule": "Keloid is an exuberant scar that extends beyond the original wound margins, does not regress, and may recur after excision. Common in darker skin and on the upper trunk, shoulders and earlobes. Treatment includes intralesional steroids, silicone sheets, pressure therapy, or radiation."
        }
      }
    ]
  },
  {
    "id": "neurology-neurosurgery",
    "name": "Neurology & Neurosurgery",
    "questions": [
      {
        "q": "Loss of pain and temperature with preserved touch in a limb is suggestive of:",
        "options": [
          "Complete cord injury",
          "Brown-Sequard syndrome",
          "Anterior cord syndrome",
          "Posterior cord syndrome"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q38",
          "discriminator": "",
          "trap": "- Complete cord injury: Total loss of all modalities below the lesion. - Brown-Sequard syndrome: Hemisection with ipsilateral motor/dorsal column loss and contralateral pain/temperature loss. - Posterior cord syndrome: Loss of touch, proprioception and vibration with preserved pain/temperature.",
          "rule": "Anterior cord syndrome damages the anterior two-thirds of the spinal cord (anterior spinal artery territory), affecting the spinothalamic tracts (pain and temperature) and corticospinal tracts (motor) while sparing the dorsal columns (fine touch, proprioception, vibration). Hence loss of pain/temperature with preserved touch."
        }
      },
      {
        "q": "A patient is admitted from the emergency department with sudden onset urinary incontinence. The patient has previously been seen in the back pain clinic by the spinal surgeon. On examination you note a large palpable bladder. Neurologic examination reveals weakness of knee flexion on the right, plantar flexion of the left and reduced ankle jerks bilaterally. Plantars are down-going on both sides. You also note patchy mixed sensory loss bilaterally. The diagnosis is:",
        "options": [
          "Cauda equina syndrome",
          "L3 radiculopathy",
          "Conus medullaris",
          "Anterior cord syndrome"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q39",
          "discriminator": "",
          "trap": "- L3 radiculopathy: A single nerve root lesion - does not cause bilateral incontinence and multi-root signs. - Conus medullaris syndrome: Earlier and more symmetric sphincter involvement with mixed UMN/LMN signs; less patchy. - Anterior cord syndrome: Pain/temperature loss with preserved touch, not this multi-root picture.",
          "rule": "Cauda equina syndrome features urinary retention with overflow incontinence (palpable bladder), bilateral lower-motor-neuron signs (reduced ankle jerks, downgoing plantars), asymmetric/patchy multi-root motor and sensory loss, and saddle anaesthesia. It is a surgical emergency requiring urgent MRI and decompression to prevent permanent deficit."
        }
      },
      {
        "q": "A 50-year-old man with a history of chronic alcoholism presents with confusion, ataxia, and ophthalmoplegia. Deficiency of which vitamin is responsible for this condition?",
        "options": [
          "Vitamin B1 (Thiamine)",
          "Vitamin B6 (Pyridoxine)",
          "Vitamin B12 (Cobalamin)",
          "Vitamin D"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q96",
          "discriminator": "",
          "trap": "- B6 deficiency: Peripheral neuropathy, dermatitis. - B12 deficiency: Subacute combined degeneration of spinal cord and megaloblastic anaemia. - Vitamin D: Osteomalacia and proximal weakness.",
          "rule": "The classic triad of confusion, ataxia, and ophthalmoplegia (Wernicke's encephalopathy) is due to thiamine (vitamin B1) deficiency, most commonly seen in chronic alcoholism. Treatment is urgent IV thiamine before glucose to prevent precipitating Wernicke-Korsakoff syndrome."
        }
      },
      {
        "q": "A 60-year-old man presents with resting tremors, bradykinesia, and rigidity. His facial expression is mask-like, and his gait is shuffling. What is the most likely diagnosis?",
        "options": [
          "Alzheimer disease",
          "Parkinson disease",
          "Huntington disease",
          "Multiple sclerosis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q99",
          "discriminator": "",
          "trap": "- Alzheimer: Progressive memory loss without motor signs. - Huntington: Chorea and psychiatric features in middle age. - Multiple sclerosis: Relapsing-remitting neurological deficits; not parkinsonism.",
          "rule": "The classic tetrad of bradykinesia, resting tremor (pill-rolling), rigidity (cogwheel), and postural instability with mask-like facies and shuffling gait defines Parkinson disease. It is caused by degeneration of dopaminergic neurons in the substantia nigra. Levodopa with carbidopa is the mainstay of therapy."
        }
      },
      {
        "q": "A 35-year-old woman presents with ptosis and diplopia that worsen towards the end of the day. Symptoms improve with rest. Which of the following is the most appropriate next step in management?",
        "options": [
          "Pyridostigmine",
          "Diaminopyridine",
          "Plasma exchange",
          "Cyclophosphamide"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q100",
          "discriminator": "",
          "trap": "- Diaminopyridine: Used in Lambert-Eaton syndrome. - Plasma exchange: For myasthenic crisis, not first-line management. - Cyclophosphamide: Immunosuppressant reserved for refractory disease.",
          "rule": "Myasthenia gravis presents with fatigable muscle weakness - typically ptosis and diplopia worsening through the day. Pyridostigmine (acetylcholinesterase inhibitor) is the first-line symptomatic therapy. Definitive testing is by anti-AChR antibodies and electromyography (decremental response)."
        }
      },
      {
        "q": "A 28-year-old man presents with ascending weakness starting from the lower limbs and progressing upwards over a few days. He had a recent history of respiratory infection. Reflexes are absent. What is the most likely diagnosis?",
        "options": [
          "Multiple sclerosis",
          "Myasthenia gravis",
          "Guillain-Barré syndrome",
          "Muscular dystrophy"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q101",
          "discriminator": "",
          "trap": "- MS: Relapsing-remitting CNS lesions, not areflexia. - Myasthenia: Fatigable weakness, reflexes preserved. - Muscular dystrophy: Chronic progressive disease from childhood.",
          "rule": "Acute ascending symmetrical motor weakness with areflexia after a recent infection (often Campylobacter jejuni or viral) is the classic presentation of Guillain-Barré syndrome (acute inflammatory demyelinating polyradiculoneuropathy). CSF shows albumino-cytologic dissociation. Treatment is IVIG or plasma exchange."
        }
      },
      {
        "q": "A young man is brought to the emergency department after a road traffic accident. He is unconscious, has unequal pupils, and develops decerebrate posturing. CT scan reveals an epidural hematoma. What is the most likely urgent intervention?",
        "options": [
          "Mannitol administration only",
          "Immediate surgical evacuation",
          "Lumbar puncture",
          "Conservative management"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q134",
          "discriminator": "",
          "trap": "- Mannitol: Temporises but does not address the haematoma. - Lumbar puncture: Absolutely contraindicated in raised ICP - risk of fatal herniation. - Conservative management: Inadequate for clear surgical indication.",
          "rule": "Epidural haematoma with signs of raised intracranial pressure and brainstem compromise (unequal pupils, decerebrate posturing) is a neurosurgical emergency. Immediate surgical evacuation (craniotomy) is required to relieve the pressure and prevent fatal herniation."
        }
      },
      {
        "q": "After amputation, a 46-year-old man complains of severe pain at the end of the limb. Physician explained that at the distal end of the injured peripheral nerve; the newly growing axons may form a swelling as a source of spontaneous pain. What is this swelling known as?",
        "options": [
          "Astrocytoma",
          "Glioma",
          "Myeloma",
          "Neuroma"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q171",
          "discriminator": "",
          "trap": "- Astrocytoma: A CNS glial tumour, not peripheral. - Glioma: CNS tumour. - Myeloma: Plasma cell neoplasm in bone marrow.",
          "rule": "A traumatic (amputation) neuroma is a non-neoplastic disorganised mass of regenerating axons and connective tissue forming at the proximal stump of a transected peripheral nerve. It is a recognised cause of stump pain after amputation. Treatment may include local anaesthetic injection, surgical revision, or capsaicin."
        }
      },
      {
        "q": "CT scan of a 62-year-old male shows damage to the Broca's area of motor cortex. Which of the following conditions best describes the deficit resulting from its damage?",
        "options": [
          "Spastic paralysis of the contralateral hand",
          "Inability to speak whole words correctly",
          "Paralysis of the muscles of the larynx and pharynx",
          "Inability to use the two hands to grasp an object"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q191",
          "discriminator": "",
          "trap": "- Spastic paralysis: A motor cortex lesion (primary motor area) causes contralateral hemiparesis, not Broca's findings. Laryngeal/pharyngeal paralysis: Brainstem (nucleus ambiguus) function. - Inability to use both hands: Parietal/motor coordination, not Broca's area.",
          "rule": "Broca's area (inferior frontal gyrus of the dominant hemisphere) controls motor production of speech. Damage causes Broca's (expressive) aphasia - patients understand language but cannot produce fluent speech; they speak in halting, agrammatic, telegraphic phrases. Comprehension is preserved."
        }
      }
    ]
  },
  {
    "id": "anatomy-physiology",
    "name": "Anatomy & Physiology",
    "questions": [
      {
        "q": "Which one of the following forms the innermost layer of the scalp?",
        "options": [
          "Loose connective tissue",
          "Aponeurotic layer (galea)",
          "Pericranium",
          "Dense connective tissue"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q40",
          "discriminator": "",
          "trap": "- Loose connective tissue: The fourth layer ('danger area' of the scalp), not innermost. Aponeurosis (galea): The third (middle) layer. - Dense connective tissue: The second layer, containing vessels and nerves.",
          "rule": "The scalp has five layers (mnemonic SCALP): Skin, dense Connective tissue, Aponeurosis (galea), Loose connective tissue, and Pericranium. The pericranium (periosteum of the skull) is the innermost (deepest) layer."
        }
      },
      {
        "q": "A 30-year-old man presents with diarrhea, dermatitis around the neck and mild cognitive   disturbances. His diet mainly consists of maize. Deficiency of which nutrient is most likely responsible?",
        "options": [
          "Riboflavin",
          "Niacin",
          "Thiamine",
          "Pyridoxine"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q94",
          "discriminator": "",
          "trap": "- Riboflavin (B2) deficiency: Angular cheilitis, glossitis. - Thiamine (B1): Beriberi and Wernicke encephalopathy. - Pyridoxine (B6): Peripheral neuropathy, sideroblastic anaemia.",
          "rule": "The classic triad of dementia, dermatitis, and diarrhoea ('3 Ds') with a maize-based diet defines pellagra, caused by niacin (vitamin B3) deficiency. Maize contains tryptophan and niacin in a bound form that is poorly bioavailable unless treated with alkali (nixtamalisation)."
        }
      },
      {
        "q": "A transudate is edema fluid:",
        "options": [
          "Rich in proteins",
          "Rich in neutrophils",
          "Rich in albumin",
          "Low in proteins"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q165",
          "discriminator": "",
          "trap": "- Rich in proteins: That's exudate, not transudate. - Rich in neutrophils: Characteristic of inflammatory exudate (e.g., empyema). - Rich in albumin: Implies high protein; that is exudate.",
          "rule": "Transudate is a low-protein (<3 g/dL) edema fluid produced by imbalance of hydrostatic and oncotic pressures (e.g., heart failure, cirrhosis, nephrotic syndrome). Light's criteria: pleural fluid protein/serum protein ratio <0.5 indicates transudate. Exudate is high-protein and inflammatory."
        }
      },
      {
        "q": "A 40-year-old lady complains that skin on the right side of her face becomes red, hot and dry and she   is unable to close that eye completely. Damage to which one of the following nerve fibers may be responsible for this clinical condition?",
        "options": [
          "Parasympathetic",
          "General somatic afferent",
          "General visceral afferent",
          "Sympathetic"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q172",
          "discriminator": "",
          "trap": "- Parasympathetic: Damage causes dry eyes/mouth (lacrimal, salivary) but not the skin pattern. - GSA: Affects sensation only. - GVA: Mediates visceral sensation, not skin temperature/moisture.",
          "rule": "Loss of sympathetic supply to the face (Horner syndrome region or facial side) causes vasodilation (warm flushed skin), anhidrosis (dry skin), and ipsilateral autonomic features. Inability to close the eye fully also points to a coexisting facial nerve (CN VII) issue, but the cardinal cutaneous findings - red, hot, dry skin - are due to sympathetic damage."
        }
      },
      {
        "q": "A patient with pontine hemorrhage presents with pinpoint pupils. Which one of the following arteries is most likely to be damaged?",
        "options": [
          "Anterior cerebral",
          "Basilar",
          "Middle cerebral",
          "Posterior inferior cerebellar"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q173",
          "discriminator": "",
          "trap": "- ACA: Supplies medial cerebral surface - frontal lobes. - MCA: Lateral cerebral hemisphere - language and motor strip areas. - PICA: Lateral medullary syndrome (Wallenberg), not pontine haemorrhage. mixed SKIPPED",
          "rule": "Pontine haemorrhage is most commonly due to rupture of paramedian or short circumferential branches of the basilar artery. Classic features include pinpoint reactive pupils, sudden coma, quadriparesis with decerebrate posturing, and hyperthermia. Prognosis is poor."
        }
      },
      {
        "q": "What exits from the stylomastoid foramen?",
        "options": [
          "Accessory Nerve",
          "Facial Nerve",
          "Glossopharyngeal Nerve",
          "Hypoglossal Nerve"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q174",
          "discriminator": "",
          "trap": "- Accessory (CN XI): Exits through the jugular foramen. - Glossopharyngeal (CN IX): Exits through the jugular foramen. - Hypoglossal (CN XII): Exits through the hypoglossal canal.",
          "rule": "The facial nerve (CN VII) exits the skull through the stylomastoid foramen, located between the styloid and mastoid processes of the temporal bone. It then enters the parotid gland and divides into its five terminal branches (temporal, zygomatic, buccal, mandibular, cervical)."
        }
      },
      {
        "q": "A patient presents after an ankle injury. He is unable to plantarflex the foot and has loss of sensation over the sole. Which nerve is most likely affected?",
        "options": [
          "Common peroneal nerve",
          "Deep peroneal nerve",
          "Tibial nerve",
          "Sural nerve"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q178",
          "discriminator": "",
          "trap": "- Common peroneal nerve: Foot drop (impaired dorsiflexion) with loss of sensation over dorsum. - Deep peroneal nerve: Dorsiflexion impaired; small sensory area between first and second toes. - Sural nerve: Sensory to lateral foot only.",
          "rule": "The tibial nerve supplies the posterior compartment of the leg (plantar flexors of the foot - gastrocnemius, soleus, tibialis posterior, flexor digitorum/hallucis longus) and gives off the medial and lateral plantar nerves supplying sensation to the sole. Injury causes loss of plantarflexion and sole sensation."
        }
      },
      {
        "q": "A 30-year-old man sustains a stab injury to the upper thigh just below the inguinal ligament. He is unable to extend his knee and has diminished sensation over the anterior thigh and medial leg. Which nerve is most likely injured?",
        "options": [
          "Obturator nerve",
          "Femoral nerve",
          "Sciatic nerve",
          "Tibial nerve"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q179",
          "discriminator": "",
          "trap": "- Obturator: Supplies medial thigh adductors and small sensory area on medial thigh. - Sciatic: Affects hamstrings, leg, and foot - different sensory distribution. - Tibial: Branch of sciatic; affects sole and plantarflexion.",
          "rule": "The femoral nerve (L2-L4) passes beneath the inguinal ligament lateral to the femoral artery. It supplies the quadriceps (knee extension), iliacus, sartorius, and pectineus (motor) and provides sensation to the anterior thigh and medial leg/foot via the saphenous branch. Injury here causes knee-extension weakness and the described sensory loss."
        }
      },
      {
        "q": "Which of the following metabolic fuel is utilized for generating glucose in severe starvation?",
        "options": [
          "Amino acids",
          "Fats",
          "Glycogen",
          "Lipoproteins"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q184",
          "discriminator": "",
          "trap": "- Fats: Fatty acids cannot be converted to glucose (no net glucose from acetyl-CoA in mammals). Only the glycerol portion of triglycerides contributes. - Glycogen: Exhausted in the first 24 hours of fasting. - Lipoproteins: Transport vehicles, not direct gluconeogenic substrate.",
          "rule": "During severe (prolonged) starvation, after glycogen stores are depleted (~24 hours), gluconeogenesis becomes the major source of glucose. Amino acids - particularly alanine and glutamine from muscle proteolysis - are the chief gluconeogenic substrates, along with glycerol from fat breakdown and lactate from anaerobic metabolism."
        }
      },
      {
        "q": "Which of the following lipoprotein particles are most likely responsible for the milky appearance of   the patient plasma after a fatty meal?",
        "options": [
          "Chylomicron",
          "HDL",
          "LDL",
          "VLDL"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q187",
          "discriminator": "",
          "trap": "- HDL: Small and protein-rich; does not cause milkiness. - LDL: Cholesterol-rich; does not cause turbidity. - VLDL: Endogenously made; raises triglycerides but turbidity post-meal is mainly from chylomicrons.",
          "rule": "Chylomicrons are the largest and most triglyceride-rich lipoproteins, formed in the intestine from dietary fats. After a fatty meal, plasma chylomicrons rise sharply, giving plasma a turbid, milky appearance (postprandial lipaemia). They are cleared within 4-6 hours by lipoprotein lipase. Persistent fasting chylomicronaemia is pathological."
        }
      },
      {
        "q": "During exercise, which one of the following regional circulations will show a decrease in blood flow?",
        "options": [
          "Cerebral",
          "Coronary",
          "Hepatic",
          "Pulmonary"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q190",
          "discriminator": "",
          "trap": "- Cerebral: Autoregulated, kept constant. - Coronary: Increases proportionate to heart rate and cardiac demand. - Pulmonary: Receives entire cardiac output; flow rises with exercise.",
          "rule": "During exercise, sympathetic activation diverts blood from splanchnic (hepatic, mesenteric) circulations toward working skeletal muscle, heart, and skin. Hepatic blood flow therefore decreases. Cerebral flow is autoregulated to remain constant; coronary and pulmonary flow rise to match increased cardiac output."
        }
      },
      {
        "q": "A gentleman was going to market when suddenly he stepped on a sharp stone. Which of the following reflexes will be resultantly initiated?",
        "options": [
          "Crossed extensor reflex in affected limb & withdrawal reflex in opposite limb",
          "Withdrawal reflex in affected limb & crossed extensor reflex in opposite limb",
          "Stretch reflex in affected limb & withdrawal reflex in opposite limb",
          "Stretch reflex in affected limb & crossed extensor reflex in opposite limb"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q192",
          "discriminator": "",
          "trap": "Reversed pattern: withdrawal is in the AFFECTED limb, not the opposite. - Stretch reflex: Monosynaptic; not the mechanism here. - Stretch + crossed extensor: Stretch not the reflex initiated by pain.",
          "rule": "Stepping on a sharp object triggers the flexor withdrawal reflex in the affected limb (flexion to pull the foot away) and simultaneously a crossed extensor reflex in the opposite limb (extension to support body weight) - a polysynaptic reflex with reciprocal innervation that maintains balance during the withdrawal."
        }
      },
      {
        "q": "A medical student begins hyperventilating in anxiety of examination and faints. He recovers when he is made to breathe into a paper bag. Which one of the following findings will be seen in his blood   samples?",
        "options": [
          "Decreased pH, decreased PCO2",
          "Decreased pH, increased PCO2",
          "Elevated pH, decreased PCO2",
          "Elevated pH, elevated PCO2"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q193",
          "discriminator": "",
          "trap": "- Decreased pH, decreased PCO2: Mixed metabolic acidosis with compensation. - Decreased pH, increased PCO2: Respiratory acidosis (e.g., hypoventilation). - Elevated pH, elevated PCO2: Metabolic alkalosis with respiratory compensation.",
          "rule": "Hyperventilation 'blows off' CO2, lowering PCO2 (hypocapnia). This shifts the bicarbonate buffer equation, raising blood pH - respiratory alkalosis. Symptoms include perioral and digital paraesthesia, lightheadedness, and tetany due to reduction in ionised calcium. Rebreathing into a paper bag retains CO2 and corrects the alkalosis."
        }
      },
      {
        "q": "Mean arterial pressure equals:",
        "options": [
          "Arterial compliance times stroke volume",
          "Heart rate times stroke volume",
          "Cardiac output times total peripheral resistance",
          "Heart rate times total peripheral resistance"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q194",
          "discriminator": "",
          "trap": "- Arterial compliance x SV: Determines pulse pressure, not MAP. - HR x SV: Equals cardiac output, not MAP. - HR x TPR: Missing stroke volume - incorrect.",
          "rule": "Mean arterial pressure (MAP) = Cardiac output x Total peripheral resistance (CO x TPR). This is analogous to Ohm's law (V = IR). Cardiac output itself is heart rate x stroke volume. Approximate clinical formula: MAP DBP + (SBP-DBP)/3."
        }
      },
      {
        "q": "Which of the following factor increases glomerular capillary filtration at the nephron?",
        "options": [
          "Decreased capillary hydrostatic pressure",
          "Decreased plasma colloidal osmotic pressure",
          "Increased Bowman's capsule hydrostatic pressure",
          "Decrease renal blood flow"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q195",
          "discriminator": "",
          "trap": "- Decreased capillary hydrostatic pressure: Reduces filtration. - Increased Bowman's capsule hydrostatic pressure: Opposes filtration; e.g., ureteric obstruction reduces GFR. - Decreased renal blood flow: Reduces GFR.",
          "rule": "Net glomerular filtration pressure = glomerular capillary hydrostatic pressure - (plasma oncotic pressure + Bowman's capsule hydrostatic pressure). A decrease in plasma colloidal osmotic pressure (e.g., hypoalbuminaemia) reduces the opposing oncotic pressure, increasing net filtration. The other options either decrease filtration or are static factors."
        }
      },
      {
        "q": "A 25-year-old man enters a dimly lit room after being in bright sunlight. Initially, he is unable to see clearly but his vision improves over 20 minutes. Which of the following best explains this adaptation?",
        "options": [
          "Increased breakdown of rhodopsin in rods",
          "Regeneration of rhodopsin in rods",
          "Increased activity of cone photoreceptors",
          "Decreased retinal sensitivity to light"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q196",
          "discriminator": "",
          "trap": "- Increased breakdown of rhodopsin: Happens in light, not dark adaptation. - Increased cone activity: Cones function in bright light (photopic vision). - Decreased retinal sensitivity: Opposite - sensitivity increases.",
          "rule": "Dark adaptation is mediated primarily by rod photoreceptors. In bright light rhodopsin is bleached; on entering a dim environment, the pigment regenerates (vitamin A-dependent process) over about 20-30 minutes, restoring rod sensitivity by up to 10,000-fold. Vitamin A deficiency causes night blindness due to impaired rhodopsin regeneration."
        }
      },
      {
        "q": "The secretion of Growth hormone is increased by:",
        "options": [
          "Hyperglycemia",
          "Exercise",
          "Somatostatin",
          "Hypothermia"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q197",
          "discriminator": "",
          "trap": "- Hyperglycemia: Suppresses GH secretion. - Somatostatin: The physiological inhibitor of GH (GHIH). - Hypothermia: Does not specifically increase GH.",
          "rule": "Growth hormone (GH) secretion is increased by exercise (especially anaerobic), deep sleep (stages 3-4), hypoglycaemia, stress, and amino acids (arginine). It is inhibited by hyperglycaemia, somatostatin, and glucocorticoids. GH acts via IGF-1 (somatomedin C) produced by the liver."
        }
      },
      {
        "q": "A marathon runner experiences muscle fatigue toward the end of a race despite adequate oxygen supply. Which of the following is the most likely physiological cause?",
        "options": [
          "Depletion of ATP stores",
          "Glycogen depletion",
          "Failure of neuromuscular transmission",
          "Increased calcium release from sarcoplasmic reticulum"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q198",
          "discriminator": "",
          "trap": "- ATP depletion: Resting ATP stores are tightly regulated and rarely depleted to limit exercise. - Failure of neuromuscular transmission: Rare in normal endurance fatigue. - Increased calcium release: Would enhance, not impair, contraction.",
          "rule": "Endurance exercise fatigue (with adequate oxygen) is primarily due to depletion of muscle glycogen and liver glycogen stores ('hitting the wall'). Glycogen is the main substrate for sustained moderate-intensity exercise; once depleted, performance falls dramatically despite continuing oxygen supply. Carbohydrate loading and replenishment during exercise help prevent this."
        }
      },
      {
        "q": "In a patient with metabolic alkalosis:",
        "options": [
          "HCO3 of arterial blood is decreased",
          "Kidney retains bicarbonate",
          "Urine becomes alkaline",
          "H+ is excreted in urine"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q199",
          "discriminator": "",
          "trap": "- HCO3 is INCREASED, not decreased, in metabolic alkalosis. - Kidney excretes bicarbonate to correct alkalosis, not retains it. - H+ would be conserved, not excreted, as a compensatory mechanism.",
          "rule": "In metabolic alkalosis, plasma bicarbonate is elevated. The kidney compensates by excreting excess bicarbonate, making urine alkaline. (In paradoxical aciduria seen in volume-depleted hypochloraemic alkalosis e.g. pyloric stenosis, urine may be acidic due to chloride and potassium depletion overriding the alkalosis - a special situation.)"
        }
      }
    ]
  },
  {
    "id": "cardiology-vascular",
    "name": "Cardiology & Vascular",
    "questions": [
      {
        "q": "A patient presents with sudden limb pain, pallor, absent pulses on that limb. The most likely diagnosis is:",
        "options": [
          "Chronic ischemia",
          "Acute arterial occlusion",
          "Deep vein thrombosis",
          "Varicose veins"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q42",
          "discriminator": "",
          "trap": "- Chronic ischaemia: Gradual onset with claudication and trophic changes; pulses diminished over time, not sudden. - DVT: Swollen, warm, tender limb with intact arterial pulses. - Varicose veins: Dilated tortuous superficial veins; no acute ischaemia.",
          "rule": "Sudden limb pain with pallor and absent pulses is acute arterial occlusion (acute limb ischaemia). It is recognised by the 6 Ps: Pain, Pallor, Pulselessness, Paraesthesia, Paralysis and Perishing cold. It is a surgical emergency requiring urgent anticoagulation and revascularisation (embolectomy or thrombolysis)."
        }
      },
      {
        "q": "Which one of the following is the most commonly performed non-invasive test for the detection of deep venous thrombosis?",
        "options": [
          "CT angiography",
          "Magnetic Resonance Angiography",
          "Venous Doppler",
          "Venography"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q43",
          "discriminator": "",
          "trap": "- CT angiography: Used for pulmonary embolism (CTPA), not first-line for DVT. - MRA: Expensive and not routinely used for DVT. Venography: Invasive gold standard, now rarely used.",
          "rule": "Venous Doppler (compression duplex ultrasound) is the most commonly performed, non-invasive, first-line investigation for DVT. It is widely available, inexpensive, and shows non-compressibility of the vein and absence of flow. Venography is the historical gold standard but is invasive."
        }
      },
      {
        "q": "A 65-year-old man presents with exertional dyspnea, orthopnea, and paroxysmal nocturnal dyspnea. Examination reveals bibasilar crackles, elevated jugular venous pressure, and a displaced apex beat. Echocardiography shows reduced ejection fraction. What is the most likely diagnosis?",
        "options": [
          "Hyperthyroid heart disease",
          "Dilated cardiomyopathy",
          "Myocardial infarction",
          "Constrictive pericarditis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q115",
          "discriminator": "",
          "trap": "- Hyperthyroid heart disease: High-output state with tachycardia and AF, not low EF. - MI: Acute presentation; chronic findings here are more consistent with cardiomyopathy. - Constrictive pericarditis: Preserved EF, JVP shows prominent y-descent.",
          "rule": "Reduced ejection fraction heart failure with a displaced apex (volume overload) and signs of biventricular failure is characteristic of dilated cardiomyopathy. Causes include ischaemia, alcohol, viral myocarditis, peripartum, and idiopathic. Treatment is per heart failure guidelines (ACEi/ARNi, beta-blockers, MRAs, SGLT2 inhibitors)."
        }
      },
      {
        "q": "A 45-year-old man presents with sudden-onset severe chest pain radiating to back. Blood pressure is significantly different in both arms. What is the appropriate investigation for diagnosis?",
        "options": [
          "Troponins",
          "Echocardiography",
          "CT angiography",
          "D-Dimer"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q116",
          "discriminator": "",
          "trap": "- Troponins: For acute MI; not diagnostic of dissection. - Echo: TTE has limited sensitivity for distal dissection; TOE is an alternative if CT unavailable. - D-Dimer: Sensitive but non-specific; supports but does not confirm dissection.",
          "rule": "Acute tearing chest pain radiating to the back with a blood-pressure differential between arms is classic for aortic dissection. CT angiography (CTA) of the aorta is the investigation of choice in the haemodynamically stable patient - it is fast, accurate, and shows the dissection flap and false lumen."
        }
      },
      {
        "q": "A 55-year-old woman presents with fatigue, lightheadedness, and palpitations. ECG shows a prolonged PR interval with dropped QRS complexes in a regular pattern. What is the most likely diagnosis?",
        "options": [
          "First-degree AV block",
          "Second-degree AV block",
          "Third-degree AV block",
          "Sinus bradycardia"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q117",
          "discriminator": "",
          "trap": "- First-degree: PR prolonged but no dropped beats. - Third-degree (complete) block: Complete AV dissociation; no relation of P to QRS. - Sinus bradycardia: Slow regular rate with normal PR.",
          "rule": "Progressive PR prolongation with eventual dropped QRS (Mobitz type I/Wenckebach) - or fixed PR with intermittent dropped QRS (Mobitz type II) - is second-degree AV block. Mobitz I is usually benign; Mobitz II often progresses to complete heart block and requires pacing."
        }
      },
      {
        "q": "A 60-year-old man presents with exertional chest pain relieved by rest. ECG at rest is normal. Exercise stress test shows ST-segment depression in multiple leads during exertion. What is the most likely diagnosis?",
        "options": [
          "Stable angina",
          "Unstable angina",
          "Prinzmetal angina",
          "Myocardial infarction"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q118",
          "discriminator": "",
          "trap": "- Unstable angina: Pain at rest or crescendo pattern with normal troponins. - Prinzmetal: Coronary vasospasm causing ST elevation at rest, often at night. - MI: Persistent pain with troponin rise and ECG changes.",
          "rule": "Predictable exertional chest pain relieved by rest, with reversible ischaemia on stress testing, defines stable angina. Management includes risk factor modification, antiplatelet therapy, statin, beta-blockers, and nitrates for symptoms."
        }
      },
      {
        "q": "A 65-year-old man presents with sudden onset severe shortness of breath, hypotension, and distended neck veins. ECG shows sinus tachycardia and chest X-ray shows mediastinal widening. What is the most likely diagnosis?",
        "options": [
          "Tension pneumothorax",
          "Pulmonary embolism",
          "Acute myocardial infarction",
          "Cardiac tamponade"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q132",
          "discriminator": "",
          "trap": "Tension pneumothorax: Tracheal deviation, absent breath sounds on one side. - PE: ECG may show right heart strain (S1Q3T3); no mediastinal widening. - MI: ECG changes (ST changes) more prominent; no widened mediastinum unless complicated.",
          "rule": "Beck's triad - hypotension, raised JVP, and muffled heart sounds - with sinus tachycardia and widened mediastinum on CXR suggests cardiac tamponade. Pulsus paradoxus may be present. Echocardiography confirms pericardial effusion with diastolic collapse; emergency pericardiocentesis is required."
        }
      },
      {
        "q": "67-year-old female has been treated in the hospital for pneumonia and is bed ridden for the past three weeks. She is examined on a morning round and is found to have a swollen right leg. It is tender to palpation but not warm. Which of the underlying pathology is responsible for the changes in her leg?",
        "options": [
          "Edema",
          "Deep vein thrombus",
          "Cellulitis",
          "Septic embolization"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q169",
          "discriminator": "",
          "trap": "- Oedema: Usually bilateral and pitting; not tender to palpation. - Cellulitis: Warm, red, tender - different exam findings. - Septic embolization: Diffuse signs with fever and systemic features.",
          "rule": "Prolonged bed rest plus systemic illness fulfills Virchow's triad criteria (venous stasis, hypercoagulability). The classic presentation of DVT is unilateral leg swelling with tenderness without warmth or erythema (which would suggest cellulitis). Confirmation is by Doppler ultrasound; D-dimer is sensitive but non-specific. Treatment is anticoagulation."
        }
      }
    ]
  },
  {
    "id": "respiratory",
    "name": "Respiratory",
    "questions": [
      {
        "q": "A 20-year-old woman was resuscitated in the emergency department and required the insertion of a chest drain. The drain was removed 2 days later before she was discharged. She re-presents 10 days later complaining of chest pain associated with high grade fever and sweats. An empyema is suspected and a chest radiograph confirms a collection. The most appropriate next course of action is:",
        "options": [
          "Intravenous antibiotics for 6 weeks",
          "Needle tap and aspiration",
          "Chest drain reinsertion",
          "Observation for 48 hours"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q44",
          "discriminator": "",
          "trap": "- IV antibiotics alone: Necessary but insufficient without drainage of the collection. - Needle aspiration: Inadequate for thick pus of an established empyema. - Observation: Inappropriate for a septic patient with a pleural collection.",
          "rule": "An empyema (infected pleural collection) requires prompt drainage. Chest drain (tube thoracostomy) reinsertion is the key step to evacuate the pus, along with IV antibiotics. Adequate drainage is essential; simple aspiration is usually insufficient for an established empyema."
        }
      },
      {
        "q": "Which one of the following is the most common lung malignancy in smokers?",
        "options": [
          "Adenocarcinoma",
          "Mesothelioma",
          "Oat cell carcinoma",
          "Squamous cell carcinoma"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q45",
          "discriminator": "",
          "trap": "- Adenocarcinoma: Commonest type overall and the commonest in non-smokers; peripherally located. - Mesothelioma: Associated with asbestos exposure, not smoking. - Oat cell (small cell) carcinoma: Strongly smoking-related and aggressive, but squamous cell is the answer sought here.",
          "rule": "Squamous cell carcinoma has the strongest association with smoking and is classically central (arising from main bronchi). It may cause hypercalcaemia through PTHrP secretion and cavitates on imaging. (Adenocarcinoma is now the commonest lung cancer overall, including in non-smokers, but the smoking-associated answer here is squamous cell carcinoma.)"
        }
      },
      {
        "q": "A 55-year-old man with a history of long-term smoking presents with chronic productive cough for 3 months each year for the last 2 years. He also has dyspnea on exertion. What is the most likely diagnosis?",
        "options": [
          "Chronic bronchitis",
          "Emphysema",
          "Asthma",
          "Tuberculosis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q119",
          "discriminator": "",
          "trap": "Emphysema: Predominant dyspnoea with hyperinflation; less productive cough. - Asthma: Variable airflow obstruction; episodic wheeze. - TB: Weight loss, fever, night sweats with haemoptysis.",
          "rule": "Chronic bronchitis is defined clinically by chronic productive cough for >=3 months per year for >=2 consecutive years. It forms part of COPD along with emphysema. Smoking is the major risk factor. Management includes smoking cessation, bronchodilators, and inhaled steroids if exacerbations recur."
        }
      },
      {
        "q": "A 60-year-old man with a 40-pack-year smoking history presents with a history of persistent cough, two episodes of hemoptysis, a hoarse voice and weight loss. Chest X-ray reveals a large hilar mass. Which of the following is the appropriate investigation to confirm the diagnosis?",
        "options": [
          "Sputum for acid fast bacilli",
          "High resolution CT chest",
          "CT-guided biopsy",
          "Bronchoscopy with biopsy"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q120",
          "discriminator": "",
          "trap": "- AFB: For TB, not first-line for hilar mass with these features. - HRCT: Defines extent but does not give tissue diagnosis. - CT-guided biopsy: Suited for peripheral lesions, not central hilar masses.",
          "rule": "Centrally located hilar mass with hoarseness (recurrent laryngeal nerve involvement) in a heavy smoker strongly suggests lung carcinoma (most likely squamous cell). Bronchoscopy with biopsy is the investigation of choice as it allows direct visualisation, tissue diagnosis, and assessment of tumour spread along airways."
        }
      },
      {
        "q": "A 22-year-old woman presents to the emergency department with breathlessness, chest tightness, and wheezing for the last 3 hours. She has a history of asthma and uses salbutamol inhaler. Her respiratory rate is 32/min, heart rate is 120 bpm, and SpO2 is 88% on room air, diffuse expiratory wheezes are heard bilaterally. Peak expiratory flow rate is 55% of predicted. What is the most appropriate initial management?",
        "options": [
          "Continuous nebulized bronchodilators",
          "IV glucose with insulin",
          "IM Magnesium sulphate",
          "Non-invasive ventilation"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q133",
          "discriminator": "",
          "trap": "- IV glucose/insulin: For hyperkalaemia, not asthma. - IM magnesium: IV magnesium can be used in life-threatening asthma but not IM. - NIV: Reserved for failure of medical therapy or impending respiratory failure.",
          "rule": "Acute severe asthma (RR >25, HR >110, SpO2 <92%, PEFR 33-50%) requires immediate continuous (or back-to-back) nebulised short-acting beta-2 agonists (salbutamol) with ipratropium, oxygen to maintain SpO2 94-98%, and systemic corticosteroids. IV magnesium is considered if response is inadequate. [Resolved Nov 2026 — option-set artefact] A is correct for this option set: oxygen and systemic corticosteroids are given concurrently but the immediate initial step is the bronchodilator, and the alternatives here (IM magnesium — wrong route; NIV — rescue only) are wrong. The older recall file keyed a different option C ('systemic corticosteroids with oxygen and inhaled bronchodilator therapy'), which is why its answer disagreed."
        }
      },
      {
        "q": "A young man presents with fever, night sweats, weight loss, and a persistent cough producing blood-streaked sputum for 2 months. Chest X-ray reveals cavitating lesions in the right upper lobe. What is the most likely diagnosis?",
        "options": [
          "Bronchiectasis",
          "Lung abscess",
          "Pulmonary embolism",
          "Tuberculosis"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q141",
          "discriminator": "",
          "trap": "- Bronchiectasis: Chronic productive cough; CXR shows tram-tracks, no apical cavities. - Lung abscess: Acute fever with single fluid-air level, not multiple cavities with B symptoms. - PE: Acute pleuritic chest pain and dyspnoea; no cavities.",
          "rule": "The combination of fever, night sweats, weight loss (B symptoms), haemoptysis and apical cavitating lesions on CXR is classic for pulmonary tuberculosis. Confirmation is by sputum smear for AFB, GeneXpert MTB/RIF, and culture. Treatment is the standard 4-drug ATT regimen (HRZE)."
        }
      },
      {
        "q": "A young female complains of episodic breath-lessness, cough, wheezing and chest tightness, worse during spring season. Which pathological mechanism is responsible for her symptoms?",
        "options": [
          "Permanent enlargement of distal air-space",
          "Mast cell activation",
          "Excessive lysis of elastin",
          "Alpha 1- antiprotease deficiency"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q159",
          "discriminator": "",
          "trap": "- Permanent enlargement of distal air-space describes emphysema. - Excessive elastin lysis: Emphysema (alpha-1 antitrypsin deficiency). - Alpha-1 antiprotease deficiency: Causes panacinar emphysema, not asthma.",
          "rule": "Allergic (extrinsic) asthma is mediated by Type I hypersensitivity. Allergen exposure (e.g., pollen in spring) causes IgE-mediated mast cell activation with release of histamine, leukotrienes and prostaglandins -> bronchoconstriction, mucosal oedema and mucus secretion."
        }
      },
      {
        "q": "45-year-old coal worker has developed on a cough. His CT scan chest reveals enlarged hilar lymph nodes which are jet black in color. Which of the following is the most likely cause for this appearance of the hilar nodes?",
        "options": [
          "Anthracotic pigment",
          "Hemosiderosis",
          "Lipochrome deposits",
          "Melanin accumulation"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q162",
          "discriminator": "",
          "trap": "- Haemosiderosis: Iron deposition giving brownish discoloration, not jet black. - Lipochrome: Yellow-brown pigment from lipid peroxidation (lipofuscin). - Melanin accumulation: Black but extremely rare in lymph nodes (metastatic melanoma).",
          "rule": "Anthracotic pigment is inhaled carbon (coal dust) that accumulates in pulmonary macrophages and lymph nodes, giving them a characteristic jet-black appearance. It is the hallmark of coal workers' pneumoconiosis and is commoner in older urban dwellers. Massive accumulation can lead to progressive massive fibrosis."
        }
      },
      {
        "q": "A 17-year-old girl was brought to the emergency department with accidental ingestion of kerosene oil. Which is the most important common complication of this poisoning?",
        "options": [
          "Acute hepatic failure",
          "Bronchopneumonia",
          "Encephalopathy",
          "Acute Renal failure"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q183",
          "discriminator": "",
          "trap": "- Acute hepatic failure: Possible with some other hydrocarbons but not the common kerosene complication. - Encephalopathy: CNS depression can occur but pneumonia dominates clinically. - Acute renal failure: Not typical of kerosene.",
          "rule": "Kerosene (a hydrocarbon) poisoning's main hazard is aspiration pneumonitis (chemical pneumonia / bronchopneumonia). Hydrocarbons have low viscosity and high volatility, predisposing to pulmonary aspiration. Induced emesis or gastric lavage is contraindicated as it increases aspiration risk. Management is supportive with oxygen and treatment of secondary bacterial infection."
        }
      }
    ]
  },
  {
    "id": "gastroenterology-hepatology",
    "name": "Gastroenterology & Hepatology",
    "questions": [
      {
        "q": "Unintentional weight loss, anemia, and altered bowel habits suggest:",
        "options": [
          "Gastritis",
          "Hemorrhoids",
          "Colorectal cancer",
          "IBS"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q46",
          "discriminator": "",
          "trap": "- Gastritis: Causes dyspepsia; not altered bowel habit with weight loss. Haemorrhoids: Cause bright rectal bleeding without weight loss or anaemia of this degree. - IBS: A functional disorder; weight loss and anaemia are NOT features and are red flags against IBS.",
          "rule": "The triad of unintentional weight loss, iron-deficiency anaemia, and a change in bowel habit (especially in an older patient) are red-flag features mandating urgent investigation for colorectal cancer (colonoscopy). Right-sided tumours tend to bleed and cause anaemia; left-sided tumours cause obstructive change in bowel habit."
        }
      },
      {
        "q": "Alpha-fetoprotein is raised in a patient with:",
        "options": [
          "Prostatic cancer",
          "Renal cell carcinoma",
          "Hepatocellular carcinoma",
          "Colonic carcinoma"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q47",
          "discriminator": "",
          "trap": "- Prostatic cancer: Marker is PSA (prostate-specific antigen). - Renal cell carcinoma: No specific raised AFP. - Colonic carcinoma: Marker is CEA (carcinoembryonic antigen).",
          "rule": "Alpha-fetoprotein (AFP) is the classic tumour marker for hepatocellular carcinoma (and also for non-seminomatous germ cell tumours such as yolk sac tumour). It is used for diagnosis and monitoring, often in conjunction with imaging in a cirrhotic liver."
        }
      },
      {
        "q": "Which one of the following radiological findings is present in Cardiac Achalasia?",
        "options": [
          "Apple core appearance",
          "Bird's beak appearance",
          "Double bubble sign",
          "Ogilvie sign"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q52",
          "discriminator": "",
          "trap": "- Apple core appearance: Seen in annular colonic carcinoma on barium enema. - Double bubble sign: Duodenal atresia in neonates. - Ogilvie sign: Acute colonic pseudo-obstruction, not a barium-swallow sign.",
          "rule": "Achalasia cardia shows a 'bird's beak' appearance on barium swallow - a smoothly tapering narrowing at the lower oesophageal sphincter with proximal oesophageal dilatation, due to failure of LES relaxation and absent peristalsis. Manometry confirms the diagnosis."
        }
      },
      {
        "q": "Which one of the following imaging studies shows 'apple core appearance' in a case of colonic carcinoma?",
        "options": [
          "Barium enema",
          "Barium follow-through",
          "Barium meal",
          "Barium swallow"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q53",
          "discriminator": "",
          "trap": "- Barium follow-through: Images the small bowel. - Barium meal: Images the stomach and duodenum. - Barium swallow: Images the oesophagus.",
          "rule": "The 'apple core' (napkin-ring) appearance of an annular constricting colonic carcinoma is demonstrated on a barium enema, which opacifies the colon and reveals the irregular circumferential narrowing with shouldered margins."
        }
      },
      {
        "q": "A patient with RUQ pain, fever, and jaundice has:",
        "options": [
          "Cholecystitis",
          "Cholangitis",
          "Hepatitis",
          "Pancreatitis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q67",
          "discriminator": "",
          "trap": "- Cholecystitis: RUQ pain and fever, usually without jaundice unless there is bile-duct obstruction. - Hepatitis: Jaundice with constitutional symptoms; no biliary colic. - Pancreatitis: Epigastric pain, may have nausea/vomiting; jaundice only with obstruction.",
          "rule": "The triad of RUQ pain, fever and jaundice is Charcot's triad, classic for ascending cholangitis bacterial infection of the biliary tree, usually secondary to choledocholithiasis. Addition of hypotension and altered mental status forms Reynolds' pentad (suppurative cholangitis)."
        }
      },
      {
        "q": "A 42-year-old woman, a known case of gallstones, attends the emergency department with severe pain in right upper quadrant of abdomen after eating a fatty meal. The pain resolves after 2 hours. Her temperature is 37 degC. She has no abdominal tenderness and all blood investigations are within the normal range. Which is the single most likely diagnosis?",
        "options": [
          "Acute cholecystitis",
          "Biliary colic",
          "Cholangitis",
          "Pancreatitis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q68",
          "discriminator": "",
          "trap": "- Acute cholecystitis: Persistent RUQ pain >6 h, fever, tenderness, leukocytosis. - Cholangitis: Charcot's triad - fever, jaundice and RUQ pain. - Pancreatitis: Epigastric pain with raised amylase/lipase.",
          "rule": "Biliary colic - pain typically lasting minutes to a few hours after fatty meals - occurs when the gallstone temporarily obstructs the cystic duct without inflammation. There is no fever, tenderness or laboratory derangement, distinguishing it from acute cholecystitis."
        }
      },
      {
        "q": "A patient with dysphagia for solids progressing to liquids likely has:",
        "options": [
          "GERD",
          "Esophageal cancer",
          "Achalasia",
          "Esophagitis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q69",
          "discriminator": "",
          "trap": "- GERD: Heartburn and regurgitation, not progressive dysphagia. - Achalasia: Dysphagia for both solids AND liquids from the start. - Esophagitis: Causes odynophagia rather than progressive dysphagia.",
          "rule": "Progressive dysphagia starting with solids and later involving liquids is highly suggestive of mechanical obstruction such as oesophageal cancer. Other red flags include weight loss, anorexia, and anaemia. Urgent endoscopy with biopsy is required."
        }
      },
      {
        "q": "A 72-year-old man has had a sensation of retrosternal burning that is worse at night and after meals for the last 4 months. It partially responds to antacid treatment. Which is the single most appropriate initial diagnostic investigation?",
        "options": [
          "Barium meal",
          "CT scan thorax",
          "Upper GI Endoscopy",
          "24h pH studies"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q70",
          "discriminator": "",
          "trap": "- Barium meal: Less sensitive than OGD and does not provide biopsy. CT thorax: Used for staging cancer, not first-line for reflux. - 24-h pH study: Used when endoscopy is normal but symptoms persist.",
          "rule": "In a patient over 55 with GERD-type symptoms, especially partial response to antacids, upper GI endoscopy (OGD) is the initial investigation to exclude malignancy, Barrett's oesophagus, and oesophagitis, and to obtain biopsy if needed."
        }
      },
      {
        "q": "The most common cause of massive lower gastrointestinal bleeding (LGIB) is:",
        "options": [
          "Angiodysplasia",
          "Diverticulosis",
          "Ischemic colitis",
          "Colon cancer"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q74",
          "discriminator": "",
          "trap": "- Angiodysplasia: Second commonest cause; usually intermittent rather than massive. - Ischaemic colitis: Causes bloody diarrhoea with abdominal pain, not massive painless bleeding. - Colon cancer: Causes occult or modest bleeding, not typically massive.",
          "rule": "Diverticulosis is the most common cause of acute, painless, massive lower GI bleeding in adults, particularly in the elderly. Bleeding arises from rupture of vasa recta at the neck or dome of the diverticulum; most stop spontaneously, but some require colonoscopic or angiographic intervention."
        }
      },
      {
        "q": "A 45-year-old man presents with burning epigastric pain that improves after meals. He also reports occasional nausea. There is no weight loss. What is the most likely diagnosis?",
        "options": [
          "Cholecystitis",
          "Peptic ulcer",
          "Gastroesophageal reflux disease",
          "Acute pancreatitis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q102",
          "discriminator": "",
          "trap": "- Cholecystitis: RUQ pain after fatty meals, with fever. - GERD: Burning behind sternum, worse on lying down and after meals. - Acute pancreatitis: Severe epigastric pain radiating to back with vomiting.",
          "rule": "Pain that improves with food (and worsens on empty stomach 2-3 h after meals) is classic for duodenal ulcer. Most peptic ulcers are due to H. pylori infection or NSAID use. Diagnosis is by upper GI endoscopy with biopsy for H. pylori; treatment is PPI plus eradication therapy."
        }
      },
      {
        "q": "A 30-year-old woman presents with chronic diarrhea and weight loss. Laboratory tests reveal anti-tissue transglutaminase antibodies. What is the most likely diagnosis?",
        "options": [
          "Crohn disease",
          "Ulcerative colitis",
          "Celiac disease",
          "Irritable bowel syndrome"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q103",
          "discriminator": "",
          "trap": "- Crohn's: ASCA antibodies, transmural inflammation anywhere in GI tract. - UC: p-ANCA antibodies, continuous colonic involvement. - IBS: Diagnosis of exclusion; negative antibodies.",
          "rule": "Anti-tissue transglutaminase (anti-tTG IgA) antibodies are highly specific for coeliac disease. Patients present with chronic diarrhoea, weight loss, fatigue, and iron deficiency anaemia. Definitive diagnosis is by small-bowel biopsy showing villous atrophy. Treatment is lifelong gluten-free diet."
        }
      },
      {
        "q": "A 35-year-old man presented with 3 years' history of recurrent diffuse abdominal pain especially after breakfast which improves with defecation. He denies any weight loss. He has noticed that his symptoms aggravate while he is under stress. All his investigations are normal. What is the most likely diagnosis?",
        "options": [
          "Crohn's disease",
          "Irritable bowel syndrome",
          "Tropical sprue",
          "Ulcerative colitis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q138",
          "discriminator": "",
          "trap": "- Crohn's: Weight loss, diarrhoea, abnormal investigations. - Tropical sprue: Malabsorption with diarrhoea and nutritional deficiencies. - UC: Bloody diarrhoea with abnormal colonoscopy.",
          "rule": "Chronic abdominal pain related to defaecation (relief or change in bowel habit), with stress aggravation, normal investigations, and no red flag features defines irritable bowel syndrome (Rome IV criteria). Management is dietary modification, antispasmodics, and CBT."
        }
      },
      {
        "q": "An individual with chronic hepatitis C viral infection has a chemistry profile performed. Which test amongst the following is most likely to be decreased?",
        "options": [
          "Gamma globulin",
          "Alanine aminotransferase",
          "Albumin",
          "Lactate dehydrogenase"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q155",
          "discriminator": "",
          "trap": "- Gamma globulin: Often elevated due to chronic immune activation. - ALT: Elevated in active hepatitis as a marker of hepatocellular injury. - LDH: Variable but usually not decreased.",
          "rule": "Chronic hepatitis C eventually causes hepatic dysfunction. Since the liver synthesises albumin, serum albumin falls in advanced chronic hepatitis. ALT and gamma-globulin typically RISE in chronic viral hepatitis, so the decreased parameter is albumin."
        }
      },
      {
        "q": "A patient with hepatic failure is gradually going into hepatic encephalopathy. Increase in which one of the following compounds is responsible for his deterioration?",
        "options": [
          "Creatinine",
          "Glutamate",
          "Glutamine",
          "Urea"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q185",
          "discriminator": "",
          "trap": "- Creatinine: Marker of renal function. - Glutamate: An excitatory neurotransmitter; not the principal accumulating metabolite. - Urea: Cannot be made adequately in liver failure (decreased rather than increased).",
          "rule": "Ammonia accumulation in liver failure drives hepatic encephalopathy. In astrocytes, ammonia is detoxified by glutamine synthetase to glutamine. Elevated brain glutamine acts as an osmolyte causing astrocyte swelling, cerebral oedema, and neurotoxicity. CSF glutamine correlates with the severity of encephalopathy."
        }
      },
      {
        "q": "A 30-year-old man presents with complaints of repeated episodes of indigestion, flatulence and bloating after consuming milk products while avoiding these products relieves his symptoms completely. This condition is caused by individual's inability to digest which of the following?",
        "options": [
          "Fructose",
          "Lactose",
          "Maltose",
          "Mannose"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q186",
          "discriminator": "",
          "trap": "- Fructose: Inability causes fructose intolerance (hereditary fructose intolerance, fructose malabsorption). - Maltose: Maltase deficiency is extremely rare. - Mannose: Not associated with this dietary syndrome.",
          "rule": "Lactose intolerance is caused by deficiency of intestinal lactase (lactase-phlorizin hydrolase), the enzyme that splits lactose into glucose and galactose. Undigested lactose is fermented by colonic bacteria, producing gas (flatulence, bloating) and osmotic diarrhoea. Symptoms resolve on lactose elimination; lactase enzyme supplements or lactose-free dairy can be used."
        }
      }
    ]
  },
  {
    "id": "endocrine-metabolic",
    "name": "Endocrine & Metabolic",
    "questions": [
      {
        "q": "A 58-year-old male in surgical ward is diagnosed to be having Plummer's disease which is:",
        "options": [
          "Simple diffuse goitre",
          "Simple multinodular goiter",
          "Solitary thyroid nodule",
          "Toxic multinodular goitre"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q63",
          "discriminator": "",
          "trap": "- Simple diffuse goitre: Euthyroid, no nodules. - Simple multinodular goitre: Multiple nodules but euthyroid. - Solitary thyroid nodule: Single nodule.",
          "rule": "Plummer's disease refers to toxic multinodular goitre, an autonomously functioning multinodular thyroid producing hyperthyroidism - typically in older patients, often with cardiac manifestations such as atrial fibrillation. Eye signs of Graves' disease are absent."
        }
      },
      {
        "q": "A 28-year-old woman presents with weight loss, heat intolerance, palpitations and tremors. On examination, she has diffuse goiter and exophthalmos. What is the most likely diagnosis?",
        "options": [
          "Hashimoto thyroiditis",
          "Graves' disease",
          "Subacute thyroiditis",
          "Toxic multinodular goitre"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q106",
          "discriminator": "",
          "trap": "- Hashimoto: Hypothyroidism, painless goitre. - Subacute thyroiditis: Painful goitre after viral illness. - Toxic multinodular goitre: Nodular thyroid, no eye signs.",
          "rule": "Graves' disease is the commonest cause of hyperthyroidism in young women, characterised by diffuse goitre, ophthalmopathy (exophthalmos, lid lag), and pretibial myxoedema. Caused by TSH-receptor stimulating antibodies. Treatment options include antithyroid drugs (carbimazole), radioactive iodine, or surgery."
        }
      },
      {
        "q": "A 50-year-old man presents with polyuria, polydipsia, and fatigue. Laboratory results show fasting blood glucose of 180 mg/dL. What is the most appropriate initial management?",
        "options": [
          "Insulin therapy immediately",
          "Lifestyle modification and metformin",
          "Sulfonylureas only",
          "Dietary restriction"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q107",
          "discriminator": "",
          "trap": "- Insulin: Reserved for very high glucose, ketosis, or failure of oral therapy. - Sulfonylureas alone: Not first-line; risk of hypoglycaemia and weight gain. - Dietary restriction alone: Insufficient given the degree of hyperglycaemia.",
          "rule": "Newly diagnosed type 2 diabetes mellitus (FBG >=126 mg/dL) is managed with lifestyle modification (diet, exercise, weight loss) AND metformin as first-line therapy. Metformin reduces hepatic glucose output and improves insulin sensitivity, and is associated with cardiovascular benefit."
        }
      },
      {
        "q": "A patient presents with tetany and positive Chvostek's sign. Deficiency of which electrolyte is most likely responsible?",
        "options": [
          "Sodium",
          "Potassium",
          "Calcium",
          "Magnesium"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q108",
          "discriminator": "",
          "trap": "- Sodium: Disorders cause confusion or seizures but not Chvostek's sign. - Potassium: Causes weakness, arrhythmias, not tetany. - Magnesium: Can cause similar signs but calcium is the primary association.",
          "rule": "Hypocalcaemia causes neuromuscular irritability - tetany, perioral paraesthesia, Chvostek's sign (facial twitch on tapping over the facial nerve), and Trousseau's sign (carpal spasm with BP cuff inflation). Severe cases may cause laryngospasm and seizures."
        }
      },
      {
        "q": "A 35-year-old woman presents with central obesity, moon face, purple striae, and hypertension. What is the most likely diagnosis?",
        "options": [
          "Addison disease",
          "Cushing syndrome",
          "Hyperthyroidism",
          "Acromegaly"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q109",
          "discriminator": "",
          "trap": "- Addison: Hyperpigmentation, weight loss, hypotension - opposite presentation. - Hyperthyroidism: Weight loss, heat intolerance. - Acromegaly: Coarse features, enlarged hands and feet, jaw prognathism.",
          "rule": "Cushing syndrome results from chronic glucocorticoid excess (most commonly exogenous steroids, or endogenous Cushing's disease from a pituitary adenoma). Features include central obesity, moon facies, buffalo hump, purple striae, hypertension, glucose intolerance, and proximal myopathy."
        }
      },
      {
        "q": "A 15-year-old diagnosed case of type 1 diabetes mellitus presents with increased thirst, hunger, urination, and weight loss. His fasting blood glucose level is 400 mg/dL. What is the most likely reason for this patient's inability to maintain a normal blood glucose level?",
        "options": [
          "Abnormal response to glucagon",
          "Decreased glucagon-to-insulin ratio",
          "Decreased glucose output by the liver",
          "Decreased uptake of glucose by peripheral cells"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q189",
          "discriminator": "",
          "trap": "- Abnormal glucagon response: Glucagon is not the primary defect. - Decreased glucagon:insulin ratio: Actually increased (relative glucagon excess) - opposite of stated. - Decreased liver glucose output: Hepatic output is increased in T1DM, not decreased. mixed SKIPPED",
          "rule": "In type 1 diabetes mellitus, lack of insulin (autoimmune destruction of pancreatic beta cells) means GLUT-4 transporters are not inserted into membranes of muscle and adipose tissue, so peripheral cells cannot take up glucose. Hepatic gluconeogenesis and glycogenolysis are also unopposed by insulin. Net effect: hyperglycaemia with cellular glucose starvation."
        }
      }
    ]
  },
  {
    "id": "nephrology-urology",
    "name": "Nephrology & Urology",
    "questions": [
      {
        "q": "Most common type of renal stone:",
        "options": [
          "Uric acid",
          "Calcium oxalate",
          "Cystine",
          "Struvite"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q75",
          "discriminator": "",
          "trap": "- Uric acid: Radiolucent stones in acidic urine; about 5-10%. - Cystine: Rare hereditary disorder. Struvite: Form in alkaline urine due to urea-splitting organisms; staghorn calculi.",
          "rule": "Calcium oxalate stones account for about 75-80% of all urinary calculi. They are radio-opaque and form in acidic to neutral urine. Risk factors include hypercalciuria, hyperoxaluria, hypocitraturia and low fluid intake."
        }
      },
      {
        "q": "A 10-year-old girl presents with frothy urine and periorbital swelling. Laboratory tests show proteinuria >3.5 g/day, hypoalbuminemia, and hyperlipidemia. What is the most likely diagnosis?",
        "options": [
          "Minimal change disease",
          "IgA nephropathy",
          "Acute glomerulonephritis",
          "Acute tubular necrosis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q121",
          "discriminator": "",
          "trap": "- IgA nephropathy: Causes haematuria after URTI, not nephrotic. - Acute glomerulonephritis: Nephritic - haematuria, hypertension, oliguria. - ATN: Acute kidney injury with muddy brown casts, not nephrotic.",
          "rule": "Minimal change disease is the commonest cause of nephrotic syndrome in children (~90%). Features include heavy proteinuria, hypoalbuminaemia, oedema and hyperlipidaemia. Light microscopy of biopsy is normal; electron microscopy shows podocyte foot-process effacement. Responds excellently to oral corticosteroids."
        }
      },
      {
        "q": "A 40-year-old renal transplant recipient presents 1-year post-transplant with gradually rising creatinine. He is asymptomatic and compliant. Ultrasound is normal. What is the most appropriate next step?",
        "options": [
          "Increase immunosuppressive drugs",
          "Start high-dose steroids",
          "Renal allograft biopsy",
          "Start antibiotics"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q122",
          "discriminator": "",
          "trap": "- Empirical increase in immunosuppression without diagnosis is risky. - Steroid pulse is for acute rejection, only after biopsy confirmation. No symptoms or signs of infection.",
          "rule": "Late, slowly progressive graft dysfunction in a renal transplant recipient may be due to chronic rejection, drug toxicity (calcineurin inhibitor), recurrent disease, or BK nephropathy. Renal allograft biopsy is the definitive investigation to distinguish these and guide therapy."
        }
      },
      {
        "q": "A 52-year-old man on regular hemodialysis presents with sudden loss of thrill over his AV fistula. The limb is not red or tender. What is the most appropriate management?",
        "options": [
          "Immediate surgical thrombectomy",
          "Doppler ultrasound evaluation",
          "Switch to peritoneal dialysis",
          "Start anticoagulation"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q123",
          "discriminator": "",
          "trap": "Immediate surgical thrombectomy: May be needed later if thrombosis is confirmed, but the diagnosis and extent of blockage should first be evaluated. Doppler ultrasound guides management, so it is not the initial best step. Switch to peritoneal dialysis: Not immediately indicated because AV fistula problems are often salvageable and this does not address the acute issue. Start anticoagulation: Routine anticoagulation alone is not standard initial management for a thrombosed AV fistula because it may not restore patency and an underlying stenosis or mechanical obstruction must be identified.",
          "rule": "Sudden loss of thrill in an arteriovenous fistula strongly suggests AV fistula thrombosis or occlusion. There is no redness or tenderness, so infection is less likely. The next best step is to confirm the diagnosis and assess blood flow with Doppler ultrasound."
        }
      },
      {
        "q": "A 28-year-old man presents with fever, rash, and joint pain after taking antibiotics for a urinary tract infection. Laboratory tests show eosinophilia and mild renal impairment. Urinalysis shows white blood cell casts. What is the most likely diagnosis?",
        "options": [
          "Acute interstitial nephritis",
          "Acute tubular necrosis",
          "IgA nephropathy",
          "Minimal change disease"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q124",
          "discriminator": "",
          "trap": "- ATN: Muddy brown casts, no rash or eosinophilia. - IgA nephropathy: Haematuria after URTI. Minimal change: Nephrotic syndrome, not AKI with WBC casts.",
          "rule": "Drug-induced acute interstitial nephritis classically follows medications (NSAIDs, antibiotics particularly beta-lactams) and presents with the triad of fever, rash, and eosinophilia, along with AKI and white blood cell casts in urine. Treatment is withdrawal of the offending drug and corticosteroids in severe cases."
        }
      },
      {
        "q": "A 55-year-old man with newly diagnosed hypertension and type 2 diabetes presents for management. He has microalbuminuria. Which drug is the most appropriate first-line therapy for both blood pressure control and kidney protection?",
        "options": [
          "Lisinopril",
          "Hydrochlorothiazide",
          "Amlodipine",
          "Metoprolol"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q136",
          "discriminator": "",
          "trap": "- Hydrochlorothiazide: Antihypertensive but lacks specific renoprotective effect. - Amlodipine: Effective for BP but no specific renoprotection in proteinuria. Metoprolol: Beta-blocker; useful in CAD/HF but not first-line in diabetic nephropathy.",
          "rule": "ACE inhibitors (e.g., lisinopril) - or ARBs - are first-line for hypertensive diabetic patients with microalbuminuria. They lower blood pressure and reduce intraglomerular pressure, slowing progression of diabetic nephropathy. Monitor creatinine and potassium."
        }
      }
    ]
  },
  {
    "id": "obstetrics-gynaecology",
    "name": "Obstetrics & Gynaecology",
    "questions": [
      {
        "q": "A 25-year-old P1 lactating mother delivered one month ago. What is the most appropriate short term contraceptive method for her?",
        "options": [
          "Barrier method",
          "Combined oral contraceptives",
          "Implanon",
          "Progesterone only pills"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q77",
          "discriminator": "",
          "trap": "- Barrier method: Less reliable; usable but POPs preferred for short-term. - COCP: Oestrogen reduces milk supply; contraindicated while breastfeeding. - Implanon: A progestogen implant - effective but a longer-term option, not 'short-term'.",
          "rule": "Progesterone-only pills (POPs) are the contraceptive of choice for lactating mothers in the first six months postpartum. They do not affect milk production or the infant. Combined oral contraceptives are avoided as oestrogen reduces milk supply."
        }
      },
      {
        "q": "In patients with heavy menstrual bleeding, endometrial biopsy is indicated in:",
        "options": [
          "Age > 25 years",
          "Age > 45 years",
          "Normal endometrial thickness on USG",
          "Normal menstrual cycle"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q78",
          "discriminator": "",
          "trap": "- Age >25 years: Too young to warrant routine endometrial biopsy. - Normal endometrial thickness: A reassuring finding; biopsy is for thickened or high-risk endometrium. Normal menstrual cycle: No indication for biopsy.",
          "rule": "Endometrial biopsy is indicated in women with heavy menstrual bleeding aged >= 45 years (or younger women with risk factors such as obesity, PCOS, family history of endometrial cancer) to exclude endometrial hyperplasia or carcinoma."
        }
      },
      {
        "q": "A patient experiences frequent episodes of pelvic pain, mood changes and premenstrual syndrome. In which phase of menstrual cycle such symptoms correlate with?",
        "options": [
          "Follicular phase",
          "Luteal phase",
          "Mid ovulatory phase",
          "LH Surge"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q79",
          "discriminator": "",
          "trap": "- Follicular phase: Pre-ovulation; oestrogen-dominant, no PMS. - Mid ovulatory phase: Brief mid-cycle pain (mittelschmerz), not full PMS. - LH surge: Triggers ovulation; not the time of PMS symptoms.",
          "rule": "Premenstrual syndrome (PMS) symptoms - mood changes, breast tenderness, bloating, pelvic discomfort - occur during the luteal phase (after ovulation, days 14-28) of the cycle and resolve with menses. They are linked to fluctuations in progesterone and serotonin."
        }
      },
      {
        "q": "A rhesus negative primigravida has delivered a baby 2 hours ago. Her husband and the baby are rhesus positive. When should she ideally receive anti D gamma globulin in order to prevent rhesus sensitization?",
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
          "trap": "- Within 24 hours: Effective but not the recommended outer limit. - Within 48 hours: Effective but the guideline specifies 72 h. Within 96 hours: Beyond the standard 72-h window; less reliable but may still offer some protection.",
          "rule": "Anti-D immunoglobulin is given to Rh-negative mothers within 72 hours of delivery of an Rh-positive baby (or any sensitising event such as miscarriage, abortion, or invasive procedure) to prevent maternal alloimmunisation and haemolytic disease of the newborn in subsequent pregnancies."
        }
      },
      {
        "q": "A 30 years primigravida at 32 weeks of gestation is diagnosed to have acute UTI. The first line antibiotic is:",
        "options": [
          "Ampicillin",
          "Erythromycin",
          "Metronidazole",
          "Cephalosporins"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q81",
          "discriminator": "",
          "trap": "Ampicillin: Reasonable but high E. coli resistance limits empirical use. - Erythromycin: Not used for urinary infections. - Metronidazole: For anaerobic/protozoal infections, not UTI; avoided in first trimester.",
          "rule": "Cephalosporins (such as cefalexin or cefuroxime) are safe and first-line for acute UTI in pregnancy. They are bactericidal, well tolerated, and have an established safety profile across all trimesters."
        }
      },
      {
        "q": "Which of the following diagnostic modalities along with clinical history are considered most optimal for the diagnosis of ectopic pregnancy?",
        "options": [
          "Trans abdominal scan + Blood Complete picture",
          "Urine pregnancy test + S. beta-hCG levels",
          "Trans abdominal scan + S. beta-hCG levels",
          "Trans abdominal scan + urine pregnancy test"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q82",
          "discriminator": "",
          "trap": "- Blood CP is non-diagnostic. - Urine pregnancy test only confirms pregnancy, not location. - Urine test does not give quantitative trend like serum beta-hCG.",
          "rule": "Diagnosis of ectopic pregnancy relies on combining transvaginal/transabdominal ultrasound (to localise pregnancy and identify adnexal mass or free fluid) with serial serum beta-hCG levels. The 'discriminatory zone' (beta-hCG >1500-2000 IU/L with no intrauterine pregnancy on TVS) raises strong suspicion of ectopic."
        }
      },
      {
        "q": "A 27 year, married woman came with complaint of recurrent thick white vaginal discharge associated with severe vulval itching. On examination, there is vulval erythema and per speculum examination revealed thick white curdy discharge. High vaginal swab for C/S sent for confirmation. Which one of the following is the provisional diagnosis on basis of clinical examination?",
        "options": [
          "Bacterial vaginosis",
          "Candidiasis",
          "Gonorrhea",
          "Trichomoniasis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q83",
          "discriminator": "",
          "trap": "- Bacterial vaginosis: Grey, fishy-smelling discharge with clue cells; not itchy. - Gonorrhoea: Mucopurulent discharge with cervicitis; rarely itchy. - Trichomoniasis: Frothy yellow-green discharge with strawberry cervix.",
          "rule": "Vulvovaginal candidiasis presents with intense pruritus and a thick, white, curd-like (cottage cheese) discharge with vulval erythema. Microscopy with KOH shows pseudohyphae and budding yeasts. Treatment is topical or oral azoles (e.g., fluconazole)."
        }
      },
      {
        "q": "A 21 years old primigravida presented in emergency at 29 weeks gestation. She has raised blood pressure, brisk reflexes, uterus small for dates with moderate pedal oedema. All these are signs of:",
        "options": [
          "Normal pregnancy",
          "Pre-eclampsia",
          "Small for gestational age",
          "Intra uterine growth retardation"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q84",
          "discriminator": "",
          "trap": "- Normal pregnancy: BP is normal or slightly reduced. - SGA alone: Not associated with hypertension or hyper-reflexia. - IUGR: A feature but not the unifying diagnosis encompassing all findings.",
          "rule": "Pre-eclampsia after 20 weeks gestation features hypertension, proteinuria, oedema, and hyper-reflexia. Severe disease may cause IUGR (uterus small for dates) due to placental insufficiency. Management requires antihypertensives, magnesium sulphate for seizure prophylaxis, and timely delivery."
        }
      },
      {
        "q": "A G3P2 previous LSCS patient presents at 32 weeks with history of mild painless vaginal bleeding since one hour. The most probable diagnosis is:",
        "options": [
          "Placental abruption",
          "Placental previa",
          "Vasa previa",
          "Uterine rupture"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q85",
          "discriminator": "",
          "trap": "- Placental abruption: Painful bleeding with tense, tender uterus. - Vasa previa: Bleeding occurs at membrane rupture with foetal distress. - Uterine rupture: Severe pain, shock, foetal distress, often during labour.",
          "rule": "Painless vaginal bleeding in the third trimester in a multipara with previous caesarean is highly suggestive of placenta praevia. Previous uterine surgery is a major risk factor. Confirmation is by transabdominal/transvaginal ultrasound - speculum/digital pelvic examination must NOT be performed."
        }
      },
      {
        "q": "A grand multi presents in active labour for the last 2 hours. Vaginal examination reveals Brow presentation. Which one of the following is the most likely next step in management?",
        "options": [
          "Await spontaneous flexion into a face presentation",
          "Exclude cord prolapse",
          "Immediate caesarian section",
          "Maintain partogram"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q86",
          "discriminator": "",
          "trap": "- Spontaneous flexion is unreliable; persistent brow in active labour is an indication for delivery. - Cord prolapse should always be considered but does not replace decision for CS. - Partogram alone is inadequate - definitive management is needed.",
          "rule": "A persistent brow presentation in active labour is incompatible with vaginal delivery (the mento-vertical diameter is the largest presenting diameter, ~13 cm). Immediate caesarean section is indicated to avoid obstructed labour and uterine rupture, especially in a grand multipara."
        }
      },
      {
        "q": "A 38-year-old G2P1 at 16 weeks of pregnancy with previous history of birth of child affected with Down's syndrome presents in the antenatal clinic. Which one of the following is the investigation of choice to rule out Down's syndrome at this gestation?",
        "options": [
          "Amniocentesis",
          "Chorionic villus sampling",
          "Cordocentesis",
          "Quad test"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q87",
          "discriminator": "",
          "trap": "- CVS: Performed between 10 and 13 weeks, too early for current gestation. - Cordocentesis: Performed later (~18-20 weeks) and carries higher risk. - Quad test: A screening test (not diagnostic); used between 15-20 weeks to estimate risk only.",
          "rule": "At 16 weeks, amniocentesis is the most appropriate diagnostic test for karyotyping in a woman with a previous Down's child (high-risk pregnancy). It samples amniotic fluid and provides definitive chromosomal analysis. CVS is offered earlier (10-13 weeks)."
        }
      },
      {
        "q": "A primigravida presents in outpatient department at 34 weeks of gestation with haemoglobin level of 8 gm/dl. Which one of the following is the most appropriate next investigation to be ordered?",
        "options": [
          "Hb electrophoresis",
          "Serum ferritin",
          "Stool examination",
          "Urine routine examination"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q88",
          "discriminator": "",
          "trap": "- Hb electrophoresis: For haemoglobinopathies (e.g., thalassaemia), not first-line. - Stool examination: For parasites contributing to anaemia, after iron studies. - Urine examination: Not directly diagnostic for anaemia.",
          "rule": "Iron deficiency is by far the commonest cause of anaemia in pregnancy. Serum ferritin is the most sensitive and specific test to confirm iron deficiency. Low ferritin <30 ng/mL indicates depleted iron stores even before frank microcytic anaemia develops."
        }
      },
      {
        "q": "A 35-year-old huqqa smoker is reluctant to quit smoking in pregnancy. What is the most likely complication she is at risk for?",
        "options": [
          "Increased incidence of pre-eclampsia",
          "Increased risk of premature rupture of the membranes",
          "Increased risk of sudden infant death syndrome",
          "Reduction in birth weight"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q89",
          "discriminator": "",
          "trap": "- Pre-eclampsia: Smoking is paradoxically associated with reduced risk. - PPROM: Risk is mildly increased but not the most prominent. - SIDS: Increased risk postnatally, but not the primary antenatal effect.",
          "rule": "The strongest and most consistent effect of maternal smoking is reduction in birth weight, with babies on average 200 g lighter and an increased risk of being small for gestational age. Other complications (PPROM, SIDS, placental abruption) are also increased but birth-weight reduction is the most direct and well-established."
        }
      },
      {
        "q": "Which one of the following serum levels is most appropriate for determining ovulation?",
        "options": [
          "Estrogen",
          "LH",
          "Progesterone",
          "Prolactin"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q90",
          "discriminator": "",
          "trap": "- Oestrogen: Rises during the follicular phase; does not confirm ovulation. LH: Surge triggers ovulation, useful in tracking timing but a single value is less reliable. - Prolactin: Used to investigate anovulation in hyperprolactinaemia, not to confirm ovulation.",
          "rule": "Mid-luteal serum progesterone (around day 21 in a 28-day cycle) is the most accurate marker of ovulation. A value >10 ng/mL (>30 nmol/L) confirms recent ovulation. Progesterone is produced by the corpus luteum after ovulation."
        }
      }
    ]
  },
  {
    "id": "rheumatology-musculoskeletal",
    "name": "Rheumatology & Musculoskeletal",
    "questions": [
      {
        "q": "A 45-year-old woman presents with symmetrical pain and stiffness in the small joints of both hands, especially in the morning lasting more than 1 hour. There is no history of muco-cutaneous   lesions. Which investigation would be most appropriate to confirm the diagnosis?",
        "options": [
          "X-Ray hands",
          "ESR",
          "Anti CCP",
          "ANA"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q104",
          "discriminator": "",
          "trap": "- X-ray hands: May show late changes; not the most sensitive for early diagnosis. - ESR: Non-specific marker of inflammation. - ANA: More useful for SLE, not specific for RA.",
          "rule": "Symmetrical small-joint polyarthritis with morning stiffness >1 hour is classic for rheumatoid arthritis. Anti-cyclic citrullinated peptide (anti-CCP) antibodies are highly specific (>95%) for RA and have prognostic value (associated with erosive disease)."
        }
      },
      {
        "q": "A 50-year-old man presents with sudden onset of severe pain, redness, and swelling of the first metatarsophalangeal joint. He has a history of similar episode two years back. What is the most likely diagnosis?",
        "options": [
          "Rheumatoid arthritis",
          "Osteoarthritis",
          "Gout",
          "Psoriatic arthritis"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q105",
          "discriminator": "",
          "trap": "- RA: Symmetrical polyarthritis, not acute monoarthritis. - Osteoarthritis: Mechanical pain without intense inflammation. - Psoriatic arthritis: Associated with psoriasis and DIP involvement.",
          "rule": "Acute monoarthritis of the first MTP joint (podagra), with intense pain, redness and swelling, is classic for gout. It is caused by deposition of monosodium urate crystals. Synovial fluid microscopy shows negatively birefringent needle-shaped crystals. Acute treatment includes NSAIDs or colchicine; long-term lowering with allopurinol."
        }
      }
    ]
  },
  {
    "id": "psychiatry",
    "name": "Psychiatry",
    "questions": [
      {
        "q": "A 28-year-old woman presents with persistent low mood, anhedonia, and fatigue for the past 3 months. She also reports poor sleep and decreased appetite. What is the most likely diagnosis?",
        "options": [
          "Bipolar disorder",
          "Major depressive disorder",
          "Generalized anxiety disorder",
          "Schizophrenia"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q110",
          "discriminator": "",
          "trap": "- Bipolar disorder: Requires history of manic or hypomanic episodes. - GAD: Excessive worry, not predominantly mood symptoms. - Schizophrenia: Psychotic features such as hallucinations and delusions.",
          "rule": "Major depressive disorder is diagnosed when >=5 symptoms (low mood, anhedonia, sleep disturbance, appetite change, fatigue, worthlessness, poor concentration, psychomotor changes, suicidal ideation) persist for >=2 weeks, including either low mood or anhedonia. First-line treatment is SSRIs and psychotherapy."
        }
      },
      {
        "q": "A 35-year-old man presents with sudden episodes of intense fear, palpitations, sweating, and shortness of breath, lasting 10-15 minutes. What is the most likely diagnosis?",
        "options": [
          "Panic disorder",
          "Obsessive-compulsive disorder",
          "Post-traumatic stress disorder",
          "Social anxiety disorder"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q111",
          "discriminator": "",
          "trap": "- OCD: Obsessions and compulsions, not autonomic episodic attacks. - PTSD: Re-experiencing, avoidance, hyperarousal after trauma. Social anxiety: Triggered by social situations specifically.",
          "rule": "Panic disorder features recurrent unexpected panic attacks - abrupt episodes of intense fear with autonomic symptoms (palpitations, sweating, dyspnoea, chest tightness, paraesthesia) peaking within minutes. Treatment includes CBT and SSRIs; benzodiazepines for acute attacks."
        }
      },
      {
        "q": "A 40-year-old man presents with auditory hallucinations, disorganized speech, and social withdrawal for the past 6 months. Which of the following is the most likely diagnosis?",
        "options": [
          "Schizophrenia",
          "Major depressive disorder",
          "Bipolar disorder",
          "Generalized anxiety disorder"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q112",
          "discriminator": "",
          "trap": "- Depression: Predominantly mood symptoms; psychosis is mood-congruent if present. - Bipolar: Mood episodes (mania and depression). - GAD: Anxiety without hallucinations or disorganised speech.",
          "rule": "Schizophrenia is diagnosed by >=1 month of positive symptoms (hallucinations, delusions, disorganised speech) plus negative symptoms or impaired functioning, with total duration >=6 months. Treatment is with antipsychotics and psychosocial interventions."
        }
      }
    ]
  },
  {
    "id": "infectious-diseases",
    "name": "Infectious Diseases",
    "questions": [
      {
        "q": "A 35-year-old man presents with fever, malaise, and a maculopapular rash that started on his face and spread to the trunk. Whitish spots are seen on the buccal mucosa. What is the most likely diagnosis?",
        "options": [
          "Measles",
          "Rubella",
          "Varicella",
          "Scarlet fever"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q125",
          "discriminator": "",
          "trap": "Rubella: Forchheimer spots on palate (not Koplik); milder illness. - Varicella: Vesicular rash in crops; no Koplik spots. - Scarlet fever: Sandpaper rash with strawberry tongue; group A strep.",
          "rule": "Koplik spots - bluish-white spots on erythematous buccal mucosa - are pathognomonic for measles. The rash starts on the face and spreads cephalocaudally, with fever, cough, coryza, and conjunctivitis (the 3 Cs). Complications include pneumonia, encephalitis, and subacute sclerosing panencephalitis."
        }
      },
      {
        "q": "A 22-year-old student presents with high grade fever, headache and vomiting of three days duration. Neck stiffness is positive. Which of the following should be done immediately to confirm the diagnosis?",
        "options": [
          "CT scan brain",
          "CRP",
          "Lumbar puncture",
          "MRI brain"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q126",
          "discriminator": "",
          "trap": "- CT: Indicated before LP only if raised ICP signs. - CRP: Non-specific. - MRI: Not first-line for meningitis confirmation.",
          "rule": "Fever, headache and neck stiffness suggest meningitis. Lumbar puncture for CSF analysis (cell count, biochemistry, Gram stain, culture, and PCR) is the definitive diagnostic test. Empirical antibiotics must be started promptly without waiting for results. CT before LP is needed only if focal signs, papilloedema, or altered consciousness."
        }
      },
      {
        "q": "A 25-year-old man presents with painful genital ulcers. On examination, multiple small vesicles that rupture to form shallow ulcers, associated with inguinal lymphadenopathy. He reports unprotected sexual activity. What is the likely diagnosis?",
        "options": [
          "Herpes genitalis",
          "Primary syphilis",
          "Lymphogranuloma venereum",
          "Gonococcal urethritis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q128",
          "discriminator": "",
          "trap": "- Primary syphilis: Single painless ulcer (chancre) with painless lymphadenopathy. - LGV: Transient painless papule followed by painful inguinal buboes. - Gonococcal urethritis: Urethral discharge and dysuria, not ulcers.",
          "rule": "Herpes genitalis (usually HSV-2) presents with multiple painful vesicles on an erythematous base that rupture to form shallow tender ulcers, with tender inguinal lymphadenopathy. Diagnosis is by PCR or viral culture of vesicle fluid; treatment is with acyclovir or valacyclovir."
        }
      },
      {
        "q": "A 25-year-old man presents with confusion, high fever, and generalized tonic-clonic seizures. His blood pressure is low, and heart rate is elevated. Laboratory tests show metabolic acidosis and elevated lactate. What is the most likely diagnosis?",
        "options": [
          "Septic shock",
          "Hypovolemic shock",
          "Cardiogenic shock",
          "Neurogenic shock"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q135",
          "discriminator": "",
          "trap": "- Hypovolemic: Caused by blood/fluid loss; no fever typically. - Cardiogenic: Pulmonary oedema, raised JVP, cold extremities; no fever. - Neurogenic: Bradycardia and hypotension after spinal cord injury.",
          "rule": "High fever, hypotension, tachycardia, altered mental status, metabolic acidosis with raised lactate are hallmark features of septic shock. Management follows the Surviving Sepsis Campaign 1-hour bundle: measure lactate, blood cultures, broad-spectrum antibiotics, IV crystalloids, vasopressors if hypotension persists."
        }
      },
      {
        "q": "What is the type of Hypersensitivity reaction in tuberculosis?",
        "options": [
          "Type I hypersensitivity",
          "Type II hypersensitivity",
          "Type III hypersensitivity",
          "Type IV hypersensitivity"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q160",
          "discriminator": "",
          "trap": "- Type I: IgE-mediated (anaphylaxis, allergic asthma). - Type II: Antibody-mediated cytotoxicity (autoimmune haemolytic anaemia). - Type III: Immune complex deposition (SLE, post-streptococcal GN).",
          "rule": "Tuberculosis exhibits Type IV (delayed-type) hypersensitivity - a T-cell mediated response. CD4+ Th1 cells recognise mycobacterial antigens and recruit macrophages forming granulomas (caseating). The tuberculin skin test (Mantoux) is a clinical example of this reaction."
        }
      },
      {
        "q": "Stool examination of a six-year-old boy revealed pear-shaped flagellate organisms, which had two nuclei. What is the most likely organism?",
        "options": [
          "Entamoeba histolytica",
          "Giardia lamblia",
          "Cryptosporidium",
          "Entamoeba coli"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q163",
          "discriminator": "",
          "trap": "- Entamoeba histolytica: Trophozoite with single nucleus and ingested RBCs; causes amoebic dysentery. - Cryptosporidium: Small acid-fast oocysts; causes diarrhoea in immunocompromised. - Entamoeba coli: Non-pathogenic commensal.",
          "rule": "Giardia lamblia is a protozoan parasite with characteristic pear-shaped binucleate trophozoites and four pairs of flagella. It causes giardiasis - chronic diarrhoea with malabsorption, abdominal cramping, and weight loss. Transmitted faeco-orally; treated with metronidazole or tinidazole."
        }
      },
      {
        "q": "65-year-old female underwent extensive gynecologic surgery for squamous carcinoma of the cervix and she was taking broad spectrum antibiotics. A central venous catheter placed on the day of surgery. On 3rd post-op day patient became febrile. On 8th day, cultures of blood grew gram-positive yeasts that were ovoid and reproduced by budding. Which of the microorganisms is most likely responsible for the patient's condition?",
        "options": [
          "Enterococcus faecalis",
          "Candida albicans",
          "Staphylococcus aureus",
          "Staphylococcus epidermidis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q168",
          "discriminator": "",
          "trap": "- Enterococcus: Gram-positive cocci, not yeasts. - Staph aureus: Gram-positive cocci in clusters. - Staph epidermidis: Gram-positive cocci, common in catheter infections but not budding yeasts.",
          "rule": "Candida albicans is an ovoid budding yeast that grows as gram-positive on Gram stain. Central line in situ plus broad-spectrum antibiotics (which suppress normal flora) and post-operative state predispose to candidaemia. Management includes catheter removal, fluconazole or echinocandins, and treatment for at least 2 weeks after the first negative culture."
        }
      }
    ]
  },
  {
    "id": "forensic-community-medicine",
    "name": "Forensic & Community Medicine",
    "questions": [
      {
        "q": "In order to prevent congenital rubella syndrome, which one of the following is the first priority group for rubella vaccination?",
        "options": [
          "Vaccinating all children aged 1 to 14 years",
          "Non-pregnant women 15 to 34 years of age",
          "All children at one year of age",
          "Children up to 5 years of age"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q144",
          "discriminator": "",
          "trap": "- Children 1-14: Important for herd immunity but not first priority for CRS prevention. - All children at 1 year: Part of EPI but not the first priority specifically for CRS. - Children <5 years: Not the most efficient target for CRS prevention.",
          "rule": "To prevent congenital rubella syndrome (CRS), the highest priority is to ensure immunity in non-pregnant women of childbearing age (15-34 years). Vaccinating this group directly reduces the risk of maternal rubella infection during pregnancy and consequent CRS in the foetus."
        }
      },
      {
        "q": "When a new treatment is developed that delays deaths but does not produce recovery from a chronic disease, which of the following will occur?",
        "options": [
          "Prevalence of the disease will decrease",
          "Incidence of the disease will increase",
          "Prevalence of the disease will increase",
          "Incidence of the disease will decrease"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q146",
          "discriminator": "",
          "trap": "- Prevalence decrease: Wrong direction. - Incidence increase: Treatment does not affect new case occurrence. - Incidence decrease: Treatment doesn't prevent disease.",
          "rule": "Prevalence = incidence x duration of disease. If treatment delays death without cure, patients live longer with the disease, so disease duration increases. Incidence (new cases) remains unchanged, but prevalence (total cases) rises."
        }
      },
      {
        "q": "In the data 15, 2, 9, 10, 18, 14, and 72 the median is:",
        "options": [
          "10",
          "14",
          "15",
          "18"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q148",
          "discriminator": "",
          "trap": "- 10 is the 3rd value, not the middle. - 15 is the 5th value. - 18 is the 6th value.",
          "rule": "To find the median: arrange in ascending order - 2, 9, 10, 14, 15, 18, 72. With 7 values, the median is the 4th value = 14. The median is robust to outliers (such as 72 here), whereas the mean would be skewed."
        }
      },
      {
        "q": "What is the doctrine under which surgeon is also held responsible for leaving sponge in the patient abdomen by the nurse?",
        "options": [
          "Civil negligence",
          "Contributory negligence",
          "Novus-actus-Interveniens",
          "Vicarious liability"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q180",
          "discriminator": "",
          "trap": "- Civil negligence: General concept; doesn't specifically describe this employer-employee accountability. - Contributory negligence: Patient's own negligence partly contributing to harm. - Novus actus interveniens: An unforeseeable intervening act breaking the chain of causation.",
          "rule": "Vicarious liability ('respondeat superior') holds the master responsible for the negligent acts of his/her servant performed in the course of employment. The surgeon, as captain of the surgical team, is liable for the nurse's negligence (retained surgical sponge) under this doctrine."
        }
      },
      {
        "q": "An autopsy is conducted in a suspected case of a criminal abortion which showed cyanosis, distension with bright red frothy blood on right side of the heart, pulmonary arteries and coronary veins. What is the most probable cause of death?",
        "options": [
          "Air embolism",
          "Fat embolism",
          "Hemorrhage",
          "Sepsis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q182",
          "discriminator": "",
          "trap": "- Fat embolism: After long-bone fractures; petechial rash and respiratory failure. - Haemorrhage: Pale organs, low blood volume - not distended right heart with frothy blood. - Sepsis: Septic emboli or peritonitis features; not air-distended chambers.",
          "rule": "Bright red frothy blood with distension of right heart and pulmonary arteries on autopsy of a criminal abortion case is the classical finding in fatal air embolism - commonly resulting from forced insufflation of fluid into the uterus, which then enters open uterine venous sinusoids and reaches the right heart. The 'mill-wheel' murmur and bright frothy blood are pathognomonic."
        }
      }
    ]
  },
  {
    "id": "ent",
    "name": "ENT",
    "questions": [
      {
        "q": "6-year-old child presents with foul smelling nasal discharge and unilateral nasal obstruction for the last 3 months. Which of the following is most likely diagnosis?",
        "options": [
          "Foreign body nose",
          "Antrochoanal polyp",
          "Mucous plug",
          "Nasal myiasis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q149",
          "discriminator": "",
          "trap": "- Antrochoanal polyp: Unilateral but rarely foul-smelling. - Mucous plug: Usually clear or whitish, not foul. - Nasal myiasis: Rare; foul discharge with visible maggots.",
          "rule": "Unilateral, foul-smelling nasal discharge in a young child is highly suggestive of a nasal foreign body until proven otherwise. The smell is from secondary infection around the retained object. Diagnosis is by anterior rhinoscopy; treatment is removal under appropriate technique."
        }
      },
      {
        "q": "A 4-year-old child presents to the outpatient department with complaints of disturbed sleep, mouth breathing and snoring. On examination, nose and oropharynx are unremarkable. What is the most likely diagnosis?",
        "options": [
          "Enlarged adenoids",
          "Enlarged tonsils",
          "Gross deviated septum",
          "Rhinosinusitis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q150",
          "discriminator": "",
          "trap": "Enlarged tonsils: Visible on oropharyngeal exam. - Deviated septum: Less common in 4-year-olds; usually visible on exam. - Rhinosinusitis: Causes nasal discharge and facial pain.",
          "rule": "Adenoid hypertrophy is the commonest cause of chronic nasal obstruction, mouth breathing and snoring in young children. The adenoids cannot be seen on routine oropharyngeal exam (nasopharynx); diagnosis is by lateral X-ray of nasopharynx or flexible endoscopy. Treatment may include adenoidectomy."
        }
      },
      {
        "q": "7-year-old boy presents with fever, rapidly progressing dyspnea and stridor for 1 day. Digital X-ray of soft tissue neck lateral view shows positive thumb sign. Which of the following is the most likely diagnosis?",
        "options": [
          "Acute epiglottitis",
          "Acute laryngotracheobronchitis",
          "Syphilis of larynx",
          "Laryngeal tuberculosis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q151",
          "discriminator": "",
          "trap": "- LTB (croup): Steeple sign on AP neck X-ray, barking cough. - Syphilis of larynx: Chronic, in adults; not relevant here. - Laryngeal TB: Chronic hoarseness, not acute stridor.",
          "rule": "The 'thumb sign' on lateral neck X-ray (swollen epiglottis) plus rapidly progressing stridor and fever is pathognomonic for acute epiglottitis. Classically caused by H. influenzae type b. Management is urgent airway protection (intubation in a controlled setting) and IV antibiotics - DO NOT examine the throat with a tongue depressor."
        }
      },
      {
        "q": "6-year-old child known case of acute otitis media. After three days of illness he developed severe   headache, nausea, photophobia, high grade fever. On examination there was neck stiffness. Which of the following is the most likely diagnosis?",
        "options": [
          "Cerebellar abscess",
          "Extradural abscess",
          "Meningitis",
          "Sigmoid sinus thrombosis"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q152",
          "discriminator": "",
          "trap": "- Cerebellar abscess: Focal cerebellar signs (ataxia, nystagmus). - Extradural abscess: Localised headache, often without meningism. - Sigmoid sinus thrombosis: Picket-fence fever, swelling over mastoid.",
          "rule": "Meningitis is the commonest intracranial complication of acute otitis media, presenting with the meningitic triad (headache, fever, neck stiffness) along with photophobia and vomiting. Spread is usually haematogenous or through bony erosion. Urgent LP (after excluding raised ICP) and IV antibiotics are required."
        }
      },
      {
        "q": "A 16-year boy, while playing cricket was hit by the ball on his left ear. Bleeding started from the ear after injury. He was taken to hospital emergency. On examination of ear, pinna was slightly swollen and external auditory canal was full of clotted blood. Rinne's test was negative on left side and positive on right side. Weber is lateralized to the left. Apart from the complaint of deafness in left ear, boy is otherwise stable. The most important management at this stage is:",
        "options": [
          "Clean the blood and advise about water precautions and follow up",
          "Clean the blood clot from external auditory canal with suction",
          "Do not clean the blood clot and prescribe antibiotic ear drops",
          "Do not clean the blood clot and advise prophylactic oral antibiotics"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q153",
          "discriminator": "",
          "trap": "- Cleaning ear is contraindicated in TM perforation. - Suctioning may damage middle ear structures. - Topical antibiotics can be ototoxic if they reach the middle ear via perforation.",
          "rule": "Traumatic tympanic membrane perforation with haemotympanum: do NOT clean or instil drops into the ear (risk of pushing infection through the perforation). Conductive hearing loss confirmed by Rinne and Weber. Prophylactic oral antibiotics, water precautions, and follow-up usually result in spontaneous healing in 6-8 weeks."
        }
      },
      {
        "q": "14-year-old boy presents with left sided scanty purulent ear discharge over the past few years. He is now experiencing severe postural imbalance, associated nausea and vomiting for the last two days. Which of the following is most likely complication in this case?",
        "options": [
          "Acute Petrositis",
          "Acute Labyrinthitis",
          "Acute Mastoiditis",
          "Otogenic Meningitis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q154",
          "discriminator": "",
          "trap": "- Acute petrositis: Gradenigo triad - ear discharge, retro-orbital pain, sixth nerve palsy. - Mastoiditis: Postauricular swelling, tenderness, fever; not predominantly vertiginous. - Meningitis: Headache, neck stiffness, photophobia; not vertigo.",
          "rule": "Vertigo, nausea, and vomiting in a patient with chronic suppurative otitis media (CSOM) suggest acute labyrinthitis - extension of infection into the inner ear (commonly through a fistula in the lateral semicircular canal). The patient experiences true rotatory vertigo, sensorineural hearing loss may develop, and the fistula test may be positive."
        }
      }
    ]
  }
];
