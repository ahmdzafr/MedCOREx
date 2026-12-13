/* =========================================================
   MedCORE Question Bank · app  (kit edition — engine lives in /assets/studyverse.js)
   ========================================================= */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const L=['A','B','C','D','E'];
const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- new bank progress uses stable IDs; legacy progress stays untouched ---------- */
const PROGRESS_KEY='medcorex.qb';
let P={fs:1,best:0,subj:{}},legacyProgressFound=false;
try{
  const raw=localStorage.getItem(PROGRESS_KEY);
  if(raw){const saved=JSON.parse(raw);if(saved&&typeof saved==='object')P=Object.assign(P,saved)}
  else legacyProgressFound=!!(localStorage.getItem('medcore.qb.v2')||localStorage.getItem('medcore.qb')||localStorage.getItem('medcore_qb'));
}catch(e){console.warn('Could not read saved question-bank progress.',e)}
if(!P.subj||typeof P.subj!=='object'||Array.isArray(P.subj))P.subj={};
const save=()=>{try{localStorage.setItem(PROGRESS_KEY,JSON.stringify(P))}catch(e){console.warn('Could not save question-bank progress.',e)}};
const stOf=id=>{
  let state=P.subj[id];
  if(!state||typeof state!=='object'||Array.isArray(state))state=P.subj[id]={ans:{},flags:[],cur:0,curId:null,time:0};
  if(!state.ans||typeof state.ans!=='object'||Array.isArray(state.ans))state.ans={};
  if(!Array.isArray(state.flags))state.flags=[];
  if(!Number.isFinite(state.cur)||state.cur<0)state.cur=0;
  if(!Number.isFinite(state.time)||state.time<0)state.time=0;
  return state;
};
document.documentElement.style.setProperty('--qs',P.fs);

const answerFor=(state,q)=>{
  const record=state.ans[q.id];
  return record&&record.revision===q.revision&&Number.isInteger(record.choice)&&record.choice>=0&&record.choice<q.optionCount?record.choice:undefined;
};
const tally=(S,state)=>{
  let g=0,r=0;
  S.questions.forEach(q=>{const answer=answerFor(state,q);if(answer===undefined)return;answer===q.answer?g++:r++});
  return {g,r,n:S.questions.length};
};
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* =========================================================
   ROUTER  #/  = subjects,  #/s/<id> = practice
   ========================================================= */
let SUBJECTS=[],QUESTION_BY_ID=new Map(),bankReady=false,S=null,st=null,streak=0;
const quizForm = $('#quizForm');
const quizSubject = $('#quizSubject');
const quizDiscipline = $('#quizDiscipline');
const quizSystem = $('#quizSystem');
const quizTopic = $('#quizTopic');
let quizSystemNames = {};
let questionAliases = {};
const currentQuestionId = id => Object.hasOwn(questionAliases, id) ? questionAliases[id] : id;

function resolveSavedQuestionIds(){
  for(const state of Object.values(P.subj)){
    if(!state || typeof state!=='object')continue;
    if(state.ans && typeof state.ans==='object'){
      for(const [id,answer] of Object.entries(state.ans)){
        const current=currentQuestionId(id);
        if(current===id)continue;
        if(!Object.hasOwn(state.ans,current))state.ans[current]=answer;
        delete state.ans[id];
      }
    }
    if(Array.isArray(state.flags))state.flags=[...new Set(state.flags.map(currentQuestionId))];
    if(typeof state.curId==='string')state.curId=currentQuestionId(state.curId);
  }
}
const quizCount = $('#quizCount');
const quizSets = () => P.quizSets && typeof P.quizSets === 'object' ? P.quizSets : {};

function resolveQuiz(id){
  const entry = quizSets()[id];
  if(!entry || !Array.isArray(entry.questionIds))return null;
  const legacySubject = SUBJECTS.find(item => item.id === entry.subjectId);
  const questions = [...new Set(entry.questionIds.map(currentQuestionId))]
    .map(questionId => QUESTION_BY_ID.get(questionId))
    .filter(Boolean);
  if(!questions.length)return null;
  return {
    id, name:entry.name || (legacySubject ? `${legacySubject.name} quiz` : 'Custom quiz'), questions, isQuiz:true,
    indexById:new Map(questions.map((question,index) => [question.id,index])),
    createdAt:entry.createdAt, originalCount:entry.questionIds.length
  };
}

