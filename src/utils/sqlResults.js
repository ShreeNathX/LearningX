export function readFirstResult(db, query) {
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

export function compareSqlResults(actual, expected, expectedQuery) {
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
  let actualRows = actual.values.map(serializeRow);
  let expectedRows = expected.values.map(serializeRow);
  const orderIndex = findTopLevelOrderBy(expectedQuery);
  if (orderIndex < 0) {
    actualRows.sort();
    expectedRows.sort();
  } else {
    const indices = getOrderColumnIndices(expectedQuery.slice(orderIndex), expected.columns);
    if (indices) {
      actualRows = sortTiedRows(actual.values, indices, serializeRow);
      expectedRows = sortTiedRows(expected.values, indices, serializeRow);
    }
  }
  for (let index = 0; index < expectedRows.length; index += 1) {
    if (actualRows[index] !== expectedRows[index]) {
      return { passed: false, reason: 'Value or ordering mismatch at row ' + (index + 1) + '. Expected: ' + expectedRows[index] + ', Got: ' + actualRows[index] + '.' };
    }
  }
  return { passed: true, reason: 'All test assertions passed!' };
}

// SQL does not specify the order of rows with identical sort keys.
// Only normalize ties when every key is an unambiguous output column.
function getOrderColumnIndices(orderClause, columns) {
  const match = /^order\s+by\s+(.+?)\s*;?\s*$/is.exec(orderClause);
  if (!match) return null;
  const indices = [];
  for (const term of match[1].split(',')) {
    const key = /^\s*(?:[a-z_]\w*\.)?([a-z_]\w*)(?:\s+(?:asc|desc))?\s*$/i.exec(term)?.[1];
    if (!key) return null;
    const matches = columns.map((column, index) => column.toLowerCase() === key.toLowerCase() ? index : -1)
      .filter((index) => index >= 0);
    if (matches.length !== 1) return null;
    indices.push(matches[0]);
  }
  return indices;
}

function sortTiedRows(rows, indices, serializeRow) {
  const result = [];
  let key;
  let group = [];
  for (const row of rows) {
    const nextKey = JSON.stringify(indices.map((index) => row[index]));
    if (group.length && key !== nextKey) {
      result.push(...group.sort());
      group = [];
    }
    key = nextKey;
    group.push(serializeRow(row));
  }
  return result.concat(group.sort());
}

function findTopLevelOrderBy(query = '') {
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
      (index === 0 || !/[\w]/.test(query[index - 1]))) return index;
  }
  return -1;
}
