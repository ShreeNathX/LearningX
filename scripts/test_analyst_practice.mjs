import fs from 'node:fs';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import initSqlJs from 'sql.js';
import { parseAnalystBank } from '../src/data/analystBankParser.js';
import { sqlExercises, pythonExercises } from '../src/data/analystExercises.js';
import { referenceExamples } from '../src/data/analystReferenceExamples.js';
import { compilerLinks, compilerSql, compilerPython, compilerSchema, compilerTableExamples } from '../src/data/analystCompilerData.js';
import { allQuestions } from '../src/data/allQuestions.js';
import { getInterviewQuestionIds } from '../src/data/interviewPractice.js';
import { saveCode, getSavedCode, calculateStreak } from '../src/services/storage.js';

const bankText = fs.readFileSync('docs/data-analyst-interview-bank.md', 'utf8');
const answerText = fs.readFileSync('src/data/analystAnswerBank.txt', 'utf8');
const bank = parseAnalystBank(bankText, answerText);
// Reordering questions or answers must preserve their IDs and associations.
const lines = bankText.split(/\r?\n/);
const first = lines.findIndex((line) => line.startsWith('- ['));
const second = lines.findIndex((line, index) => index > first && line.startsWith('- ['));
[lines[first], lines[second]] = [lines[second], lines[first]];
const reordered = parseAnalystBank(lines.join('\n'),
  answerText.split(/\r?\n/).filter((line) => !line.startsWith('@@ ')).reverse().join('\n'));
const byId = new Map(bank.map((question) => [question.id, question]));
for (const question of reordered) assert.deepEqual(question, byId.get(question.id));
const answerLine = answerText.split(/\r?\n/).find((line) => line.includes(' | '));
assert.throws(() => parseAnalystBank(bankText, answerText + '\n' + answerLine), /duplicate/);
assert.throws(() => parseAnalystBank(bankText, answerText.replace(answerLine, '')), /Missing/);
const storage = new Map();
globalThis.localStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
};
assert.equal(getSavedCode('test', 'python'), null);
assert.equal(saveCode('test', 'python', ''), true);
assert.equal(getSavedCode('test', 'python'), '');
const dateKey = (offset) => {
  const date = new Date();
  date.setDate(date.getDate() - offset);
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
};
assert.equal(calculateStreak([dateKey(0), dateKey(1), dateKey(1), dateKey(2)]), 3);
assert.equal(calculateStreak([dateKey(2)]), 0);
delete globalThis.localStorage;
const ids = new Set(bank.map((question) => question.id));
if (ids.size !== bank.length) throw new Error('Duplicate question IDs');
for (const id of [...Object.keys(pythonExercises), ...Object.keys(sqlExercises), ...Object.keys(referenceExamples)]) {
  if (!ids.has(id)) throw new Error('Unknown question: ' + id);
}
const catalogIds = new Set(allQuestions.map((question) => question.id));
const interviewIds = getInterviewQuestionIds(allQuestions);
for (const [source, target] of Object.entries(compilerLinks)) {
  if (!ids.has(source) || !catalogIds.has(target)) throw new Error('Broken compiler link: ' + source + ' → ' + target);
  if (!interviewIds.has(target)) throw new Error('Missing interview practice question: ' + target);
}

const SQL = await initSqlJs();
const sqlOutputs = JSON.parse(fs.readFileSync('src/data/analystSqlOutputs.json', 'utf8'));
const quote = (value) => value == null ? 'NULL' : typeof value === 'number' ? String(value) :
  "'" + String(value).replaceAll("'", "''") + "'";
