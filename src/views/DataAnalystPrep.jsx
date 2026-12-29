import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, Eye, RotateCcw } from 'lucide-react';
import { analystPractice } from '../data/analystPractice';
import { getPracticeTables, makeSchema } from '../data/analystExercises';
import { getNote, saveNote, setAnalystQuestionStatus } from '../services/storage';
import { executeSqlQuery, getSqlPracticeOutput } from '../services/sqlRunner';
import { cancelPythonRuns, runPythonCode } from '../services/pyodideRunner';

const types = ['Theory', 'Practical', 'Scenarios'];
const topics = ['All topics', ...new Set(analystPractice.map((question) => question.topic))];
const sharedTables = ['Customers', 'Orders', 'OrderItems', 'Products', 'Targets'];
const button = 'rounded-lg border px-3 py-2 text-sm font-medium transition-colors';
const secondary = button + ' border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-600';
const primary = button + ' border-cyan-500/40 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25';
const field = 'w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none';

export function DataAnalystPrep({ userData, sqlQuestions, onBack, onSelectProblem, onUserDataUpdate }) {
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

  const selectQuestion = (id) => {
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
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <label className="space-y-1 text-xs text-slate-400">Search questions
          <input className={field} value={search} onChange={(e) => { setSearch(e.target.value); setSelectedId(null); }} placeholder="Search by question or topic" />
        </label>
        <label className="space-y-1 text-xs text-slate-400">Topic
          <select className={field} value={topic} onChange={(e) => { setTopic(e.target.value); setSelectedId(null); }}>
            {topics.map((item) => <option key={item}>{item}</option>)}
          </select>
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
                  {userData.analystStatus?.[question.id] === 'known' && <Check className="ml-1 inline h-3.5 w-3.5 text-emerald-400" />}
                  {userData.analystStatus?.[question.id] === 'review' && <RotateCcw className="ml-1 inline h-3.5 w-3.5 text-amber-400" />}
                </button>
              ))}
            </div>
          </aside>
          <div ref={detailRef} className="min-w-0 scroll-mt-4 space-y-4">
            <QuestionWorkspace key={selected.id} question={selected} series={series} />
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
      ) : <p className="rounded-xl border border-slate-800 p-6 text-sm text-slate-400">No matching questions. Change the topic or search.</p>}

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

function QuestionWorkspace({ question, series }) {
  const [answer, setAnswer] = useState(() => getNote('analyst-answer-' + question.id));
  const [revealed, setRevealed] = useState(false);
  const [warning, setWarning] = useState('');
  const save = (key, value) => {
    setWarning(saveNote(key, value) ? '' : 'Your changes could not be saved in this browser.');
  };
  const exercise = question.exercise;
  return (
    <article className="glass-card space-y-5 rounded-2xl border border-slate-800 p-4 sm:p-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">{question.type} · {question.topic}</p>
        <h2 className="mt-2 text-xl font-semibold leading-snug text-white sm:text-2xl">{question.prompt}</h2>
      </div>
      {series.length > 1 && <details className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
        <summary className="cursor-pointer text-sm text-cyan-300">Related interview rounds</summary>
        <ol className="mt-2 space-y-2 text-sm text-slate-400">
          {series.map((round) => <li key={round.id} className={round.id === question.id ? 'text-cyan-200' : ''}>{round.prompt}</li>)}
        </ol>
      </details>}
      {question.type === 'Practical' && <PracticalWorkspace question={question} onSave={save} />}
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
        {(exercise?.query || exercise?.solution || question.reference) && <pre className="overflow-x-auto rounded-lg bg-slate-950 p-3 text-xs leading-relaxed text-slate-200"><code>{exercise?.query || exercise?.solution || question.reference}</code></pre>}
      </div>}
    </article>
  );
}