function eligibleQuestions(){
  const groupId = quizSubject.value;
  const discipline = quizDiscipline.value;
  const system = quizSystem.value;
  const topic = quizTopic.value.trim().toLowerCase();
  return SUBJECTS
    .filter(subject => !groupId || subject.id === groupId)
    .flatMap(subject => subject.questions)
    .filter(question => (!discipline || question.disciplines.includes(discipline)) && (!system || question.system === system)
      && (!topic || question.topic.toLowerCase().includes(topic)));
}

function updateQuizFacets(){
  const groupId = quizSubject.value;
  const questions = SUBJECTS.filter(subject => !groupId || subject.id === groupId).flatMap(subject => subject.questions);
  const oldDiscipline = quizDiscipline.value;
  const disciplineOptions = [...new Set(questions.flatMap(question => question.disciplines).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
  quizDiscipline.replaceChildren(new Option('All disciplines', ''), ...disciplineOptions.map(name => new Option(name,name)));
  if(disciplineOptions.includes(oldDiscipline))quizDiscipline.value=oldDiscipline;
  const oldSystem = quizSystem.value;
  const systemQuestions = questions.filter(question => !quizDiscipline.value || question.disciplines.includes(quizDiscipline.value));
  const systemOptions = [...new Set(systemQuestions.map(question => question.system).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
  quizSystem.replaceChildren(new Option('All systems', ''), ...systemOptions.map(code => new Option(quizSystemNames[code] || code, code)));
  if(systemOptions.includes(oldSystem))quizSystem.value=oldSystem;
}

function updateQuizPool(){
  const pool = eligibleQuestions();
  quizCount.max = pool.length;
  $('#quizPool').textContent = `${pool.length.toLocaleString()} unique MCQs available.`;
  quizForm.querySelector('button').disabled = pool.length === 0;
  return pool;
}

function renderSavedQuizzes(){
  const quizzes = Object.keys(quizSets())
    .map(resolveQuiz).filter(Boolean)
    .sort((a,b) => b.createdAt - a.createdAt);
  $('#savedQuizzes').hidden = quizzes.length === 0;
  $('#quizList').innerHTML = quizzes.map(quiz => {
    const result = tally(quiz,stOf(quiz.id));
    const answered = result.g + result.r;
    const count = quiz.originalCount === result.n ? `${result.n} MCQs` : `${result.n} of ${quiz.originalCount} MCQs available`;
    return `<li><a class="card" href="#/s/${esc(quiz.id)}"><span><strong>${esc(quiz.name)}</strong><br>${count} · ${answered}/${result.n} answered</span><span>${answered===result.n?'Review':'Resume'} →</span></a></li>`;
  }).join('');
}

quizSubject.addEventListener('change',()=>{updateQuizFacets();updateQuizPool()});
quizDiscipline.addEventListener('change',()=>{updateQuizFacets();updateQuizPool()});
quizSystem.addEventListener('change',updateQuizPool);
quizTopic.addEventListener('input',updateQuizPool);
quizForm.addEventListener('submit',event => {
  event.preventDefault();
  if(!bankReady)return;
  const pool = updateQuizPool();
  if(!quizForm.reportValidity())return;
  const count = quizCount.valueAsNumber;
  if(!Number.isInteger(count) || count < 1 || count > pool.length)return;
  // Sample without replacement using a partial Fisher–Yates shuffle.
  for(let i=0;i<count;i++){
    const j = i + Math.floor(Math.random() * (pool.length - i));
    [pool[i],pool[j]] = [pool[j],pool[i]];
  }
  const id = `quiz-${crypto.randomUUID()}`;
  const labels = [quizSubject.selectedOptions[0]?.textContent, quizDiscipline.value, quizSystem.selectedOptions[0]?.textContent && quizSystem.value ? quizSystem.selectedOptions[0].textContent : "", quizTopic.value.trim()].filter((value,index)=>value && (index===0 ? quizSubject.value : true));
  const name = labels.length ? `${labels.join(' · ')} quiz` : 'All exam groups quiz';
  P.quizSets = {
    ...quizSets(),
    [id]:{subjectId:quizSubject.value || null, discipline:quizDiscipline.value || null, system:quizSystem.value || null, topic:quizTopic.value.trim() || null, name, questionIds:pool.slice(0,count).map(q => q.id), createdAt:Date.now()}
  };
  save();
  location.hash = `#/s/${id}`;
});

function route(){
  if(!bankReady)return;
  const match = location.hash.match(/^#\/s\/([\w-]+)$/);
  const id = match?.[1];
  const subject = id && (SUBJECTS.find(item => item.id === id) || resolveQuiz(id));
  stopClock();
  S = subject || null;
  const openBuilder = location.hash === '#/build' ||
    (!location.hash && new URLSearchParams(location.search).get('view') === 'build');
  const showBuilder = openBuilder || (id?.startsWith('quiz-') && !S);
  $('#quizBuilder').hidden = !showBuilder;
  if(S){
    st = stOf(S.id);
    showPractice();
  }else if(showBuilder){
    $('#home').hidden = true;
    $('#practice').hidden = true;
    updateQuizPool();
    renderSavedQuizzes();
    $('#quizTitle').focus({preventScroll:true});
  }else{
    showHome();
  }
  scrollTo({top:0});
}
addEventListener('hashchange',route);

/* =========================================================
   SUBJECTS
   ========================================================= */
$('#tips').innerHTML=[...TIPS,...TIPS].map(t=>`<span>${t}</span>`).join('');
function showHome(){
  $('#practice').hidden=true;$('#home').hidden=false;
  $('#bankRetry').hidden=true;
  const subjects=SUBJECTS;
  $('#bankMeta').textContent=`${subjects.reduce((n,s)=>n+s.questions.length,0).toLocaleString()} questions available. Exact repeats are skipped unless they are in your saved progress. ${legacyProgressFound?' Earlier progress format was found locally and is kept separate; sign-in syncs your account progress.':''}`;
  let g=0,r=0,time=0;
  subjects.forEach(s=>{const t=tally(s,stOf(s.id));g+=t.g;r+=t.r;time+=stOf(s.id).time});
  SV.countUp($('#stAnswered'),g+r);SV.countUp($('#stAcc'),g+r?Math.round(g/(g+r)*100):0,'%');SV.countUp($('#stBest'),P.best);SV.countUp($('#stTime'),Math.round(time/60));
  $('#subjGrid').innerHTML=subjects.map((s,i)=>{const t=tally(s,stOf(s.id));const done=t.g+t.r;
    return `<button class="card hov subj rv" data-go="${esc(s.id)}" style="--accent:var(--c${i%4+1})">
      <div class="top"><span class="no">${String(i+1).padStart(2,'0')}</span></div>
      <h3>${esc(s.name)}</h3>
      <div class="prog" aria-label="${done} of ${t.n} answered"><i class="g" style="width:${t.n?t.g/t.n*100:0}%"></i><i class="r" style="width:${t.n?t.r/t.n*100:0}%"></i></div>
      <div class="foot"><span>${done} / ${t.n} answered${done?` · ${Math.round(t.g/done*100)}%`:''}</span><span class="go">${done?'Resume':'Start'} →</span></div>
    </button>`}).join('');
  SV.stagger($('#home'));
}
$('#subjGrid').onclick=e=>{const b=e.target.closest('[data-go]');if(b)location.hash='#/s/'+b.dataset.go;};

/* =========================================================
   PRACTICE
   ========================================================= */
function showPractice(){
  $('#home').hidden=true;$('#practice').hidden=false;
  $('#pName').textContent=S.name;
  qsearch.value='';
  runSearch();
  $('#practiceBack').href=S.isQuiz?'#/build':'#/';
  $('#practiceBack').setAttribute('aria-label',S.isQuiz?'Back to quiz builder':'Back to subjects');
  $('#practiceCrumb').href=$('#practiceBack').href;
  $('#practiceCrumb').textContent=S.isQuiz?'Quiz Builder':'Question Bank';
  streak=0;
  if(st.curId&&S.indexById.has(st.curId))st.cur=S.indexById.get(st.curId);
  st.cur=Math.max(0,Math.min(Math.floor(st.cur),S.questions.length-1));
  st.curId=S.questions[st.cur].id;
  drawClock();
  renderQ();renderScore();renderRail();
}

/* ---------- question breakdown ---------- */
const LAYERS=[['concept','Concept'],['discriminator','Discriminator'],['trap','Trap'],['rule','Rule'],['others','Why every other option dies'],['hook','Hook']];
function breakdown(q){
  const Ly=q.layers||{};let n=0;
  const available=LAYERS.filter(([k])=>k==='others'?Object.keys(Ly.others||{}).length:Ly[k]?.trim());
  if(!available.length)return '<p class="bd">No explanation is available for this question yet.</p>';
  return `<div class="bd">${available.map(([k,label])=>{n++;
    const body=k==='others'?`<ul>${Object.entries(Ly.others).map(([letter,text])=>{
      const explanation=String(text).replace(/^\s*([A-Z])\s*(?::\s*|\.\s+)/i,(prefix,label)=>
        label.toUpperCase()===letter.toUpperCase()?'':prefix);
      return `<li><b>${esc(letter)}</b><span>${esc(explanation)}</span></li>`;
    }).join('')}</ul>`:`<p>${esc(Ly[k])}</p>`;
    return `<div class="layer${k==='others'?' wide':''}" style="--accent:var(--c${(n-1)%4+1});--i:${n}"><h4><span>${n}</span>${label}</h4>${body}</div>`}).join('')}</div>`;
}

/* ---------- one question ---------- */
let renderedQuestion = null;
let renderVersion = 0;
async function renderQ(){
  const subject = S;
  const state = st;
  const i = state.cur;
  const metadata = subject.questions[i];
  const version = ++renderVersion;
  let q = renderedQuestion;
  if(q?.id !== metadata.id || q.revision !== metadata.revision){
    renderedQuestion = null;
    $('#qcard').innerHTML = '<p role="status">Loading question…</p>';
    $('#prevBtn').disabled = i === 0;
    $('#nextBtn').disabled = true;
    try {
      q = await loadQuestion(metadata);
    }catch{
      if(S!==subject || st!==state || version!==renderVersion)return;
      $('#qcard').innerHTML = '<p role="alert">Could not load this question.</p><button type="button" class="btn" data-retry-question>Retry</button>';
      $('#nextBtn').disabled = false;
      $('#nextBtn').textContent = i===subject.questions.length-1?'Finish ›':'Skip ahead ›';
      return;
    }
  }
  if(S!==subject || st!==state || version!==renderVersion)return;
  renderedQuestion = q;
  const a=answerFor(st,q),done=a!==undefined,ok=done&&a===q.answer,flag=st.flags.includes(q.id);
  $('#nextBtn').disabled=false;
  $('#qcard').innerHTML=`
    <div class="qhead"><span class="qno">Question ${i+1} <span class="muted" style="font-size:.8em">of ${S.questions.length}</span></span>
      <button class="flag" id="flagBtn" aria-pressed="${flag}">⚑ ${flag?'Flagged':'Flag'}</button></div>
    <p class="stem">${esc(q.q)}</p>
    <div class="opts" role="group" aria-label="Answer options">${q.options.map((o,j)=>{
      let cls='';if(done){if(j===q.answer)cls='correct';else if(j===a)cls='wrong';else cls='dim'}
      return `<button class="opt ${cls}" data-a="${j}" ${done?'disabled':''} aria-label="Option ${L[j]}: ${esc(o)}"><span class="let">${L[j]}</span><span>${esc(o)}</span>${done&&j===q.answer?'<span class="mark">✓</span>':done&&j===a?'<span class="mark">✗</span>':`<span class="key">${j+1}</span>`}</button>`}).join('')}</div>
    ${done?`<div class="verdict ${ok?'good':'bad'}"><span class="vtxt">${ok?'✓ Correct!':'✗ Not quite.'} The answer is ${L[q.answer]}.</span><button class="btn ghost sm" id="expandBtn">⤢ Expand <kbd>E</kbd></button></div>
      <div class="bd-wrap"><div class="bd-head"><h3>Question breakdown</h3></div>${breakdown(q)}</div>`
    :''}`;
  $('#prevBtn').disabled=i===0;
  $('#nextBtn').innerHTML=i===S.questions.length-1?'Finish ›':done?'Next question ›':'Skip ahead ›';
}
/* single delegated listener — survives re-renders */
$('#qcard').addEventListener('click',e=>{
  if(e.target.closest('[data-retry-question]')){renderQ();return}
  const o=e.target.closest('[data-a]');
  if(o){submitAnswer(+o.dataset.a);return}
  if(e.target.closest('#flagBtn')){toggleFlag();return}
  if(e.target.closest('#expandBtn')){openBd()}
});
function submitAnswer(j){
  const i=st.cur,q=S.questions[i];
  if(renderedQuestion?.id!==q.id||answerFor(st,q)!==undefined||!Number.isInteger(j)||j<0||j>=q.optionCount)return;
  st.ans[q.id]={choice:j,revision:q.revision};

  const ok=j===q.answer;
  if(window.SFX)ok?SFX.good():SFX.bad();
  if(ok){streak++;if(!S.isQuiz&&streak>P.best)P.best=streak;const el=$(`#qcard [data-a="${j}"]`);if(el){const b=el.getBoundingClientRect();SV.burst(b.left+40,b.top+b.height/2)}if(streak%5===0)SV.toast(`${streak} in a row`)}
  else streak=0;
  if(!clock&&!P.noAuto)startClock();
  save();renderQ();renderScore();renderRail();
}
async function go(d){
  const n=st.cur+d;
  if(n<0)return;
  if(n>=S.questions.length && S.isQuiz){
    stopClock();
    const {g,r,n:total}=tally(S,st);
    $('#quizResultText').textContent=`${g} correct · ${r} incorrect · ${total-g-r} unanswered, out of ${total} MCQs.`;
    $('#quizResult').showModal();
    return;
  }
  if(n>=S.questions.length){const t=tally(S,st);SV.toast(`End of ${S.name}: ${t.g} right, ${t.r} wrong, ${t.n-t.g-t.r} left`);SV.burst(innerWidth/2,innerHeight/3,60);return}
  st.cur=n;st.curId=S.questions[n].id;save();
  const rendering = renderQ();
  if(innerWidth<1000)$('#qcard').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
  await rendering;
}
$('#prevBtn').onclick=()=>go(-1);
$('#nextBtn').onclick=()=>go(1);
function toggleFlag(){
  const id=S.questions[st.cur].id,wasFlagged=st.flags.includes(id);
  st.flags=wasFlagged?st.flags.filter(x=>x!==id):[...st.flags,id];
  save();renderQ();SV.toast(wasFlagged?'Flag removed':'Flagged for review');renderRail();
}

/* ---------- rail: jump, progress, review ---------- */
function renderRail(){
  const n=S.questions.length,t=tally(S,st),done=t.g+t.r,left=n-done;
  const barG=$('#barG'),barR=$('#barR');
  barG.style.width=(t.g/n*100)+'%';
  barR.style.width=(t.r/n*100)+'%';
  $('#barTxt').textContent=`${done} / ${n} answered`;
  $('#trRight b').textContent=t.g;
  $('#trWrong b').textContent=t.r;
  const flags=st.flags.filter(id=>S.indexById.has(id));
  $('#trFlag b').textContent=flags.length;
  $('#trLeft b').textContent=left;
  const jumpInput=$('#jumpInput');
  jumpInput.max=n;
  jumpInput.placeholder=`1–${n}`;
  /* review: wrong answers + flags, nearest first, capped */
  const items=[];
  Object.keys(st.ans).forEach(id=>{
    const i=S.indexById.get(id);if(i===undefined)return;
    const q=S.questions[i],answer=answerFor(st,q);
    if(answer!==undefined&&answer!==q.answer)items.push({i,w:true});
  });
  flags.forEach(id=>{const i=S.indexById.get(id);if(!items.some(x=>x.i===i))items.push({i,w:false})});
  items.sort((a,b)=>a.i-b.i);
  const CAP=48;
  const list=$('#reviewList'),empty=$('#reviewEmpty'),more=$('#reviewMore');
  list.hidden=!items.length;empty.hidden=!!items.length;
  more.hidden=items.length<=CAP;
  if(items.length>0)more.textContent=`+${items.length-CAP} more — narrow it with the jump box`;
  list.innerHTML=items.slice(0,CAP).map(({i,w})=>
    `<button class="qchip ${w?'w':'f'} ${i===st.cur?'cur':''}" data-q="${i}">${i+1}${w?'':' ⚑'}</button>`).join('');
}
$('#jumpForm').addEventListener('submit',e=>{e.preventDefault();jumpTo(parseInt($('#jumpInput').value,10)-1)});
$('#firstUnanswered').onclick=()=>{const i=S.questions.findIndex(q=>answerFor(st,q)===undefined);jumpTo(i<0?0:i)};
$('#firstFlagged').onclick=()=>{
  const flagged=st.flags.map(id=>S.indexById.get(id)).filter(Number.isInteger).sort((a,b)=>a-b);
  if(!flagged.length){SV.toast('No flagged questions yet');return}
  jumpTo(flagged.find(i=>i>st.cur)??flagged[0]);
};
function jumpTo(i){
  if(!Number.isFinite(i))return;
  i=Math.max(0,Math.min(S.questions.length-1,i));
  st.cur=i;st.curId=S.questions[i].id;save();renderQ();renderRail();
  $('#qcard').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
}
$('#reviewList').addEventListener('click',e=>{const c=e.target.closest('[data-q]');if(c)jumpTo(+c.dataset.q)});
function renderScore(){const ok=$('#scOk'),bad=$('#scBad');if(!ok||!bad)return;const t=tally(S,st);ok.textContent='✓ '+t.g;bad.textContent='✗ '+t.r;}

/* ---------- search: in-subject stem + options ---------- */
const qsearch=$('#qsearch'),searchCount=$('#searchCount');
let hits=[],hi=-1;
async function runSearch(){
  const term=qsearch.value.trim().toLowerCase();
  const subject=S;
  hits=[];hi=-1;
  searchCount.hidden=!term;
  if(!term || !subject)return;
  searchCount.textContent='Loading search…';
  try {
    const searchFiles = new Map(await Promise.all([...new Set(subject.questions.map(question=>question.search))]
      .map(async filename=>[filename,await loadSearchIndex(filename)])));
    if(S!==subject || qsearch.value.trim().toLowerCase()!==term)return;
    subject.questions.forEach((q,i)=>{
      if(searchFiles.get(q.search)?.[q.position]?.some(text=>text.toLowerCase().includes(term)))hits.push(i);
    });
    searchCount.textContent=hits.length?`${hits.length} hit${hits.length>1?'s':''} · Enter ↕`:'no hits';
  }catch{
    if(S===subject && qsearch.value.trim().toLowerCase()===term)searchCount.textContent='Search unavailable';
  }
}
function stepSearch(dir){
  if(!hits.length)return;
  hi=(hi+dir+hits.length)%hits.length;
  searchCount.textContent=`${hi+1} / ${hits.length} · Enter ↕`;
  jumpTo(hits[hi]);
}
qsearch.addEventListener('input',runSearch);
qsearch.addEventListener('keydown',e=>{
  if(e.key==='Enter'){e.preventDefault();stepSearch(e.shiftKey?-1:1)}
  else if(e.key==='Escape'){qsearch.value='';runSearch();qsearch.blur()}
});

/* ---------- full breakdown dialog ---------- */
const bdDlg=$('#bdDlg');
function openBd(){
  const q=renderedQuestion;
  if(q?.id!==S.questions[st.cur].id)return;
  const a=answerFor(st,q);
  if(a===undefined){SV.toast('Answer the question first');return}
  $('#bdTitle').textContent=`Question ${st.cur+1} · full breakdown`;
  $('#bdBody').innerHTML=`<p class="stem">${esc(q.q)}</p><div class="verdict ${a===q.answer?'good':'bad'}" style="margin:0 0 18px"><span class="vtxt">Answer ${L[q.answer]}: ${esc(q.options[q.answer])}${a!==q.answer?` · you chose ${L[a]}`:''}</span></div>${breakdown(q)}`;
  $('#bdPrev').disabled=st.cur===0;
  if(!bdDlg.open)bdDlg.showModal();
}
$('#bdPrev').onclick=async()=>{
  const subject=S;
  bdDlg.close();
  await go(-1);
  if(S===subject && answerFor(st,S.questions[st.cur])!==undefined)openBd();
};
$('#bdNext').onclick=()=>{bdDlg.close();go(1)};
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}));
$$('[data-open-keys]').forEach(b=>b.onclick=()=>$('#keysDlg').showModal());

/* ---------- timer ---------- */
let clock=null;
const fmt=s=>[s/3600,s%3600/60,s%60].map(v=>String(Math.floor(v)).padStart(2,'0')).join(':');
const ICON_PLAY='<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const ICON_PAUSE='<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/></svg>';
const ICON_SND_ON='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3l4-3.5v12l-4-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
const ICON_SND_OFF='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3l4-3.5v12l-4-3.5H4z"/><path d="m16 9.5 5 5m0-5-5 5"/></svg>';
function drawClock(){
  const face=$('#clock'),btn=$('#clockBtn'),wrap=$('#timer');
  if(face)face.textContent=fmt(st?st.time:0);
  if(btn){btn.innerHTML=clock?ICON_PAUSE:ICON_PLAY;btn.setAttribute('aria-label',clock?'Pause timer':'Start timer');btn.setAttribute('aria-pressed',String(!!clock))}
  if(wrap)wrap.classList.toggle('on',!!clock);
}
function drawSnd(){const b=$('#clockSnd');if(!b)return;const m=!!(window.SFX&&SFX.muted);b.innerHTML=m?ICON_SND_OFF:ICON_SND_ON;b.setAttribute('aria-pressed',String(m));b.setAttribute('aria-label',m?'Unmute timer sound':'Mute timer sound')}
function startClock(){if(clock||!st)return;clock=setInterval(()=>{if(document.hidden)return;st.time++;if(st.time%10===0)save();if(st.time%300===0&&window.SFX)SFX.tick();drawClock()},1000);drawClock()}
function stopClock(){clearInterval(clock);clock=null;save();if(st)drawClock()}
$('#clockBtn').onclick=()=>{if(clock){stopClock();P.noAuto=true;save();if(window.SFX)SFX.pause()}else{P.noAuto=false;startClock();if(window.SFX)SFX.play()}};
if($('#clockReset'))$('#clockReset').onclick=()=>{if(!st)return;const was=!!clock;stopClock();st.time=0;save();drawClock();if(window.SFX)SFX.reset();if(was&&!P.noAuto)startClock();if(window.SV&&SV.toast)SV.toast('Timer reset')};
if($('#clockSnd'))$('#clockSnd').onclick=()=>{if(window.SFX)SFX.toggle();drawSnd()};
drawSnd();

/* ---------- restart ---------- */
let armed=0;
function restart(){
  if(!S)return;
  if(Date.now()-armed>3000){armed=Date.now();SV.toast(`Restart ${S.name}? Press again within 3 seconds to clear answers, flags and time`);return}
  armed=0;
  stopClock();P.subj[S.id]={ans:{},flags:[],cur:0,curId:S.questions[0].id,time:0};st=P.subj[S.id];streak=0;save();drawClock();SV.toast('Fresh start');renderQ();renderRail();renderScore();
}


/* ---------- keyboard ---------- */
addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
  const k=e.key,open=$('dialog[open]');
  if(k==='?'){e.preventDefault();open&&open.close();$('#keysDlg').showModal();return}
  if(open){if(open===bdDlg){if(k==='ArrowRight')$('#bdNext').click();if(k==='ArrowLeft')$('#bdPrev').click()}return}
  if(!S)return;
  if(k==='/'){e.preventDefault();qsearch.focus();qsearch.select();return}
  if(k===' '){e.preventDefault();go(1);return}
  if(k==='ArrowRight'){go(1);return}
  if(k==='ArrowLeft'){go(-1);return}
  const answered=answerFor(st,S.questions[st.cur])!==undefined;
  if(!answered){
    const n='12345'.indexOf(k)>=0?'12345'.indexOf(k):'abcde'.indexOf(k.toLowerCase());
    if(n>=0&&n<S.questions[st.cur].optionCount){submitAnswer(n);return}
  }
  if(k==='e'||k==='E'){if(answerFor(st,S.questions[st.cur])!==undefined)openBd();return}
  if(k==='f'||k==='F'){toggleFlag();return}
  if(k==='r'||k==='R'){restart();return}
});

