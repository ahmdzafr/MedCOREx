/* RxOS · Labs: adult reference ranges in the units Pakistani labs usually report, with SI conversion.
   r = normal range (use m/f for sex-specific). cr = critical limits. si.f = multiply to convert to SI.
   b = interpretation bands (ascending upper limits) for tests judged by cut-offs rather than a range. */
window.LABS=[
{id:'cbc',name:'Blood count',c:'#C0392B',t:[
 {id:'hb',n:'Haemoglobin',ab:'Hb',u:'g/dL',m:[13.5,17.5],f:[12,15.5],si:{u:'g/L',f:10},cr:[7,20],lo:'Iron deficiency, thalassaemia trait, blood loss, chronic kidney disease, B12 or folate deficiency, haemolysis',hi:'Dehydration, smoking, COPD or high altitude, polycythaemia vera',note:'Pregnancy: anaemia below 11 g/dL (WHO). Transfuse usually below 7 g/dL, or 8 with heart disease.'},
 {id:'hct',n:'Haematocrit',ab:'Hct / PCV',u:'%',m:[41,53],f:[36,46],si:{u:'L/L',f:.01},lo:'Same causes as low haemoglobin',hi:'Dehydration, polycythaemia',note:'In dengue a rise of 20% or more above baseline signals plasma leakage.'},
 {id:'rbc',n:'Red cell count',ab:'RBC',u:'×10¹²/L',m:[4.5,5.9],f:[4,5.2],lo:'Anaemia',hi:'Thalassaemia trait (high count with low MCV), polycythaemia',note:'Use with MCV for the Mentzer index below.'},
 {id:'mcv',n:'Mean cell volume',ab:'MCV',u:'fL',r:[80,100],lo:'Iron deficiency, thalassaemia trait, anaemia of chronic disease, sideroblastic anaemia',hi:'B12 or folate deficiency, alcohol, liver disease, hypothyroidism, reticulocytosis, hydroxyurea',note:''},
 {id:'mch',n:'Mean cell haemoglobin',ab:'MCH',u:'pg',r:[27,33],lo:'Iron deficiency, thalassaemia trait',hi:'Macrocytosis',note:''},
 {id:'mchc',n:'MCH concentration',ab:'MCHC',u:'g/dL',r:[32,36],si:{u:'g/L',f:10},lo:'Iron deficiency',hi:'Hereditary spherocytosis, cold agglutinins, sample artefact',note:''},
 {id:'rdw',n:'Red cell distribution width',ab:'RDW',u:'%',r:[11.5,14.5],lo:'Not clinically significant',hi:'Iron deficiency (often raised early), mixed deficiency, recent transfusion',note:'Raised RDW with low MCV favours iron deficiency over thalassaemia trait.'},
 {id:'retic',n:'Reticulocytes',ab:'Retic',u:'%',r:[.5,2.5],lo:'Marrow failure, aplastic anaemia, untreated deficiency',hi:'Haemolysis, acute blood loss, response to iron/B12 treatment',note:''},
 {id:'wbc',n:'White cell count',ab:'WBC / TLC',u:'×10⁹/L',r:[4,11],cr:[2,30],lo:'Viral infection (including dengue), typhoid, drugs (carbamazepine, clozapine, methotrexate), marrow failure, hypersplenism',hi:'Bacterial infection, steroids, stress, leukaemia',note:'×10⁹/L is the same number as ×10³/µL. Labs reporting per mm³ (e.g. 7,500) need dividing by 1,000.'},
 {id:'anc',n:'Neutrophils (absolute)',ab:'ANC',u:'×10⁹/L',r:[2,7.5],cr:[.5,null],lo:'Viral infection, drugs, B12 deficiency, benign ethnic neutropenia',hi:'Bacterial infection, steroids, tissue damage',note:'ANC below 0.5 with fever is neutropenic sepsis: start IV antibiotics within an hour.'},
 {id:'lym',n:'Lymphocytes (absolute)',ab:'Lymph',u:'×10⁹/L',r:[1,4],lo:'HIV, steroids, severe illness',hi:'Viral infection, TB, pertussis, chronic lymphocytic leukaemia',note:''},
 {id:'eos',n:'Eosinophils (absolute)',ab:'Eos',u:'×10⁹/L',r:[.04,.5],lo:'Steroids, acute stress',hi:'Worms (very common), asthma and allergy, drug reaction, tropical pulmonary eosinophilia',note:''},
 {id:'plt',n:'Platelets',ab:'PLT',u:'×10⁹/L',r:[150,400],cr:[20,1000],lo:'Dengue, ITP, liver disease and hypersplenism, sepsis/DIC, drugs (heparin), marrow disease',hi:'Iron deficiency, infection or inflammation, after splenectomy, myeloproliferative disease',note:'In dengue, platelets alone do not decide transfusion; follow warning signs and haematocrit.'},
 {id:'esr',n:'ESR',ab:'ESR',u:'mm/h',m:[0,15],f:[0,20],lo:'Polycythaemia, sickle cell',hi:'Infection, TB, autoimmune disease, myeloma, anaemia, pregnancy, older age',note:'Rough upper limit: age ÷ 2 for men, (age + 10) ÷ 2 for women.'}
]},
{id:'rft',name:'Kidney & electrolytes',c:'#2A7AB8',t:[
 {id:'urea',n:'Urea',ab:'Urea',u:'mg/dL',r:[15,45],si:{u:'mmol/L',f:.1665},lo:'Low protein intake, liver failure, pregnancy, overhydration',hi:'Dehydration, kidney injury or disease, upper GI bleed, high protein intake, steroids',note:'BUN = urea × 0.467. A urea : creatinine ratio that is high suggests a pre-renal cause or GI bleed.'},
 {id:'cr',n:'Creatinine',ab:'Cr',u:'mg/dL',m:[.7,1.3],f:[.6,1.1],si:{u:'µmol/L',f:88.4},lo:'Low muscle mass, pregnancy',hi:'Acute kidney injury, chronic kidney disease, dehydration, high muscle mass, rhabdomyolysis',note:'A rise of 0.3 mg/dL in 48 h, or 1.5× baseline in 7 days, meets the KDIGO definition of AKI. Use the Calculators app for creatinine clearance.'},
 {id:'na',n:'Sodium',ab:'Na⁺',u:'mmol/L',r:[135,145],cr:[120,160],lo:'Diuretics (thiazides), SIADH, vomiting or diarrhoea, heart/liver/kidney failure, hypothyroidism, adrenal insufficiency',hi:'Water loss (fever, diarrhoea), poor intake in elderly, diabetes insipidus',note:'Correct chronic hyponatraemia by no more than 8–10 mmol/L in 24 h to avoid osmotic demyelination.'},
 {id:'k',n:'Potassium',ab:'K⁺',u:'mmol/L',r:[3.5,5],cr:[2.5,6.5],lo:'Vomiting, diarrhoea, diuretics, salbutamol or insulin, DKA treatment',hi:'Kidney failure, ACE inhibitors/ARBs, spironolactone, DKA, haemolysed sample',note:'K⁺ above 6.5, or ECG changes, needs IV calcium gluconate immediately. Repeat if the sample may be haemolysed.'},
 {id:'cl',n:'Chloride',ab:'Cl⁻',u:'mmol/L',r:[98,107],lo:'Vomiting, metabolic alkalosis',hi:'Normal saline excess, diarrhoea, renal tubular acidosis',note:''},
 {id:'hco3',n:'Bicarbonate',ab:'HCO₃⁻',u:'mmol/L',r:[22,29],cr:[10,40],lo:'Metabolic acidosis: DKA, lactic acidosis, kidney failure, diarrhoea',hi:'Vomiting, diuretics, compensation for chronic CO₂ retention',note:'Use with the anion gap below.'},
 {id:'ca',n:'Calcium (total)',ab:'Ca',u:'mg/dL',r:[8.5,10.5],si:{u:'mmol/L',f:.25},cr:[6.5,13],lo:'Vitamin D deficiency (very common), low albumin, CKD, hypoparathyroidism, pancreatitis',hi:'Primary hyperparathyroidism, cancer, vitamin D excess, thiazides, sarcoidosis/TB',note:'Correct for albumin with the tool below.'},
 {id:'po4',n:'Phosphate',ab:'PO₄',u:'mg/dL',r:[2.5,4.5],si:{u:'mmol/L',f:.323},lo:'Refeeding syndrome, alcohol, DKA treatment, vitamin D deficiency',hi:'Kidney failure, hypoparathyroidism, tumour lysis',note:''},
 {id:'mg',n:'Magnesium',ab:'Mg',u:'mg/dL',r:[1.7,2.4],si:{u:'mmol/L',f:.411},lo:'Diarrhoea, alcohol, PPIs, diuretics',hi:'Kidney failure, magnesium therapy (eclampsia)',note:'In magnesium sulphate therapy for eclampsia, aim 4.8–8.4 mg/dL; check reflexes and breathing.'},
 {id:'ua',n:'Uric acid',ab:'UA',u:'mg/dL',m:[3.4,7],f:[2.4,6],si:{u:'µmol/L',f:59.48},lo:'Allopurinol, SIADH',hi:'Gout, kidney disease, diuretics, tumour lysis, pre-eclampsia, high purine diet',note:'Gout treat-to-target: below 6 mg/dL (below 5 if tophi).'}
]},
{id:'lft',name:'Liver',c:'#B7791F',t:[
 {id:'bil',n:'Bilirubin (total)',ab:'T. bil',u:'mg/dL',r:[.2,1.2],si:{u:'µmol/L',f:17.1},lo:'Not significant',hi:'Hepatitis (A/E common locally), Gilbert syndrome, haemolysis, bile duct obstruction, malaria',note:'Visible jaundice usually appears above about 2.5–3 mg/dL.'},
 {id:'dbil',n:'Bilirubin (direct)',ab:'D. bil',u:'mg/dL',r:[0,.3],si:{u:'µmol/L',f:17.1},lo:'—',hi:'Hepatitis, cholestasis, obstruction (stones, tumour)',note:'Mostly indirect bilirubin points to haemolysis or Gilbert syndrome.'},
 {id:'alt',n:'ALT (SGPT)',ab:'ALT',u:'U/L',r:[7,40],lo:'Not significant',hi:'Viral hepatitis, fatty liver, drugs (anti-TB therapy, statins, paracetamol overdose), ischaemia, dengue',note:'Upper limit varies by lab (often 35–45). Above 10× the upper limit suggests acute viral, toxic or ischaemic hepatitis.'},
 {id:'ast',n:'AST (SGOT)',ab:'AST',u:'U/L',r:[8,40],lo:'Not significant',hi:'Liver injury, alcohol (AST:ALT above 2), muscle injury, heart attack, haemolysis',note:''},
 {id:'alp',n:'Alkaline phosphatase',ab:'ALP',u:'U/L',r:[40,130],lo:'Zinc deficiency, hypothyroidism',hi:'Bile duct obstruction, bone disease (vitamin D deficiency, Paget), pregnancy, growing children',note:'Check GGT: raised together means liver, ALP alone suggests bone.'},
 {id:'ggt',n:'Gamma GT',ab:'GGT',u:'U/L',m:[8,61],f:[5,36],lo:'—',hi:'Cholestasis, alcohol, enzyme-inducing drugs, fatty liver',note:''},
 {id:'alb',n:'Albumin',ab:'Alb',u:'g/dL',r:[3.5,5],si:{u:'g/L',f:10},lo:'Malnutrition, chronic liver disease, nephrotic syndrome, inflammation',hi:'Dehydration',note:''},
 {id:'tp',n:'Total protein',ab:'TP',u:'g/dL',r:[6,8.3],si:{u:'g/L',f:10},lo:'Malnutrition, liver disease, protein loss',hi:'Myeloma, chronic infection, dehydration',note:''},
 {id:'amy',n:'Amylase',ab:'Amylase',u:'U/L',r:[30,110],lo:'—',hi:'Pancreatitis, salivary gland disease, bowel obstruction or perforation, kidney failure',note:'Pancreatitis usually above 3× the upper limit; lipase is more specific.'},
 {id:'lip',n:'Lipase',ab:'Lipase',u:'U/L',r:[0,160],lo:'—',hi:'Acute pancreatitis (above 3× the upper limit), kidney failure',note:'Reference interval depends on the assay.'}
]},
{id:'sugar',name:'Diabetes & lipids',c:'#7A4FD0',t:[
 {id:'fbs',n:'Fasting glucose',ab:'FBS',u:'mg/dL',r:[70,99],si:{u:'mmol/L',f:.0555},b:[[54,'Severe hypoglycaemia','bad'],[70,'Hypoglycaemia','warn'],[100,'Normal','ok'],[126,'Prediabetes (impaired fasting glucose)','warn'],[null,'Diabetes range (confirm with a repeat test or HbA1c)','bad']],note:'ADA criteria. Fasting means at least 8 hours without calories.'},
 {id:'rbs',n:'Random glucose',ab:'RBS',u:'mg/dL',r:[70,140],si:{u:'mmol/L',f:.0555},b:[[54,'Severe hypoglycaemia','bad'],[70,'Hypoglycaemia','warn'],[200,'Not diagnostic on its own','ok'],[null,'Diabetes if classic symptoms are present','bad']],note:'Above 250 mg/dL with ketones or acidosis: think DKA.'},
 {id:'a1c',n:'HbA1c',ab:'HbA1c',u:'%',r:[4,5.6],si:{u:'mmol/mol',fn:'a1c'},b:[[5.7,'Normal','ok'],[6.5,'Prediabetes','warn'],[null,'Diabetes range','bad']],note:'Usual treatment target is below 7% (53 mmol/mol); relax to below 8% in frail older adults. Unreliable in anaemia, haemoglobinopathies, pregnancy and recent transfusion.'},
 {id:'tc',n:'Total cholesterol',ab:'TC',u:'mg/dL',r:[0,199],si:{u:'mmol/L',f:.0259},b:[[200,'Desirable','ok'],[240,'Borderline high','warn'],[null,'High','bad']],note:''},
 {id:'ldl',n:'LDL cholesterol',ab:'LDL',u:'mg/dL',r:[0,99],si:{u:'mmol/L',f:.0259},b:[[70,'At target for high-risk patients','ok'],[100,'Optimal','ok'],[130,'Near optimal','warn'],[160,'Borderline high','warn'],[190,'High','bad'],[null,'Very high: consider familial hypercholesterolaemia','bad']],note:'Targets: below 55 mg/dL after a heart attack or stroke (ESC), below 70 in diabetes with organ damage, below 100 for moderate risk.'},
 {id:'hdl',n:'HDL cholesterol',ab:'HDL',u:'mg/dL',m:[40,null],f:[50,null],si:{u:'mmol/L',f:.0259},lo:'Insulin resistance, smoking, inactivity, high carbohydrate diet',hi:'Usually protective',note:'Low HDL is very common in South Asians and adds to cardiovascular risk.'},
 {id:'tg',n:'Triglycerides',ab:'TG',u:'mg/dL',r:[0,149],si:{u:'mmol/L',f:.0113},b:[[150,'Normal','ok'],[200,'Borderline high','warn'],[500,'High','bad'],[null,'Very high: risk of pancreatitis','bad']],note:'Above 400 mg/dL makes calculated LDL unreliable.'}
]},
{id:'thy',name:'Thyroid & hormones',c:'#2E9E8F',t:[
 {id:'tsh',n:'TSH',ab:'TSH',u:'mIU/L',r:[.4,4],lo:'Hyperthyroidism, over-replacement with levothyroxine, pituitary disease, first trimester',hi:'Hypothyroidism (Hashimoto, iodine deficiency), under-replacement, recovery from illness',note:'Pregnancy: first-trimester upper limit about 4.0 (ATA 2017; use local trimester ranges where available).'},
 {id:'ft4',n:'Free T4',ab:'FT4',u:'ng/dL',r:[.8,1.8],si:{u:'pmol/L',f:12.87},lo:'Hypothyroidism, pituitary disease',hi:'Hyperthyroidism, levothyroxine taken before the test, amiodarone',note:''},
 {id:'ft3',n:'Free T3',ab:'FT3',u:'pg/mL',r:[2.3,4.2],si:{u:'pmol/L',f:1.536},lo:'Sick euthyroid state, hypothyroidism',hi:'Hyperthyroidism (T3 toxicosis)',note:''},
 {id:'prl',n:'Prolactin',ab:'PRL',u:'ng/mL',m:[2,18],f:[2,29],lo:'—',hi:'Pregnancy, breastfeeding, drugs (metoclopramide, risperidone, domperidone), prolactinoma, hypothyroidism',note:''}
]},
{id:'inf',name:'Inflammation, heart & clotting',c:'#D6336C',t:[
 {id:'crp',n:'C-reactive protein',ab:'CRP',u:'mg/L',r:[0,5],lo:'—',hi:'Bacterial infection (often above 50–100), inflammation, tissue injury',note:'Usually low or only mildly raised in viral infections and SLE.'},
 {id:'pct',n:'Procalcitonin',ab:'PCT',u:'ng/mL',r:[0,.1],b:[[.1,'Bacterial infection unlikely','ok'],[.25,'Bacterial infection unlikely','ok'],[.5,'Possible bacterial infection','warn'],[2,'Bacterial infection likely','bad'],[null,'High risk of sepsis','bad']],note:'Helps decide when to stop antibiotics, together with clinical assessment.'},
 {id:'dd',n:'D-dimer',ab:'D-dimer',u:'µg/mL FEU',r:[0,.5],lo:'—',hi:'DVT/PE, DIC, infection, pregnancy, surgery, cancer, older age',note:'Only useful to rule out clots when clinical probability is low. Age-adjusted cut-off above 50 years: age × 0.01.'},
 {id:'trop',n:'Troponin (high-sensitivity)',ab:'hs-Trop',u:'ng/L',r:null,note:'The cut-off depends on the assay (the 99th percentile, often roughly 14–34 ng/L). Use your lab’s value and a repeat test at 1–3 h; a rising pattern matters more than one number. Also raised in sepsis, PE, myocarditis and kidney failure.'},
 {id:'ck',n:'Creatine kinase',ab:'CK',u:'U/L',m:[39,308],f:[26,192],lo:'—',hi:'Muscle injury or exercise, rhabdomyolysis, statins, IM injections, hypothyroidism, heart attack',note:'Above 5× the upper limit with weakness: stop the statin and check kidney function.'},
 {id:'bnp',n:'NT-proBNP',ab:'NT-proBNP',u:'pg/mL',r:[0,125],lo:'—',hi:'Heart failure, kidney failure, AF, PE, older age',note:'Acute setting: below 300 makes heart failure unlikely. Non-acute: below 125. Lower in obesity.'},
 {id:'ldh',n:'LDH',ab:'LDH',u:'U/L',r:[140,280],lo:'—',hi:'Haemolysis, tissue damage, lymphoma, pneumocystis pneumonia, megaloblastic anaemia',note:''},
 {id:'pt',n:'Prothrombin time',ab:'PT',u:'seconds',r:[11,13.5],lo:'—',hi:'Warfarin, liver disease, vitamin K deficiency, DIC',note:'Compare with the control value printed on the report.'},
 {id:'inr',n:'INR',ab:'INR',u:'',r:[.8,1.2],cr:[null,5],lo:'—',hi:'Warfarin, liver disease, vitamin K deficiency, DIC',note:'Warfarin targets: 2–3 for AF, DVT/PE and tissue valves; 2.5–3.5 for mechanical mitral valves.'},
 {id:'aptt',n:'APTT',ab:'APTT',u:'seconds',r:[25,35],lo:'—',hi:'Heparin, haemophilia, von Willebrand disease, DIC, lupus anticoagulant',note:''}
]},
{id:'iron',name:'Iron & vitamins',c:'#8C6239',t:[
 {id:'fer',n:'Ferritin',ab:'Ferritin',u:'ng/mL',m:[30,400],f:[15,150],lo:'Iron deficiency (below 30 is diagnostic; below 100 counts when inflammation is present)',hi:'Inflammation or infection, liver disease, iron overload (thalassaemia, transfusions), malignancy',note:''},
 {id:'fe',n:'Serum iron',ab:'Fe',u:'µg/dL',r:[60,170],si:{u:'µmol/L',f:.179},lo:'Iron deficiency, inflammation',hi:'Iron overload, recent iron dose',note:'Varies through the day; interpret with ferritin and transferrin saturation.'},
 {id:'tibc',n:'TIBC',ab:'TIBC',u:'µg/dL',r:[250,450],si:{u:'µmol/L',f:.179},lo:'Inflammation, malnutrition, iron overload',hi:'Iron deficiency, pregnancy, oral contraceptives',note:''},
 {id:'tsat',n:'Transferrin saturation',ab:'TSAT',u:'%',r:[20,50],lo:'Iron deficiency (below 20; below 16 is diagnostic)',hi:'Iron overload: above 45% fasting needs work-up',note:''},
 {id:'b12',n:'Vitamin B12',ab:'B12',u:'pg/mL',r:[200,900],si:{u:'pmol/L',f:.738},b:[[200,'Deficient','bad'],[300,'Borderline: check MMA or homocysteine if symptomatic','warn'],[null,'Normal','ok']],note:'Common with metformin, PPIs, a vegetarian diet and older age.'},
 {id:'fol',n:'Folate (serum)',ab:'Folate',u:'ng/mL',r:[4,20],si:{u:'nmol/L',f:2.266},lo:'Poor diet, pregnancy, alcohol, methotrexate, phenytoin, haemolysis',hi:'Supplements',note:''},
 {id:'vitd',n:'Vitamin D (25-OH)',ab:'25-OH D',u:'ng/mL',r:[30,100],si:{u:'nmol/L',f:2.496},b:[[12,'Severe deficiency','bad'],[20,'Deficient','bad'],[30,'Insufficient','warn'],[100,'Sufficient','ok'],[150,'High: review the dose','warn'],[null,'Toxic range','bad']],note:'Deficiency is extremely common in Pakistan, including in sunny areas.'}
]},
{id:'abg',name:'Blood gas',c:'#3D5A80',t:[
 {id:'ph',n:'pH',ab:'pH',u:'',r:[7.35,7.45],cr:[7.2,7.6],lo:'Acidosis',hi:'Alkalosis',note:'Then check PaCO₂ (respiratory) and HCO₃⁻ (metabolic) to see which is driving it.'},
 {id:'pco2',n:'PaCO₂',ab:'PaCO₂',u:'mmHg',r:[35,45],si:{u:'kPa',f:.1333},lo:'Hyperventilation, compensation for metabolic acidosis',hi:'Hypoventilation: COPD, opioids, exhaustion, neuromuscular weakness',note:''},
 {id:'po2',n:'PaO₂ (room air)',ab:'PaO₂',u:'mmHg',r:[80,100],si:{u:'kPa',f:.1333},cr:[60,null],lo:'Pneumonia, PE, asthma/COPD, heart failure, ARDS',hi:'Supplemental oxygen',note:'Below 60 mmHg (8 kPa) is respiratory failure.'},
 {id:'be',n:'Base excess',ab:'BE',u:'mmol/L',r:[-2,2],lo:'Metabolic acidosis',hi:'Metabolic alkalosis',note:''},
 {id:'lac',n:'Lactate',ab:'Lactate',u:'mmol/L',r:[.5,2],b:[[2,'Normal','ok'],[4,'Raised: reassess perfusion','warn'],[null,'Severe: septic shock range','bad']],note:'Sepsis: lactate above 2 with hypotension needing vasopressors defines septic shock.'}
]},
{id:'urine',name:'Urine',c:'#C9A227',t:[
 {id:'acr',n:'Albumin : creatinine ratio',ab:'uACR',u:'mg/g',r:[0,29],si:{u:'mg/mmol',f:.113},b:[[30,'Normal (A1)','ok'],[300,'Moderately increased (A2)','warn'],[null,'Severely increased (A3)','bad']],note:'Screen every person with diabetes or hypertension yearly. Confirm with 2 of 3 samples.'},
 {id:'sg',n:'Specific gravity',ab:'SG',u:'',r:[1.005,1.03],lo:'Overhydration, diabetes insipidus, kidney concentrating defect',hi:'Dehydration, glucose or contrast in urine',note:''},
 {id:'upus',n:'Pus cells',ab:'WBC/HPF',u:'/HPF',r:[0,5],lo:'—',hi:'UTI, sterile pyuria (renal TB, stones, recent antibiotics), vaginal contamination',note:'Pyuria without symptoms in older adults is not a reason to treat.'},
 {id:'urbc',n:'Red cells',ab:'RBC/HPF',u:'/HPF',r:[0,2],lo:'—',hi:'Stones, UTI, glomerulonephritis, cancer, menstruation, exercise',note:'Persistent haematuria in adults above 40 needs urological work-up.'}
]}
];
