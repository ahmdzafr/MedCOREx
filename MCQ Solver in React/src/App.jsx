import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, BookOpen, Bookmark, Check, ChevronDown, CircleHelp,
  Clock3, Filter, Flag, GraduationCap, ListChecks, LoaderCircle, Pause, Play,
  Sparkles, Stethoscope, X
} from 'lucide-react';

const STORAGE_KEY = 'madmedics.solver.v1';
const ROOT = '/bank/practice/';
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const LAYERS = [
  ['concept', 'Core concept'],
  ['discriminator', 'Key discriminator'],
  ['trap', 'Examiner trap'],
  ['rule', 'The rule'],
  ['others', 'Why the other options are wrong']
];
const GROUP_ACCENTS = ['#246bfe', '#14a88b', '#8b62df', '#f08a32', '#e15c78', '#1a9ba9'];

function readSaved() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return { answers: {}, flags: {}, quizzes: {}, sessions: {}, ...value };
  } catch { return { answers: {}, flags: {}, quizzes: {}, sessions: {} }; }
}

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600), m = Math.floor(seconds % 3600 / 60), s = seconds % 60;
  return [h, m, s].map(n => String(n).padStart(2, '0')).join(':');
}

function shuffleSample(list, count) {
  const copy = [...list];
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(Math.random() * (copy.length - i));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function OptionButton({ option, index, selected, answer, locked, onClick }) {
  let state = '';
  if (locked && index === answer) state = 'is-correct';
  else if (locked && index === selected) state = 'is-wrong';
  else if (selected === index) state = 'is-selected';
  return <button className={`option ${state}`} disabled={locked} onClick={() => onClick(index)}>
    <span className="option-letter">{LETTERS[index]}</span><span>{option}</span>
    {locked && index === answer && <Check size={18} className="option-mark" />}
    {locked && index === selected && index !== answer && <X size={18} className="option-mark" />}
  </button>;
}

export default function App() {
  const [bank, setBank] = useState(null);
  const [bankError, setBankError] = useState('');
  const [saved, setSaved] = useState(readSaved);
  const [mode, setMode] = useState({ type: 'home' });
  const [position, setPosition] = useState(0);
  const [timerOn, setTimerOn] = useState(true);
  const [seconds, setSeconds] = useState(0);
  const [filters, setFilters] = useState({ group: '', discipline: '', system: '', topic: '' });
  const [count, setCount] = useState(25);
  const [showLayers, setShowLayers] = useState(true);
  const [toast, setToast] = useState('');

  const persist = useCallback(updater => {
    setSaved(previous => {
      const next = typeof updater === 'function' ? updater(previous) : updater;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* storage can be unavailable */ }
      return next;
    });
  }, []);

  const loadBank = useCallback(async () => {
    setBankError('');
    try {
      const response = await fetch(`${ROOT}index.json`, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`Question index returned HTTP ${response.status}`);
      const index = await response.json();
      const groups = index.subjects.map((group, groupNumber) => ({
        ...group,
        accent: GROUP_ACCENTS[groupNumber % GROUP_ACCENTS.length],
        questions: group.index.map((row, i) => ({
          id: row[0], revision: row[1], answer: row[2], optionCount: row[3], family: row[4] ?? i,
          discipline: index.disciplines?.[row[5]] || '',
          disciplines: [row[5], ...(row[8] ?? [])].map(code => index.disciplines?.[code]).filter(Boolean), system: index.systems?.[row[6]] || '', topic: index.topics?.[row[7]] || '',
          position: i, chunk: group.chunks[Math.floor(i / index.chunkSize)], duplicateOf: index.duplicates?.[row[0]]
        }))
      }));
      setBank({ groups, index, questionById: new Map(groups.flatMap(group => group.questions.map(q => [q.id, { ...q, groupId: group.id, groupName: group.name }]))) });
    } catch (error) { setBankError(error.message || 'Could not load the question bank.'); }
  }, []);

  useEffect(() => { loadBank(); }, [loadBank]);
  useEffect(() => {
    if (!timerOn || mode.type !== 'practice') return undefined;
    const timer = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(timer);
  }, [timerOn, mode.type, mode.id]);
  useEffect(() => {
    if (mode.type !== 'practice' || !seconds || seconds % 5 !== 0) return;
    persist(previous => {
      const session = previous.sessions[mode.id];
      if (!session) return previous;
      return { ...previous, sessions: { ...previous.sessions, [mode.id]: { ...session, seconds } } };
    });
  }, [seconds, mode.type, mode.id, persist]);
  useEffect(() => { if (!toast) return undefined; const timer = setTimeout(() => setToast(''), 2200); return () => clearTimeout(timer); }, [toast]);

  const currentSession = mode.type === 'practice' ? saved.sessions[mode.id] : null;
  const ids = mode.type === 'practice' ? mode.questionIds : [];
  const currentId = ids[position];
  const currentMeta = bank?.questionById.get(currentId);
  const [question, setQuestion] = useState(null);
  const [questionLoading, setQuestionLoading] = useState(false);
  const questionCache = useMemo(() => new Map(), [bank]);

  useEffect(() => {
    let live = true;
    if (!currentMeta) { setQuestion(null); return undefined; }
    const fetchQuestion = async () => {
      setQuestionLoading(true);
      try {
        let rows = questionCache.get(currentMeta.chunk);
        if (!rows) {
          const response = await fetch(ROOT + currentMeta.chunk);
          if (!response.ok) throw new Error(`Question file returned HTTP ${response.status}`);
          rows = await response.json(); questionCache.set(currentMeta.chunk, rows);
        }
        const row = rows.find(item => item.id === currentId);
        if (!row) throw new Error('Question is missing from its generated file.');
        if (live) { setQuestion({ ...currentMeta, ...row }); setBankError(''); }
      } catch (error) { if (live) { setQuestion(null); setBankError(error.message); } }
      finally { if (live) setQuestionLoading(false); }
    };
    fetchQuestion();
    return () => { live = false; };
  }, [currentId, currentMeta?.chunk, questionCache]);

  const selectedQuestions = useMemo(() => {
    if (!bank) return [];
    return bank.groups
      .filter(group => !filters.group || group.id === filters.group)
      .flatMap(group => group.questions)
      .filter(q => (!filters.discipline || q.disciplines.includes(filters.discipline)) && (!filters.system || q.system === filters.system) && q.topic.toLowerCase().includes(filters.topic.trim().toLowerCase()));
  }, [bank, filters]);

  const quizPool = useMemo(() => {
    const seen = new Set();
    return selectedQuestions.filter(q => {
      if (q.duplicateOf || seen.has(q.family)) return false;
      seen.add(q.family); return true;
    });
  }, [selectedQuestions]);

  const availableDisciplines = useMemo(() => {
    if (!bank) return [];
    return [...new Set(bank.groups.filter(g => !filters.group || g.id === filters.group).flatMap(g => g.questions.flatMap(q => q.disciplines)).filter(Boolean))].sort();
  }, [bank, filters.group]);
  const availableSystems = useMemo(() => {
    const rows = bank?.groups.filter(g => !filters.group || g.id === filters.group).flatMap(g => g.questions).filter(q => !filters.discipline || q.disciplines.includes(filters.discipline)) || [];
    return [...new Set(rows.map(q => q.system).filter(Boolean))].sort();
  }, [bank, filters.group, filters.discipline]);

  const answeredCount = useMemo(() => ids.filter(id => Object.hasOwn(currentSession?.answers || {}, id)).length, [ids, currentSession]);
  const totals = useMemo(() => ids.reduce((result, id) => {
    const q = bank?.questionById.get(id), answer = currentSession?.answers?.[id];
    if (!q || answer === undefined) result.unanswered++;
    else if (answer === q.answer) result.correct++;
    else result.incorrect++;
    return result;
  }, { correct: 0, incorrect: 0, unanswered: 0 }), [ids, currentSession, bank]);

  const startPractice = (group, questionIds = null, name = group.name, quiz = false) => {
    const id = quiz ? `quiz-${crypto.randomUUID()}` : `group-${group.id}`;
    const ordered = questionIds || group.questions.map(q => q.id);
    if (quiz) persist(previous => ({ ...previous, quizzes: { ...previous.quizzes, [id]: { id, name, questionIds: ordered, createdAt: Date.now() } } }));
    persist(previous => ({ ...previous, sessions: { ...previous.sessions, [id]: previous.sessions[id] || { answers: {}, flags: [], current: 0, seconds: 0 } } }));
    setMode({ type: 'practice', id, questionIds: ordered, name, isQuiz: quiz });
    const prior = saved.sessions[id];
    setPosition(prior?.current || 0); setSeconds(prior?.seconds || 0); setTimerOn(true);
  };

  const goHome = () => { setMode({ type: 'home' }); setPosition(0); setTimerOn(false); };
  const createQuiz = () => {
    if (!quizPool.length) return;
    const n = Math.max(1, Math.min(Number(count) || 1, quizPool.length));
    const groupLabel = bank.groups.find(g => g.id === filters.group)?.name;
    const labels = [groupLabel, filters.discipline, bank.index.systemNames?.[filters.system] || filters.system, filters.topic.trim()].filter(Boolean);
    const name = labels.length ? `${labels.join(' · ')} quiz` : 'All subjects quiz';
    const sample = shuffleSample(quizPool, n).map(q => q.id);
    const pseudoGroup = { id: 'custom', name };
    startPractice(pseudoGroup, sample, name, true);
  };

  const submitAnswer = choice => {
    if (!question || currentSession?.answers?.[question.id] !== undefined) return;
    persist(previous => {
      const session = previous.sessions[mode.id] || { answers: {}, flags: [], current: position, seconds: 0 };
      return { ...previous, sessions: { ...previous.sessions, [mode.id]: { ...session, answers: { ...session.answers, [question.id]: choice }, current: position, seconds } } };
    });
  };

  const toggleFlag = () => {
    if (!question) return;
    persist(previous => {
      const session = previous.sessions[mode.id] || { answers: {}, flags: [], current: position, seconds };
      const flags = new Set(session.flags || []);
      flags.has(question.id) ? flags.delete(question.id) : flags.add(question.id);
      return { ...previous, sessions: { ...previous.sessions, [mode.id]: { ...session, flags: [...flags], current: position, seconds } } };
    });
    setToast(currentSession?.flags?.includes(question.id) ? 'Flag removed' : 'Added to review');
  };

  const moveTo = next => {
    const bounded = Math.max(0, Math.min(ids.length - 1, next));
    setPosition(bounded);
    persist(previous => ({ ...previous, sessions: { ...previous.sessions, [mode.id]: { ...previous.sessions[mode.id], current: bounded, seconds } } }));
  };

  const resumeQuiz = quiz => {
    const existing = saved.sessions[quiz.id] || { answers: {}, flags: [], current: 0, seconds: 0 };
    const validIds = quiz.questionIds.filter(id => bank.questionById.has(id));
    setMode({ type: 'practice', id: quiz.id, questionIds: validIds, name: quiz.name, isQuiz: true });
    setPosition(Math.min(existing.current || 0, Math.max(0, validIds.length - 1)));
    setSeconds(existing.seconds || 0); setTimerOn(true);
  };

  const setFilter = (key, value) => setFilters(old => ({ ...old, [key]: value, ...(key === 'group' ? { discipline: '', system: '' } : {}), ...(key === 'discipline' ? { system: '' } : {}) }));

  if (!bank && !bankError) return <div className="loading-screen"><LoaderCircle className="spin" /><span>Loading MadMedics question bank…</span></div>;
  if (!bank && bankError) return <div className="loading-screen load-error"><CircleHelp/><div><b>Couldn’t load the question bank</b><span>{bankError}</span><button className="button primary" onClick={loadBank}>Retry</button></div></div>;

  return <div className="app-shell">
    <header className="topbar">
      <button className="brand" onClick={goHome} aria-label="MadMedics home"><span className="brand-icon"><Stethoscope size={20} /></span><span>MadMedics<span className="brand-dot">.</span></span></button>
      <nav className="top-nav"><button className={mode.type === 'home' ? 'nav-active' : ''} onClick={goHome}><BookOpen size={16} /> Question bank</button><button className={mode.type === 'builder' ? 'nav-active' : ''} onClick={() => setMode({ type: 'builder' })}><ListChecks size={16} /> Quiz builder</button></nav>
      <div className="topbar-right"><span className="local-pill"><span /> Local practice</span><div className="avatar">M</div></div>
    </header>

    {bankError && <div className="error-banner"><CircleHelp size={18} /><span>{bankError}</span><button onClick={loadBank}>Retry</button></div>}

    {mode.type === 'home' && bank && <main className="page home-page">
      <section className="welcome-card"><div className="welcome-copy"><div className="eyebrow"><Sparkles size={15} /> YOUR CLINICAL REASONING WORKSPACE</div><h1>Practice with <em>purpose.</em></h1><p>Build clinical confidence one question at a time. Choose a subject or create a focused quiz from the bank.</p><div className="welcome-actions"><button className="button primary" onClick={() => setMode({ type: 'builder' })}><ListChecks size={17} /> Build a custom quiz <ArrowRight size={16} /></button><span><Check size={15} /> Instant feedback & detailed explanations</span></div></div><div className="welcome-art"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="art-core"><GraduationCap size={42} /></div><span className="art-label label-top">REASON</span><span className="art-label label-bottom">RECALL</span></div></section>
      <section className="metrics-row"><div className="metric"><span className="metric-icon blue"><BookOpen size={19} /></span><div><b>{bank.groups.reduce((sum, group) => sum + group.questions.length, 0).toLocaleString()}</b><small>Complete MCQs</small></div></div><div className="metric"><span className="metric-icon mint"><GraduationCap size={19} /></span><div><b>{Object.values(saved.sessions).reduce((sum, session) => sum + Object.keys(session.answers || {}).length, 0).toLocaleString()}</b><small>Answers saved here</small></div></div><div className="metric"><span className="metric-icon amber"><Bookmark size={19} /></span><div><b>{Object.keys(saved.quizzes).length}</b><small>Saved quizzes</small></div></div></section>
      <section className="section-heading"><div><div className="eyebrow muted-eyebrow">THE QUESTION BANK</div><h2>Choose your subject</h2><p>Start a subject run or build a quiz across the bank.</p></div><button className="text-button" onClick={() => setMode({ type: 'builder' })}>Open quiz builder <ArrowRight size={15} /></button></section>
      <section className="subject-grid">{bank.groups.map((group, i) => {
        const answered = group.questions.filter(q => Object.hasOwn(saved.sessions[`group-${group.id}`]?.answers || {}, q.id)).length;
        return <button key={group.id} className="subject-card" onClick={() => startPractice(group)} style={{ '--group': group.accent }}><div className="subject-card-top"><span className="subject-mark">{group.name.slice(0, 1)}</span><span className="subject-arrow"><ArrowRight size={18} /></span></div><h3>{group.name}</h3><p>{group.questions.length.toLocaleString()} questions available</p><div className="subject-progress"><span><i style={{ width: `${group.questions.length ? answered / group.questions.length * 100 : 0}%` }} /></span><small>{answered ? `${answered} answered` : 'Start practising'}</small></div></button>;
      })}</section>
      <section className="saved-section"><div className="section-heading compact"><div><div className="eyebrow muted-eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2>Saved quizzes</h2></div><span className="saved-count">{Object.keys(saved.quizzes).length} saved</span></div>
        {Object.values(saved.quizzes).length ? <div className="saved-grid">{Object.values(saved.quizzes).sort((a,b) => b.createdAt-a.createdAt).map(quiz => {
          const session = saved.sessions[quiz.id] || { answers: {} };
          const answered = Object.keys(session.answers || {}).length;
          const complete = answered >= quiz.questionIds.length;
          return <article className="saved-card" key={quiz.id}><div className="saved-icon"><ListChecks size={18} /></div><div className="saved-info"><b>{quiz.name}</b><span>{quiz.questionIds.length} questions · {answered}/{quiz.questionIds.length} answered</span></div><button className="button small" onClick={() => resumeQuiz(quiz)}>{complete ? 'Review' : 'Resume'} <ArrowRight size={15} /></button></article>;
        })}</div> : <div className="empty-saved"><span className="empty-icon"><Bookmark size={20} /></span><div><b>No saved quizzes yet</b><p>Create a custom quiz and it’ll stay here so you can resume or review it.</p></div><button className="button secondary small" onClick={() => setMode({ type: 'builder' })}>Create quiz <ArrowRight size={14} /></button></div>}
      </section>
    </main>}

    {mode.type === 'builder' && bank && <main className="page builder-page">
      <button className="back-link" onClick={goHome}><ArrowLeft size={16} /> Back to question bank</button>
      <section className="builder-intro"><div className="eyebrow"><ListChecks size={15} /> PERSONALIZED PRACTICE</div><h1>Build your <em>quiz.</em></h1><p>Choose what to practise. We’ll create a randomized set with no repeated stems.</p></section>
      <div className="builder-layout"><section className="builder-card"><div className="card-heading"><span className="metric-icon blue"><Filter size={19} /></span><div><h2>Quiz filters</h2><p>Every filter is optional.</p></div></div>
        <div className="filter-grid"><label>Exam group<select value={filters.group} onChange={e => setFilter('group', e.target.value)}><option value="">All exam groups</option>{bank.groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}</select></label><label>Discipline<select value={filters.discipline} onChange={e => setFilter('discipline', e.target.value)}><option value="">All disciplines</option>{availableDisciplines.map(d => <option key={d}>{d}</option>)}</select></label><label>System<select value={filters.system} onChange={e => setFilter('system', e.target.value)}><option value="">All systems</option>{availableSystems.map(s => <option key={s} value={s}>{bank.index.systemNames?.[s] || s}</option>)}</select></label><label>Topic<input type="search" value={filters.topic} onChange={e => setFilter('topic', e.target.value)} placeholder="e.g. Crohn" /></label><label>Number of questions<input type="number" min="1" max={Math.max(1,quizPool.length)} value={count} onChange={e => setCount(e.target.value)} /></label></div>
        <div className="pool-note"><span className="pool-dot" /> <b>{quizPool.length.toLocaleString()}</b> unique questions match your filters</div>
        <button className="button primary full" disabled={!quizPool.length || Number(count) < 1} onClick={createQuiz}><Sparkles size={17} /> Start randomized quiz <ArrowRight size={16} /></button>
      </section><aside className="builder-aside"><div className="aside-badge"><Sparkles size={19} /></div><h3>Built for active recall</h3><p>Each answer is checked instantly. Then unpack the concept, discriminator, trap, rule, and distractors behind it.</p><div className="aside-points"><span><Check size={15} /> No duplicate stems</span><span><Check size={15} /> Answers save automatically</span><span><Check size={15} /> Resume or review later</span></div></aside></div>
      <section className="saved-section builder-saved"><div className="section-heading compact"><div><div className="eyebrow muted-eyebrow">YOUR PRACTICE HISTORY</div><h2>Saved quizzes</h2></div></div>{Object.values(saved.quizzes).length ? <div className="saved-grid">{Object.values(saved.quizzes).sort((a,b)=>b.createdAt-a.createdAt).map(quiz => { const session=saved.sessions[quiz.id]||{answers:{}}; const answered=Object.keys(session.answers||{}).length; return <article className="saved-card" key={quiz.id}><div className="saved-icon"><ListChecks size={18}/></div><div className="saved-info"><b>{quiz.name}</b><span>{quiz.questionIds.length} questions · {answered}/{quiz.questionIds.length} answered</span></div><button className="button small" onClick={()=>resumeQuiz(quiz)}>{answered===quiz.questionIds.length?'Review':'Resume'} <ArrowRight size={15}/></button></article>;})}</div>:<p className="muted-copy">Your quizzes will appear here after you create one.</p>}</section>
    </main>}

    {mode.type === 'practice' && bank && <main className="practice-page">
      <div className="practice-top"><button className="back-link" onClick={goHome}><ArrowLeft size={16} /> {mode.isQuiz ? 'Back to quiz list' : 'All subjects'}</button><div className="practice-title"><div><div className="eyebrow muted-eyebrow">{mode.isQuiz ? 'CUSTOM QUIZ' : 'SUBJECT PRACTICE'}</div><h1>{mode.name}</h1></div><div className="practice-tools"><div className="timer-pill"><Clock3 size={16}/><span>{formatTime(seconds)}</span><button aria-label={timerOn?'Pause timer':'Resume timer'} onClick={()=>setTimerOn(v=>!v)}>{timerOn?<Pause size={14}/>:<Play size={14}/>}</button></div><button className={`icon-button ${currentSession?.flags?.includes(question?.id)?'flagged':''}`} onClick={toggleFlag} disabled={!question} title="Flag for review"><Flag size={17}/></button></div></div>
        <div className="progress-line"><span><i style={{width:`${ids.length ? (position+1)/ids.length*100 : 0}%`}}/></span><small>Question {position+1} of {ids.length}</small></div>
      </div>
      <div className="practice-layout"><section className="question-column"><div className="question-card"><div className="question-meta"><span className="q-number">QUESTION {String(position+1).padStart(2,'0')}</span><span>{currentMeta?.discipline || currentMeta?.groupName}</span>{currentMeta?.system&&<span className="tag">{currentMeta.system}</span>}</div>
        {questionLoading ? <div className="question-loading"><LoaderCircle className="spin"/> Loading question…</div> : question ? <><h2>{question.q}</h2><div className="options-list">{question.options.map((option,i)=><OptionButton key={i} option={option} index={i} selected={currentSession?.answers?.[question.id]} answer={question.answer} locked={currentSession?.answers?.[question.id]!==undefined} onClick={submitAnswer}/>)}</div>
          {currentSession?.answers?.[question.id]!==undefined&&<div className={`answer-feedback ${currentSession.answers[question.id]===question.answer?'feedback-correct':'feedback-wrong'}`}><span className="feedback-icon">{currentSession.answers[question.id]===question.answer?<Check size={19}/>:<X size={19}/>}</span><div><b>{currentSession.answers[question.id]===question.answer?'Correct. Nice work.':'Not quite—keep the distinction in mind.'}</b><p>Correct answer: {LETTERS[question.answer]}. {question.options[question.answer]}</p></div></div>}
          {currentSession?.answers?.[question.id]!==undefined&&<div className="explanations"><button className="explanation-toggle" onClick={()=>setShowLayers(v=>!v)}><span><Sparkles size={17}/> Work through the reasoning</span><ChevronDown size={17} className={showLayers?'chevron-open':''}/></button>{showLayers&&<div className="layer-list">{LAYERS.map(([key,label],index)=>{const value=question.layers?.[key]; if(!value || (key==='others' && !Object.keys(value).length))return null;return <article className={`reason-layer layer-${index}`} key={key}><div className="layer-index">{String(index+1).padStart(2,'0')}</div><div className="layer-body"><h3>{label}</h3>{key==='others'?<div className="distractor-list">{Object.entries(value).map(([letter,text])=><p key={letter}><b>{letter}</b><span>{text}</span></p>)}</div>:<p>{value}</p>}</div></article>;})}</div>}</div>}
        </>:<div className="question-loading">Question could not be loaded.</div>}
      </div>
      <div className="question-controls"><button className="button secondary" disabled={position===0} onClick={()=>moveTo(position-1)}><ArrowLeft size={16}/> Previous</button><span>{answeredCount} answered</span><button className="button primary" disabled={position===ids.length-1} onClick={()=>moveTo(position+1)}>Next question <ArrowRight size={16}/></button></div>
      {mode.isQuiz&&position===ids.length-1&&answeredCount===ids.length&&<div className="finish-card"><div><b>Quiz complete</b><p>{totals.correct} correct · {totals.incorrect} incorrect</p></div><button className="button primary" onClick={()=>{setMode({type:'builder'});setToast(`Finished: ${totals.correct} correct, ${totals.incorrect} incorrect.`)}}>Finish quiz <Check size={16}/></button></div>}
      </section><aside className="question-sidebar"><div className="sidebar-card score-card"><div className="sidebar-heading"><h3>Session score</h3><span className="live-dot">LIVE</span></div><div className="score-numbers"><div><b className="score-good">{totals.correct}</b><small>Correct</small></div><div><b className="score-bad">{totals.incorrect}</b><small>Incorrect</small></div><div><b>{totals.unanswered}</b><small>Unanswered</small></div></div><div className="score-track"><i style={{width:`${ids.length?totals.correct/ids.length*100:0}%`}}/><i style={{width:`${ids.length?totals.incorrect/ids.length*100:0}%`}}/></div></div>
        <div className="sidebar-card question-map"><div className="sidebar-heading"><h3>Question map</h3><span>{ids.length}</span></div><div className="map-grid">{ids.map((id,i)=>{const answer=currentSession?.answers?.[id], meta=bank.questionById.get(id), correct=answer!==undefined&&answer===meta?.answer, wrong=answer!==undefined&&!correct; return <button key={id} onClick={()=>moveTo(i)} className={`${i===position?'map-current':''} ${correct?'map-correct':''} ${wrong?'map-wrong':''} ${currentSession?.flags?.includes(id)?'map-flagged':''}`} aria-label={`Question ${i+1}${correct?', correct':wrong?', incorrect':', unanswered'}`}>{i+1}</button>})}</div><div className="map-legend"><span><i className="legend-correct"/>Correct</span><span><i className="legend-wrong"/>Incorrect</span><span><i/>Unanswered</span></div></div>
        <div className="sidebar-card review-card"><div className="sidebar-heading"><h3>Review list</h3><span>{ids.filter(id=>currentSession?.flags?.includes(id)||(currentSession?.answers?.[id]!==undefined&&currentSession.answers[id]!==bank.questionById.get(id)?.answer)).length}</span></div>{ids.some(id=>currentSession?.flags?.includes(id)||(currentSession?.answers?.[id]!==undefined&&currentSession.answers[id]!==bank.questionById.get(id)?.answer))?<div className="review-links">{ids.map((id,i)=>{const wrong=currentSession?.answers?.[id]!==undefined&&currentSession.answers[id]!==bank.questionById.get(id)?.answer; const flagged=currentSession?.flags?.includes(id); return wrong||flagged?<button key={id} onClick={()=>moveTo(i)}><span className={wrong?'review-wrong':'review-flag'}>{wrong?'!':'⚑'}</span> Question {i+1}<ArrowRight size={14}/></button>:null;})}</div>:<p className="sidebar-empty">Flag a question or answer one incorrectly to add it here.</p>}</div>
      </aside></div>
    </main>}

    <footer className="footer"><span>MadMedics <i>·</i> Practice built around clinical reasoning</span><span>Progress saved on this device</span></footer>
    {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
  </div>;
}
