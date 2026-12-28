const pythonFunctions = [
  'abs', 'all', 'any', 'bool', 'dict', 'enumerate', 'filter', 'float', 'int',
  'len', 'list', 'map', 'max', 'min', 'next', 'pow', 'print', 'range',
  'reversed', 'round', 'set', 'sorted', 'str', 'sum', 'tuple', 'zip'
];
const pythonMethods = [
  'add', 'append', 'capitalize', 'clear', 'copy', 'count', 'difference',
  'discard', 'endswith', 'extend', 'find', 'get', 'index', 'insert',
  'intersection', 'isalnum', 'isalpha', 'isdigit', 'islower', 'isspace',
  'isupper', 'items', 'join', 'keys', 'lower', 'lstrip', 'pop', 'remove',
  'replace', 'reverse', 'rfind', 'rstrip', 'setdefault', 'sort', 'split',
  'startswith', 'strip', 'title', 'union', 'update', 'upper', 'values'
];
const sqlFunctions = [
  'ABS', 'AVG', 'COALESCE', 'COUNT', 'DATE', 'DATETIME', 'DENSE_RANK',
  'GROUP_CONCAT', 'IFNULL', 'LAG', 'LEAD', 'LENGTH', 'LOWER', 'LTRIM',
  'MAX', 'MIN', 'NULLIF', 'RANK', 'REPLACE', 'ROUND', 'ROW_NUMBER',
  'RTRIM', 'STRFTIME', 'SUBSTR', 'SUM', 'TRIM', 'UPPER'
];
const pythonKeywords = [
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break',
  'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally',
  'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal',
  'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield'
];
const sqlKeywords = [
  'ALL', 'AND', 'AS', 'ASC', 'BETWEEN', 'BY', 'CASE', 'CAST', 'CROSS',
  'DELETE', 'DESC', 'DISTINCT', 'ELSE', 'END', 'EXCEPT', 'EXISTS', 'FROM',
  'FULL', 'GROUP', 'HAVING', 'IN', 'INNER', 'INSERT', 'INTERSECT', 'INTO',
  'IS', 'JOIN', 'LEFT', 'LIKE', 'LIMIT', 'NOT', 'NULL', 'OFFSET', 'ON',
  'OR', 'ORDER', 'OUTER', 'OVER', 'PARTITION', 'RIGHT', 'SELECT', 'SET',
  'THEN', 'UNION', 'UPDATE', 'VALUES', 'WHEN', 'WHERE', 'WITH'
];

export function registerPracticeSuggestions(monaco, language) {
  return monaco.languages.registerCompletionItemProvider(language, {
    triggerCharacters: language === 'python' ? ['.'] : [],
    provideCompletionItems(model, position) {
      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn
      };
      const before = model.getLineContent(position.lineNumber).slice(0, word.startColumn - 1);
      const isMethod = language === 'python' && before.endsWith('.');
      const names = language === 'sql' ? sqlFunctions : isMethod ? pythonMethods : pythonFunctions;
      const keywords = isMethod ? [] : language === 'sql' ? sqlKeywords : pythonKeywords;
      return {
        suggestions: [
          ...names.map((name) => ({
            label: name,
            kind: isMethod ? monaco.languages.CompletionItemKind.Method : monaco.languages.CompletionItemKind.Function,
            insertText: name,
            range
          })),
          ...keywords.map((name) => ({
            label: name,
            kind: monaco.languages.CompletionItemKind.Keyword,
            insertText: name,
            range
          }))
        ]
      };
    }
  });
}
