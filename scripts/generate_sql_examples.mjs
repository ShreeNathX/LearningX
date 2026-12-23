import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import initSqlJs from 'sql.js';
import { sqlPracticeQuestions } from '../src/data/sqlPracticeQuestions.js';

const SQL = await initSqlJs({ locateFile: () => resolve('node_modules/sql.js/dist/sql-wasm.wasm') });
const schema = sqlPracticeQuestions[0].schemaSql;
const createStatements = schema.split('\n').filter((statement) => /^\s*CREATE TABLE\b/i.test(statement));
const tableNames = createStatements.map((statement) => statement.match(/CREATE TABLE\s+"?(\w+)/i)?.[1]).filter(Boolean);

function findTables(question) {
  const sql = [question.expectedQuery, question.solution, question.resultQuery].filter(Boolean).join('\n');
  const found = new Set();
  for (const match of sql.matchAll(/\b(?:FROM|JOIN|UPDATE|INTO)\s+["'\[]?([A-Za-z_]\w*)/gi)) {
    const table = tableNames.find((name) => name.toLowerCase() === match[1].toLowerCase());
    if (table) found.add(table);
  }
  return [...found];
}

function renderTable(title, columns, rows) {
  const renderRow = (row) => '| ' + row.map((value) => String(value ?? 'NULL').replaceAll('|', '\\|')).join(' | ') + ' |';
  const lines = [title, renderRow(columns)];
  lines.push(...(rows.length ? rows.map(renderRow) : ['(no rows)']));
  return lines.join('\n');
}

function readTables(db, names) {
  if (names.length === 0) return 'No source tables: this query generates its own rows.';
  return names.map((name) => {
    const escapedName = name.replaceAll('"', '""');
    const results = db.exec('SELECT * FROM "' + escapedName + '";')[0];
    if (results) return renderTable('Table: ' + name, results.columns, results.values);
    const columns = db.exec('PRAGMA table_info("' + escapedName + '");')[0]?.values.map((row) => String(row[1])) || [];
    return renderTable('Table: ' + name, columns, []);
  }).join('\n\n');
}

function runExample(question, includeData) {
  const db = new SQL.Database();
  try {
    db.run(includeData ? schema : createStatements.join('\n'));
    const input = readTables(db, findTables(question));
    const query = question.resultQuery ? question.solution : question.expectedQuery;
    if (question.resultQuery) db.run(query);
    const outputResult = db.exec(question.resultQuery || query)[0];
    return {
      input: includeData ? input : input + '\n\nRun the query against these empty tables.',
      output: renderTable('Expected output', outputResult?.columns || [], outputResult?.values || [])
    };
  } finally {
    db.close();
  }
}

const examples = Object.fromEntries(sqlPracticeQuestions.map((question) => [
  question.id,
  [runExample(question, true), runExample(question, false)]
]));

await writeFile(
  resolve('src/data/sqlPracticeExamples.js'),
  'export const sqlPracticeExamples = ' + JSON.stringify(examples, null, 2) + ';\n'
);
console.log('Generated two input-table examples for ' + Object.keys(examples).length + ' SQL challenges.');
