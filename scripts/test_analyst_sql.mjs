import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import initSqlJs from 'sql.js';
import { allQuestions } from '../src/data/allQuestions.js';
import { readFirstResult as readWorkerResult, compareSqlResults } from '../src/utils/sqlResults.js';
import { createPracticeDatabase } from '../src/utils/sqlDatabase.js';

const questions = allQuestions.filter((question) => question.track === 'sql');
const wasmPath = fileURLToPath(new URL('../node_modules/sql.js/dist/sql-wasm.wasm', import.meta.url));
const SQL = await initSqlJs({ locateFile: () => wasmPath });
const failures = [];

// Equivalent SQL may return tied ratings in either order.
const movies = allQuestions.find((question) => question.id === 'sql-10');
const movieDb = createPracticeDatabase(SQL, movies.schemaSql, movies.displaySchema);
try {
  const expected = readWorkerResult(movieDb, movies.expectedQuery);
  const tied = readWorkerResult(movieDb, movies.expectedQuery.replace(/;?\s*$/, ', id DESC;'));
  const reversed = readWorkerResult(movieDb, movies.expectedQuery.replace('rating DESC', 'rating ASC'));
  assert.equal(compareSqlResults(tied, expected, movies.expectedQuery).passed, true);
  assert.equal(compareSqlResults(reversed, expected, movies.expectedQuery).passed, false);
} finally {
  movieDb.close();
}

const departmentQuestion = allQuestions.find((question) => question.id === 'sql-practice-008');
const departmentDb = createPracticeDatabase(SQL, departmentQuestion.schemaSql, departmentQuestion.displaySchema);
try {
  const actual = readWorkerResult(departmentDb, 'SELECT * FROM Employees WHERE department_id NOT IN (101, 102);');
  const expected = readWorkerResult(departmentDb, departmentQuestion.expectedQuery);
  const selected = readWorkerResult(departmentDb, 'SELECT employee_name, department_id FROM Employees WHERE department_id NOT IN (101, 102);');
  assert.deepEqual(actual.columns, ['employee_id', 'employee_name', 'salary', 'department_id', 'hire_date', 'manager_id']);
  assert.equal(compareSqlResults(actual, expected, departmentQuestion.expectedQuery).passed, false);
  assert.equal(compareSqlResults(selected, expected, departmentQuestion.expectedQuery).passed, true);
} finally {
  departmentDb.close();
}

let cases = 0;
for (const question of questions) {
  for (const [index, test] of question.sqlTestCases.entries()) {
    const original = new SQL.Database();
    let db;
    try {
      original.run(test.schemaSql);
      const originalExpected = readWorkerResult(original, question.expectedQuery);
      db = createPracticeDatabase(SQL, test.schemaSql, question.displaySchema);
      for (const table of question.displaySchema) {
        assert.ok(table.columns.length >= 3, table.table + ' needs at least three columns');
        const name = '"' + table.table.replaceAll('"', '""') + '"';
        const columns = readWorkerResult(db, 'SELECT * FROM ' + name).columns;
        assert.deepEqual(columns, table.columns.map((column) => column.split(/\s+/)[0]));
        if (index === 0) {
          const block = question.examples[0].input.split(/\n\s*\n/).find((part) =>
            part.split('\n')[0] === 'Table: ' + table.table);
          assert.ok(block, 'Missing example table ' + table.table);
          const headers = block.split('\n')[1].split('|').map((cell) => cell.trim()).filter(Boolean);
          assert.deepEqual(headers, columns, 'Example columns differ for ' + table.table);
        }
      }
      const expected = readWorkerResult(db, question.expectedQuery);
      if (!originalExpected || !expected || !compareSqlResults(expected, originalExpected, question.expectedQuery).passed) {
        throw new Error('Displayed schema changes the reference result.');
      }
      let actual = readWorkerResult(db, question.solution);
      if (!actual && question.resultQuery) actual = readWorkerResult(db, question.resultQuery);
      if (!actual || !expected) throw new Error('No result set.');
      const comparison = compareSqlResults(actual, expected, question.expectedQuery);
      if (!comparison.passed) throw new Error(comparison.reason);
      cases++;
    } catch (error) {
      failures.push(`${question.id} case ${index + 1}: ${error.message}`);
    } finally {
      original.close();
      db?.close();
    }
  }
}

if (failures.length) {
  console.error(`SQL checks failed:\n- ${failures.join('\n- ')}`);
  process.exitCode = 1;
} else {
  console.log(`SQL checks passed: ${questions.length} challenges, ${cases} reference cases.`);
}