function PracticeTable({ title, columns, rows, limit = 20 }) {
  return <div className="min-w-0 space-y-2">
    <h4 className="text-xs font-semibold text-slate-300">{title}</h4>
    <div className="overflow-x-auto rounded-lg border border-slate-800">
      <table className="w-full text-left text-xs text-slate-300">
        <thead className="bg-slate-800 text-slate-200"><tr>{columns.map((column, i) => <th key={i} className="whitespace-nowrap px-3 py-2">{column}</th>)}</tr></thead>
        <tbody>{rows.slice(0, limit).map((row, i) => <tr key={i} className="border-t border-slate-800">
          {row.map((value, j) => <td key={j} className="whitespace-nowrap px-3 py-1.5 font-mono">{value == null ? 'NULL' : String(value)}</td>)}
        </tr>)}</tbody>
      </table>
      {!rows.length && <p className="p-3 text-xs text-slate-400">No rows</p>}
    </div>
    {rows.length > limit && <p className="text-xs text-slate-500">Showing {limit} of {rows.length} rows.</p>}
  </div>;
}

function PracticalWorkspace({ question, onSave }) {
  const exercise = question.exercise;
  const isSql = exercise?.language === 'sql' || (!exercise && question.topic === 'SQL');
  const isPython = exercise?.language === 'python' || (!exercise && question.topic.startsWith('Python'));
  const runnable = isSql || isPython;
  const names = exercise?.tables || sharedTables;
  const sampleTables = getPracticeTables(names);
  const scratchData = Object.fromEntries(sampleTables.map(({ name, columns, rows }) => [
    name, rows.map((row) => Object.fromEntries(columns.map((column, i) => [column, row[i]]))),
  ]));
  const starter = exercise?.starter || (isSql ? '-- Write your query here\n' :
    '# Sample data is available in the tables dictionary.\nprint(tables["Orders"][:3])\n');
  const pythonSignature = exercise?.contract?.match(/Define (solve\([^)]*\))/)?.[1];
  const initialCode = pythonSignature ? 'def ' + pythonSignature + ':\n    # Write your solution here\n    pass\n' : starter;
  const [code, setCode] = useState(() => getNote('analyst-code-' + question.id) || initialCode);
  const [result, setResult] = useState(null);
  const [example, setExample] = useState(null);
  const [running, setRunning] = useState(false);
  const runningRef = useRef(false);
  const [exampleError, setExampleError] = useState('');

  useEffect(() => {
    if (exercise?.language !== 'sql') return undefined;
    let cancelled = false;
    getSqlPracticeOutput(exercise.schemaSql, exercise.query).then((output) => {
      if (!cancelled) setExample(output);
    }).catch((error) => { if (!cancelled) setExampleError(error.message); });
    return () => { cancelled = true; };
  }, [exercise]);

  useEffect(() => () => {
    if (isPython && runningRef.current) cancelPythonRuns();
  }, [isPython]);

  const run = async () => {
    if (runningRef.current) return;
    runningRef.current = true;
    setRunning(true);
    setResult(null);
    try {
      const pythonCode = exercise ? code :
        'import json\ntables = json.loads(' + JSON.stringify(JSON.stringify(scratchData)) + ')\n' + code;
      const packages = question.id === 'additional-interview-rounds-python-libraries-depth-14' ? ['scipy'] :
        question.id === 'python-libraries-for-analysis-practical-coding-10' ? ['pandas', 'numpy', 'matplotlib'] :
        question.topic.startsWith('Python libraries') ? ['pandas', 'numpy'] : [];
      const response = isSql
        ? await executeSqlQuery(code, exercise?.schemaSql || makeSchema(sharedTables), exercise?.query || '', '', exercise?.testCases || [], !exercise)
        : await runPythonCode(pythonCode, exercise?.testCases || [], 'solve', exercise?.packages || packages);
      setResult(response);
    } catch (error) {
      setResult({ error: error.message || String(error) });
    } finally {
      runningRef.current = false;
      setRunning(false);
    }
  };
  const updateCode = (value) => {
    setCode(value);
    onSave('analyst-code-' + question.id, value);
  };
  return <section className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/50 p-3 sm:p-4">
    {exercise?.detail && <p className="text-sm text-slate-300">{exercise.detail}</p>}
    {exercise?.columns && <p className="text-sm text-slate-400">Return columns <span className="font-mono text-cyan-200">{exercise.columns}</span></p>}
    {exercise?.contract && <p className="text-sm leading-relaxed text-slate-300">{exercise.contract}</p>}
    {isPython && !exercise && <p className="text-xs text-slate-400">The tables dictionary contains lists of records from the sample tables. Charts and external files can be checked in your own analysis application.</p>}
    {(isSql || !exercise) && <details open={isSql && !!exercise} className="space-y-3">
      <summary className="cursor-pointer text-sm font-semibold text-cyan-300">Input tables</summary>
      <div className="mt-3 space-y-4">{sampleTables.map((table) => <PracticeTable key={table.name} title={table.name} columns={table.columns} rows={table.rows} />)}</div>
    </details>}
    {exercise?.language === 'python' && <div className="space-y-2">
      <h4 className="text-xs font-semibold text-slate-300">Example input</h4>
      <pre className="overflow-x-auto rounded-lg bg-slate-950 p-3 text-xs text-slate-200">{JSON.stringify(exercise.testCases[0].input, null, 2)}</pre>
      <h4 className="text-xs font-semibold text-slate-300">Example output</h4>
      <pre className="overflow-x-auto rounded-lg bg-slate-950 p-3 text-xs text-slate-200">{JSON.stringify(exercise.testCases[0].expected, null, 2)}</pre>
    </div>}
    {example && <PracticeTable title="Example output" columns={example.columns} rows={example.rows} limit={12} />}
    {exampleError && <p role="alert" className="text-sm text-amber-300">Example output could not be loaded. {exampleError}</p>}
    {runnable ? <>
      <label className="block space-y-2 text-sm text-slate-300">
        <span>{isSql ? 'SQL editor' : 'Python editor'}</span>
        <textarea spellCheck={false} value={code} onChange={(e) => updateCode(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); }
            if (e.key === 'Tab') {
              e.preventDefault();
              const { selectionStart, selectionEnd } = e.currentTarget;
              const target = e.currentTarget;
              updateCode(code.slice(0, selectionStart) + '    ' + code.slice(selectionEnd));
              requestAnimationFrame(() => { target.selectionStart = target.selectionEnd = selectionStart + 4; });
            }
          }}
          className={field + ' min-h-56 resize-y font-mono leading-relaxed'} />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={run} disabled={running} className={primary + ' disabled:opacity-50'}>{running ? 'Running…' : 'Run code'}</button>
        <span className="text-xs text-slate-400">{exercise ? '3 tests · 2 hidden' : 'Free practice · console output'}</span>
      </div>
      {isPython && <p className="text-xs text-slate-400">Python loads on first use and needs an internet connection. The console displays text output.</p>}
      {result && <div aria-live="polite" className="space-y-2 rounded-lg border border-slate-700 p-3">
        <h4 className="text-sm font-semibold text-slate-200">Run result</h4>
        {result.error && <pre className="whitespace-pre-wrap break-words text-xs text-rose-300">{result.error}</pre>}
        {result.feedback && <p className="text-sm text-slate-300">{result.feedback}</p>}
        {result.results?.length > 0 && <p className="text-sm text-slate-300">{result.results.filter((r) => r.passed).length} / {result.results.length} tests passed</p>}
        {result.results?.filter((r) => !r.hidden && r.testIndex === 1).map((test) =>
          <div key={test.testIndex} className="text-xs text-slate-400">
            Example test · {test.passed ? 'Passed' : 'Failed'}
            {test.error && <p className="text-rose-300">{test.error}</p>}
            {test.actual !== undefined && <pre className="mt-1 overflow-x-auto">Actual: {JSON.stringify(test.actual, null, 2)}</pre>}
          </div>
        )}
        {result.stdout && <pre className="whitespace-pre-wrap break-words text-xs text-slate-300">{result.stdout}</pre>}
        {result.userResult && <PracticeTable title="Query output" columns={result.userResult.columns} rows={result.userResult.values} />}
        {result.success && !result.error && !result.userResult && !result.stdout && !result.results?.length && <p className="text-xs text-slate-400">Completed with no text output.</p>}
      </div>}
    </> : <p className="text-sm leading-relaxed text-slate-400">Use the sample data in {question.topic} to build and check your work. Record your formula, steps or findings below, then compare with the answer guide.</p>}
  </section>;
}
