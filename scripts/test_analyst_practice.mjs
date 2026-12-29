import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import initSqlJs from 'sql.js';
import { parseAnalystBank } from '../src/data/analystBankParser.js';
import { sqlExercises, pythonExercises } from '../src/data/analystExercises.js';
import { referenceExamples } from '../src/data/analystReferenceExamples.js';

const bank = parseAnalystBank(
  fs.readFileSync('docs/data-analyst-interview-bank.md', 'utf8'),
  fs.readFileSync('src/data/analystAnswerBank.txt', 'utf8')
);
const ids = new Set(bank.map((question) => question.id));
if (ids.size !== bank.length) throw new Error('Duplicate question IDs');
for (const id of [...Object.keys(pythonExercises), ...Object.keys(sqlExercises), ...Object.keys(referenceExamples)]) {
  if (!ids.has(id)) throw new Error('Unknown question: ' + id);
}

const SQL = await initSqlJs();
let sqlTests = 0;
for (const [id, exercise] of Object.entries(sqlExercises)) {
  for (const test of exercise.testCases) {
    const db = new SQL.Database();
    try {
      db.run(test.schemaSql);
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
console.log('Validated ' + bank.length + ' bank questions and ' + sqlTests + ' SQL reference cases.');

// Optional local check requires Python, pandas and NumPy.
if (process.argv.includes('--python')) {
  const result = spawnSync('python', ['-c', `
import json, sys, math
tasks = json.load(sys.stdin)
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
        actual = namespace['solve'](*test['input'])
        if not same(actual, test['expected']):
            raise ValueError(f"{name}: {actual} != {test['expected']}")
print("Validated", len(tasks), "Python reference solutions.")
`], { input: JSON.stringify(pythonExercises), encoding: 'utf8' });
  if (result.error || result.status !== 0) throw new Error(result.error?.message || result.stderr);
  process.stdout.write(result.stdout);
}