let sqlTests = 0;
for (const [id, exercise] of Object.entries(sqlExercises)) {
  for (let variant = 0; variant < 3; variant++) {
    const db = new SQL.Database();
    try {
      db.run(compilerSchema(exercise.tables, variant));
      const statement = db.prepare(exercise.query);
      try {
        const columns = statement.getColumnNames();
        let rows = 0;
        while (statement.step()) rows++;
        if (columns.join(', ').toLowerCase() !== exercise.columns.toLowerCase() || rows > 500) {
          throw new Error('Unexpected result shape');
        }
      } finally { statement.free(); }
      sqlTests++;
    } catch (error) {
      throw new Error(id + ': ' + error.message);
    } finally { db.close(); }
  }
}
for (const task of compilerSql) {
  for (let variant = 0; variant < 3; variant++) {
    const db = new SQL.Database();
    try {
      db.run(compilerSchema(task.tables, variant));
      const statement = db.prepare(task.query);
      try {
        if (statement.getColumnNames().join(', ').toLowerCase() !== task.columns.toLowerCase()) {
          throw new Error('Unexpected columns');
        }
        let rows = 0;
        while (statement.step()) rows++;
        if (rows > 500) throw new Error('Too many rows');
      } finally { statement.free(); }
    } catch (error) {
      throw new Error(task.id + ': ' + error.message);
    } finally { db.close(); }
  }
  const question = allQuestions.find((item) => item.id === task.id);
  const full = new SQL.Database();
  const displayed = new SQL.Database();
  try {
    full.run(compilerSchema(task.tables));
    const expected = full.exec(task.query);
    for (const table of question.displaySchema) {
      const source = compilerTableExamples([table.table])[0];
      const columns = table.columns.map((column) => column.split(/\s+/)[0]);
      displayed.run('CREATE TABLE ' + table.table + ' (' + table.columns.join(', ') + ');');
      for (const row of source.rows) {
        displayed.run('INSERT INTO ' + table.table + ' VALUES (' +
          columns.map((column) => quote(row[source.columns.indexOf(column)])).join(', ') + ');');
      }
    }
    if (JSON.stringify(displayed.exec(task.query)) !== JSON.stringify(expected)) {
      throw new Error(task.id + ': displayed schema changes the example result');
    }
    const result = expected[0];
    const output = ['Expected output', ...[result.columns, ...result.values].map((row) =>
      '| ' + row.map((value) => value == null ? 'NULL' : String(value)).join(' | ') + ' |'
    )].join('\n');
    if (sqlOutputs[task.id] !== output) throw new Error(task.id + ': regenerate the example output');
  } finally { full.close(); displayed.close(); }
}
console.log('Validated ' + bank.length + ' bank questions and ' + sqlTests + ' SQL reference cases.');
console.log('Validated ' + Object.keys(compilerLinks).length + ' compiler links and ' + compilerSql.length * 3 + ' compiler SQL cases.');

// Optional local check requires Python, pandas, NumPy and SciPy.
if (process.argv.includes('--python')) {
  const result = spawnSync('python', ['-c', `
import json, sys, math
tasks = json.load(sys.stdin)
worker = tasks['worker']
catalog = tasks['catalog']
tasks = tasks['tasks']
def same(a, b):
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return math.isclose(a, b, rel_tol=1e-6, abs_tol=1e-6)
    if isinstance(a, list) and isinstance(b, list):
        return len(a) == len(b) and all(same(x, y) for x, y in zip(a, b))
    if isinstance(a, dict) and isinstance(b, dict):
        return a.keys() == b.keys() and all(same(a[k], b[k]) for k in a)
    return a == b
for name, task in tasks.items():
    namespace = {}
    exec(task['solution'], namespace)
    for test in task['testCases']:
        try:
            actual = namespace['solve'](*test['input'])
        except Exception as error:
            if test.get('expectedError') and any(cls.__name__ == test['expectedError'] for cls in type(error).__mro__):
                continue
            raise
        if test.get('expectedError'):
            raise ValueError(f"{name}: expected {test['expectedError']}")
        if not same(actual, test['expected']):
            raise ValueError(f"{name}: {actual} != {test['expected']}")
    env = {
        '__user_code_raw__': task['solution'],
        '__test_cases_json__': json.dumps(task['testCases']),
        '__entry_point__': 'solve',
    }
    exec(worker, env)
    payload = env['payload']
    if not payload['allPassed']:
        raise ValueError(f"{name}: Python worker failed: {payload}")
    for result in payload['results']:
        if result['hidden'] and any(key in result for key in ('input', 'expected', 'actual')):
            raise ValueError(f"{name}: hidden case details were displayed")
print("Validated", len(tasks), "Python reference solutions.")
for task in catalog:
    env = {
        '__user_code_raw__': task['solution'],
        '__test_cases_json__': json.dumps(task['testCases']),
        '__entry_point__': task['entryPoint'],
    }
    exec(worker, env)
    if not env['payload']['allPassed']:
        raise ValueError(f"{task['id']}: {env['payload']}")
print("Validated", len(catalog), "catalog Python challenges through the worker.")
`], { input: JSON.stringify({
    worker: fs.readFileSync('src/workers/pythonRunner.worker.js', 'utf8').match(/py\.runPythonAsync\(String\.raw`([\s\S]*?)`\)/)?.[1],
    tasks: { ...pythonExercises, ...Object.fromEntries(compilerPython.map((task) => [task.id, task])) },
    catalog: allQuestions.filter((question) => question.track !== 'sql').map((question) => ({
      id: question.id,
      solution: question.solution.python,
      testCases: question.testCases,
      entryPoint: question.starterCode.python.match(/^\s*def\s+([A-Za-z_]\w*)\s*\(/m)?.[1] || '',
    })),
  }), encoding: 'utf8' });
  if (result.error || result.status !== 0) throw new Error(result.error?.message || result.stderr);
  process.stdout.write(result.stdout);
}
