import { writeFile } from 'node:fs/promises';
import initSqlJs from 'sql.js';
import { compilerSql, compilerSchema } from '../src/data/analystCompilerData.js';

const SQL = await initSqlJs();
const outputs = {};
for (const task of compilerSql) {
  const db = new SQL.Database();
  try {
    db.run(compilerSchema(task.tables));
    const result = db.exec(task.query)[0];
    if (!result?.values.length) throw new Error('Empty example for ' + task.id);
    outputs[task.id] = ['Expected output', ...[result.columns, ...result.values].map((row) =>
      '| ' + row.map((value) => value == null ? 'NULL' : String(value)).join(' | ') + ' |'
    )].join('\n');
  } finally { db.close(); }
}
await writeFile('src/data/analystSqlOutputs.json', JSON.stringify(outputs, null, 2) + '\n');
