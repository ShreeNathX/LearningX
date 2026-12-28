// Preferred interview questions cover common patterns in each track.
const preferred = new Set([
  'prog-02', 'prog-07', 'prog-08', 'prog-11', 'prog-12', 'prog-13', 'prog-16', 'prog-17', 'prog-19', 'prog-20', 'prog-37', 'prog-40', 'prog-48', 'prog-49', 'prog-75',
  'dsa-01', 'dsa-02', 'dsa-03', 'dsa-04', 'dsa-05', 'dsa-06', 'dsa-07', 'dsa-08', 'dsa-11', 'dsa-13', 'dsa-16', 'dsa-18', 'dsa-20', 'dsa-21', 'dsa-23', 'dsa-27', 'dsa-29', 'dsa-30', 'dsa-31', 'dsa-33', 'dsa-34', 'dsa-37', 'dsa-38', 'dsa-41', 'dsa-43', 'dsa-56', 'dsa-57', 'dsa-58',
  'sql-01', 'sql-02', 'sql-03', 'sql-04', 'sql-05', 'sql-07', 'sql-08', 'sql-10', 'sql-13', 'sql-15', 'sql-17', 'sql-20', 'sql-21', 'sql-28', 'sql-30', 'sql-33', 'sql-35', 'sql-54', 'sql-55'
]);

const trackOrder = ['python', 'dsa', 'sql'];
const sqlOrder = [
  'SQL Fundamentals', 'Aggregate Functions', 'GROUP BY & HAVING', 'Joins',
  'Subqueries & EXISTS', 'CASE & Set Operators', 'String & Date Functions',
  'CTEs', 'Window Functions', 'Data Cleaning & Analytics'
];
const difficultyOrder = ['Easy', 'Medium', 'Hard'];

function topicOrder(question) {
  if (question.track !== 'sql') return 0;
  const index = sqlOrder.indexOf(question.topic);
  return index < 0 ? sqlOrder.length : index;
}

export function compareInterviewQuestions(a, b) {
  return trackOrder.indexOf(a.track) - trackOrder.indexOf(b.track)
    || topicOrder(a) - topicOrder(b)
    || a.topic.localeCompare(b.topic)
    || difficultyOrder.indexOf(a.difficulty) - difficultyOrder.indexOf(b.difficulty);
}

export function getInterviewQuestionIds(questions) {
  const groups = new Map();
  for (const question of questions) {
    const key = question.track + ':' + question.topic + ':' + question.difficulty;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(question);
  }
  const ids = new Set();
  for (const group of groups.values()) {
    const selected = [...group].sort((a, b) => Number(preferred.has(b.id)) - Number(preferred.has(a.id)));
    for (const question of selected.slice(0, 3)) ids.add(question.id);
  }
  return ids;
}

export function interviewSection(question) {
  return question.track + ':' + question.topic;
}
