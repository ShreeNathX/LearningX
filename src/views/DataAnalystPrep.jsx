import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Eye, RotateCcw } from 'lucide-react';
import { analystPractice } from '../data/analystPractice';
import { getNote, saveNote, setAnalystQuestionStatus } from '../services/storage';

const types = ['Theory', 'Practical', 'Scenarios'];
const topics = ['All topics', ...new Set(analystPractice.map((question) => question.topic))];
const topicLabels = {
  'Python fundamentals': 'Python Core',
  'Python libraries for analysis': 'Python Libraries',
  'Analytics, statistics and communication': 'Analytics & Statistics',
};
const button = 'rounded-lg border px-3 py-2 text-sm font-medium transition-colors';
const secondary = button + ' border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-600';
const primary = button + ' border-cyan-500/40 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25';
const field = 'w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none';

export function DataAnalystPrep({ userData, sqlQuestions, mainQuestions, onBack, onSelectProblem, onUserDataUpdate }) {
  const [type, setType] = useState('Theory');
  const [topic, setTopic] = useState('All topics');
  const [search, setSearch] = useState('');
  const [reviewOnly, setReviewOnly] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [warning, setWarning] = useState('');
  const detailRef = useRef(null);
  const filtered = useMemo(() => analystPractice.filter((question) =>
    question.type === type && (topic === 'All topics' || question.topic === topic) &&
    (!reviewOnly || userData.analystStatus?.[question.id] === 'review') &&
    (question.prompt + ' ' + question.topic).toLowerCase().includes(search.trim().toLowerCase())
  ), [type, topic, search, reviewOnly, userData.analystStatus]);
  const selected = filtered.find((question) => question.id === selectedId) || filtered[0];
  const index = selected ? filtered.indexOf(selected) : -1;
  const series = selected?.series ? analystPractice.filter((question) => question.series === selected.series) : [];
  const hasWrittenMatches = analystPractice.some((question) => question.writtenExercise &&
    (topic === 'All topics' || question.topic === topic) &&
    (question.prompt + ' ' + question.topic).toLowerCase().includes(search.trim().toLowerCase()) &&
    (!reviewOnly || userData.analystStatus?.[question.id] === 'review'));

  const selectQuestion = (id) => {
    const question = analystPractice.find((item) => item.id === id);
    if (question?.compilerId) {
      const target = mainQuestions.find((item) => item.id === question.compilerId);
      if (!target) {
        setWarning('This compiler question could not be found.');
        return;
      }
      setWarning('');
      onSelectProblem(target);
      return;
    }
    setSelectedId(id);
    if (window.innerWidth < 768) detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const changeStatus = (status) => {
    if (!selected) return;
    if (!setAnalystQuestionStatus(selected.id, status)) {
      setWarning('Progress could not be saved in this browser.');
      return;
    }
    setWarning('');
    onUserDataUpdate();
  };

  return (
    <section className="mx-auto w-full max-w-7xl space-y-5 px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
      <button type="button" onClick={onBack} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-300">
        <ArrowLeft className="h-4 w-4" /> Back to coding practice
      </button>
      <header className="glass-card rounded-2xl border border-slate-800 p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3 text-cyan-300"><BookOpen className="h-5 w-5" /></div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Interview practice</p>
            <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">Data Analyst Interview Prep</h1>
            <p className="mt-2 text-sm text-slate-400">Practice theory, hands-on tasks and business scenarios. Your written answers and code are saved in this browser.</p>
          </div>
        </div>
      </header>

      <div className="flex flex-wrap gap-2" aria-label="Practice type">
        {types.map((item) => (
          <button key={item} type="button" aria-pressed={type === item} onClick={() => { setType(item); setSelectedId(null); }}
            className={type === item ? primary : secondary}>
            {item} <span className="ml-1 text-xs opacity-75">{analystPractice.filter((q) => q.type === item).length}</span>
          </button>
        ))}
      </div>
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2" aria-label="Interview topics">
          {topics.map((item) => <button key={item} type="button" aria-pressed={topic === item}
            onClick={() => { setTopic(item); setSelectedId(null); }}
            className={topic === item ? primary : secondary}>
            {topicLabels[item] || item}
          </button>)}
        </div>
        <label className="block space-y-1 text-xs text-slate-400">Search questions
          <input className={field} value={search} onChange={(e) => { setSearch(e.target.value); setSelectedId(null); }} placeholder="Search by question or topic" />
        </label>
      </div>
      <label className="inline-flex items-center gap-2 text-sm text-slate-300">
        <input type="checkbox" checked={reviewOnly} onChange={(e) => { setReviewOnly(e.target.checked); setSelectedId(null); }} />
        Show review questions only
      </label>
      {warning && <p role="alert" className="text-sm text-amber-300">{warning}</p>}
      {selected ? (
        <div className="grid items-start gap-4 md:grid-cols-[minmax(220px,0.8fr)_minmax(0,2fr)]">
          <aside className="glass-card min-w-0 rounded-2xl border border-slate-800 p-3">
            <p className="px-2 pb-3 text-xs text-slate-400">{filtered.length} questions</p>
            <div className="max-h-80 space-y-1 overflow-y-auto md:max-h-[70vh]">
              {filtered.map((question, position) => (
                <button key={question.id} type="button" aria-current={selected.id === question.id ? 'true' : undefined}
                  onClick={() => selectQuestion(question.id)}
                  className={'w-full rounded-lg border px-3 py-2 text-left text-sm ' + (selected.id === question.id
                    ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-200' : 'border-transparent text-slate-300 hover:bg-slate-800')}>
                  <span className="mr-2 text-xs text-slate-500">{position + 1}.</span>{question.prompt}
                  {question.compilerId && <span className="mt-1 block text-xs text-cyan-400">Open compiler →</span>}
                  {question.compilerId && userData.solved?.[question.compilerId] &&
                    <span className="mt-1 block text-xs text-emerald-400">Solved in compiler</span>}
                  {question.writtenExercise && <span className="mt-1 block text-xs text-slate-500">Written exercise</span>}
                  {userData.analystStatus?.[question.id] === 'known' && <Check className="ml-1 inline h-3.5 w-3.5 text-emerald-400" />}
                  {userData.analystStatus?.[question.id] === 'review' && <RotateCcw className="ml-1 inline h-3.5 w-3.5 text-amber-400" />}
                </button>
              ))}
            </div>
          </aside>
          <div ref={detailRef} className="min-w-0 scroll-mt-4 space-y-4">
            <QuestionWorkspace key={selected.id} question={selected} series={series}
              compilerSolved={!!userData.solved?.[selected.compilerId]}
              onOpenCompiler={() => selectQuestion(selected.id)} />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button type="button" disabled={index <= 0} onClick={() => selectQuestion(filtered[index - 1].id)} className={secondary + ' disabled:opacity-40'}>
                <ArrowLeft className="mr-1 inline h-4 w-4" /> Previous
              </button>
              <span className="text-xs text-slate-400">{index + 1} / {filtered.length}</span>
              <button type="button" disabled={index >= filtered.length - 1} onClick={() => selectQuestion(filtered[index + 1].id)} className={secondary + ' disabled:opacity-40'}>
                Next <ArrowRight className="ml-1 inline h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => changeStatus('review')} className={secondary}><RotateCcw className="mr-1 inline h-4 w-4" /> Review again</button>
              <button type="button" onClick={() => changeStatus('known')} className={primary}><Check className="mr-1 inline h-4 w-4" /> Know this</button>
              {userData.analystStatus?.[selected.id] && <button type="button" onClick={() => changeStatus(null)} className={secondary}>Clear status</button>}
            </div>
          </div>
        </div>
      ) : <div className="space-y-3 rounded-xl border border-slate-800 p-6 text-sm text-slate-400">
        <p>No matching questions. Change the topic or search.</p>
        {type === 'Practical' && hasWrittenMatches && <button type="button" className={primary}
          onClick={() => { setType('Theory'); setSelectedId(null); }}>View written exercises in Theory</button>}
      </div>}

      <details className="glass-card rounded-xl border border-slate-800 p-4">
        <summary className="cursor-pointer text-sm font-semibold text-slate-200">Existing SQL challenge library ({sqlQuestions.length})</summary>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {sqlQuestions.map((question) => <button key={question.id} type="button" onClick={() => onSelectProblem(question)} className={secondary + ' text-left'}>
            {question.title} <span className="text-xs text-slate-500">· {question.difficulty}</span>
          </button>)}
        </div>
      </details>
    </section>
  );
}

function QuestionWorkspace({ question, series, compilerSolved, onOpenCompiler }) {
  const [answer, setAnswer] = useState(() => getNote('analyst-answer-' + question.id));
  const [revealed, setRevealed] = useState(false);
  const [warning, setWarning] = useState('');
  const save = (key, value) => {
    setWarning(saveNote(key, value) ? '' : 'Your changes could not be saved in this browser.');
  };
  return (
    <article className="glass-card space-y-5 rounded-2xl border border-slate-800 p-4 sm:p-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">{question.type} · {topicLabels[question.topic] || question.topic}</p>
        <h2 className="mt-2 text-xl font-semibold leading-snug text-white sm:text-2xl">{question.prompt}</h2>
      </div>
      {series.length > 1 && <details className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
        <summary className="cursor-pointer text-sm text-cyan-300">Related interview rounds</summary>
        <ol className="mt-2 space-y-2 text-sm text-slate-400">
          {series.map((round) => <li key={round.id} className={round.id === question.id ? 'text-cyan-200' : ''}>{round.prompt}</li>)}
        </ol>
      </details>}
      {question.compilerId ? (
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={onOpenCompiler} className={primary}>Open in main compiler <ArrowRight className="ml-1 inline h-4 w-4" /></button>
          {compilerSolved && <span className="text-sm text-emerald-400">Solved in compiler</span>}
        </div>
      ) : <>
      {question.writtenExercise && <p className="text-sm text-slate-400">Written exercise · Record your approach, then compare it with the guide.</p>}
      <label className="block space-y-2 text-sm text-slate-300">
        <span>{question.type === 'Scenarios' ? 'Your approach and recommendation' : question.type === 'Practical' ? 'Your notes or working steps' : 'Write your answer'}</span>
        <textarea className={field + ' min-h-32 resize-y'} value={answer} onChange={(e) => {
          setAnswer(e.target.value); save('analyst-answer-' + question.id, e.target.value);
        }} placeholder={question.type === 'Scenarios' ? 'State assumptions, checks and your recommendation…' : 'Write your response here…'} />
      </label>
      {warning && <p role="alert" className="text-sm text-amber-300">{warning}</p>}
      <button type="button" aria-expanded={revealed} onClick={() => setRevealed(!revealed)} className={primary}>
        <Eye className="mr-1 inline h-4 w-4" /> {revealed ? 'Hide answer' : 'See actual answer'}
      </button>
      {revealed && <div className="space-y-3 rounded-xl border border-emerald-500/25 bg-emerald-950/20 p-4">
        <h3 className="text-sm font-semibold text-emerald-300">Answer guide</h3>
        <p className="text-sm leading-relaxed text-slate-200">{question.answer}</p>
        {question.followUp && <p className="text-sm text-slate-300"><strong>Follow-up:</strong> {question.followUp}</p>}
        {question.reference && <pre className="overflow-x-auto rounded-lg bg-slate-950 p-3 text-xs leading-relaxed text-slate-200"><code>{question.reference}</code></pre>}
      </div>}
      </>}
    </article>
  );
}
