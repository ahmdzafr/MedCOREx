/* December 2025 · data */
const SUBJECTS = [
  {
    "id": "obstetrics-gynaecology",
    "name": "Obstetrics & Gynaecology",
    "questions": [
      {
        "q": "Which one of the following drugs is recommended to use in pregnancy induced hypertension?",
        "options": [
          "Atenolol",
          "Losartan",
          "Methyldopa",
          "Nifedipine"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q1",
          "discriminator": "",
          "trap": null,
          "rule": "Methyldopa is the drug of choice for pregnancy-induced hypertension. It is a central alpha-2 agonist with a long safety record in pregnancy. ACE inhibitors/ARBs are teratogenic and atenolol can cause fetal growth restriction, so both are avoided. mixed SKIPPED"
        }
      },
      {
        "q": "Which one of the following is most suitable for fetal lung maturation in preterm labor?",
        "options": [
          "Betamethasone",
          "Fludrocortisone",
          "Hydrocortisone",
          "Prednisone"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q4",
          "discriminator": "",
          "trap": null,
          "rule": "Betamethasone (IM, 2 doses 24h apart) is given in preterm labor (24-34 weeks) to accelerate fetal lung maturity by stimulating surfactant production. It reduces neonatal RDS, IVH and mortality. mixed SKIPPED"
        }
      },
      {
        "q": "An 18-year-old emaciated female who has been on a strict diet regimen and training for a marathon event presents with amenorrhea. Decrease in which of the following hormones is responsible for an ovulatory cycle in this female?",
        "options": [
          "LH",
          "FSH",
          "Estrogen",
          "Progesterone"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q14",
          "discriminator": "",
          "trap": null,
          "rule": "Intense exercise with low body weight suppresses hypothalamic GnRH pulsatility (functional hypothalamic amenorrhea), lowering FSH and LH and causing anovulation. Weight restoration resumes cycles; estrogen deficiency risks osteoporosis. mixed SKIPPED"
        }
      },
      {
        "q": "A 32-year-old woman has noted dull pelvic pain for the last two months. An abdominal ultrasound reveals an 8 cm mass involving the right ovary. The mass is surgically excised. On gross inspection, the surface of the mass is smooth, cystic and filled with hair on sectioning. On microscopic examination there is squamous epithelium, tall columnar glandular epithelium, cartilage, and fibrous connective tissue. Which of the following neoplasms is she most likely to have?",
        "options": [
          "Choriostoma",
          "Hamartoma",
          "Myxoma",
          "Teratoma"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q64",
          "discriminator": "",
          "trap": null,
          "rule": "An ovarian mass containing hair, cartilage and mixed epithelia from all three germ layers is a (mature cystic) teratoma/dermoid - the commonest benign ovarian tumor in young women. Malignant transformation is rare. mixed SKIPPED"
        }
      },
      {
        "q": "A 35-year-old lady P2 presented in OPD in anxiety. She had unprotected intercourse last night and does not want conception. She has regular cycle and her date of last menstrual period is 16 days back. Which of the following is the most suitable oral contraceptive advice for her?",
        "options": [
          "Misoprostol",
          "Oral contraceptive pills",
          "Levonorgestrel",
          "Ulipristal acetate"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q71",
          "discriminator": "",
          "trap": null,
          "rule": "After unprotected intercourse within 72 hours, levonorgestrel 1.5 mg single dose is effective emergency contraception. Ulipristal works up to 120h; copper IUCD is the most effective emergency method. mixed SKIPPED"
        }
      },
      {
        "q": "A 35-year-old P2 wants to conceive has presented in OPD for advice. Her last child is 6 years old and she is trying to conceive for past 4 years without success. Her cycle is regular but she gives h/o vaginal discharge. Her husband semen analysis is normal. Which of the following investigations you will advise to check for tubal patency?",
        "options": [
          "Abdominal ultrasound",
          "Magnetic resonance imaging",
          "Hysteroscopy",
          "Laparoscopy and dye test"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q72",
          "discriminator": "",
          "trap": null,
          "rule": "Laparoscopy with chromopertubation (dye test) is the gold standard for tubal patency, also allowing treatment of endometriosis/adhesions. HSG is the less invasive first-line alternative. mixed SKIPPED"
        }
      },
      {
        "q": "A 30-year-old G3P0A2 with previous two first trimester miscarriages came in OPD at 10 weeks of gestation with complaint of brownish vaginal discharge for the last 2 days. On speculum examination, cervical os is closed. Pelvic ultrasound shows intrauterine pregnancy with crown rump length 10mm and no cardiac activity. What is the most likely type of miscarriage in this case?",
        "options": [
          "Complete",
          "Incomplete",
          "Missed",
          "Threatened"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q73",
          "discriminator": "",
          "trap": null,
          "rule": "Vaginal bleeding with a closed os, 10-week gestation and absent cardiac activity (CRL 10 mm) is a missed (silent) miscarriage - the fetus died but products are retained. Manage with misoprostol or surgical evacuation. mixed SKIPPED"
        }
      },
      {
        "q": "A 48-year-old lady presented in gynae OPD with complaints of heavy menstrual bleeding along with flooding and clots for the last 1 year. She is otherwise well. Examination reveals a non-tender uterus that is not enlarged. Her hemoglobin is 8.5 g/dl. What should be the next investigation in this patient?",
        "options": [
          "Endometrial biopsy",
          "Hormonal profile",
          "Outpatient hysteroscopy",
          "Thyroid function tests"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q74",
          "discriminator": "",
          "trap": null,
          "rule": "Heavy menstrual bleeding at 48 with a normal-sized uterus needs endometrial sampling (biopsy) first to exclude hyperplasia/carcinoma before hormonal treatment. Thyroid and coagulation workup follow. mixed SKIPPED"
        }
      },
      {
        "q": "A 42-year-old Para 4 presented in OPD with secondary dysmenorrhoea and menorrhagia for the last 01 year. Uterus was enlarged of about 12 weeks size, tender on bimanual palpation. No adnexal mass was palpable. What is the most likely diagnosis?",
        "options": [
          "Adenomyosis",
          "Degenerating fibroid",
          "Endometriosis",
          "Endometritis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q75",
          "discriminator": "",
          "trap": null,
          "rule": "Secondary dysmenorrhea with menorrhagia and a bulky tender uterus is adenomyosis (endometrial glands in myometrium). Fibroids are usually non-tender; endometriosis gives fixed tender nodules. mixed SKIPPED"
        }
      },
      {
        "q": "A 32-year-old nulliparous woman married for 2 years presents in gynae OPD with primary subfertility. She has regular menstrual cycles but gives history of severe dysmenorrhea for 3-4 years. Pelvic examination reveals normal sized, retroverted, fixed uterus with tenderness in posterior vaginal fornix. What is the next appropriate step in management?",
        "options": [
          "In-vitro fertilization",
          "Hysterosalpingography",
          "Trans vaginal ultrasound",
          "Laparoscopy"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q76",
          "discriminator": "",
          "trap": null,
          "rule": "Severe dysmenorrhea with a fixed retroverted uterus and posterior fornix tenderness suggests endometriosis; laparoscopy is both diagnostic gold standard and therapeutic. TVS may show endometriomas. mixed SKIPPED"
        }
      },
      {
        "q": "What is the incidence of congenital uterovaginal prolapse?",
        "options": [
          "1%",
          "2%",
          "3%",
          "4%"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q77",
          "discriminator": "",
          "trap": null,
          "rule": "Congenital (neonatal) uterovaginal prolapse is rare, reported around 1%, usually associated with spinal defects; most resolve with conservative care. mixed SKIPPED"
        }
      },
      {
        "q": "A 45-year-old lady is undergoing vaginal hysterectomy for 2nd degree uterine prolapse. The gynaecologist attached the most important uterine support to the vault to avoid vault prolapse after removal of uterus. Which of the following ligament was attached to the vault?",
        "options": [
          "Broad",
          "Round",
          "Tubo-ovarian",
          "Transverse cervical"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q78",
          "discriminator": "",
          "trap": null,
          "rule": "The transverse cervical (Mackenrodt/cardinal) ligament is the chief support of the uterus/cervix; attaching it to the vault during hysterectomy prevents post-hysterectomy vault prolapse. mixed SKIPPED"
        }
      },
      {
        "q": "A 34-year-old G2P1 previous C-section is in active labor. Which of the following is the most appropriate method of fetal heart monitoring?",
        "options": [
          "CTG for 20 minutes followed by intermittent auscultation",
          "Continuous CTG with abdominal transducer",
          "Continuous CTG with fetal scalp electrode",
          "Monitoring through Intermittent auscultation"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q79",
          "discriminator": "",
          "trap": null,
          "rule": "A previous cesarean scar in active labor mandates continuous CTG (electronic fetal monitoring) to detect scar dehiscence/rupture early. Intermittent auscultation is inadequate with a scarred uterus. mixed SKIPPED"
        }
      },
      {
        "q": "A 28-year-old G2P1, a known type 1 diabetic, presenting in OPD at gestational amenorrhea of 5 weeks. The attending obstetrician emphasizes on optimal glucose control. What would be the optimal HbA1c for her, without inducing hypoglycemia?",
        "options": [
          "<48mmol/mol",
          "<50mmol/mol",
          "<58mmol/mol",
          "<70mmol/mol"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q80",
          "discriminator": "",
          "trap": null,
          "rule": "NICE targets HbA1c <48 mmol/mol (6.5%) preconception and in early pregnancy for type 1 diabetics, balancing tight control against hypoglycemia risk, to prevent congenital anomalies. mixed SKIPPED"
        }
      },
      {
        "q": "A 40-year-old G2P1, at gestational amenorrhea of 28 weeks presents in OPD for booking visit. Her home blood pressure record is in range of 150/100 mm of Hg and proteinuria is 1+ with pedal oedema. What is the antihypertensive of choice in this patient?",
        "options": [
          "Atenolol",
          "Labetalol",
          "Methyldopa",
          "Nifedipine"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q81",
          "discriminator": "",
          "trap": null,
          "rule": "Methyldopa is the traditional antihypertensive of choice in preeclampsia (safe, well studied); labetalol and nifedipine are modern first-line alternatives. Atenolol is avoided (fetal growth restriction). mixed SKIPPED"
        }
      },
      {
        "q": "A 33-year-old P2 with history of gestational diabetes came at 12 weeks postpartum for checkup. Which test you will order to rule out type 2 diabetes?",
        "options": [
          "Glucose challenge test",
          "Glycosylated haemoglobin",
          "Oral glucose tolerance test",
          "Fasting blood glucose level"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q82",
          "discriminator": "",
          "trap": null,
          "rule": "Women with gestational diabetes need a 75g OGTT at 6-12 weeks postpartum to detect persistent type 2 diabetes; HbA1c alone can miss it. Then lifelong annual screening. mixed SKIPPED"
        }
      },
      {
        "q": "Which one of the following is a risk factor for placental abruption?",
        "options": [
          "Anemia",
          "Hypertension",
          "Diabetes mellitus",
          "Thyroid disease"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q83",
          "discriminator": "",
          "trap": null,
          "rule": "Chronic hypertension (and preeclampsia, smoking, cocaine, trauma) predisposes to placental abruption - premature separation of a normally implanted placenta causing painful bleeding. mixed SKIPPED"
        }
      },
      {
        "q": "A 19-year-old has chronic asymptomatic hepatitis B infection. She is 22 weeks pregnant. What will you advise to reduce the risk of transmission to her baby?",
        "options": [
          "Give Hepatitis B immunoglobulin to the mother at 37 weeks",
          "Give Hepatitis B vaccine to the mother at 37 weeks Give the neonate Hepatitis B vaccine plus immunoglobulin's immediately after",
          "birth",
          "Give the neonate Hepatitis B vaccine"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q84",
          "discriminator": "",
          "trap": null,
          "rule": "An HBsAg-positive mother: the neonate must receive hepatitis B vaccine PLUS hepatitis B immunoglobulin (HBIG) within 12 hours of birth, which prevents >90% of vertical transmission. mixed SKIPPED"
        }
      },
      {
        "q": "A 36-year-old Gravida 6 Para 5 hypertensive woman delivered a baby with cutaneous scars, atrophied limbs and microcephaly. She gave history of mild chicken pox infection during pregnancy. Which maternal factor is most likely to be the cause of child abnormalities?",
        "options": [
          "Age",
          "Gestational varicella",
          "Hypertension",
          "Multiparity"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q149",
          "discriminator": "",
          "trap": null,
          "rule": "Maternal chickenpox (varicella) in pregnancy causes congenital varicella syndrome: cutaneous scars, limb hypoplasia/atrophy and microcephaly. Greatest risk is infection at 13-20 weeks. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "pharmacology-therapeutics",
    "name": "Pharmacology & Therapeutics",
    "questions": [
      {
        "q": "Which one of the following drugs is relatively contraindicated in patient of angina with history of migraine?",
        "options": [
          "Amlodipine",
          "Metoprolol",
          "Nitroglycerin",
          "Verapamil"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q2",
          "discriminator": "",
          "trap": null,
          "rule": "Nitroglycerin and other nitrates cause vasodilation-related headache and flushing, and can precipitate migraine attacks, so they are relatively contraindicated in angina patients with migraine. Beta-blockers like metoprolol are actually used for migraine prophylaxis. mixed SKIPPED"
        }
      },
      {
        "q": "Which one of the following is the most appropriate drug given through inhalation for immediate reversal of bronchoconstriction in acute severe asthma?",
        "options": [
          "Beclomethasone",
          "Fluticasone",
          "Salbutamol",
          "Ipratropium"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q3",
          "discriminator": "",
          "trap": null,
          "rule": "Salbutamol, a short-acting beta-2 agonist (SABA), is the first-line inhaled drug for immediate reversal of bronchoconstriction in acute severe asthma. Inhaled steroids (beclomethasone, fluticasone) are controllers, not relievers, and ipratropium is add-on therapy. mixed SKIPPED"
        }
      },
      {
        "q": "Which one of the following is the adverse effect associated with the use of Primaquine?",
        "options": [
          "Hemolytic disease",
          "Nephropathy",
          "Peptic ulcer",
          "Seizures"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q5",
          "discriminator": "",
          "trap": null,
          "rule": "Primaquine causes acute hemolysis in G6PD-deficient individuals because red cells cannot detoxify oxidative stress. It can also cause methemoglobinemia. G6PD screening is required before radical cure of vivax malaria. mixed SKIPPED"
        }
      },
      {
        "q": "Which one of the following is a common adverse effect of Metoprolol and verapamil when prescribed in combination to a patient with hypertension and angina?",
        "options": [
          "Diarrhea",
          "Hypoglycemia",
          "Bradycardia",
          "Headache"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q6",
          "discriminator": "",
          "trap": null,
          "rule": "Metoprolol (beta-blocker) and verapamil (non-DHP calcium channel blocker) both depress SA/AV nodal conduction; combined they cause additive bradycardia and risk of heart block. This combination is generally avoided. mixed SKIPPED"
        }
      },
      {
        "q": "Which one of the following drugs is responsible for therapeutic failure of oral contraceptive pills in a patient taking anti-tuberculous drugs?",
        "options": [
          "Ethambutol",
          "Isoniazid",
          "Pyrinzamide",
          "Rifampin"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q7",
          "discriminator": "",
          "trap": null,
          "rule": "Rifampin is a potent hepatic CYP450 inducer that accelerates estrogen/progestin metabolism, causing oral contraceptive failure. Women on rifampin need alternative contraception. Isoniazid, ethambutol and pyrazinamide do not do this. mixed SKIPPED"
        }
      },
      {
        "q": "Which one of the following drugs should be given to a patient on treatment for hyperthyroidism and now presenting with tachycardia, shortness of breath, and chest pain?",
        "options": [
          "Triiodothyronine",
          "Betamethasone",
          "Propranolol",
          "Radioactive iodine"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q8",
          "discriminator": "",
          "trap": null,
          "rule": "Thyroid storm presents with tachycardia, hyperthermia and agitation; propranolol controls adrenergic symptoms and also blocks peripheral T4-to-T3 conversion. Definitive treatment (carbimazole, iodine, steroids) follows stabilization. mixed SKIPPED"
        }
      },
      {
        "q": "Prostaglandins, thromboxane, and leukotrienes are collectively known as eicosanoids. Aspirin inhibits which of the following enzymes in the synthesis of the above compounds?",
        "options": [
          "Cyclooxygenase I",
          "5-Lipooxygenase",
          "Phospholipase A2",
          "Peroxidase"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q85",
          "discriminator": "",
          "trap": null,
          "rule": "Aspirin irreversibly acetylates cyclooxygenase (COX-1 > COX-2), blocking prostaglandin/thromboxane synthesis - hence its antiplatelet effect. Lipoxygenase makes leukotrienes and is not blocked by aspirin. mixed SKIPPED"
        }
      },
      {
        "q": "Which of the following is the antidote for paracetamol poisoning to prevent fulminant hepatic failure?",
        "options": [
          "Colchicine",
          "Dimercaprol",
          "Glutathione",
          "N-acetylcysteine"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q136",
          "discriminator": "",
          "trap": null,
          "rule": "N-acetylcysteine replenishes glutathione and is the antidote for paracetamol poisoning, most effective within 8 hours of ingestion; decide using the Rumack-Matthew nomogram. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "haematology-oncology",
    "name": "Haematology & Oncology",
    "questions": [
      {
        "q": "A 62-year-old man who was known to have a normal blood cell count and differential count 3 months ago presents with pallor, bone pain, bruising, and a WBC count of 42,000. 85% of cells in the circulation appear to be immature granulocytes. What is the most likely diagnosis?",
        "options": [
          "Acute myelocytic leukemia",
          "Chronic lymphocytic leukemia",
          "Chronic myelocytic leukemia",
          "Acute lymphocytic leukemia"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q9",
          "discriminator": "",
          "trap": null,
          "rule": "A very high WBC (42,000) with 85% immature granulocytes (myelocytes, metamyelocytes), basophilia and splenomegaly is classic for chronic myeloid leukemia (BCR-ABL positive). Low leukocyte alkaline phosphatase distinguishes it from leukemoid reaction. mixed SKIPPED"
        }
      },
      {
        "q": "An epidemiologic study is performed involving patients with long-standing Epstein-Barr virus infection. It is observed that these patients have an increased risk for development of malignant neoplasms in adulthood. Which of the following neoplasms is most likely to be found in these patients?",
        "options": [
          "Endometrial carcinoma",
          "Nasopharyngeal carcinoma",
          "Osteosarcoma",
          "Small cell anaplastic carcinoma of lung"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q65",
          "discriminator": "",
          "trap": null,
          "rule": "Epstein-Barr virus is strongly associated with nasopharyngeal carcinoma (undifferentiated type) and Burkitt lymphoma. HPV causes cervical cancer; H. pylori causes gastric cancer. mixed SKIPPED"
        }
      },
      {
        "q": "A 34-year-old unmarried female presented with chronic fatigue and anemia. The spleen tip is palpable without pain or tenderness. The peripheral blood smear shows spherocytosis. The circulating RBCs show an increased osmotic fragility. Which one of the following inherited abnormality of RBC is this patient suffering from?",
        "options": [
          "Carbonic anhydrase",
          "Membrane cytoskeletal protein",
          "alpha-Globin chain",
          "beta-Globin chain"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q67",
          "discriminator": "",
          "trap": null,
          "rule": "Spherocytosis with increased osmotic fragility and splenomegaly is hereditary spherocytosis, caused by membrane cytoskeletal protein defects (spectrin/ankyrin). Smear shows spherocytes without central pallor; splenectomy is curative. mixed SKIPPED"
        }
      },
      {
        "q": "In CLL cytogenetic abnormalities demonstrated by Fluorescent in situ hybridization (FISH) are seen in which of the following percentages?",
        "options": [
          ">20% patients",
          ">40% patients",
          ">60% patients",
          ">80% patients"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q69",
          "discriminator": "",
          "trap": null,
          "rule": "FISH detects cytogenetic abnormalities (e.g. del 13q, del 11q, del 17p) in over 80% of CLL patients, guiding prognosis - del 17p (p53) predicts poor response to chemoimmunotherapy. mixed SKIPPED"
        }
      },
      {
        "q": "A 30-year-old lady presents with shortness of breath and palpitations for last two months. She is a diagnosed case of carcinoma breast and underwent surgery and chemotherapy. On investigation Hb is 8.2 g/dl, MCV is 78fL, serum iron and total iron binding capacity are low while serum ferritin is high. Which of the following is the most likely cause of anemia?",
        "options": [
          "Anemia of chronic disease",
          "Aplastic anemia",
          "Lead poisoning",
          "Pernicious anemia"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q93",
          "discriminator": "",
          "trap": null,
          "rule": "Microcytic anemia with low serum iron/TIBC but HIGH ferritin is anemia of chronic disease (inflammation/malignancy): iron is sequestered, ferritin rises as acute-phase reactant. Iron deficiency has low ferritin. mixed SKIPPED"
        }
      },
      {
        "q": "In an anemic patient which of the following tests would suggest a hemolytic cause?",
        "options": [
          "Decrease reticulocyte count",
          "Increase conjugated bilirubin",
          "Increase unconjugated bilirubin",
          "Microcytic cells on blood film"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q94",
          "discriminator": "",
          "trap": null,
          "rule": "Hemolysis is suggested by raised unconjugated (indirect) bilirubin, reticulocytosis, high LDH and low haptoglobin. Conjugated bilirubin rises in cholestasis. mixed SKIPPED"
        }
      },
      {
        "q": "The commonest cause of death in patients with idiopathic thrombocytopenic purpura is:",
        "options": [
          "Disseminated intravascular cogulation",
          "Intracranial hemorrhage",
          "Massive gastrointestinal bleeding",
          "Splenic rupture"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q173",
          "discriminator": "",
          "trap": null,
          "rule": "The commonest cause of death in ITP is intracranial hemorrhage from profound thrombocytopenia; platelet transfusion is reserved for life-threatening bleeding or pre-procedure. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "cardiology-vascular",
    "name": "Cardiology & Vascular",
    "questions": [
      {
        "q": "A 45-year-old male comes to the Cardiology clinic for a routine medical checkup. He had an episode of acute severe chest pain one year back. An Echocardiography shows a dead area in the inferior wall of the left ventricle. Which of the following changes is seen in the ECG of this patient?",
        "options": [
          "Q wave in lead I & AVL",
          "Q wave in lead II & III",
          "R wave in lead V1",
          "Q wave in lead V5, V6"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q10",
          "discriminator": "",
          "trap": null,
          "rule": "Pathological Q waves in leads II, III and aVF indicate an old inferior wall myocardial infarction (RCA territory). Anterior MI shows V1-V4 changes; lateral MI shows I and aVL. mixed SKIPPED"
        }
      },
      {
        "q": "A new-born baby is born with a congenital heart defect characterized by a ventricular septal defect, overriding aorta, pulmonary stenosis, and right ventricular hypertrophy. Which of the following birth defects is consistent with the above anomalies?",
        "options": [
          "Atrial septal defect",
          "Di-George syndrome",
          "Down's syndrome",
          "Tetralogy of Fallot"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q19",
          "discriminator": "",
          "trap": null,
          "rule": "Tetralogy of Fallot = PROVe mnemonic: Pulmonary stenosis, Right ventricular hypertrophy, Overriding aorta, VSD. It is the commonest cyanotic congenital heart disease presenting after the neonatal period, with tet spells. mixed SKIPPED"
        }
      },
      {
        "q": "25-year-old male presents in medical Outpatient department with newly diagnosed hypertension. On examination his pulse is 80/ min, blood pressure in right arm is 150/100 mmHg and left arm is 130/80 mmHg. ECG shows left ventricular hypertrophy. Chest X-ray reveals notching of ribs. What is the most likely diagnosis?",
        "options": [
          "Cushing syndrome",
          "Congenital adrenal hyperplasia",
          "Coarctation of aorta",
          "Pheochromocytoma"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q95",
          "discriminator": "",
          "trap": null,
          "rule": "Young hypertension with arm BP discrepancy, LVH and inferior rib notching (collaterals) is coarctation of the aorta; confirm with echo/CT aortogram and treat by angioplasty/stenting. mixed SKIPPED"
        }
      },
      {
        "q": "A 75-year-old male presents with shortness of breath on exertion. Lying flat also make him dyspneic and he uses 2-3 pillows to sleep. On examination, there are bilateral crackles up till midzone; Chest X-Ray reveals upper lobe diversion and bat wing appearance. What is the most likely diagnosis?",
        "options": [
          "Cryptogenic fibrosing alveolitis",
          "Interstitial lung disease",
          "Pneumonia",
          "Pulmonary oedema"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q96",
          "discriminator": "",
          "trap": null,
          "rule": "Orthopnea, paroxysmal nocturnal dyspnea, crackles and bat-wing alveolar shadows indicate acute pulmonary edema (left heart failure); treat with sitting up, oxygen, nitrates, diuretics and morphine. mixed SKIPPED"
        }
      },
      {
        "q": "Emergency pericardiocentesis is indicated in which of the following condition?",
        "options": [
          "Cardiac tamponade",
          "Malignant pleural effusion",
          "Non-ST elevation MI",
          "ST elevation MI"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q97",
          "discriminator": "",
          "trap": null,
          "rule": "Cardiac tamponade (Beck's triad: hypotension, raised JVP, muffled heart sounds) needs emergency pericardiocentesis to restore cardiac filling. Pulsus paradoxus supports the diagnosis. mixed SKIPPED"
        }
      },
      {
        "q": "Which type of shock is associated with cardiac tamponade?",
        "options": [
          "Cardiogenic",
          "Distributive",
          "Hemorrhagic",
          "Obstructive"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q189",
          "discriminator": "",
          "trap": null,
          "rule": "Cardiac tamponade impairs diastolic filling (equalization of pressures) causing obstructive shock hypotension with raised JVP and muffled heart sounds; pericardiocentesis is lifesaving. mixed SKIPPED"
        }
      },
      {
        "q": "A 23-year-old female, a known patient of Mitral Valve Disease presents in Emergency Room with sudden onset of severe pain and coldness in her left hand and forearm with numbness and muscle weakness for last 2 hours. She has history of poor compliance of medication. What is the most likely cause of her presenting symptoms?",
        "options": [
          "Chronic Venous insufficiency",
          "Deep Vein Thrombosis",
          "Acute Limb Ischemia",
          "Intermittent Claudication"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q196",
          "discriminator": "",
          "trap": null,
          "rule": "A patient with mitral valve disease (likely AF) and poor compliance developing sudden painful cold pulseless limb has acute limb ischemia from a cardiogenic embolus - urgent embolectomy after heparin. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "anatomy-physiology",
    "name": "Anatomy & Physiology",
    "questions": [
      {
        "q": "45-year-old woman develops severe diarrhea while on vacation. She has the following arterial blood values: pH = 7.25, PCO2 = 24 mm Hg, [HCO3-] = 10 mEq/L. Venous blood samples show decreased blood [K+] and a normal anion gap. The correct diagnosis for this patient is which of the following?",
        "options": [
          "Metabolic acidosis",
          "Metabolic alkalosis",
          "Respiratory acidosis",
          "Respiratory alkalosis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q11",
          "discriminator": "",
          "trap": null,
          "rule": "Severe diarrhea causes bicarbonate loss in stool, producing a normal-anion-gap (hyperchloremic) metabolic acidosis with compensatory low PCO2. Low K+ occurs from GI potassium loss. High-anion-gap causes include DKA, lactic acidosis and salicylates. mixed SKIPPED"
        }
      },
      {
        "q": "A 10-year-old boy cuts his finger with a pocketknife and immediately applies pressure to the damaged area with his other hand to partially alleviate the pain. Inhibition of pain signals by tactile stimulation of the skin is mediated by which type of afferent neurons from mechanoreceptors?",
        "options": [
          "Alpha-type A",
          "Beta-type A",
          "Delta-type A",
          "Type C"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q15",
          "discriminator": "",
          "trap": null,
          "rule": "Gate control theory: large-diameter A-beta mechanoreceptor fibers activate inhibitory interneurons in the dorsal horn, 'closing the gate' on pain signals carried by A-delta and C fibers. Rubbing an injury relieves pain by this mechanism. mixed SKIPPED"
        }
      },
      {
        "q": "A 17-year-old boy received a rapid infusion of normal saline. Assuming that his kidneys are functioning normally, which of the following change would be expected in this individual after osmotic equilibrium is achieved?",
        "options": [
          "Increased ECF, increased ICF, decreased Na+",
          "Increased ECF, unchanged ICF, increased Na+",
          "Increased ECF, unchanged ICF, unchanged Na+",
          "Unchanged ECF, increased ICF, increased Na+"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q17",
          "discriminator": "",
          "trap": null,
          "rule": "Normal saline is isotonic to plasma, so infused volume stays in the extracellular compartment: ECF expands while ICF volume and serum sodium remain unchanged after osmotic equilibrium (assuming normal kidneys excrete any excess). mixed SKIPPED"
        }
      },
      {
        "q": "Which of the following is an example of positive feedback mechanisms?",
        "options": [
          "Opening up of sodium channels during AP",
          "Opening up of calcium channels during AP",
          "Closure of sodium channels during AP",
          "Opening up of potassium channels during AP"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q18",
          "discriminator": "",
          "trap": null,
          "rule": "The upstroke of the action potential is positive feedback: initial Na+ entry depolarizes the membrane, opening more voltage-gated Na+ channels (Hodgkin cycle). K+ efflux and Na+ channel inactivation are negative feedback that repolarize. mixed SKIPPED"
        }
      },
      {
        "q": "A 62-year-old patient with pericardial effusion underwent pericardiocentesis. The needle is inserted into the pericardial cavity through which of the following intercostal spaces adjacent to sternum?",
        "options": [
          "Right 4th space",
          "Left 4th space",
          "Right 5th space",
          "Left 5th space"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q20",
          "discriminator": "",
          "trap": null,
          "rule": "Pericardiocentesis can be done via the parasternal approach through the left 5th intercostal space adjacent to the sternum (apex approach). The subxiphoid approach is the commonest in practice; ECG monitoring guards against myocardial puncture. mixed SKIPPED"
        }
      },
      {
        "q": "A 32-year-old man is brought in the emergency after sustaining head injury. X-ray skull shows fracture at the junction of the meeting point of four major bones on the lateral aspect. Which of the following describes this region?",
        "options": [
          "Bregma",
          "Lambda",
          "Nasion",
          "Pterion"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q25",
          "discriminator": "",
          "trap": null,
          "rule": "The pterion (junction of frontal, parietal, temporal and sphenoid bones) is the thinnest part of the lateral skull; fracture here can rupture the middle meningeal artery causing extradural hematoma. Bregma and lambda are midline landmarks. mixed SKIPPED"
        }
      },
      {
        "q": "A physician found a slowly growing tumor in the uncinate process of the pancreas. Which of the following arteries are at risk of being compressed by this tumor?",
        "options": [
          "Celiac",
          "Common hepatic",
          "Inferior mesenteric",
          "Superior mesenteric"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q26",
          "discriminator": "",
          "trap": null,
          "rule": "The uncinate process of the pancreas hooks behind the superior mesenteric vessels, so a tumor here threatens the superior mesenteric artery (and vein). The celiac trunk supplies the foregut derivatives above this level. mixed SKIPPED"
        }
      },
      {
        "q": "A surgeon while performing appendectomy, must ligate which of the following arteries to cut off the blood supply to the appendix?",
        "options": [
          "Ileocolic",
          "Inferior mesenteric",
          "Middle colic",
          "Right colic"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q27",
          "discriminator": "",
          "trap": null,
          "rule": "The appendicular artery, a branch of the ileocolic artery, is the end-artery of the appendix and must be ligated during appendectomy. The ileocolic itself is the terminal branch of the superior mesenteric artery. mixed SKIPPED"
        }
      },
      {
        "q": "The left testicular vein opens into which of following veins?",
        "options": [
          "Azygos",
          "Inferior mesenteric",
          "Lumbar",
          "Renal"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q28",
          "discriminator": "",
          "trap": null,
          "rule": "The left testicular (gonadal) vein drains into the left renal vein, while the right drains directly into the IVC. The longer left-sided course explains the predominance of left varicoceles. mixed SKIPPED"
        }
      },
      {
        "q": "A 20-year-old patient presents with pain in the right iliac fossa. On examination rebound tenderness is positive. This is due to involvement of which one of the following structures?",
        "options": [
          "Greater omentum",
          "Lesser omentum",
          "Parietal peritoneum",
          "Visceral peritoneum"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q29",
          "discriminator": "",
          "trap": null,
          "rule": "Rebound tenderness is a sign of parietal peritoneum irritation (somatic pain via spinal nerves). Visceral peritoneum causes vague, poorly localized pain; parietal involvement gives sharp, localized pain with guarding. mixed SKIPPED"
        }
      },
      {
        "q": "Mineralocorticoids and glucocorticoids have variety of metabolic effects. Which of the following enzyme deficiency causes their under production?",
        "options": [
          "11-beta Hydroxylase",
          "21-alpha Hydroxylase",
          "17-beta Hydroxy-dehydrogenase",
          "18-alpha Hydroxylase"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q86",
          "discriminator": "",
          "trap": null,
          "rule": "21-alpha-hydroxylase deficiency (commonest CAH) blocks cortisol and aldosterone synthesis, shunting precursors to androgens - causing virilization with salt wasting. 11-beta-hydroxylase deficiency causes hypertension instead. mixed SKIPPED"
        }
      },
      {
        "q": "The anion gap measures the difference between the negatively charged and positively charged electrolytes in blood. In which of the following clinical conditions anion gap is normal?",
        "options": [
          "Diabetes mellitus",
          "Diarrhea",
          "Ketoacidosis",
          "Salicylate poisoning"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q87",
          "discriminator": "",
          "trap": null,
          "rule": "Diarrhea loses bicarbonate directly, causing a normal-anion-gap (hyperchloremic) metabolic acidosis. DKA, lactic acidosis, salicylates and renal failure raise the anion gap. mixed SKIPPED"
        }
      },
      {
        "q": "Ketone bodies are produced by the liver and used peripherally as an energy source when glucose is not readily available. Which of the following enzyme, is required for synthesis of both ketone bodies and cholesterol?",
        "options": [
          "Acetyl CoA carboxylase",
          "HMG CoA lyase",
          "HMG CoA reductase",
          "HMG CoA synthase"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q89",
          "discriminator": "",
          "trap": null,
          "rule": "HMG-CoA synthase acts in both pathways: mitochondrial isoform makes ketone bodies, cytosolic isoform feeds cholesterol synthesis. HMG-CoA reductase (statin target) is only in cholesterol synthesis. mixed SKIPPED"
        }
      },
      {
        "q": "In cirrhosis of liver there is an increased risk of ammonia toxicity. Which of the following amino acids can covalently bind, transport and store ammonia in a non-toxic form?",
        "options": [
          "Aspartate",
          "Glutamate",
          "Serine",
          "Glycine"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q90",
          "discriminator": "",
          "trap": null,
          "rule": "Glutamate accepts ammonia to form glutamine (via glutamine synthetase), the main non-toxic ammonia carrier in blood to liver/kidney. In cirrhosis this system is overwhelmed, causing hepatic encephalopathy. mixed SKIPPED"
        }
      },
      {
        "q": "Which of the following nerve injury is associated with fracture neck of humerus?",
        "options": [
          "Axillary",
          "Supraspinatus",
          "Musculocutaneous",
          "Radial"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q193",
          "discriminator": "",
          "trap": null,
          "rule": "Fracture of the surgical neck of humerus endangers the axillary nerve (wound around the neck) - test deltoid power and regimental badge sensation. mixed SKIPPED"
        }
      },
      {
        "q": "During short saphenous vein surgery for varicose veins which of the following nerves is particularly at risk?",
        "options": [
          "Sural",
          "Popliteal",
          "Tibial",
          "Femoral"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q199",
          "discriminator": "",
          "trap": null,
          "rule": "The sural nerve runs with the short saphenous vein in the calf and is at particular risk during its stripping; injury causes lateral foot numbness. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "gastroenterology-hepatology",
    "name": "Gastroenterology & Hepatology",
    "questions": [
      {
        "q": "A 67-year-old male with a history of alcohol abuse presents to the emergency room with severe epigastric pain, hypotension, abdominal distension, and diarrhea with steatorrhea. Serum amylase and lipase are found to be greater than normal, leading to a diagnosis of pancreatitis. Decrease in concentration of which of the following pancreatic enzymes is responsible for this condition?",
        "options": [
          "Amylase",
          "Trypsin",
          "Lipase",
          "Chymotrypsin"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q12",
          "discriminator": "",
          "trap": null,
          "rule": "Pancreatic lipase digests dietary fat; its deficiency in chronic pancreatitis causes steatorrhea (fatty, foul stools) and malabsorption of fat-soluble vitamins. Amylase deficiency is clinically silent because salivary amylase compensates. mixed SKIPPED"
        }
      },
      {
        "q": "Upper gastrointestinal endoscopy of a 35-year-old male shows a 2cm, sharply demarcated, shallow ulceration of the gastric antrum. Microscopic examination of the biopsies provided revealed angiogenesis, mononuclear cell infiltrate (Lymphocytes, macrophages and plasma cells) and fibrosis at the ulcer base. What is the pathological process behind these findings?",
        "options": [
          "Acute inflammation",
          "Chronic inflammation",
          "Granulomatous inflammation",
          "Serous inflammation"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q56",
          "discriminator": "",
          "trap": null,
          "rule": "An ulcer base showing mononuclear (lymphocyte/macrophage) infiltrate, angiogenesis and fibrosis represents chronic inflammation with healing by repair. Acute inflammation shows neutrophils; granulomatous shows epithelioid cells/giant cells. mixed SKIPPED"
        }
      },
      {
        "q": "A 25-year man presented to OPD with complaints of fever, weight loss and right upper quadrant pain. On Examination, the liver was found to be enlarged and tender. Brownish pus with the consistency of 'anchovy sauce' was aspirated from liver abscess. What is the most likely causative agent?",
        "options": [
          "Entamoeba histolytica",
          "Echinococcus granulosus",
          "Clonorchis sinensis",
          "Fasciola hepatica"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q57",
          "discriminator": "",
          "trap": null,
          "rule": "Anchovy-sauce (chocolate-colored) pus from a liver abscess is classic for Entamoeba histolytica (amoebic liver abscess); treat with metronidazole followed by luminal paromomycin. Pyogenic abscesses yield foul yellow-green pus. mixed SKIPPED"
        }
      },
      {
        "q": "A 43-year-old man has complained of mild burning epigastric pain following meals for the past 3 years. Upper GI endoscopy reveals an erythematous area of the lower esophageal mucosa 3 cm above the gastro-esophageal junction. The biopsy of the area demonstrates columnar epithelium with goblet cells. Which of the following mucosal alterations is most likely represented by these findings?",
        "options": [
          "Atrophy",
          "Dysplasia",
          "Hyperplasia",
          "Metaplasia"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q59",
          "discriminator": "",
          "trap": null,
          "rule": "Intestinal (goblet-cell) metaplasia of esophageal squamous mucosa is Barrett's esophagus, a premalignant metaplasia from chronic reflux. Dysplasia would show nuclear atypia; atrophy is loss of tissue. mixed SKIPPED"
        }
      },
      {
        "q": "Which of following treatment is used for H pylori eradication?",
        "options": [
          "Benzathine penicillin, 1.2 million units intramuscularly weekly",
          "Omeprazole 20 mg orally once daily for 6 Weeks",
          "Omeprazole, amoxicillin & clarithromycin orally for 2 weeks",
          "Pepto-Bismol and metronidazole twice daily for 7 days"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q127",
          "discriminator": "",
          "trap": null,
          "rule": "Standard H. pylori eradication is 14-day triple therapy: PPI (omeprazole) + amoxicillin + clarithromycin (or metronidazole if penicillin-allergic). Confirm eradication with urea breath/stool antigen test. mixed SKIPPED"
        }
      },
      {
        "q": "A 52-year-old male, diagnosed case of chronic liver disease, is admitted with hematemesis and melena. Examination reveals a pulse of 110 beats/min and blood pressure of 100/70 mmHg. He is jaundiced, confused and with a flapping tremor. Which of the following measure would be the most appropriate treatment for this patient?",
        "options": [
          "Intravenous Omeprazole",
          "Intravenous Terlipressin",
          "Intravenous vitamin K",
          "Oral propranolol"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q129",
          "discriminator": "",
          "trap": null,
          "rule": "Acute variceal bleeding in cirrhosis with encephalopathy: IV terlipressin (splanchnic vasoconstrictor) plus urgent endoscopic band ligation is first-line. Propranolol is for secondary prevention, not acute bleed. mixed SKIPPED"
        }
      },
      {
        "q": "Upper GI endoscopy of a known case of cirrhosis has shown multiple areas of punctate erythema. This patient was admitted with hematemesis. What is the most suitable step for prevention of further bleeding?",
        "options": [
          "Antacids",
          "Omeprazole",
          "Propranolol",
          "Ranitidine"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q130",
          "discriminator": "",
          "trap": null,
          "rule": "After a variceal bleed, rebleeding is prevented with a non-selective beta-blocker (propranolol/carvedilol) ± band ligation. PPIs and antacids don't prevent variceal bleeding. mixed SKIPPED"
        }
      },
      {
        "q": "A 28-year-old man comes to ER complaining a 3 days abdominal pain and yellow discoloration of sclera. He has no significant past medical history and has no recent illness and denies any alcohol or drug abuse. On examination, he is afebrile and has Scleral icterus with mild jaundice of his skin. His right upper quadrant is tender. Which of the following is the most appropriate next step in diagnosis?",
        "options": [
          "Serum hepatitis A IgG titer",
          "Serum hepatitis A IgM titer",
          "Serum hepatitis B surface antibody titer",
          "Serum hepatitis C antibody"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q132",
          "discriminator": "",
          "trap": null,
          "rule": "Acute viral hepatitis with jaundice and no risk factors: check anti-HAV IgM for acute hepatitis A (IgG indicates past infection/immunity). Hepatitis E is the other enteric cause. mixed SKIPPED"
        }
      },
      {
        "q": "A 50-year-old chronic alcoholic male presents with acute onset of nausea, vomiting and severe abdominal pain radiating to back for 2 hours. Which of the following is most likely to be raised in this patient?",
        "options": [
          "Alanine aminotransferase",
          "Serum bilirubin",
          "Serum lipase",
          "Total proteins"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q133",
          "discriminator": "",
          "trap": null,
          "rule": "Sudden severe epigastric pain radiating to the back in an alcoholic is acute pancreatitis; serum lipase (more specific than amylase, stays raised longer) is the diagnostic marker. mixed SKIPPED"
        }
      },
      {
        "q": "Which one of the following is an alarm feature in dyspepsia?",
        "options": [
          "Abdominal pain",
          "Anemia",
          "Heart burn",
          "Regurgitation"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q138",
          "discriminator": "",
          "trap": null,
          "rule": "Alarm features in dyspepsia mandating urgent endoscopy include anemia, weight loss, dysphagia, persistent vomiting and GI bleeding - anemia suggests chronic blood loss/malignancy. mixed SKIPPED"
        }
      },
      {
        "q": "A 55-year-old gentleman, a known case of Ulcerative Colitis, presents with increasing abdominal distention and pain. He had running fever and was with toxic looks. He also had absolute constipation. What is the most likely diagnosis ?",
        "options": [
          "Carcinoma colon",
          "Paralytic ileus",
          "Sclerosing cholangitis",
          "Toxic megacolon"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q139",
          "discriminator": "",
          "trap": null,
          "rule": "Ulcerative colitis with fever, toxicity, distension and absolute constipation is toxic megacolon - a surgical emergency (risk of perforation); stop antidiarrheals, give IV steroids and involve surgeons early. mixed SKIPPED"
        }
      },
      {
        "q": "A 65-year-old gentleman a diagnosed case of chronic liver disease starts noticing progressive weight loss, abdominal distension. He develops right hypochondrial pain and yellowish discoloration of sclera. Which of the following investigations will help in the diagnosis of this patient?",
        "options": [
          "Ultrasound Abdomen",
          "Plain CT scan Abdomen",
          "Contrast enhanced CT scan Abdomen",
          "Tri Phasic CT scan Abdomen"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q140",
          "discriminator": "",
          "trap": null,
          "rule": "A cirrhotic with weight loss, RUQ pain and jaundice needs hepatocellular carcinoma workup: triphasic (arterial-phase) CT abdomen plus serum AFP. Ultrasound with AFP is for surveillance. mixed SKIPPED"
        }
      },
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
          "concept": "Q166",
          "discriminator": "",
          "trap": null,
          "rule": "Villous adenomatous polyps carry the highest malignant potential among adenomas (size and villous architecture predict cancer risk); all adenomatous polyps need colonoscopic removal and surveillance. mixed SKIPPED"
        }
      },
      {
        "q": "A 42-year-old woman attends the emergency department with severe epigastric pain after eating spicy food. The pain resolves after two hours. Her temperature is 37.2 degC, there is no abdominal tenderness and all blood investigations are within the normal range. Which is the single most likely diagnosis?",
        "options": [
          "Biliary colic",
          "Cholangitis",
          "Cholecystitis",
          "Pancreatitis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q170",
          "discriminator": "",
          "trap": null,
          "rule": "Brief severe epigastric pain after fatty/spicy food that resolves spontaneously with normal examination and labs is biliary colic from transient cystic duct obstruction; ultrasound may show gallstones. mixed SKIPPED"
        }
      },
      {
        "q": "A 43-year-old man presents with ongoing abdominal pain, vomiting, and a persistent raised temperature several weeks after an episode of acute pancreatitis. There is a palpable upper abdominal mass. Which is the single most likely diagnosis?",
        "options": [
          "Abdominal aortic aneurysm",
          "Carcinoma of the pancreas",
          "Empyema of the gallbladder",
          "Pseudopanreati cyst"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q171",
          "discriminator": "",
          "trap": null,
          "rule": "A persistent tender upper abdominal mass with fever weeks after acute pancreatitis is a pancreatic pseudocyst (walled-off fluid collection); large/symptomatic ones need endoscopic or surgical drainage. mixed SKIPPED"
        }
      },
      {
        "q": "A 28-year-old woman has dysphagia with retrosternal \"sticking\" of food and an occasional sensation of choking. A video barium swallow shows an appearance of a \"bird-beak' esophagus. Which is the single most likely diagnosis?",
        "options": [
          "Achalasia",
          "Carcinoma of the esophagus",
          "Diffuse esophageal spasm",
          "Foreign body ingestion"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q175",
          "discriminator": "",
          "trap": null,
          "rule": "A 'bird-beak' tapering on barium swallow with dysphagia is achalasia cardia (failure of LES relaxation); confirm with manometry and treat with pneumatic dilation or Heller myotomy. mixed SKIPPED"
        }
      },
      {
        "q": "Breath tests for the detection of H. pylori are based on the ability of the organism to produce which of the following enzymes?",
        "options": [
          "Amylase",
          "Chymotrypsin",
          "Protease",
          "Urease"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q177",
          "discriminator": "",
          "trap": null,
          "rule": "H. pylori produces abundant urease (splits urea to ammonia), the basis of the urea breath test and rapid urease (CLO) test on biopsy. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "endocrine-metabolic",
    "name": "Endocrine & Metabolic",
    "questions": [
      {
        "q": "A 60-year-old female reported to the emergency with palpitations, breathlessness, and nausea. Her history revealed that she has had diabetes mellitus for the last 10 years and was recently shifted to insulin therapy. However, she has missed her insulin doses for the last day. Which of the following condition is responsible for her symptoms?",
        "options": [
          "Hypokalemia",
          "Hyperkalemia",
          "Hypernatremia",
          "Hyponatremia"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q13",
          "discriminator": "",
          "trap": null,
          "rule": "Missing insulin doses precipitates diabetic ketoacidosis. Insulin deficiency plus acidosis shifts potassium out of cells, so serum potassium is typically HIGH at presentation (despite total-body depletion), causing palpitations/arrhythmias. Potassium falls once insulin therapy starts. mixed SKIPPED"
        }
      },
      {
        "q": "A 48-year-old female presents with complaint of moderate weight loss over the past 6 months, heat intolerance, palpitations and fine tremors. Physical examination reveals the presence of a diffuse goiter and ophthalmopathy. Which one of the following mechanisms is pathognomic for her condition?",
        "options": [
          "Antibody mediated cellular dysfunction",
          "Fc mediated inflammation",
          "Immune complex mediated reaction",
          "Opsonization"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q61",
          "discriminator": "",
          "trap": null,
          "rule": "Graves disease (diffuse goiter, ophthalmopathy, heat intolerance) is type V hypersensitivity: TSH-receptor stimulating antibodies cause antibody-mediated cellular dysfunction (hyperthyroidism). It is the commonest cause of hyperthyroidism with eye signs. mixed SKIPPED"
        }
      },
      {
        "q": "A 25-year-old woman with primary amenorrhea, short stature, webbed neck, and widely spaced nipples presents to OPD. On ultrasound streak ovaries, are seen. The karyotype for these finding is?",
        "options": [
          "45,XO",
          "46,X,X",
          "47,XXY",
          "47,XXX"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q63",
          "discriminator": "",
          "trap": null,
          "rule": "Primary amenorrhea with short stature, webbed neck, widely spaced nipples and streak ovaries is Turner syndrome: 45,XO karyotype. Give estrogen replacement and growth hormone; screen for coarctation and renal anomalies. mixed SKIPPED"
        }
      },
      {
        "q": "A 64-year-old female presented with muscle weakness over the past two months. On physical and laboratory examination, she was found to have generalized pigmentation and hypertension. Purple abdominal striae and hirsutism was also seen. Biochemical findings: Serum Sodium 144 mmol/L 135 - 145, Potassium 2.2 mmol/L 3.2 - 4.8, Bicarbonate 39 mmol/L 23 - 33. Overnight dexamethasone suppression test: Serum cortisol >1000 nmol/L. What is the most likely diagnosis?",
        "options": [
          "Adrenal Cortical hyperplasia",
          "Cushing's Disease",
          "Ectopic ACTH secretion",
          "Conns Syndrome"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q70",
          "discriminator": "",
          "trap": null,
          "rule": "Cushingoid features with severe hypokalemia, metabolic alkalosis and markedly elevated non-suppressible cortisol plus pigmentation favor ectopic ACTH secretion (e.g. small-cell lung cancer) over pituitary Cushing's disease. Confirm with high-dose dexamethasone and ACTH levels. mixed SKIPPED"
        }
      },
      {
        "q": "High levels of LDL cholesterol raise the risk for heart disease and stroke. In which of the following familial dyslipidemias, LDL receptors are defective?",
        "options": [
          "Familial combined hyperlipidemia",
          "Type II-familial hypercholesterolemia",
          "Type IV hypertriglyceridemia",
          "Type V hyperlipoproteinemia"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q88",
          "discriminator": "",
          "trap": null,
          "rule": "Familial hypercholesterolemia (type IIa) is due to defective/missing LDL receptors (autosomal dominant), causing markedly raised LDL and premature atherosclerosis; treat with high-intensity statins. mixed SKIPPED"
        }
      },
      {
        "q": "40-year-old male complains of progressive fatigue, weight loss and nausea for 3 months. He appeared thin and his blood pressure was 80/50 mm Hg. There is increased pigmentation over the elbows and in the palmar creases. Cardiac examination is normal. Which of the following is the best next step for evaluation?",
        "options": [
          "CBC with iron and iron-binding capacity",
          "Erythrocyte sedimentation rate",
          "Serum cortisol and ACTH stimulation test",
          "Blood cultures"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q118",
          "discriminator": "",
          "trap": null,
          "rule": "Fatigue, weight loss, hypotension (80/50) and mucocutaneous pigmentation suggest primary adrenal insufficiency (Addison's); the best next test is morning cortisol with ACTH stimulation (Synacthen) test. mixed SKIPPED"
        }
      },
      {
        "q": "28-year-old female, recently diagnosed with Grave's disease is 2 months pregnant. What is best treatment option for this patient?",
        "options": [
          "Propylthiouracil",
          "Propranolol",
          "Radioactive iodine",
          "Thyroidectomy"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q119",
          "discriminator": "",
          "trap": null,
          "rule": "In the first trimester, propylthiouracil is preferred for Graves disease (lower teratogenicity than carbimazole); switch to carbimazole after the first trimester. Radioiodine is absolutely contraindicated in pregnancy. mixed SKIPPED"
        }
      },
      {
        "q": "A 25-year-old female presented with palpitations, heat intolerance and low grade fever. On examination B.P:140/80 mm Hg, Pulse: 130 beats / minute. She had warm sweaty hands & tremors. Thyroid scan showed decreased uptake. Which of the following is the most likely diagnosis?",
        "options": [
          "Grave's disease",
          "Sub-acute thyroiditis",
          "Multi nodular goiter",
          "Toxic single nodule"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q120",
          "discriminator": "",
          "trap": null,
          "rule": "Thyrotoxicosis with a LOW radioiodine uptake scan indicates subacute (de Quervain's) thyroiditis inflamed gland leaking preformed hormone. Graves would show diffusely increased uptake. mixed SKIPPED"
        }
      },
      {
        "q": "Which of the following is a characteristic symptom of primary hyperparathyroidism?",
        "options": [
          "Kidney stones",
          "Hyperphosphatemia",
          "Hypocalcemia",
          "Muscle weakness"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q121",
          "discriminator": "",
          "trap": null,
          "rule": "'Stones, bones, groans and moans': primary hyperparathyroidism classically presents with kidney stones (hypercalciuria) from hypercalcemia; phosphate is low, not high. mixed SKIPPED"
        }
      },
      {
        "q": "13-year-old boy presented with polydipsia and polyuria. His BSR was 400 mg/dl. Which of following acute complication is most likely to occur in this patient ?",
        "options": [
          "Sepsis",
          "Diabetic Ketoacidosis",
          "Hyperosmolar non ketotic coma",
          "Lactic Acidodis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q122",
          "discriminator": "",
          "trap": null,
          "rule": "A newly hyperglycemic child (BSR 400) is at acute risk of diabetic ketoacidosis - polyuria/polydipsia with Kussmaul breathing, fruity breath and dehydration. HONK occurs mainly in type 2 adults. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "neurology-neurosurgery",
    "name": "Neurology & Neurosurgery",
    "questions": [
      {
        "q": "50-year-old man presented in emergency department with weakness of left upper limb and lower limb. Knee jerk is exaggerated and left big toe move upward while stroking the sole of left foot. Which of the following tracks are responsible for the given condition?",
        "options": [
          "Cortico spinal tract",
          "Rubro spinal tract",
          "Vestibule spinal tract",
          "Cerebello spinal tract"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q16",
          "discriminator": "",
          "trap": null,
          "rule": "Weakness with hyperreflexia (exaggerated knee jerk) and an upgoing plantar (Babinski) are upper motor neuron signs localizing to the corticospinal (pyramidal) tract. Lower motor neuron lesions cause fasciculations, wasting and areflexia. mixed SKIPPED"
        }
      },
      {
        "q": "A 50-year-old patient is brought to the Neurophysician by his wife complaining of loss of balance, uncoordinated movements of eye ball, inability to walk on straight line and broad base gait. These signs and symptoms suggest lesion of which parts of central nervous system?",
        "options": [
          "Cerebrum",
          "Cerebellum",
          "Limbic system",
          "Pons"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q21",
          "discriminator": "",
          "trap": null,
          "rule": "Broad-based gait, limb ataxia, intention tremor and nystagmus (uncoordinated eye movements) localize to the cerebellum. Cerebral lesions cause weakness/aphasia; basal ganglia lesions cause movement disorders. mixed SKIPPED"
        }
      },
      {
        "q": "A 60-year-old hypertensive patient developed hemiplegia of the left side of the body. Which one of following tracts is involved?",
        "options": [
          "Right corticospinal",
          "Left corticospinal",
          "Left Vestibulospinal",
          "Right Vestibulospinal"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q22",
          "discriminator": "",
          "trap": null,
          "rule": "Left-sided hemiplegia results from a right-sided upper motor neuron lesion, i.e. the right corticospinal tract (above the pyramidal decussation in the medulla). Vascular cause is usually middle cerebral artery stroke. mixed SKIPPED"
        }
      },
      {
        "q": "A 60-year-old patient is brought to a Neurophysician complaining of tremors in hands, shuffling gait and rigidity in muscles, slurred speech and uncoordinated movements of eye ball. Which of the following parts of the CNS is involved?",
        "options": [
          "Basal ganglia",
          "Inferior olive",
          "Limbic system",
          "Reticular activating system"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q23",
          "discriminator": "",
          "trap": null,
          "rule": "Resting pill-rolling tremor, rigidity, bradykinesia (shuffling gait, slurred speech) is Parkinsonism from basal ganglia (substantia nigra pars compacta) dopamine loss. Treatment is levodopa/carbidopa. mixed SKIPPED"
        }
      },
      {
        "q": "A 70-year-old Diabetic comes to the OPD with complaints of difficulty in typing, tying the shoe laces and button his shirt. Which of the following tracts of spinal cord is most likely involved?",
        "options": [
          "Corticospinal",
          "Olivospinal",
          "Rubrospinal",
          "Tectospinal"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q24",
          "discriminator": "",
          "trap": null,
          "rule": "Difficulty with fine skilled hand movements (typing, buttoning, tying laces) indicates corticospinal (pyramidal) tract dysfunction, which mediates voluntary fractionated finger movements. Diabetic peripheral neuropathy would give stocking-glove sensory loss instead. mixed SKIPPED"
        }
      },
      {
        "q": "Which one of the following brain tumors is common in adult females, arises from meningeal cells, expresses estrogen receptors and shows whorled appearance with psammoma bodies on histopathology?",
        "options": [
          "Ependymoma",
          "Hemangioma",
          "Medulloblastoma",
          "Meningioma"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q62",
          "discriminator": "",
          "trap": null,
          "rule": "Meningioma arises from arachnoid/meningeal cells, is commoner in adult females, expresses progesterone/estrogen receptors, and shows whorled cells with psammoma bodies histologically. Most are benign (WHO grade I). mixed SKIPPED"
        }
      },
      {
        "q": "Which of following drug is used for Migraine prophylaxis?",
        "options": [
          "Ergotamine",
          "Prochlorperazine",
          "Sumatriptan",
          "Propranolol"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q112",
          "discriminator": "",
          "trap": null,
          "rule": "Propranolol (beta-blocker) is first-line for migraine prophylaxis, along with topiramate and amitriptyline. Sumatriptan and ergotamine abort acute attacks; they are not for prophylaxis. mixed SKIPPED"
        }
      },
      {
        "q": "A 23-year-old man is stabbed in the neck. Once stabilized, his MRI shows a right hemi-section of the cord at C6. What is the expected result of this injury?",
        "options": [
          "Brisk right biceps reflex",
          "Paralysed diaphragm",
          "Paralysis of the left hand",
          "Temperature loss in the left hand"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q113",
          "discriminator": "",
          "trap": null,
          "rule": "Right cord hemisection (Brown-Sequard) causes ipsilateral motor loss with contralateral pain/temperature loss below the lesion - so temperature sensation is lost in the LEFT hand (spinothalamic tract crosses). mixed SKIPPED"
        }
      },
      {
        "q": "60-year-old male has history of neurological weakness for 10 years. He has areflexia and fasciculation in upper limbs with increase reflexes in lower limbs along with up going planters and ankle clonus. There are no sensory signs. He is mentally alert without bladder bowel incontinence. What is the most likely diagnosis?",
        "options": [
          "Motor neuron disease",
          "Myopathy",
          "Peripheral neuropathy",
          "Syringomyelia"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q114",
          "discriminator": "",
          "trap": null,
          "rule": "Combined upper and lower motor neuron signs (fasciculations + hyperreflexia + Babinski) with NO sensory or sphincter involvement is motor neuron disease/ALS, a pure motor disorder. Treat supportively with riluzole. mixed SKIPPED"
        }
      },
      {
        "q": "A 60-year-male presents with gradual onset of sluggish movements and reduced cognition for 6 months. On examination, he has pill-rolling tremor in the left hand more marked at rest. His gait has stooped posture and loss of the left arm swing. What is the most likely diagnosis?",
        "options": [
          "Alzheimer's disease",
          "Depression",
          "Motor neuron disease",
          "Parkinson's disease"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q115",
          "discriminator": "",
          "trap": null,
          "rule": "Resting pill-rolling tremor, bradykinesia, rigidity and stooped shuffling gait is Parkinson's disease from nigrostriatal dopamine loss; levodopa-carbidopa is the most effective treatment. mixed SKIPPED"
        }
      },
      {
        "q": "A 55-year-old diabetic woman suddenly develops weakness of the left side of her face as well as of her right arm and leg. She also has diplopia on left lateral gaze. Where is the responsible lesion?",
        "options": [
          "Left cerebral hemisphere",
          "Left side of the brainstem",
          "Right cerebral hemisphere",
          "Right side of the brainstem"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q116",
          "discriminator": "",
          "trap": null,
          "rule": "Ipsilateral facial weakness with contralateral body weakness plus diplopia localizes to the brainstem on the side of the facial lesion (left) - a 'crossed' syndrome (e.g. pontine stroke). Pure cortical lesions don't cross this way. mixed SKIPPED"
        }
      },
      {
        "q": "A 15-year-old girl presents with a history of altered behavior for 6 months. Her parents complained that she suddenly stopped responding and felt dissociated from surroundings for few seconds and did not recognize it herself. What is the likely diagnosis?",
        "options": [
          "Absent seizures",
          "Hysteria",
          "Malingering",
          "Secondary epilepsy"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q117",
          "discriminator": "",
          "trap": null,
          "rule": "Brief episodes of unresponsiveness with dissociation in a teenager are absence seizures (3-Hz spike-wave); hyperventilation can provoke them. Hysteria/malingering lack the stereotyped EEG pattern. mixed SKIPPED"
        }
      },
      {
        "q": "A 70-year-old male presents with a history of fall 4 weeks back and progressive decline in consciousness. What is the most likely cause of the disorientation?",
        "options": [
          "Cerebral edema",
          "Expanding chronic subdural hematoma",
          "Intracerebral hematoma",
          "Recurrent extradural hematoma"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q158",
          "discriminator": "",
          "trap": null,
          "rule": "A progressive decline in consciousness weeks after head trauma in an elderly patient is classic for chronic subdural hematoma (bridging vein bleed); CT head confirms the crescentic collection. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "ophthalmology",
    "name": "Ophthalmology",
    "questions": [
      {
        "q": "A 3-month-old baby presents to OPD with unilateral epiphora, matting of eye lashes and mucopurulent discharge. What will be the first line treatment for this patient?",
        "options": [
          "Lacrimal sac massage",
          "Probing & syringing",
          "Topical antibiotics",
          "Dacryocystorhinostomy"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q30",
          "discriminator": "",
          "trap": null,
          "rule": "Congenital nasolacrimal duct obstruction presents with epiphora and mucopurulent discharge in infants; first-line is lacrimal sac (Crigler) massage, which resolves most cases by 12 months. Probing is reserved for persistent cases. mixed SKIPPED"
        }
      },
      {
        "q": "A patient having diabetes for past 15 years presents with complaint of decreased vision in his both eyes. On fundoscopy, there is dull foveal reflex in his both eyes. OCT reveals macular edema. What will be the management plan?",
        "options": [
          "Panretinal photocoagulation",
          "Intravitreal Anti-VEGFs",
          "Topical carbonic anhydrase inhibitors",
          "Oral steroids"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q31",
          "discriminator": "",
          "trap": null,
          "rule": "Diabetic macular edema (thickening on OCT) is treated with intravitreal anti-VEGF injections (ranibizumab/aflibercept). Panretinal photocoagulation is for proliferative retinopathy, not macular edema. mixed SKIPPED"
        }
      },
      {
        "q": "Which of the following anti-glaucoma drugs is contraindicated in asthma?",
        "options": [
          "Beta-blockers",
          "Prostaglandin analogues",
          "Carbonic Anhydrase Inhibitors",
          "Miotics"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q32",
          "discriminator": "",
          "trap": null,
          "rule": "Topical beta-blockers (timolol) can be systemically absorbed and precipitate bronchospasm, so they are contraindicated in asthma/COPD. Prostaglandin analogues (latanoprost) are first-line and safe in asthmatics. mixed SKIPPED"
        }
      },
      {
        "q": "A 55-year-old male presented in eye OPD with complaint of redness & pain in his right eye for the last one day. On examination there was congestion of conjunctiva, hypopyon and hazy cornea. The patient had undergone cataract surgery of same eye three days back. What is the most likely diagnosis in this patient ?",
        "options": [
          "Raised intraocular pressure",
          "Allergic reaction to lens material",
          "Acute Post op-endophthalmitis",
          "Toxic anterior segment syndrome"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q33",
          "discriminator": "",
          "trap": null,
          "rule": "Pain, redness, hypopyon and hazy cornea within days of cataract surgery is acute postoperative endophthalmitis until proven otherwise - an emergency needing intravitreal antibiotics (vancomycin + ceftazidime). Toxic anterior segment syndrome is painless and appears within 24h. mixed SKIPPED"
        }
      },
      {
        "q": "A-35-year-old male presented in eye OPD with complaint of painless swelling in the left upper eyelid for the last nine months without any signs of inflammation. What will be the best treatment option for this swelling?",
        "options": [
          "Oral antibiotics",
          "Incision and curettage",
          "Hot fomentation",
          "Oral steroids"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q34",
          "discriminator": "",
          "trap": null,
          "rule": "A chronic painless eyelid nodule without inflammation is a chalazion (lipogranuloma of meibomian gland); definitive treatment is incision and curettage. A stye (hordeolum) is acute and painful. mixed SKIPPED"
        }
      },
      {
        "q": "A 10-year-old male patient came to eye OPD with intense itching and redness in his both eyes. On examination he has cobblestone papillae. His symptoms aggravate in the spring. What is the most probable diagnosis?",
        "options": [
          "Keratoconjunctivitis sicca",
          "Acute allergic conjunctivitis",
          "Bacterial conjunctivitis",
          "Vernal Keratoconjunctivitis"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q35",
          "discriminator": "",
          "trap": null,
          "rule": "Intense itching, cobblestone (giant) papillae of upper tarsus and springtime worsening in a child is vernal keratoconjunctivitis, an allergic eye disease. Treat with antihistamines/mast-cell stabilizers; severe cases need topical steroids. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "paediatrics",
    "name": "Paediatrics",
    "questions": [
      {
        "q": "A 3-year-old is brought with history of fever, sore throat and worsening of breathing over past few hours. She has missed her routine immunization schedule. She is febrile, toxic and has drooling of saliva from mouth. She has stridor and tendency of sitting forward. What is the most likely diagnosis?",
        "options": [
          "Acute croup syndrome",
          "Bacterial trachietis",
          "Epiglottitis",
          "Retropharygeal abscess"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q36",
          "discriminator": "",
          "trap": null,
          "rule": "A toxic, drooling child with stridor sitting forward (tripod) who missed immunizations has epiglottitis (H. influenzae type B). Never instrument the airway; secure it in theatre. Croup has a barking cough and is less toxic. mixed SKIPPED"
        }
      },
      {
        "q": "A 4-year-old child presented in emergency after history of ingestion of some pills that grandmother takes for her illness. On examination, he was semi-conscious. GCS is 4/15. He had a weak pulse and low blood pressure. His breathing was labored and SpO2 was 88% in room air. What is first step in management in emergency department?",
        "options": [
          "Gastric lavage",
          "IV dextrose",
          "IV saline bolus",
          "Secure airway"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q37",
          "discriminator": "",
          "trap": null,
          "rule": "In a poisoned child with GCS 4, hypotension and hypoxia, the first step is always ABCs - secure the airway (intubation) before gastric lavage or antidotes. Lavage is only useful within 1 hour and never before airway protection. mixed SKIPPED"
        }
      },
      {
        "q": "A 6-year-old boy brought to the pediatric clinic by his mother due to behavioral issues. Mother described him as 'always on the go', unable to sit still or concentrate on anything, and never seeming to think before he acted. He was particularly difficult at home in the evenings and rarely went to bed before midnight. What is the most probable diagnosis of this child?",
        "options": [
          "Attention deficit hyperactivity syndrome",
          "Autism",
          "Hyperthyroidism",
          "Temper tantrum"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q38",
          "discriminator": "",
          "trap": null,
          "rule": "'Always on the go', inattentive, impulsive behavior from early childhood is attention deficit hyperactivity disorder (ADHD). Autism features social/communication deficits and restricted interests instead. mixed SKIPPED"
        }
      },
      {
        "q": "A 3-year-old boy brought to the pediatric emergency with history of recurrent abdominal pain, pallor and constipation for the last 2 months. Parents also gave history of ingestion of flaky paint. On examination, child was pale and had soft non-tender abdomen. CBC shows Hb of 5 gm/dl with basophilic inclusions in erythrocytes. Which specific investigation should be done to find the most likely cause?",
        "options": [
          "Blood eosinophil count",
          "Reticulocyte count",
          "Serum Iron level",
          "Serum Lead level"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q39",
          "discriminator": "",
          "trap": null,
          "rule": "Pica (paint ingestion), severe microcytic anemia and basophilic stippling of RBCs indicate lead poisoning; confirm with serum lead level. Treatment is chelation (succimer/EDTA) plus environmental removal. mixed SKIPPED"
        }
      },
      {
        "q": "At which age (in months) child is able to draw a square?",
        "options": [
          "24",
          "30",
          "36",
          "48"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q40",
          "discriminator": "",
          "trap": null,
          "rule": "Fine motor milestones: copies a circle at 3 years (36 months), a square at 4 years (48 months), a triangle at 5 years. Drawing a square therefore indicates ~48 months developmental age. mixed SKIPPED"
        }
      },
      {
        "q": "A 2-year-old boy was brought to you by his mother for poor eating habits. History revealed that he used to drink 40 ounces of cow's milk daily and eat soil. On physical examination, he was pale, and on the 25th percentile for all growth parameters. What is the most likely diagnosis?",
        "options": [
          "Iron deficiency",
          "Lead poisoning",
          "Worm infestation",
          "Zinc deficiency"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q41",
          "discriminator": "",
          "trap": null,
          "rule": "Excessive cow's milk (>24 oz/day) causes occult intestinal blood loss and displaces iron-rich foods, producing iron deficiency anemia; pica (soil eating) is characteristic. Treat with oral iron and limit milk. mixed SKIPPED"
        }
      },
      {
        "q": "A 7-year-old boy brought by parents with walking difficulty and repeated chest infections. On examination, an active, alert child with calf muscle hypertrophy and positive Gower sign. What is the inheritance pattern of this disease?",
        "options": [
          "Autosomal Dominant",
          "Autosomal Recessive",
          "X-linked Dominant",
          "X-link Recessive"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q42",
          "discriminator": "",
          "trap": null,
          "rule": "Duchenne muscular dystrophy - calf pseudohypertrophy and Gower sign in a boy - is X-linked recessive (dystrophin gene). Becker is the milder allelic variant. mixed SKIPPED"
        }
      },
      {
        "q": "A 9-months-old boy was brought by parents to OPD with the concern of progressive pallor. The baby was fed on goat's milk since birth as her mother died during childbirth. CBC showed Hb 6 gm/dl, TLC 9000, MCV was 106 fl and MCHC is 39. What is the most likely dietary cause for this anemia?",
        "options": [
          "Iron",
          "Folic acid",
          "Vitamin B12",
          "Vitamin C"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q43",
          "discriminator": "",
          "trap": null,
          "rule": "Goat's milk is deficient in folic acid, causing megaloblastic anemia (high MCV 106) in infants. Cow's milk excess causes iron deficiency instead; B12 deficiency needs animal protein absence. mixed SKIPPED"
        }
      },
      {
        "q": "A 1.2 kg male baby experienced breathing difficulty and grunting after a preterm delivery at 28 weeks gestation. The baby required intubation and mechanical ventilation. His chest x ray revealed ground glass appearance. What is the specific treatment of this condition?",
        "options": [
          "Antibiotics",
          "Chest Intubation",
          "Intravenous Immunoglobulin",
          "Surfactant"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q44",
          "discriminator": "",
          "trap": null,
          "rule": "A 28-week preterm with grunting, retractions and ground-glass CXR has respiratory distress syndrome from surfactant deficiency; specific treatment is intratracheal surfactant replacement plus CPAP/ventilation. mixed SKIPPED"
        }
      },
      {
        "q": "A 7-year-old female child presented with staring gaze lasting for few seconds. These episodes occur several times in a day for the last few weeks. She achieved all the milestone at appropriate age. Neurological examination was unremarkable. What is the most likely diagnosis?",
        "options": [
          "Absence Seizure (Petit mal epilepsy)",
          "Generalized tonic colonic seizures",
          "Myoclonic epilepsy",
          "Simple partial epilepsy"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q45",
          "discriminator": "",
          "trap": null,
          "rule": "Brief staring spells several times daily with normal neurology is childhood absence (petit mal) epilepsy with 3-Hz spike-wave discharges; ethosuximide is drug of choice. mixed SKIPPED"
        }
      },
      {
        "q": "2-year-old male child presented with repeated episodes of diarrhea and failure to thrive for last one year. On examination he was pale, malnourished with protuberant abdomen. Weaning was started at one year of age. Which of the following test will confirm the diagnosis?",
        "options": [
          "Tissue transglutaminase antibodies",
          "Anti endomysial antibodies",
          "Anti-gliadin antibodies",
          "Duodenal biopsy"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q46",
          "discriminator": "",
          "trap": null,
          "rule": "Celiac disease (diarrhea, failure to thrive after weaning onto gluten) is screened with anti-tTG IgA but CONFIRMED by duodenal biopsy showing villous atrophy. Lifelong gluten-free diet is treatment. mixed SKIPPED"
        }
      },
      {
        "q": "4-year-old girl presented with periorbital puffiness. On examination, she had edema and ascites. Rest of the examination was unremarkable. Her urine routine examination showed proteins +++. What is the most likely diagnosis?",
        "options": [
          "Acute poststreptococcal glomerulonephritis",
          "Nephrotic syndrome",
          "Systemic lupus erythematosus",
          "Urinary tract Infection"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q47",
          "discriminator": "",
          "trap": null,
          "rule": "Periorbital puffiness, generalized edema and heavy (+++) proteinuria in a child is nephrotic syndrome (usually minimal change disease); confirm with 24h protein/lipids and treat with steroids. mixed SKIPPED"
        }
      },
      {
        "q": "6-year-old girl presented with generalized body swelling and passed dark scanty urine. On examination, she was edematous with BP of 130/90. There was history of sore throat two weeks ago. What is the most likely diagnosis?",
        "options": [
          "Nephrotic syndrome",
          "Chronic renal failure",
          "Acute post-streptococcal glomerulonephritis",
          "Systemic lupus erythematosus"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q48",
          "discriminator": "",
          "trap": null,
          "rule": "Edema, dark (cola-colored) urine and hypertension 1-3 weeks after streptococcal sore throat is acute post-streptococcal glomerulonephritis (low C3, supportive care). Nephrotic syndrome lacks hematuria/HTN. mixed SKIPPED"
        }
      },
      {
        "q": "One-year-old unvaccinated infant brought with high grade fever, flu and cough for last five days. Examination revealed congested conjunctivae and a maculopapular rash on the whole body. Elder sib was recovering from similar illness. What is the most likely diagnosis?",
        "options": [
          "Drug rash",
          "Kawasaki disease",
          "Measles",
          "Scarlet fever"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q49",
          "discriminator": "",
          "trap": null,
          "rule": "Fever, cough, coryza, conjunctivitis and maculopapular rash in an unvaccinated infant with an ill sibling is measles (Koplik spots pathognomonic). Vitamin A reduces complications. mixed SKIPPED"
        }
      },
      {
        "q": "A full-term male infant presented with bilious emesis, abdominal distension and delayed passage of meconium at 48 hours old. Contrast enema demonstrated transition zone at the junction of the distal descending and sigmoid colon. A suction rectal biopsy was done. Histopathology revealed lack of ganglionic nerve cells with absence of myenteric and submucosal plexuses. What is the diagnosis?",
        "options": [
          "Hirschsprung disease",
          "Ischemic enteropathy",
          "Toxic megacolon",
          "Type I diabetes mellitus"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q68",
          "discriminator": "",
          "trap": null,
          "rule": "Delayed meconium, bilious emesis and a transition zone with aganglionic distal bowel on biopsy is Hirschsprung disease (absent parasympathetic ganglia). Treat with pull-through resection of the aganglionic segment. mixed SKIPPED"
        }
      },
      {
        "q": "A four months old baby boy presents with pain upper abdomen and vomiting. On clinical examination there is olive shaped mass palpable in epigastrium. What is the most likely diagnosis?",
        "options": [
          "Duodenal atresia",
          "Volvulus neonatorum",
          "Hyperplastic pyloric stenosis",
          "Epigastric hernia"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q161",
          "discriminator": "",
          "trap": null,
          "rule": "Non-bilious vomiting with a palpable olive-shaped epigastric mass in a 4-month-old is hypertrophic pyloric stenosis; ultrasound confirms (muscle thickness >3mm) and Ramstedt pyloromyotomy cures it. mixed SKIPPED"
        }
      },
      {
        "q": "What is the most common solid malignant renal tumor in children?",
        "options": [
          "Lymphoma",
          "Renal cell carcinoma",
          "Rhabdomyosarcoma",
          "Wilm's tumor"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q169",
          "discriminator": "",
          "trap": null,
          "rule": "Wilms tumor (nephroblastoma) is the commonest solid malignant renal tumor of childhood, presenting as an abdominal mass; treat with nephrectomy + chemotherapy (excellent prognosis). mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "ent",
    "name": "ENT",
    "questions": [
      {
        "q": "A 25-year-old male presented in ENT OPD with complaints of evening rise of temperature, loss of appetite. On examination of throat there is a fluctuant swelling on the posterior pharyngeal wall. There are multiple bilateral lymph nodes in the neck which are matted together. What is the most probable diagnosis in this patient?",
        "options": [
          "Acute retropharyngeal abscess",
          "Chronic retropharyngeal abscess",
          "Ludwigs angina",
          "Parapharyngeal abscess"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q50",
          "discriminator": "",
          "trap": null,
          "rule": "Evening fever, matted cervical nodes and a chronic posterior pharyngeal wall swelling indicate chronic retropharyngeal abscess, usually tuberculous (Pott's-like cold abscess). Acute abscess presents with high fever and dysphagia in infants. mixed SKIPPED"
        }
      },
      {
        "q": "A 45-year-old female patient underwent mastoidectomy for chronic suppurative otitis media. In the postoperative period, which of the following is the most commonly occurring complication?",
        "options": [
          "Mastoiditis",
          "Trigeminal nerve palsy",
          "Facial Nerve palsy",
          "Otitis externa"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q51",
          "discriminator": "",
          "trap": null,
          "rule": "The facial nerve runs through the mastoid (fallopian canal), making facial nerve palsy the most important complication of mastoidectomy. Deafness and vertigo can also occur from labyrinthine injury. mixed SKIPPED"
        }
      },
      {
        "q": "A 33-year-old male, who returned after an air travel one day ago, presents in ENT OPD with complaint of severe earache, hearing loss and tinnitus. On examination tympanic membrane is retracted and congested. What is the most likely diagnosis?",
        "options": [
          "Otitic Barotrauma",
          "Acute suppurative Otitis Media",
          "Chronic suppurative Otitis Media",
          "Glue ear"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q52",
          "discriminator": "",
          "trap": null,
          "rule": "Rapid pressure changes during air travel cause otitic barotrauma: earache, hearing loss, tinnitus with a retracted congested tympanic membrane. It resolves spontaneously; decongestants and autoinflation help. mixed SKIPPED"
        }
      },
      {
        "q": "A 19-year-old girl presents with post traumatic saddle nose deformity after six months of road traffic accident. What will be the most appropriate treatment in this case?",
        "options": [
          "Septoplasty",
          "Sub-mucous resection",
          "Augmentation rhinoplasty",
          "Reduction rhinoplasty"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q53",
          "discriminator": "",
          "trap": null,
          "rule": "A 6-month-old post-traumatic saddle nose (depressed dorsum from septal injury) needs augmentation rhinoplasty (cartilage/bone graft) to restore projection. Septoplasty alone corrects deviation, not depression. mixed SKIPPED"
        }
      },
      {
        "q": "A 6-year-old child presents with foul smelling, blood stained nasal discharge and unilateral nasal obstruction for the last 3 months. What is the most probable diagnosis?",
        "options": [
          "Foreign body Nose",
          "Antrochoanal polyps",
          "Mucous polyp",
          "Myiasis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q54",
          "discriminator": "",
          "trap": null,
          "rule": "Unilateral foul-smelling, blood-stained nasal discharge with obstruction in a child is a nasal foreign body until proven otherwise; remove under direct vision (general anesthesia if uncooperative). mixed SKIPPED"
        }
      },
      {
        "q": "45-year-old lady comes to ENT OPD with complaints of momentary episodes of vertigo for last two weeks, especially when turning to right in the bed and getting up from bed. Each episode lasts for 10 seconds. Otological examination is within normal limits. What is the most probable diagnosis?",
        "options": [
          "Meniere disease",
          "Benign paroxysmal positional vertigo",
          "Chronic acoustic trauma",
          "Viral vestibular neuritis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q55",
          "discriminator": "",
          "trap": null,
          "rule": "Brief (<1 min) positional vertigo triggered by turning in bed with a normal otological exam is benign paroxysmal positional vertigo (canalithiasis of posterior canal); treat with the Epley maneuver. Meniere's has tinnitus/hearing loss and longer attacks. mixed SKIPPED"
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
          "concept": "Q163",
          "discriminator": "",
          "trap": null,
          "rule": "Ludwig's angina is a rapidly spreading cellulitis of the submandibular/sublingual space (usually odontogenic) that can elevate the tongue and obstruct the airway - secure the airway early. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "respiratory",
    "name": "Respiratory",
    "questions": [
      {
        "q": "A 38-year-old man has a health screening examination. He has a routine chest X-Ray that shows a 2 cm nodule in the right upper lobe. A wedge resection of the nodule is done. On microscopic examination the nodule shows chronic granulomatous inflammation with caseous necrosis. Which of the following processes explains calcium deposition in the nodule?",
        "options": [
          "Dystrophic Calcification",
          "Hypercalcemia",
          "Excessive calcium intake",
          "Metastatic Calcification"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q58",
          "discriminator": "",
          "trap": null,
          "rule": "Calcium deposited in dead/damaged tissue (caseous granuloma) with NORMAL serum calcium is dystrophic calcification. Metastatic calcification occurs in normal tissue with hypercalcemia (e.g. hyperparathyroidism). mixed SKIPPED"
        }
      },
      {
        "q": "A forty-year-old woman gives history of fever for last three weeks accompanied by dry cough, night sweats and weight loss. Chest examination is normal. Abdominal examination reveals hepatosplenomegaly. Chest X-ray shows symmetrically distributed fine nodules. What is the most likely diagnosis?",
        "options": [
          "Asthma",
          "Chronic obstructive airway disease",
          "Miliary tuberculosis",
          "Pneumonia"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q98",
          "discriminator": "",
          "trap": null,
          "rule": "Prolonged fever, night sweats, weight loss, hepatosplenomegaly and diffuse fine (miliary) nodules on CXR is miliary tuberculosis from hematogenous spread; start anti-TB therapy promptly. mixed SKIPPED"
        }
      },
      {
        "q": "A 41-year-old man presents with 3-day history of dry cough and shortness of breath. This was preceded by flu-like symptoms. On examination there is a symmetrical, erythematous rash with 'target' lesions over the whole body. There is bilateral consolidation on x-ray chest. What is the most likely organism causing the symptoms?",
        "options": [
          "Chlamydia pneumoniae",
          "Legionella pneumophila",
          "Mycoplasma pneumoniae",
          "Staphylococcus aureus"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q99",
          "discriminator": "",
          "trap": null,
          "rule": "Atypical pneumonia with erythema multiforme (target lesions) after flu-like prodrome is Mycoplasma pneumoniae; treat with macrolides (azithromycin). Cold agglutinins support it. mixed SKIPPED"
        }
      },
      {
        "q": "A 50-year-old, chronic smoker, complains of productive cough for 2 consecutive years without any history of dyspnea. Cough is productive with minimal amount of mucoid sputum, usually white in colour. Which of the following is most likely diagnosis?",
        "options": [
          "Bronchial asthma",
          "Bronchiectasis",
          "Chronic bronchitis",
          "Sarcoidosis"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q100",
          "discriminator": "",
          "trap": null,
          "rule": "Chronic bronchitis is defined clinically: productive cough for 3 months in 2 consecutive years, typically in smokers, due to hypertrophied mucus glands (Reid index >50%). mixed SKIPPED"
        }
      },
      {
        "q": "A 25-year-old man experienced a sudden onset of intense right sided chest pain and collapsed while playing tennis. He is a smoker and has no prior significant medical issues. On examination he is tachypneic and cyanosed. Trachea is deviated towards left side and hyper-resonant percussion on the right side of chest. What is the most likely diagnosis?",
        "options": [
          "Dissection of aorta",
          "Myocardial infarction",
          "Pulmonary embolism",
          "Tension pneumothorax"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q101",
          "discriminator": "",
          "trap": null,
          "rule": "Sudden pleuritic chest pain with collapse, trachea pushed away and hyperresonant percussion is tension pneumothorax - a clinical diagnosis needing immediate needle decompression (2nd ICS midclavicular) followed by chest drain. mixed SKIPPED"
        }
      },
      {
        "q": "A 25-year-old female has low grade fever for three months. On examination, chest expansion is reduced on the left side with dull percussion note and decreased vocal resonance on the same side. The trachea is deviated to the right. What is the most likely diagnosis?",
        "options": [
          "Lung collapse on right side",
          "Pulmonary fibrosis on left side",
          "Pneumothorax on left side",
          "Pleural effusion on left side"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q102",
          "discriminator": "",
          "trap": null,
          "rule": "Dull percussion with decreased vocal resonance and tracheal deviation AWAY from the lesion indicates pleural effusion on that side. Collapse/deviation toward the lesion suggests atelectasis instead. mixed SKIPPED"
        }
      },
      {
        "q": "A 40-year-old man gives history of high-grade fever for last one week associated with cough with rusty sputum. Auscultation reveals bronchial breathing on right lower chest. Chest X-ray shows consolidation. Which of the following is the most likely causative organism in this case?",
        "options": [
          "Gram negative bacilli",
          "Mycobacterium tuberculosis",
          "Staphylococcus aureus",
          "Streptococcus pneumonia"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q108",
          "discriminator": "",
          "trap": null,
          "rule": "Abrupt high fever with rusty sputum and lobar consolidation (bronchial breathing) is pneumococcal pneumonia from Streptococcus pneumoniae; treat with amoxicillin/macrolide. S. aureus follows influenza. mixed SKIPPED"
        }
      },
      {
        "q": "An 18-year-old female presents with an acute exacerbation of asthma. She is unable to complete a sentence. She is treated with high flow oxygen, nebulized bronchodilators and oral steroids with little change in her condition. What is the most suitable intravenous treatment for this patient?",
        "options": [
          "Augmentin",
          "Ipratropium",
          "Magnesium sulphate",
          "Salbutamol"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q111",
          "discriminator": "",
          "trap": null,
          "rule": "In life-threatening asthma not responding to nebulized bronchodilators and steroids (silent chest, unable to speak), IV magnesium sulphate is the next step - it relaxes bronchial smooth muscle. IV salbutamol/aminophylline are alternatives. mixed SKIPPED"
        }
      },
      {
        "q": "64-year-old woman with a history of chronic obstructive pulmonary disease, presents with painful swallowing. Her current medication includes salbutamol and steroid inhaler. Which of the following is the most likely cause of her presentation?",
        "options": [
          "Achalasia cardia",
          "Oesophageal cancer",
          "Oesophageal candidiasis",
          "Oesophageal web"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q128",
          "discriminator": "",
          "trap": null,
          "rule": "Painful swallowing (odynophagia) in a patient on inhaled steroids is esophageal candidiasis from local immunosuppression; treat with oral fluconazole and advise mouth-rinsing after inhaler use. mixed SKIPPED"
        }
      },
      {
        "q": "A 60-year-old chronic smoker, presented with shortness of breath. On examination his BP 110/70, Pulse: 100/min, respiratory rate 36/min. Oxygen saturation 89%. ABGs showed PH:7.27, PaCO2:65 mmHg, HCO3: 30mEq/l. What is the most likely interpretation of ABGs",
        "options": [
          "Respiratory Alkalosis",
          "Metabolic Acidosis",
          "Respiratory Acidosis",
          "Metabolic Alkalosis"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q137",
          "discriminator": "",
          "trap": null,
          "rule": "pH 7.27 (acidemia) with high PaCO2 (65) is respiratory acidosis - expected in a COPD exacerbation with CO2 retention; the raised bicarbonate (30) shows chronic compensation. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "nephrology-urology",
    "name": "Nephrology & Urology",
    "questions": [
      {
        "q": "A 32-year-old male, known case of glomerulonephritis presented with pedal edema. Which one of the following hemodynamic derangement best describes mechanism of his condition?",
        "options": [
          "Complement activation",
          "Decreased plasma oncotic pressure",
          "Increased hydrostatic pressure",
          "Sudden release of histamine"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q60",
          "discriminator": "",
          "trap": null,
          "rule": "Glomerulonephritis causes proteinuria and hypoalbuminemia, lowering plasma oncotic pressure so fluid leaks into tissues (edema). Increased hydrostatic pressure causes cardiac/venous edema instead. mixed SKIPPED"
        }
      },
      {
        "q": "Which of the following is most common causative agent in urinary tract infection?",
        "options": [
          "E-Coli",
          "Klebsiella pneumonia",
          "Proteus mirabilis",
          "Staphylococcus"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q103",
          "discriminator": "",
          "trap": null,
          "rule": "Escherichia coli causes ~80-90% of community-acquired urinary tract infections (ascending fecal flora). Klebsiella and Proteus are less common; Proteus splits urea (struvite stones). mixed SKIPPED"
        }
      },
      {
        "q": "A 21-year-old man presents with painless hematuria. He also complains of sore throat for last 2 days. On examination, his BP is 170/110 mmHg. Urine dipstick analysis reveals ++ protein with few dysmorphic RBCs in the urine. Which of the following is the most likely diagnosis?",
        "options": [
          "Diabetic nephropathy",
          "IgA nephropathy",
          "Minimal change glomerulonephritis",
          "Urinary tract infection (UTI)"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q104",
          "discriminator": "",
          "trap": null,
          "rule": "Hematuria with hypertension occurring days after a sore throat (synpharyngitic) with dysmorphic RBCs is IgA nephropathy (Berger's). Post-streptococcal GN follows after a 1-3 week latent period instead. mixed SKIPPED"
        }
      },
      {
        "q": "A 14-year-old girl presents in OPD with complains of swelling of feet and periorbital puffiness. Her urine dipstick examination reveals ++++ proteinuria. What is the most appropriate initial treatment to reduce proteinuria in this patient?",
        "options": [
          "Calcium channel blockers",
          "Diuretic",
          "Prednisolone",
          "Protein restriction in diet"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q105",
          "discriminator": "",
          "trap": null,
          "rule": "Childhood nephrotic syndrome is usually minimal change disease, which is steroid-responsive; prednisolone is first-line to induce remission and reduce proteinuria. Diuretics only relieve edema. mixed SKIPPED"
        }
      },
      {
        "q": "Which of the following is a potential complication of severe hyperkalemia?",
        "options": [
          "Cardiac arrest",
          "Metabolic alkalosis",
          "Peripheral edema",
          "Respiratory depression"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q162",
          "discriminator": "",
          "trap": null,
          "rule": "Severe hyperkalemia causes peaked T waves, widened QRS and can precipitate cardiac arrest (asystole/PEA); give IV calcium gluconate immediately to stabilize the myocardium. mixed SKIPPED"
        }
      },
      {
        "q": "The most reliable urine specimen is collected by which of the following method?",
        "options": [
          "Early morning urine",
          "Mid stream voiding",
          "End stream urine",
          "Urethral catheterization"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q167",
          "discriminator": "",
          "trap": null,
          "rule": "A midstream clean-catch specimen is the standard reliable urine sample for culture, minimizing urethral contamination. First-void and 24h collections serve other purposes. mixed SKIPPED"
        }
      },
      {
        "q": "What is the most common cause of gross hematuria in a patient older than 50 year of age?",
        "options": [
          "Bladder cancer",
          "Benign prostatic hyperplasia",
          "Infection",
          "Renal calculi"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q168",
          "discriminator": "",
          "trap": null,
          "rule": "In patients over 50, bladder (urothelial) cancer is the commonest cause of painless gross hematuria any such case needs cystoscopy and urine cytology. BPH causes LUTS, not gross hematuria. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "rheumatology-musculoskeletal",
    "name": "Rheumatology & Musculoskeletal",
    "questions": [
      {
        "q": "A 75-year-old male presented with right 'sided headache especially over the right temple with jaw claudication of same side for the past six weeks duration not relieved with pain killers. His blood work was normal but CRP and ESR were elevated. He was negative for infectious agent and ANCA, ANA and ENA were unremarkable also. A skin biopsy revealed granulomas. What is the type of vasculitis this patient is suffering from?",
        "options": [
          "Autoimmune vasculitis",
          "Autoimmune vasculitis",
          "Giant cell arteritis",
          "Polyarteritis Nodosa"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q66",
          "discriminator": "",
          "trap": null,
          "rule": "Elderly patient with temporal headache, jaw claudication, raised ESR/CRP and granulomatous inflammation has giant cell (temporal) arteritis; start high-dose steroids immediately to prevent blindness. (Options A and B were printed identically.) mixed SKIPPED"
        }
      },
      {
        "q": "A 75-year-old male presents with a 6-month history of nasal congestion, mild epistaxis and sinus tenderness. He develops cough and peripheral edema. CT scan of the sinuses shows evidence of chronic sinusitis, and the chest x-ray reveals several nodular densities, one with early cavitation. His serum creatinine has risen from 1.1 mg/dL to 2.7 mg/d over the past 3 weeks. The urine analysis shows 2+ protein and moderate hematuria. What is the most likely diagnosis?",
        "options": [
          "Churg-Strauss syndrome",
          "Goodpasture syndrome",
          "Polyarteritis nodosa",
          "Wegener granulomatosis"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q106",
          "discriminator": "",
          "trap": null,
          "rule": "Chronic sinusitis, cavitating lung nodules and rapidly progressive glomerulonephritis (rising creatinine, hematuria) is granulomatosis with polyangiitis (Wegener's, c-ANCA/PR3 positive); treat with steroids + rituximab/cyclophosphamide. mixed SKIPPED"
        }
      },
      {
        "q": "In which of following disease Heberdens nodes are present?",
        "options": [
          "Ankylosing spondylitis",
          "Gout",
          "Osteoarthritis",
          "Rheumatoid arthritis"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q123",
          "discriminator": "",
          "trap": null,
          "rule": "Heberden nodes (bony swellings of distal interphalangeal joints) are pathognomonic of osteoarthritis. Bouchard nodes affect PIP joints; rheumatoid spares DIPs. mixed SKIPPED"
        }
      },
      {
        "q": "A 45-year-old man has difficulty touching his toes when bending over. He has lower back pain, stiffness and reduced chest expansion. He has negative rheumatoid factor, and positive HLA-B27. Which of the following is the most likely cause?",
        "options": [
          "Ankylosing spondylitis",
          "COPD",
          "Osteomalacia",
          "Rheumatoid arthritis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q124",
          "discriminator": "",
          "trap": null,
          "rule": "Chronic inflammatory back pain with morning stiffness, reduced chest expansion, negative RF and HLA-B27 positivity is ankylosing spondylitis (sacroiliitis on X-ray); treat with NSAIDs and TNF inhibitors. mixed SKIPPED"
        }
      },
      {
        "q": "A 70-year-old lady presents with bilateral shoulder pain and morning stiffness for the last three months. She also feels constant lethargy. Her ESR is 105 mm/hour. Which of following disease is associated with this condition?",
        "options": [
          "Fibromyalgia",
          "Polymyositis",
          "Supraspinatus tendinitis",
          "Temporal arteritis"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q125",
          "discriminator": "",
          "trap": null,
          "rule": "An elderly woman with bilateral shoulder girdle pain, morning stiffness and ESR 105 has polymyalgia rheumatica, which is closely associated with giant cell (temporal) arteritis - ask about headache/visual symptoms urgently. mixed SKIPPED"
        }
      },
      {
        "q": "A 30 year female presents with arthralgias, oral ulcers and a rash on face which gets worse when she is out in the sun. Her blood CP shows platelets 50. Her ANA is positive. Which of following is the most likely diagnosis?",
        "options": [
          "Ankylosing spondylitis",
          "Gout",
          "Rheumatoid arthritis",
          "Systemic lupus erythematosus"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q126",
          "discriminator": "",
          "trap": null,
          "rule": "Young woman with photosensitive malar rash, oral ulcers, arthralgias, thrombocytopenia and positive ANA has systemic lupus erythematosus; anti-dsDNA/anti-Smith are specific. Hydroxychloroquine is baseline therapy. mixed SKIPPED"
        }
      },
      {
        "q": "A 35-year-old lady presents with bilateral symmetrical joint pains involving small joints of hands and sparing distal inter phalangeal joints for past four months. Her joints are tender and swollen. Her complains of morning stiffness last for more than an hour for the last 6 weeks. Which drug will improve her prognosis and reduce complication?",
        "options": [
          "Celecoxib",
          "Diclofenac sodium",
          "Methotrexate",
          "Prednisolone"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q141",
          "discriminator": "",
          "trap": null,
          "rule": "Symmetric small-joint polyarthritis sparing DIPs with prolonged morning stiffness is rheumatoid arthritis; methotrexate (DMARD) improves long-term prognosis and prevents erosions, unlike NSAIDs alone. mixed SKIPPED"
        }
      },
      {
        "q": "Which of the followings should be the initial management for Osteoarthritis of knees?",
        "options": [
          "Weight loss",
          "NSAIDs",
          "Intra articular injection",
          "Knee Replacement"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q142",
          "discriminator": "",
          "trap": null,
          "rule": "Initial management of knee osteoarthritis is conservative: weight loss, physiotherapy and activity modification; NSAIDs are for symptom flares and replacement only for end-stage disease. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "psychiatry",
    "name": "Psychiatry",
    "questions": [
      {
        "q": "An 18-year-old female patient presented in the OPD with the habit of excessive handwashing, spending hours in the washroom associated with anxiety and low mood. What is the most likely diagnosis?",
        "options": [
          "Anxiety disorder",
          "Depression",
          "Malingering",
          "Obsessive compulsive disorders"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q91",
          "discriminator": "",
          "trap": null,
          "rule": "Excessive handwashing driven by intrusive thoughts and anxiety is obsessive-compulsive disorder (obsessions + compulsions); treat with SSRIs and CBT (exposure-response prevention). mixed SKIPPED"
        }
      },
      {
        "q": "26-year-old young man presents in psychiatric OPD reporting, hearing voices of strangers saying gruesome things about him. He is also convinced that his mother is against him and is severely poisoning him. These symptoms started 6 months back. His has family history of psychiatric illness. What is the most likely diagnosis?",
        "options": [
          "Acute psychotic disorder",
          "Hypomania",
          "Psychoactive substance abuse",
          "Schizophrenia"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q92",
          "discriminator": "",
          "trap": null,
          "rule": "Six months of auditory hallucinations with paranoid delusions, functional decline and family history meets schizophrenia criteria (>6 months). Brief psychotic disorder lasts <1 month. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "infectious-diseases",
    "name": "Infectious Diseases",
    "questions": [
      {
        "q": "A 14-year-old boy presents with malaise, headache followed by high grade fever, and severe backache for 6 days. He has petechial rash on the trunk. Blood picture shows total leucocyte count 3.5 x 103/L and platelets 50 x 103/L. What is the most likely diagnosis?",
        "options": [
          "Dengue fever",
          "Hepatitis E",
          "Secondary syphilis",
          "Typhoid fever"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q107",
          "discriminator": "",
          "trap": null,
          "rule": "High fever with severe backache ('breakbone'), petechial rash, leukopenia and thrombocytopenia is dengue fever (Aedes mosquito). Rising hematocrit with falling platelets warns of dengue hemorrhagic fever. mixed SKIPPED"
        }
      },
      {
        "q": "A 25-year-old woman is admitted in medical ward with complains of fever for last 3 days. She has no significant past medical history but she uses tampons for heavy menstrual cycle. On examination she looks ill having pulse of 100/min, blood pressure 90/60 mm Hg, temperature 101 degF. There is diffuse erythematous rash extending to palms and soles. Which of the following is the most likely diagnosis?",
        "options": [
          "Allergic reaction",
          "Brucellosis",
          "Enteric fever",
          "Toxic shock syndrome"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q109",
          "discriminator": "",
          "trap": null,
          "rule": "Fever, hypotension and a diffuse erythematous rash involving palms/soles in a tampon user is toxic shock syndrome from S. aureus TSST-1; remove the tampon, give fluids, anti-staphylococcal antibiotics and IVIG in severe cases. mixed SKIPPED"
        }
      },
      {
        "q": "30-year-old man recently returned from a camping trip in the mountains. A week later, he started experiencing frequent episodes of watery diarrhea, abdominal cramps, and bloating. He also noticed that his stools had a foul odor. Which of the following is the most likely causative agent responsible for his symptoms?",
        "options": [
          "Campylobacter jejuni",
          "Escherichia coli O157:H7",
          "Giardia lamblia",
          "Salmonella typhi"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q110",
          "discriminator": "",
          "trap": null,
          "rule": "Watery, foul-smelling diarrhea with bloating after mountain camping (untreated water) is Giardia lamblia; diagnose with stool antigen and treat with metronidazole/tinidazole. mixed SKIPPED"
        }
      },
      {
        "q": "After 3 doses of hepatitis B vaccination which blood test indicate successful vaccination?",
        "options": [
          "Anti-HBc IgG",
          "Anti-HBc IgM",
          "Anti-HBs antibodies",
          "HBsAg"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q131",
          "discriminator": "",
          "trap": null,
          "rule": "Successful hepatitis B vaccination is confirmed by anti-HBs antibodies (>=10 mIU/mL). Anti-HBc indicates natural infection, not vaccination; HBsAg indicates active infection. mixed SKIPPED"
        }
      },
      {
        "q": "10 year old boy develop itchy vesicular eruption on body with fever Which of the following is the causative organism of this disease?",
        "options": [
          "Sarcoptes scabiei",
          "Varicella zoster",
          "Mycobacterium tuberculosis",
          "Streptococcus aureus"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q135",
          "discriminator": "",
          "trap": null,
          "rule": "Generalized itchy vesicular eruption with fever in a child is chickenpox (varicella zoster virus); lesions appear in crops at different stages. Treat high-risk cases with acyclovir. mixed SKIPPED"
        }
      },
      {
        "q": "A young woman from a remote village gives birth to a baby at home having deafness and cardiac abnormalities. She gives history of low-grade fever and rash over the body during the second trimester of gestation; there is also history of transfusion of one pint of blood for anemia a week before delivery at a Rural Health Center. What is the most likely mode of transmission of the condition that the baby suffers from?",
        "options": [
          "Droplet",
          "Fomites-borne",
          "Vehicle-borne",
          "Vertical"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q147",
          "discriminator": "",
          "trap": null,
          "rule": "Deafness and cardiac defects after maternal rubella-like illness is congenital rubella syndrome, transmitted vertically (transplacental). The transfusion history is a distractor. mixed SKIPPED"
        }
      },
      {
        "q": "An unvaccinated hunter reports in an emergency department with history of dog bite. Physical examination shows multiple transdermal bites with oozing of blood. What should be administered to him in addition to wound toilet to prevent Rabies?",
        "options": [
          "Antibiotics and Vaccine",
          "Five doses of Vaccine",
          "Rabies immunoglobulin and antibiotics",
          "Vaccine and Rabies immunoglobulin"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q152",
          "discriminator": "",
          "trap": null,
          "rule": "Multiple transdermal dog bites with bleeding are WHO category III exposures: wound toilet plus rabies vaccine AND rabies immunoglobulin infiltrated around the wound. Vaccine alone suffices only for category II. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "dermatology",
    "name": "Dermatology",
    "questions": [
      {
        "q": "A 4-year-old girl presented with off and on itchy skin lesion for the last 3 years. Skin lesion gets aggravated in winter season. Mother is asthmatic. On examination she has erythematous scaly rash on extensors and lichenification in cubital fossa, popliteal fossa and around the neck. What is the most likely diagnosis?",
        "options": [
          "Atopic Dermatitis",
          "Contact Dermatitis",
          "Scabies",
          "Tinea corporis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q134",
          "discriminator": "",
          "trap": null,
          "rule": "Chronic relapsing itchy eczema in flexures (cubital/popliteal fossae, neck) worse in winter with an atopic family history is atopic dermatitis; manage with emollients, topical steroids and trigger avoidance. mixed SKIPPED"
        }
      },
      {
        "q": "A patient presents with redness, pruritis and abnormal prominence of the wound site four months after excision of a lipoma. What is the likely diagnosis?",
        "options": [
          "Contact dermatitis",
          "Keloid",
          "Malignant change",
          "Wound infection"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q153",
          "discriminator": "",
          "trap": null,
          "rule": "A scar that grows beyond the original wound margins months after surgery, often itchy, is a keloid (excess collagen); commoner in dark skin. Intralesional steroids are first-line treatment. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "forensic-community-medicine",
    "name": "Forensic & Community Medicine",
    "questions": [
      {
        "q": "Which one of the following is the last organ to putrefy in human body?",
        "options": [
          "Heart",
          "Kidneys",
          "Ovaries",
          "Prostate"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q143",
          "discriminator": "",
          "trap": null,
          "rule": "The prostate (in males) and uterus (in females) are the last organs to putrefy because of their dense fibromuscular tissue. Brain putrefies first. mixed SKIPPED"
        }
      },
      {
        "q": "Which one of the following substance is used to preserve heart for Histopathological examination?",
        "options": [
          "Spirit",
          "Alcohol",
          "Formalin",
          "Normal Saline"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q144",
          "discriminator": "",
          "trap": null,
          "rule": "Formalin (10% neutral buffered formaldehyde) is the universal fixative for histopathological examination; it preserves tissue architecture. Alcohol/spirit are for cytology smears. mixed SKIPPED"
        }
      },
      {
        "q": "An addict anesthetist under the effect of alcohol gave anesthesia to a female patient who died on theatre table. Which one of the following types of negligence is it called?",
        "options": [
          "Civil",
          "Criminal",
          "Contributory",
          "Third party"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q145",
          "discriminator": "",
          "trap": null,
          "rule": "An anesthetist working under alcohol influence causing a death is criminal negligence (gross, reckless breach of duty) - punishable under criminal law, unlike civil negligence which seeks compensation. mixed SKIPPED"
        }
      },
      {
        "q": "External examination of a dead body during autopsy revealed cold body surface, rigor mortis in upper part of body and post mortem lividity well developed and fixed. What is the time since death?",
        "options": [
          "1 - 2 hour",
          "3 - 5 hour",
          "6 - 9 hour",
          "10 - 12 hour"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q146",
          "discriminator": "",
          "trap": null,
          "rule": "Cold body with rigor mortis established in the upper body and fixed (non-blanching) lividity indicates roughly 6-9 hours since death; rigor completes over the whole body by ~12 hours. mixed SKIPPED"
        }
      },
      {
        "q": "A researcher wants to find the statistical significance of difference in heights of school children among two socio-economic groups. What is the most appropriate test to determine the significance?",
        "options": [
          "ANOVA",
          "Chi Square test",
          "t test",
          "Standard error of mean"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q148",
          "discriminator": "",
          "trap": null,
          "rule": "To compare the MEANS of a continuous variable (heights) between TWO groups, use the Student's t-test. Chi-square is for categorical data; ANOVA for three or more groups. mixed SKIPPED"
        }
      },
      {
        "q": "The annual growth rate of a country is 2%. How many years are required for the population to",
        "options": [
          "be doubled?",
          "25",
          "30",
          "key)"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q150",
          "discriminator": "",
          "trap": null,
          "rule": "Population doubling time 70 / annual growth rate = 70 / 2 = 35 years (rule of 70). mixed SKIPPED"
        }
      },
      {
        "q": "How would you categorize the Body Mass Index of a patient whose height is 1.75m and weight is 99kilogram?",
        "options": [
          "Pre-obese",
          "Obese Class I",
          "Obese Class II",
          "Obese Class III"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q151",
          "discriminator": "",
          "trap": null,
          "rule": "BMI = 99 / (1.752) = 32.3 kg/m2, which falls in Obese Class I (30-34.9). Class II is 35-39.9 and Class III >=40. mixed SKIPPED"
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
          "concept": "Q156",
          "discriminator": "",
          "trap": null,
          "rule": "The extent of bullet tissue damage depends chiefly on velocity (kinetic energy = ½mv2), which is why high-velocity rifles cause far worse cavitation than handguns. mixed SKIPPED"
        }
      }
    ]
  },
  {
    "id": "surgery-allied",
    "name": "Surgery & Allied",
    "questions": [
      {
        "q": "An elderly diabetic female presents with a 2.5cm carbuncle on her nape. Her blood sugar levels are uncontrolled. What is the best treatment option?",
        "options": [
          "Antibiotics",
          "Debridement",
          "Excision",
          "Incision and drainage"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q154",
          "discriminator": "",
          "trap": null,
          "rule": "A carbuncle (multiloculated staphylococcal abscess) in a diabetic needs incision and drainage as definitive treatment, plus glycemic control; antibiotics alone rarely resolve it. mixed SKIPPED"
        }
      },
      {
        "q": "A 26-year-old laborer presents with the history of pain in right hypochondrium associated with intermittent fever and profuse sweating. There is tenderness in right hypochondrium and ultrasound shows a 5x7 cm abscess in right lobe of liver. What is the most appropriate treatment?",
        "options": [
          "Laparotomy and drainage",
          "Antibiotic",
          "Laparoscopy",
          "Ultra sounded guided Aspiration"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q155",
          "discriminator": "",
          "trap": null,
          "rule": "A large (5x7 cm) liver abscess needs ultrasound-guided percutaneous aspiration/drainage along with antibiotics; surgery is reserved for ruptured or inaccessible abscesses. mixed SKIPPED"
        }
      },
      {
        "q": "A young male is brought to the emergency with history of bullet injury to the abdomen. His pulse is 100/min and blood pressure is 130/80mmHg. What should be the first investigation of choice in this patient?",
        "options": [
          "CT scan",
          "Diagnostic peritoneal lavage",
          "Magnetic resonance image",
          "Focused abdominal sonography for trauma"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q157",
          "discriminator": "",
          "trap": null,
          "rule": "In a hemodynamically stable patient with penetrating abdominal trauma, FAST (focused abdominal sonography for trauma) is the first bedside investigation; unstable patients go straight to laparotomy. mixed SKIPPED"
        }
      },
      {
        "q": "A 25-year-old female had a forceful inversion injury to her right ankle. There is suspicion of ankle fracture. X-ray ankle joint is done in anterio-posterior(AP) and lateral views. Which additional view will illustrate the complete joint space of ankle joint?",
        "options": [
          "Dorsoplanter",
          "Mortise",
          "Posterio-anterior",
          "Oblique"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q159",
          "discriminator": "",
          "trap": null,
          "rule": "After AP and lateral ankle X-rays, the mortise view (15 deg internal rotation) best displays the joint space and detects talar shift in suspected ankle fractures. mixed SKIPPED"
        }
      },
      {
        "q": "What is the protocol for neoadjuvant therapy?",
        "options": [
          "Given six after surgery",
          "Given before surgery",
          "Given during surgery",
          "Given three months after surgery"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q160",
          "discriminator": "",
          "trap": null,
          "rule": "Neoadjuvant therapy is systemic treatment (chemo/radiotherapy) given BEFORE surgery to shrink the tumor and improve resectability; adjuvant is given after surgery. mixed SKIPPED"
        }
      },
      {
        "q": "What is the underlying pathophysiology of Mondor's disease of breast?",
        "options": [
          "Actinomycosis of breast",
          "Duct ectasia",
          "Lymphangitis of breast",
          "Thrombophebitis of superficial veins"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q164",
          "discriminator": "",
          "trap": null,
          "rule": "Mondor's disease of the breast is thrombophlebitis of the superficial thoracoepigastric veins, presenting as a tender cord; it is benign and self-limiting (warm compresses, NSAIDs). mixed SKIPPED"
        }
      },
      {
        "q": "A 40-years-old lady presents with 6 x 7 cm breast lump left upper quadrant with no axillary lymph node enlargement. Which is the likely diagnosis?",
        "options": [
          "Cystosarcoma Phylloides",
          "Duct ectasia",
          "Fibrocytic disease",
          "Paget's Disease"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q165",
          "discriminator": "",
          "trap": null,
          "rule": "A large (6x7 cm) mobile breast lump without nodal involvement in a 40-year-old is typical of cystosarcoma phyllodes (fibroepithelial tumor); wide local excision is treatment (it can recur/malignant-transform). mixed SKIPPED"
        }
      },
      {
        "q": "Which of the following complications of portal hypertension requires surgical intervention in more than 25% of patients?",
        "options": [
          "Ascites",
          "Encephalopathy",
          "Hypersplenism",
          "Variceal hemorrhage"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q172",
          "discriminator": "",
          "trap": null,
          "rule": "Among portal hypertension complications, variceal hemorrhage most commonly requires surgical/portosystemic intervention (>25%) when endoscopic/band therapy fails; ascites and encephalopathy are managed medically. mixed SKIPPED"
        }
      },
      {
        "q": "Which of the following is likely cause of Intestinal obstruction in a 45-year-old man with history of previous abdominal surgery?",
        "options": [
          "Adhesions",
          "Carcinoma of the colon",
          "Pseudo-obstruction",
          "Volvulus"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q174",
          "discriminator": "",
          "trap": null,
          "rule": "The commonest cause of small-bowel obstruction in a previously operated abdomen is postoperative adhesions; initial management is conservative (NG tube, fluids) unless strangulation signs appear. mixed SKIPPED"
        }
      },
      {
        "q": "A 69-year-old woman with rheumatoid arthritis presents with epigastric pain and fever for last 24 hours. She takes ibuprofen frequently and has recently been taking oral steroids. On examination there is abdominal tenderness and guarding. An erect chest X-ray shows sub-diaphragmatic free air. Which is the most likely diagnosis?",
        "options": [
          "Acute pancreatitis",
          "Bleeding duodenal ulcer",
          "Incarcerated hiatus hernia",
          "Perforated peptic ulcer"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q176",
          "discriminator": "",
          "trap": null,
          "rule": "NSAID/steroid use with acute abdomen, guarding and subdiaphragmatic free air on erect CXR is a perforated peptic ulcer - resuscitate and operate (Graham patch omental repair). mixed SKIPPED"
        }
      },
      {
        "q": "Which is the most common cause of acute appendicitis?",
        "options": [
          "A viral infection",
          "Acute gastroenteritis",
          "Mesenteric adenitis",
          "Obstruction of the lumen of appendix"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q178",
          "discriminator": "",
          "trap": null,
          "rule": "Acute appendicitis most commonly follows luminal obstruction (fecalith/lymphoid hyperplasia), causing rising intraluminal pressure, ischemia and bacterial invasion. mixed SKIPPED"
        }
      },
      {
        "q": "What should be the first step in the management of blunt abdominal trauma?",
        "options": [
          "Blood transfusion",
          "Folly catheterization",
          "Fluid resuscitation",
          "Pass Nasogastric tube"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q179",
          "discriminator": "",
          "trap": null,
          "rule": "In blunt abdominal trauma, ATLS prioritizes circulation: fluid resuscitation comes before urinary catheterization or NG tube. Unstable patients with positive FAST go to laparotomy. mixed SKIPPED"
        }
      },
      {
        "q": "A 70-year-old man is admitted to CCU with an acute myocardial infarction. On the 4th day he develops abdominal pain out of portion. His B.P is 90/60 mmHg, pulse 110/min regular. Abdomen is soft and mildly tender with distension. Bowel sounds are sluggish and stool for occult blood is positive. What is the most likely diagnosis?",
        "options": [
          "Colonic carcinoma",
          "Diverticular disease",
          "Intestinal obstruction",
          "Mesenteric ischemia"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q180",
          "discriminator": "",
          "trap": null,
          "rule": "An elderly post-MI patient with hypotension, abdominal pain out of proportion and bloody stool has mesenteric ischemia (low-flow state); CT angiography confirms and embolectomy/revascularization is urgent. mixed SKIPPED"
        }
      },
      {
        "q": "What is a cause of right lower quadrant pain in a case of acute appendicitis?",
        "options": [
          "Appendicular colic",
          "Distension of appendix",
          "Peritoneal irritation",
          "Referred pain"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q181",
          "discriminator": "",
          "trap": null,
          "rule": "The migratory RLQ pain of appendicitis becomes sharp and localized when inflammation irritates the parietal peritoneum (somatic pain), producing McBurney's point tenderness. mixed SKIPPED"
        }
      },
      {
        "q": "A 50-year-old lady presents with a, painless, irreducible 2cm umbilical hernia. She is likely to have:",
        "options": [
          "Enterocele",
          "Extra-peritoneal fat in the hernial sac",
          "Littre's hernia",
          "Omentocele"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q182",
          "discriminator": "",
          "trap": null,
          "rule": "A painless irreducible umbilical hernia in an adult usually contains omentum (omentocele); small defects risk strangulation, so elective repair is advised. mixed SKIPPED"
        }
      },
      {
        "q": "After surgery, a patient develops a serosanguinous discharge from the laparotomy wound. Which of the following is the most likely impending complication?",
        "options": [
          "Burst abdomen",
          "Superficial surgical site infection",
          "Deep surgical site infection",
          "Necrotizing fasciitis"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q183",
          "discriminator": "",
          "trap": null,
          "rule": "Serosanguinous ('salmon-pink') discharge from a laparotomy wound signals fascial dehiscence impending burst abdomen; keep nil per mouth, bind the abdomen and return to theatre. mixed SKIPPED"
        }
      },
      {
        "q": "A 24-year-old female presents with a two weeks history of a tender swelling in the natal cleft. On examination, there are three midline pits with a fluctuant swelling to the right of the natal cleft. What is the most likely diagnosis?",
        "options": [
          "Fovea coccygea",
          "Ischiorectal abscess",
          "Perianal abscess",
          "Pilonidal Sinus with abscess"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q184",
          "discriminator": "",
          "trap": null,
          "rule": "Midline natal cleft pits with a fluctuant lateral swelling is a pilonidal sinus with abscess (hair-containing tract); treat with drainage followed by definitive excision. mixed SKIPPED"
        }
      },
      {
        "q": "A 30-year-old male presents with 6 months history of intermittent pain and perianal discharge. What is the most likely diagnosis?",
        "options": [
          "Haemorrhoids",
          "Acute anal fissure",
          "Fistula in ano",
          "Perianal Haematoma"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q185",
          "discriminator": "",
          "trap": null,
          "rule": "Chronic intermittent perianal pain with persistent discharge is a fistula in ano (infected anal gland tract); Goodsall's rule predicts its course and it needs surgical lay-open/fistulotomy. mixed SKIPPED"
        }
      },
      {
        "q": "What is the most common carcinoma associated with multiple endocrine neoplasia type IIA (MEN IIA)?",
        "options": [
          "Follicular carcinoma",
          "Medullary carcinoma",
          "Papillary carcinoma",
          "Sarcoma"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q186",
          "discriminator": "",
          "trap": null,
          "rule": "Medullary thyroid carcinoma (from parafollicular C cells, secreting calcitonin) is the hallmark cancer of MEN IIA (with pheochromocytoma and hyperparathyroidism); screen RET mutation carriers. mixed SKIPPED"
        }
      },
      {
        "q": "What is the commonest site of thyroglossal cyst?",
        "options": [
          "Foramen caecum",
          "Thyroid cartilage",
          "Hyoid bone",
          "Floor of mouth"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q187",
          "discriminator": "",
          "trap": null,
          "rule": "Thyroglossal duct cysts, remnants of thyroid descent, most commonly present as midline neck swellings at the level of the hyoid bone; they move upward on tongue protrusion (Sistrunk operation). mixed SKIPPED"
        }
      },
      {
        "q": "What is the best technique to localize Parathyroid Adenoma?",
        "options": [
          "CT Scan",
          "Magnetic resonance imaging",
          "Radionuclide Scan",
          "Ultrasonography"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q188",
          "discriminator": "",
          "trap": null,
          "rule": "Technetium-99m sestamibi radionuclide scan is the best preoperative localizer of a parathyroid adenoma (persistent uptake on delayed images); ultrasound is operator-dependent adjunct. mixed SKIPPED"
        }
      },
      {
        "q": "What is the absolute indication for emergency thoracotomy after thoracic trauma?",
        "options": [
          "Multiple rib fractures",
          "Flail chest",
          "Oxygen saturation less than 90%",
          "1.5L Blood loss after chest intubation"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q190",
          "discriminator": "",
          "trap": null,
          "rule": "An absolute indication for emergency thoracotomy is massive hemothorax: >1500 mL immediate chest-tube drainage (or >200 mL/h for 4h), or cardiac tamponade with arrest. mixed SKIPPED"
        }
      },
      {
        "q": "What type of ulcer is commonly seen in burn patient?",
        "options": [
          "Marjolins",
          "Rodent",
          "Curling",
          "Cushing"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q191",
          "discriminator": "",
          "trap": null,
          "rule": "Curling's ulcer is the acute stress ulcer of severe burns (reduced plasma volume -> gut ischemia); Cushing's ulcer follows CNS injury. Give PPI prophylaxis in major burns. mixed SKIPPED"
        }
      },
      {
        "q": "A 28-year-old male, sustained closed fracture of tibia in a road traffic accident 4 hours ago. On examination his leg is tense, markedly swollen and extremely painful on active dorsiflexion at ankle joint. What is your clinical diagnosis?",
        "options": [
          "Acute Limb Ischaemia",
          "Compartment Syndrome",
          "Deep Vein Thrombosis",
          "Cellulitis"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q192",
          "discriminator": "",
          "trap": null,
          "rule": "A tense, markedly swollen leg with severe pain on passive stretch (dorsiflexion) hours after tibial fracture is acute compartment syndrome - emergency fasciotomy before myonecrosis sets in. mixed SKIPPED"
        }
      },
      {
        "q": "What is the most important next step in the management of patient with pelvic trauma in shock after resuscitation?",
        "options": [
          "Spinal board",
          "Immobilization",
          "Application of a pelvic binder",
          "External Pelvic fixator"
        ],
        "answer": 2,
        "layers": {
          "concept": "Q194",
          "discriminator": "",
          "trap": null,
          "rule": "After initial resuscitation of pelvic fracture shock, a pelvic binder (sheet/sling) tamponades venous bleeding by reducing pelvic volume; external fixation follows for definitive stability. mixed SKIPPED"
        }
      },
      {
        "q": "A pedestrian is hit by a car and taken to trauma center. Patient is hypotensive, tachycardia with cold and clammy extremities. Which type of shock is this?",
        "options": [
          "Hypovolemic",
          "Spinal",
          "Neurogenic",
          "Cardiogenic"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q195",
          "discriminator": "",
          "trap": null,
          "rule": "Hypotension with tachycardia and cold, clammy extremities is hypovolemic shock (trauma/hemorrhage); warm, flushed skin would suggest neurogenic/distributive shock instead. mixed SKIPPED"
        }
      },
      {
        "q": "A patient who had surgery under spinal anesthesia, she develops hypotension with BP 80/40. There is no evidence of bleeding or sepsis. What is the most appropriate initial therapy?",
        "options": [
          "2 liters of normal saline",
          "Blood transfusion",
          "Steroidss",
          "Vasopressor drugs"
        ],
        "answer": 3,
        "layers": {
          "concept": "Q197",
          "discriminator": "",
          "trap": null,
          "rule": "Hypotension after spinal anesthesia (sympathetic blockade) without bleeding is vasodilatory; the specific initial therapy is a vasopressor (ephedrine/phenylephrine), not massive fluids or blood. mixed SKIPPED"
        }
      },
      {
        "q": "A patient receives a scald to his arm after spilling hot tea. The burn is red, blistered and is painful. What is the degree of depth of this burn?",
        "options": [
          "First",
          "Second",
          "Third",
          "Fourth"
        ],
        "answer": 1,
        "layers": {
          "concept": "Q198",
          "discriminator": "",
          "trap": null,
          "rule": "A red, blistered, painful burn involves epidermis and superficial dermis = second-degree (superficial partial thickness); it blanches, is very painful and heals in ~2 weeks. mixed SKIPPED"
        }
      },
      {
        "q": "A singer is planned for total thyroidectomy. What is the most important complication that needs to be mentioned in the written informed consent for this patient?",
        "options": [
          "Hoarseness",
          "Shortness of breath",
          "Recurrence",
          "Dysphagia"
        ],
        "answer": 0,
        "layers": {
          "concept": "Q200",
          "discriminator": "",
          "trap": null,
          "rule": "For a singer undergoing thyroidectomy, the most critical consent point is hoarseness from recurrent laryngeal nerve injury (voice change); also mention hypocalcemia and airway hematoma"
        }
      }
    ]
  }
];
