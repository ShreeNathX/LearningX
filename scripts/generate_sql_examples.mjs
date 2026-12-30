import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import initSqlJs from 'sql.js';
import { sqlPracticeQuestions } from '../src/data/sqlPracticeQuestions.js';
import { sqlQuestions } from '../src/data/sqlQuestions.js';
import { analystSqlQuestions } from '../src/data/analystSqlQuestions.js';
import { analystSqlAdvancedQuestions } from '../src/data/analystSqlAdvancedQuestions.js';

const SQL = await initSqlJs({ locateFile: () => resolve('node_modules/sql.js/dist/sql-wasm.wasm') });
const questions = [...sqlQuestions, ...analystSqlQuestions, ...analystSqlAdvancedQuestions, ...sqlPracticeQuestions];

const quoteName = (name) => '"' + name.replaceAll('"', '""') + '"';
const literal = (value) => value === null ? 'NULL' : typeof value === 'number'
  ? String(value) : "'" + String(value).replaceAll("'", "''") + "'";

function createStatements(sql) {
  return sql.split(';').map((statement) => statement.trim())
    .filter((statement) => /^CREATE TABLE\b/i.test(statement)).map((statement) => statement + ';');
}

function tableData(db, createSql) {
  return createSql.map((statement) => {
    const name = statement.match(/CREATE TABLE\s+"?(\w+)/i)?.[1];
    if (!name) throw new Error('Cannot identify table in ' + statement);
    const info = db.exec('PRAGMA table_info(' + quoteName(name) + ');')[0].values;
    const columns = info.map((column) => String(column[1]));
    const rows = db.exec('SELECT * FROM ' + quoteName(name) + ';')[0]?.values || [];
    const primary = info.filter((column) => column[5] > 0);
    const conventionalId = name.toLowerCase().replace(/s$/, '') + '_id';
    let key = primary.length === 1 ? columns.indexOf(primary[0][1]) : -1;
    if (key < 0) {
      key = columns.findIndex((column, index) =>
        ['id', 'pid', conventionalId].includes(column.toLowerCase()) && rows.length > 0 &&
        rows.every((row) => typeof row[index] === 'number') &&
        new Set(rows.map((row) => row[index])).size === rows.length);
    }
    return { name, columns, rows, key };
  });
}

function makeFixture(createSql, tables, minimum, maximum) {
  const db = new SQL.Database();
  const inserts = [];
  try {
    db.run(createSql.join('\n'));
    for (const { name, columns, rows, key } of tables) {
      if (!rows.length) continue;
      const count = Math.min(maximum, Math.max(minimum, rows.length));
      const selected = rows.slice(0, count).map((row) => [...row]);
      let nextKey = key >= 0 && rows.every((row) => typeof row[key] === 'number')
        ? Math.max(...rows.map((row) => row[key])) + 1 : null;
      while (selected.length < count) {
        const index = selected.length;
        const row = [...rows[index % rows.length]];
        if (nextKey !== null) row[key] = nextKey++;
        columns.forEach((column, columnIndex) => {
          if (columnIndex === key || row[columnIndex] === null) return;
          if (name === 'Products' && column === 'category_id' && tables.some((table) => table.name === 'Categories')) {
            row[columnIndex] = 4;
          } else if (name === 'Products' && column === 'product_name' && tables.some((table) => table.name === 'Categories')) {
            row[columnIndex] = 'Kitchen item ' + (index + 1);
          } else if (name === 'Categories' && column === 'category_name') {
            const categories = ['Kitchen', 'Books', 'Sports', 'Garden', 'Office', 'Beauty', 'Travel', 'Pets', 'Crafts'];
            row[columnIndex] = categories[(index - rows.length) % categories.length];
          } else if (typeof row[columnIndex] === 'number' && /^(lat|lon)$/i.test(column)) {
            row[columnIndex] += (index + 1) / 1000;
          } else if (typeof row[columnIndex] === 'number' && /salary|amount|price|quantity|marks|revenue|income|rating|temperature|score|cost/i.test(column) && !/_id$/i.test(column)) {
            row[columnIndex] = Math.round(row[columnIndex] * (1 + (index % 5 + 1) / 20) * 100) / 100;
          } else if (typeof row[columnIndex] === 'string' && /(?:^|_)name$/i.test(column)) {
            row[columnIndex] += ' ' + (index + 1);
          }
        });
        selected.push(row);
      }
      const insert = 'INSERT INTO ' + quoteName(name) + ' (' + columns.map(quoteName).join(', ') + ') VALUES ';
      const statement = insert + selected.map((row) => '(' + row.map(literal).join(', ') + ')').join(',\n  ') + ';';
      db.run(statement);
      inserts.push(statement);
    }
    return inserts.join('\n\n');
  } finally {
    db.close();
  }
}

function referencedTables(question, tables) {
  const sql = [question.expectedQuery, question.solution, question.resultQuery].filter(Boolean).join('\n');
  return [...new Set([...sql.matchAll(/\b(?:FROM|JOIN|UPDATE|INTO)\s+["'\[]?([A-Za-z_]\w*)/gi)]
    .map((match) => tables.find((table) => table.name.toLowerCase() === match[1].toLowerCase())?.name)
    .filter(Boolean))];
}

function readResult(db, sql) {
  const result = db.exec(sql)[0];
  if (result) return result;
  const statement = db.prepare(sql);
  try {
    return { columns: statement.getColumnNames(), values: [] };
  } finally {
    statement.free();
  }
}

function renderTable(title, columns, rows) {
  const row = (values) => '| ' + values.map((value) => String(value ?? 'NULL').replaceAll('|', '\\|')).join(' | ') + ' |';
  return [title, row(columns), ...(rows.length ? rows.map(row) : ['(no rows)'])].join('\n');
}

const fixtureIds = {};
const fixtures = {};
const examples = {};
const schemas = new Map();

for (const question of questions) {
  let fixtureId = schemas.get(question.schemaSql);
  if (!fixtureId) {
    fixtureId = question.id;
    schemas.set(question.schemaSql, fixtureId);
    const source = new SQL.Database();
    try {
      source.run(question.schemaSql);
      const createSql = createStatements(question.schemaSql);
      const tables = tableData(source, createSql);
      fixtures[fixtureId] = [
        { insertSql: makeFixture(createSql, tables, 12, 15), hidden: false },
        { insertSql: makeFixture(createSql, tables, 5, 5), hidden: true },
        { insertSql: makeFixture(createSql, tables, 18, 18), hidden: true }
      ];
    } finally {
      source.close();
    }
  }
  fixtureIds[question.id] = fixtureId;
  const createSql = createStatements(question.schemaSql);
  const source = new SQL.Database();
  try {
    source.run(createSql.join('\n'));
    source.run(fixtures[fixtureId][0].insertSql);
    const names = referencedTables(question, tableData(source, createSql));
    const input = names.length ? names.map((name) => {
      const result = readResult(source, 'SELECT * FROM ' + quoteName(name) + ';');
      return renderTable('Table: ' + name, result.columns, result.values);
    }).join('\n\n') : 'No source tables: this query generates its own rows.';
    if (question.resultQuery) source.run(question.solution);
    const output = readResult(source, question.resultQuery || question.expectedQuery);
    examples[question.id] = { input, output: renderTable('Expected output', output.columns, output.values) };
  } finally {
    source.close();
  }
}

await writeFile(resolve('src/data/sqlExamples.js'), 'export const sqlExamples = ' + JSON.stringify(examples, null, 2) + ';\n');
await writeFile(resolve('src/data/sqlTestCases.js'),
  'const fixtures = ' + JSON.stringify(fixtures, null, 2) + ';\n' +
  'const fixtureIds = ' + JSON.stringify(fixtureIds, null, 2) + ';\n' +
  'export const sqlTestCases = Object.fromEntries(Object.entries(fixtureIds).map(([id, fixture]) => [id, fixtures[fixture]]));\n');
console.log('Generated examples and three test cases for ' + questions.length + ' SQL challenges.');

// Include the practice columns in the displayed examples.
await import('./generate_practice_sql_examples.mjs');
