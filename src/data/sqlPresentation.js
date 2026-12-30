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
  const allColumns = /\bSELECT\s+(?:\w+\.)?\*/i.test(sql);
  const schema = readTableDefinitions(question.schemaSql).filter((table) => hasWord(table.table))
    .map((table) => {
      const columns = table.columns.filter((column) => allColumns || hasWord(column.split(/\s+/)[0]));
      return { ...table, columns: columns.length ? columns : table.columns.slice(0, 1) };
    });
  return { schema, hints };
}

export function projectSqlExample(input, schema) {
  if (!input) return input;
  if (!schema.length) return 'No input tables required.';
  return input.split(/\n\s*\n/).flatMap((block) => {
    const lines = block.split('\n');
    const match = /^Table:\s*(.+)$/i.exec(lines[0].trim());
    if (!match) return [];
    const table = schema.find((item) => item.table.toLowerCase() === match[1].trim().toLowerCase());
    if (!table || !lines[1]) return [];
    const split = (line) => line.trim().replace(/^\||\|$/g, '').split('|').map((part) => part.trim());
    const headers = split(lines[1]);
    const indices = headers.map((name, index) => table.columns.some((column) =>
      column.split(/\s+/)[0].toLowerCase() === name.toLowerCase()) ? index : -1).filter((index) => index >= 0);
    if (!indices.length) return [];
    const format = (cells) => '| ' + indices.map((index) => cells[index] ?? '').join(' | ') + ' |';
    return [[lines[0], format(headers), ...lines.slice(2).filter((line) => line.trim()).map((line) => format(split(line)))].join('\n')];
  }).join('\n\n') || input;
}
