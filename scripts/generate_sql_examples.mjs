import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import initSqlJs from 'sql.js';
import { sqlPracticeQuestions } from '../src/data/sqlPracticeQuestions.js';
import { sqlQuestions } from '../src/data/sqlQuestions.js';
import { analystSqlQuestions } from '../src/data/analystSqlQuestions.js';
import { analystSqlAdvancedQuestions } from '../src/data/analystSqlAdvancedQuestions.js';

const SQL = await initSqlJs({ locateFile: () => resolve('node_modules/sql.js/dist/sql-wasm.wasm') });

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

function statementsFrom(schemaSql) {
  return schemaSql.split(';').map((statement) => statement.trim()).filter(Boolean).map((statement) => statement + ';');
}

function referencedTables(question, createStatements) {
  const names = createStatements.map((statement) => statement.match(/CREATE TABLE\s+"?(\w+)/i)?.[1]).filter(Boolean);
  const sql = [question.expectedQuery, question.solution, question.resultQuery].filter(Boolean).join('\n');
  return [...new Set([...sql.matchAll(/\b(?:FROM|JOIN|UPDATE|INTO)\s+["'\[]?([A-Za-z_]\w*)/gi)]
    .map((match) => names.find((name) => name.toLowerCase() === match[1].toLowerCase()))
    .filter(Boolean))];
}

function runSingleRowExample(question) {
  const statements = statementsFrom(question.schemaSql);
  const createStatements = statements.filter((statement) => /^\s*CREATE TABLE\b/i.test(statement));
  const names = referencedTables(question, createStatements);
  const source = new SQL.Database();
  const sample = new SQL.Database();
  const insertStatements = [];
  try {
    source.run(question.schemaSql);
    sample.run(createStatements.join('\n'));
    for (const name of names) {
      const rows = source.exec('SELECT * FROM "' + name.replaceAll('"', '""') + '" LIMIT 1;')[0];
      if (!rows?.values.length) continue;
      const columns = rows.columns.map((column) => '"' + column.replaceAll('"', '""') + '"').join(', ');
      const placeholders = rows.columns.map(() => '?').join(', ');
      const insert = 'INSERT INTO "' + name.replaceAll('"', '""') + '" (' + columns + ') VALUES (' + placeholders + ');';
      sample.run(insert, rows.values[0]);
      const literals = rows.values[0].map((value) => value === null
        ? 'NULL'
        : typeof value === 'number'
          ? String(value)
          : "'" + String(value).replaceAll("'", "''") + "'");
      insertStatements.push('INSERT INTO "' + name.replaceAll('"', '""') + '" (' + columns + ') VALUES (' + literals.join(', ') + ');');
    }

    const input = readTables(sample, names);
    const query = question.resultQuery ? question.solution : question.expectedQuery;
    if (question.resultQuery) sample.run(query);
    const outputResult = sample.exec(question.resultQuery || query)[0];
    return {
      input: input + '\n\nVisible example: one row from each referenced input table.',
      output: renderTable('Expected output', outputResult?.columns || [], outputResult?.values || []),
      testInserts: insertStatements.join('\n\n')
    };
  } finally {
    source.close();
    sample.close();
  }
}

const allSqlQuestions = [
  ...sqlQuestions,
  ...analystSqlQuestions,
  ...analystSqlAdvancedQuestions,
  ...sqlPracticeQuestions
];
const testCases = {};
const thirdExamples = Object.fromEntries(allSqlQuestions.map((question) => {
  const example = runSingleRowExample(question);
  testCases[question.id] = [
    { kind: 'single-row', insertSql: example.testInserts, hidden: false },
    { kind: 'full', hidden: true },
    { kind: 'empty', hidden: true }
  ];
  return [question.id, { input: example.input, output: example.output }];
}));

await writeFile(
  resolve('src/data/sqlExamples.js'),
  'export const sqlExamples = ' + JSON.stringify(thirdExamples, null, 2) + ';\n'
);
await writeFile(
  resolve('src/data/sqlTestCases.js'),
  'export const sqlTestCases = ' + JSON.stringify(testCases, null, 2) + ';\n'
);
console.log('Generated one public example and three test cases (two hidden) for ' + Object.keys(thirdExamples).length + ' SQL challenges.');
