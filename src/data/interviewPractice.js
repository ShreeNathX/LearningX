import { compilerLinks } from './analystCompilerData.js';

// Preferred interview questions cover common patterns in each track.
const preferred = new Set([
  'prog-02', 'prog-07', 'prog-08', 'prog-11', 'prog-12', 'prog-13', 'prog-16', 'prog-17', 'prog-19', 'prog-20', 'prog-37', 'prog-40', 'prog-48', 'prog-49', 'prog-75',
  'dsa-01', 'dsa-02', 'dsa-03', 'dsa-04', 'dsa-05', 'dsa-06', 'dsa-07', 'dsa-08', 'dsa-11', 'dsa-13', 'dsa-16', 'dsa-18', 'dsa-20', 'dsa-21', 'dsa-23', 'dsa-27', 'dsa-29', 'dsa-30', 'dsa-31', 'dsa-33', 'dsa-34', 'dsa-37', 'dsa-38', 'dsa-41', 'dsa-43', 'dsa-56', 'dsa-57', 'dsa-58',
  'sql-01', 'sql-02', 'sql-03', 'sql-04', 'sql-05', 'sql-07', 'sql-08', 'sql-10', 'sql-13', 'sql-15', 'sql-17', 'sql-20', 'sql-21', 'sql-28', 'sql-30', 'sql-33', 'sql-35', 'sql-54', 'sql-55',
  'sql-practice-010', 'sql-practice-011', 'sql-practice-015',
  'sql-practice-024', 'sql-practice-029', 'sql-practice-031', 'sql-practice-036',
  'sql-practice-038', 'sql-practice-041', 'sql-practice-046', 'sql-practice-052',
  'sql-practice-053', 'sql-practice-054', 'sql-practice-056', 'sql-practice-057',
  'sql-practice-060', 'sql-practice-061', 'sql-practice-065', 'sql-practice-067',
  'sql-practice-069', 'sql-practice-071', 'sql-practice-076', 'sql-practice-081',
  'sql-practice-085', 'sql-practice-096', 'sql-practice-098', 'sql-practice-103',
  'sql-practice-107', 'sql-practice-108', 'sql-practice-111', 'sql-practice-112',
  'sql-practice-113', 'sql-practice-117', 'sql-practice-120', 'sql-practice-135',
  'sql-practice-141', 'sql-practice-146', 'sql-practice-149'
]);
const analystInterviewIds = new Set(Object.values(compilerLinks));

const trackOrder = ['python', 'dsa', 'python-libraries', 'sql'];
const sqlOrder = [
  'SQL Fundamentals', 'Aggregate Functions', 'GROUP BY & HAVING', 'Joins',
  'Subqueries & EXISTS', 'CASE & Set Operators', 'String & Date Functions',
  'CTEs', 'Window Functions', 'Data Cleaning & Analytics'
];
const difficultyOrder = ['Easy', 'Medium', 'Hard'];
const pythonOrder = ['Math & Logic', 'Arrays', 'Strings', 'Bit Manipulation', 'Hash Maps & Dicts', 'Two Pointers', 'Stack & Queue'];
const dsaOrder = ['Arrays', 'Hash Maps & Dicts', 'Two Pointers', 'Stack & Queue', 'Binary Search', 'Sliding Window', 'Linked List', 'Trees & BST', 'Intervals', 'Graphs', 'Backtracking', 'Greedy', 'Dynamic Programming', 'Bit Manipulation'];
const libraryOrder = ['DataFrames', 'Data Cleaning', 'Joins & Subqueries', 'Grouping & Aggregation', 'NumPy Arrays', 'Time Series', 'Statistics'];

function topicOrder(question) {
  const order = { python: pythonOrder, dsa: dsaOrder, sql: sqlOrder, 'python-libraries': libraryOrder }[question.track] || [];
  const index = order.indexOf(question.topic);
  return index < 0 ? order.length : index;
}

export function comparePracticeQuestions(a, b) {
  return trackOrder.indexOf(a.track) - trackOrder.indexOf(b.track)
    || topicOrder(a) - topicOrder(b)
    || a.topic.localeCompare(b.topic)
    || difficultyOrder.indexOf(a.difficulty) - difficultyOrder.indexOf(b.difficulty);
}

export function getInterviewQuestionIds(questions) {
  return new Set(questions.filter((question) => preferred.has(question.id) || analystInterviewIds.has(question.id)).map((question) => question.id));
}

export function interviewSection(question) {
  return question.track + ':' + question.topic;
}

// Mix Python and DSA by learning stage. SQL follows the programming tracks.
export function getLearningOrder(questions) {
  return [...questions].sort((a, b) => {
    if (a.track === 'sql' || b.track === 'sql') {
      if (a.track !== b.track) return a.track === 'sql' ? 1 : -1;
      return comparePracticeQuestions(a, b);
    }
    return topicOrder(a) - topicOrder(b)
      || difficultyOrder.indexOf(a.difficulty) - difficultyOrder.indexOf(b.difficulty)
      || trackOrder.indexOf(a.track) - trackOrder.indexOf(b.track);
  });
}
