import { writeFile } from 'node:fs/promises';
import initSqlJs from 'sql.js';
import { allQuestions } from '../src/data/allQuestions.js';
import { createPracticeDatabase } from '../src/utils/sqlDatabase.js';
import { readFirstResult } from '../src/utils/sqlResults.js';

const SQL = await initSqlJs();
const examples = {};
const format = (row) => '| ' + row.map((value) => value == null ? 'NULL' : String(value)).join(' | ') + ' |';
for (const question of allQuestions.filter((item) => item.track === 'sql')) {
  const db = createPracticeDatabase(SQL, question.schemaSql, question.displaySchema);
  try {
    const input = question.displaySchema.map((table) => {
      const name = '"' + table.table.replaceAll('"', '""') + '"';
      const result = readFirstResult(db, 'SELECT * FROM ' + name);
      return ['Table: ' + table.table, format(result.columns), ...result.values.map(format)].join('\n');
    }).join('\n\n') || 'No input tables required.';
    const result = readFirstResult(db, question.expectedQuery);
    if (!result) throw new Error('Missing example result for ' + question.id);
    const output = ['Expected output', format(result.columns), ...result.values.map(format)].join('\n');
    examples[question.id] = { input, output };
  } finally {
    db.close();
  }
}
await writeFile('src/data/sqlExamples.js', 'export const sqlExamples = ' + JSON.stringify(examples, null, 2) + ';\n');
console.log('Generated ' + Object.keys(examples).length + ' SQL examples.');
