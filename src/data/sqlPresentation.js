import { getExtraColumns, extraColumnSql } from './sqlPracticeColumns.js';

const keywordPatterns = [
  'DENSE_RANK', 'ROW_NUMBER', 'RANK', 'LAG', 'LEAD', 'OVER',
  'PARTITION BY', 'ORDER BY', 'GROUP BY', 'HAVING', 'LEFT JOIN',
  'INNER JOIN', 'CROSS JOIN', 'JOIN', 'NOT EXISTS', 'EXISTS', 'UNION ALL',
  'UNION', 'WITH RECURSIVE', 'WITH', 'CASE', 'DISTINCT', 'COUNT',
  'SUM', 'AVG', 'MAX', 'MIN', 'COALESCE', 'NULLIF', 'STRFTIME',
  'SUBSTR', 'TRIM', 'LOWER', 'UPPER', 'LIKE', 'BETWEEN', 'WHERE',
  'LIMIT', 'UPDATE', 'DELETE', 'INSERT', 'SELECT'
];

function sqlTokens(sql) {
  return (sql || '').replace(/--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'/g, ' ');
}

function readTableDefinitions(schemaSql) {
  return (schemaSql || '').split(';').flatMap((statement) => {
    const match = /^\s*CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?["[]?(\w+)["\]]?\s*\(/i.exec(statement);
    if (!match) return [];
    const body = statement.slice(match[0].length, statement.lastIndexOf(')'));
    const columns = [];
    let depth = 0;
    let start = 0;
    for (let index = 0; index <= body.length; index++) {
      if (body[index] === '(') depth++;
      if (body[index] === ')') depth--;
      if ((body[index] === ',' && depth === 0) || index === body.length) {
        const column = body.slice(start, index).trim().replace(/^["[]|["\]]/g, '');
        if (column && !/^(PRIMARY|FOREIGN|UNIQUE|CHECK|CONSTRAINT)\b/i.test(column)) columns.push(column);
        start = index + 1;
      }
    }
    return [{ table: match[1], columns }];
  });
}

export function getSqlPresentation(question) {
  // Grading and mutation checks can reference columns outside the solution.
  const sql = sqlTokens([question.solution, question.expectedQuery, question.resultQuery].filter(Boolean).join('\n'));
  const hasWord = (word) => new RegExp('\\b' + word.replace(/\s+/g, '\\s+') + '\\b', 'i').test(sql);
  const keywords = keywordPatterns.filter(hasWord);
  const topicKeyword = {
    'SQL Fundamentals': 'WHERE', 'Aggregate Functions': 'COUNT',
    'GROUP BY & HAVING': 'GROUP BY', 'Joins': 'JOIN',
    'Subqueries & EXISTS': 'EXISTS', 'CASE & Set Operators': 'CASE',
    'CTEs': 'WITH', 'Window Functions': 'OVER'
  }[question.topic];
  if (topicKeyword && hasWord(topicKeyword) && !keywords.includes(topicKeyword)) keywords.unshift(topicKeyword);
  const specific = keywords.filter((word) => word !== 'SELECT');
  const hints = [(specific.length ? specific.slice(0, 4) : keywords.slice(0, 1)).join(', ')]
    .filter(Boolean).map((words) => 'Keywords: ' + words);
  const tables = readTableDefinitions(question.schemaSql).filter((table) => hasWord(table.table));
  const additions = tables.map((table) => ({ table: table.table, columns: getExtraColumns(table) }));
  const schema = tables.map((table, index) => ({
    ...table,
    columns: [...table.columns, ...additions[index].columns.map((column) => column.name + ' ' + column.type)],
  }));
  const extraSql = additions.map(({ table, columns }) => extraColumnSql(table, columns)).filter(Boolean).join('\n');
  return { schema, hints, extraSql };
}
