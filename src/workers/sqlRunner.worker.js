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

  if (data.sandbox) {
    let db;
    try {
      db = new SQL.Database();
      db.run(data.schemaSql || '');
      self.postMessage({ status: 'executing' });
      const result = readFirstResult(db, data.userQuery);
      if (result?.values.length > MAX_RESULT_ROWS) throw new Error('Query result exceeded the 500-row display limit.');
      self.postMessage({ result: { success: true, userResult: result, error: null } });
    } catch (error) {
      self.postMessage({ result: failure(error?.message || String(error)) });
    } finally {
      db?.close();
    }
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
      db = new SQL.Database();
      if (testCase.schemaSql?.trim()) db.run(testCase.schemaSql);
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

function readFirstResult(db, query) {
  const results = db.exec(query);
  if (results?.length) return { columns: results[0].columns || [], values: results[0].values || [] };

  let statement;
  try {
    statement = db.prepare(query);
    const columns = statement.getColumnNames();
    return columns.length ? { columns, values: [] } : null;
  } finally {
    statement?.free();
  }
}

function compareSqlResults(actual, expected, expectedQuery) {
  if (actual.columns.length !== expected.columns.length) {
    return { passed: false, reason: 'Column count mismatch. Expected ' + expected.columns.length + ' columns (' + expected.columns.join(', ') + '), got ' + actual.columns.length + ' columns (' + actual.columns.join(', ') + ').' };
  }
  if (actual.columns.some((column, index) => column.toLowerCase() !== expected.columns[index].toLowerCase())) {
    return { passed: false, reason: 'Column name mismatch. Expected: ' + expected.columns.join(', ') + '. Got: ' + actual.columns.join(', ') + '.' };
  }
  if (actual.values.length !== expected.values.length) {
    return { passed: false, reason: 'Row count mismatch. Expected ' + expected.values.length + ' rows, but got ' + actual.values.length + ' rows.' };
  }

  const serializeRow = (row) => JSON.stringify(row.map((value) => value === undefined ? null : value));
  const actualRows = actual.values.map(serializeRow);
  const expectedRows = expected.values.map(serializeRow);
  if (!hasTopLevelOrderBy(expectedQuery)) {
    actualRows.sort();
    expectedRows.sort();
  }
  for (let index = 0; index < expectedRows.length; index += 1) {
    if (actualRows[index] !== expectedRows[index]) {
      return { passed: false, reason: 'Value or ordering mismatch at row ' + (index + 1) + '. Expected: ' + expectedRows[index] + ', Got: ' + actualRows[index] + '.' };
    }
  }
  return { passed: true, reason: 'All test assertions passed!' };
}

function hasTopLevelOrderBy(query = '') {
  let depth = 0;
  let quote = null;
  for (let index = 0; index < query.length; index += 1) {
    const char = query[index];
    const next = query[index + 1];
    if (quote) {
      if (char === quote) {
        if (next === quote && quote !== ']') index += 1;
        else quote = null;
      }
      continue;
    }
    if (char === '-' && next === '-') {
      while (index < query.length && query[index] !== '\n') index += 1;
      continue;
    }
    if (char === '/' && next === '*') {
      index += 2;
      while (index < query.length && !(query[index] === '*' && query[index + 1] === '/')) index += 1;
      index += 1;
      continue;
    }
    if (char === "'" || char === '"' || char === String.fromCharCode(96) || char === '[') {
      quote = char === '[' ? ']' : char;
      continue;
    }
    if (char === '(') depth += 1;
    else if (char === ')') depth = Math.max(0, depth - 1);
    else if (depth === 0 && /^order\s+by\b/i.test(query.slice(index)) &&
      (index === 0 || !/[\w]/.test(query[index - 1]))) return true;
  }
  return false;
}