/* ---------- init ---------- */
$$('[data-scroll]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.scroll).scrollIntoView({behavior:reduce?'auto':'smooth'}));
$('#bankRetry').onclick=initializeQuestionBank;
async function initializeQuestionBank(){
  bankReady=false;S=null;
  $('#home').hidden=false;$('#practice').hidden=true;$('#quizBuilder').hidden=true;
  $('#bankMeta').classList.remove('error');
  $('#bankRetry').hidden=true;
  $('#bankMeta').textContent='Loading the updated question bank…';
  document.querySelector('main').setAttribute('aria-busy','true');
  try{
    const bank=await loadQuestionBank();
    questionAliases=bank.aliases;
    resolveSavedQuestionIds();
    SUBJECTS=bank.subjects;
    quizSystemNames=bank.systemNames;
    QUESTION_BY_ID=new Map(SUBJECTS.flatMap(subject=>subject.questions).map(question=>[question.id,question]));
    quizSubject.replaceChildren(new Option('All exam groups',''), ...SUBJECTS.map(subject => new Option(subject.name,subject.id)));
    updateQuizFacets();
    bankReady=true;
    document.querySelector('main').setAttribute('aria-busy','false');
    route();
  }catch(error){
    console.error('Question bank failed to load.',error);
    $('#bankMeta').classList.add('error');
    $('#bankMeta').textContent=`The updated question bank could not be loaded. ${error.message}`;
    $('#bankRetry').hidden=false;
    document.querySelector('main').setAttribute('aria-busy','false');
  }
}
document.addEventListener('medcore:synced',()=>{
  try{
    const raw=localStorage.getItem(PROGRESS_KEY);
    if(!raw){
      legacyProgressFound=!!(localStorage.getItem('medcore.qb.v2')||localStorage.getItem('medcore.qb')||localStorage.getItem('medcore_qb'));
      if(bankReady&&!S)showHome();
      return;
    }
    const saved=JSON.parse(raw);
    if(!saved||typeof saved!=='object')return;
    P=Object.assign({fs:1,best:0,subj:{}},saved);
    if(!P.subj||typeof P.subj!=='object'||Array.isArray(P.subj))P.subj={};
    resolveSavedQuestionIds();
    if(S){
      st=stOf(S.id);
      if(!S.isQuiz){
        runSearch();
      }
      if(st.curId&&S.indexById.has(st.curId))st.cur=S.indexById.get(st.curId);
      st.cur=Math.max(0,Math.min(Math.floor(st.cur),S.questions.length-1));
      st.curId=S.questions[st.cur].id;
      renderQ();renderScore();renderRail();drawClock();
    }else if(bankReady){
      if($('#quizBuilder').hidden)showHome();
      else if(location.hash.startsWith('#/s/'))route();
      else renderSavedQuizzes();
    }
  }catch(error){console.warn('Could not adopt synced question-bank progress.',error)}
});
$('#quizBuildAgain').onclick=()=>$('#quizResult').close();
initializeQuestionBank();
