import { readFirstResult, compareSqlResults } from '../utils/sqlResults.js';
import { createPracticeDatabase } from '../utils/sqlDatabase.js';
import initSqlJs from 'sql.js';
import sqlWasmUrl from 'sql.js/dist/sql-wasm.wasm?url';

const MAX_RESULT_ROWS = 500;

self.onmessage = async ({ data }) => {
  let SQL;
  try {
    SQL = await initSqlJs({ locateFile: () => sqlWasmUrl });
  } catch (error) {
    self.postMessage({ result: failure(error?.message || String(error)) });
    return;
  }

  const testCases = Array.isArray(data.testCases) && data.testCases.length
    ? data.testCases
    : [{ schemaSql: data.schemaSql, hidden: false }];
  const results = [];

  self.postMessage({ status: 'executing' });
  for (const [index, testCase] of testCases.entries()) {
    let db;
    try {
      db = createPracticeDatabase(SQL, testCase.schemaSql, data.displaySchema);
      const expectedResult = readFirstResult(db, data.expectedQuery || '');
      if (!expectedResult) throw new Error('This challenge has no valid reference result, so the query cannot be graded.');

      let userResult = readFirstResult(db, data.userQuery);
      userResult ||= { columns: [], values: [] };
      if (data.resultQuery && userResult.columns.length === 0) {
        userResult = readFirstResult(db, data.resultQuery) || userResult;
      }
      if (userResult.values.length > MAX_RESULT_ROWS || expectedResult.values.length > MAX_RESULT_ROWS) {
        throw new Error('Query result exceeded the ' + MAX_RESULT_ROWS + '-row display limit.');
      }
      const comparison = compareSqlResults(userResult, expectedResult, data.expectedQuery);
      results.push({
        testIndex: index + 1,
        hidden: !!testCase.hidden,
        passed: comparison.passed,
        feedback: comparison.reason,
        userResult,
        expectedResult,
        error: null
      });
    } catch (error) {
      results.push({
        testIndex: index + 1,
        hidden: !!testCase.hidden,
        passed: false,
        feedback: 'SQL Execution Error',
        userResult: null,
        expectedResult: null,
        error: error?.message || String(error)
      });
    } finally {
      try { db?.close(); } catch (_) { /* ignore close errors */ }
    }
  }

  const passedCount = results.filter((result) => result.passed).length;
  const passed = passedCount === results.length;
  const visibleResult = results.find((result) => !result.hidden) || results[0];
  self.postMessage({ result: {
    success: results.every((result) => !result.error),
    passed,
    feedback: passed
      ? 'All ' + results.length + ' SQL test cases passed.'
      : passedCount + ' of ' + results.length + ' SQL test cases passed.',
    userResult: visibleResult?.userResult || null,
    expectedResult: visibleResult?.expectedResult || null,
    results,
    error: results.some((result) => result.error)
      ? results.filter((result) => result.error).map((result) => 'Test ' + result.testIndex + ': ' + result.error).join('\n')
      : null
  }});
};

function failure(error) {
  return {
    success: false,
    passed: false,
    feedback: 'SQL runtime error',
    userResult: null,
    expectedResult: null,
    results: [],
    error
  };
}
