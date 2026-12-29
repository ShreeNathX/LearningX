import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import initSqlJs from 'sql.js';
import { allQuestions } from '../src/data/allQuestions.js';
import { readFirstResult as readWorkerResult, compareSqlResults } from '../src/utils/sqlResults.js';

const questions = allQuestions.filter((question) => question.track === 'sql');
const wasmPath = fileURLToPath(new URL('../node_modules/sql.js/dist/sql-wasm.wasm', import.meta.url));
const SQL = await initSqlJs({ locateFile: () => wasmPath });
const failures = [];

// Equivalent SQL may return tied ratings in either order.
const movies = allQuestions.find((question) => question.id === 'sql-10');
const movieDb = new SQL.Database();
try {
  movieDb.run(movies.schemaSql);
  const expected = readWorkerResult(movieDb, movies.expectedQuery);
  const tied = readWorkerResult(movieDb, movies.expectedQuery.replace(/;?\s*$/, ', id DESC;'));
  const reversed = readWorkerResult(movieDb, movies.expectedQuery.replace('rating DESC', 'rating ASC'));
  assert.equal(compareSqlResults(tied, expected, movies.expectedQuery).passed, true);
  assert.equal(compareSqlResults(reversed, expected, movies.expectedQuery).passed, false);
} finally {
  movieDb.close();
}

let cases = 0;
for (const question of questions) {
  for (const [index, test] of question.sqlTestCases.entries()) {
    const db = new SQL.Database();
    try {
      db.run(test.schemaSql);
      const expected = readWorkerResult(db, question.expectedQuery);
      let actual = readWorkerResult(db, question.solution);
      if (!actual && question.resultQuery) actual = readWorkerResult(db, question.resultQuery);
      if (!actual || !expected) throw new Error('No result set.');
      const comparison = compareSqlResults(actual, expected, question.expectedQuery);
      if (!comparison.passed) throw new Error(comparison.reason);
      cases++;
    } catch (error) {
      failures.push(`${question.id} case ${index + 1}: ${error.message}`);
    } finally {
      db.close();
    }
  }
}

if (failures.length) {
  console.error(`SQL checks failed:\n- ${failures.join('\n- ')}`);
  process.exitCode = 1;
} else {
  console.log(`SQL checks passed: ${questions.length} challenges, ${cases} reference cases.`);
}
