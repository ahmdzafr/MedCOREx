// Shared by the editor and learner index.
const generalSurgery = new Set(['SRGGIT94', 'SRGGIT95']);

const medicineDiscipline = {
  CNS: 'Neurology', CVS: 'Cardiology', END: 'Endocrinology', TRM: 'Emergency Medicine',
  ENT: 'Otorhinolaryngology', PSY: 'Psychiatry', RSP: 'Respiratory Medicine',
  IMM: 'Clinical Immunology & Allergy', MSK: 'Musculoskeletal & Rheumatology',
  SKN: 'Dermatology', BST: 'Epidemiology & Biostatistics', REN: 'Renal & Urology',
  GIT: 'Gastroenterology', INF: 'Infectious Diseases', HEM: 'Haematology',
  EYE: 'Ophthalmology', NUT: 'Clinical Nutrition', TOX: 'Clinical Toxicology',
  BRST: 'Breast Medicine', ONC: 'Medical Oncology', PTH: 'Pathology', DEV: 'Paediatrics',
  REP: 'Obstetrics & Gynaecology', FOR: 'Forensic Medicine'
};
const surgeryDiscipline = {
  CNS: 'Neurosurgery', CVS: 'Cardiothoracic & Vascular Surgery', END: 'Endocrine Surgery',
  TRM: 'Trauma & Emergency Surgery', ENT: 'Head & Neck Surgery', RSP: 'Thoracic Surgery',
  MSK: 'Orthopaedic Surgery', SKN: 'Plastic & Reconstructive Surgery', REN: 'Urology',
  REP: 'Obstetrics & Gynaecological Surgery', GIT: 'Gastrointestinal Surgery',
  BRST: 'Breast Surgery', ONC: 'Surgical Oncology', PTH: 'Surgical Pathology'
};

export function disciplineFor(question) {
  if (generalSurgery.has(question.id)) return 'General Surgery';
  if (question.subject_name === question.group_name && question.group_name.endsWith(' & Allied')) {
    if (question.group_id === 'medicine') return medicineDiscipline[question.system] ?? 'Unclassified';
    if (question.group_id === 'surgery') return surgeryDiscipline[question.system] ?? 'General Surgery';
    return 'Unclassified';
  }
  return question.subject_name;
}

export const systemNames = {
  CNS: 'Central nervous system', CVS: 'Cardiovascular', END: 'Endocrine',
  ENT: 'Ear, nose and throat', EYE: 'Ophthalmic',
  GIT: 'Gastrointestinal', HEM: 'Haematology', INF: 'Infectious disease',
  MSK: 'Musculoskeletal', PSY: 'Psychiatry', REN: 'Renal and urinary',
  BRST: 'Breast', BST: 'Epidemiology and biostatistics', DEV: 'Growth and development',
  FOR: 'Forensic medicine', NUT: 'Nutrition', TRM: 'Trauma, burns and triage',
  REP: 'Reproductive', RSP: 'Respiratory', SKN: 'Skin', TOX: 'Toxicology',
  PTH: 'General pathology', ONC: 'General oncology', IMM: 'Immunology and allergy',
  NEO: 'Neonatal assessment and resuscitation', PK: 'Pharmacokinetics',
};

// An overlap is discoverable in either discipline without duplicating the question.
export function disciplinesFor(question) {
  const primary = disciplineFor(question);
  if (question.system !== 'NUT') return [primary].filter(Boolean);
  const named = primary === 'Unclassified' ? [] : [primary];
  return [...new Set([...named, 'Biochemistry', 'Paediatrics'])];
}
