const usefulNames = [
  'Counter', 'defaultdict', 'deque', 'heapq', 'heappush', 'heappop',
  'bisect_left', 'bisect_right', 'sorted', 'reversed', 'enumerate', 'zip',
  'sum', 'max', 'min', 'set', 'dict', 'divmod', 'pow', 'append', 'extend',
  'pop', 'sort', 'split', 'join', 'items', 'get', 'add', 'discard',
  'startswith', 'endswith', 'isalnum', 'lower', 'replace'
];
const operators = ['**', '//', '<<', '>>', '^', '&', '%'];

export function getPythonHintKeywords(question) {
  if (question.analystCompiler) return (question.hints || []).filter(Boolean);
  const code = question.solution?.python || '';
  const names = usefulNames.filter((name) => new RegExp('\\b' + name + '\\b').test(code));
  const symbols = operators.filter((operator) => code.includes(operator));
  const keywords = [...names, ...symbols].slice(0, 5);
  return keywords.length ? ['Keywords: ' + keywords.join(', ')] : (question.hints || []);
}
