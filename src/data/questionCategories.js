// Topics for the original SQL collection, in question order.
const sqlTopics = [
  'Aggregate Functions', 'GROUP BY & HAVING', 'Joins', 'Joins',
  'Window Functions', 'Data Cleaning & Analytics', 'Joins', 'SQL Fundamentals',
  'GROUP BY & HAVING', 'SQL Fundamentals', 'CASE & Set Operators', 'Joins',
  'Aggregate Functions', 'Aggregate Functions', 'Joins', 'GROUP BY & HAVING',
  'Aggregate Functions', 'CASE & Set Operators', 'GROUP BY & HAVING', 'Window Functions',
  'Window Functions', 'CASE & Set Operators', 'String & Date Functions', 'Aggregate Functions',
  'SQL Fundamentals', 'GROUP BY & HAVING', 'GROUP BY & HAVING', 'Joins',
  'Subqueries & EXISTS', 'Window Functions', 'CASE & Set Operators', 'GROUP BY & HAVING',
  'Window Functions', 'Window Functions', 'String & Date Functions', 'Joins',
  'Window Functions', 'Joins', 'String & Date Functions', 'String & Date Functions',
  'Aggregate Functions', 'GROUP BY & HAVING', 'Subqueries & EXISTS', 'GROUP BY & HAVING',
  'GROUP BY & HAVING', 'String & Date Functions', 'GROUP BY & HAVING', 'CASE & Set Operators',
  'Joins', 'CASE & Set Operators', 'String & Date Functions', 'CASE & Set Operators',
  'GROUP BY & HAVING', 'Joins', 'Window Functions'
];

const dsaTopics = {
  'dsa-38': 'Graphs', 'dsa-39': 'Graphs', 'dsa-40': 'Graphs',
  'dsa-47': 'Backtracking', 'dsa-48': 'Backtracking', 'dsa-49': 'Backtracking',
  'dsa-50': 'Backtracking', 'dsa-51': 'Backtracking', 'dsa-52': 'Backtracking',
  'dsa-54': 'Greedy', 'dsa-56': 'Intervals', 'dsa-58': 'Intervals',
  'dsa-59': 'Greedy'
};

export function getQuestionTopic(question) {
  const originalSql = /^sql-(\d+)$/.exec(question.id);
  if (originalSql) return sqlTopics[Number(originalSql[1]) - 1] || question.topic;
  if (dsaTopics[question.id]) return dsaTopics[question.id];
  if (question.track === 'sql') {
    return {
      Aggregation: 'Aggregate Functions',
      'Joins & Subqueries': 'Joins',
      'CTEs & Advanced SQL': 'CTEs'
    }[question.topic] || question.topic;
  }
  return question.topic;
}
