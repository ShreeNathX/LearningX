const sqlGuidance = [
  [/\bDENSE_RANK\s*\(/i, 'DENSE_RANK keeps tied values at the same rank without gaps.'],
  [/\bROW_NUMBER\s*\(/i, 'ROW_NUMBER gives each row a position within its partition.'],
  [/\bLAG\s*\(/i, 'LAG lets you compare a row with an earlier row in the chosen order.'],
  [/\bNOT\s+EXISTS\b/i, 'NOT EXISTS checks whether a matching row is absent.'],
  [/\bLEFT\s+JOIN\b/i, 'A LEFT JOIN keeps rows from the left table even when no match exists.'],
  [/\bHAVING\b/i, 'HAVING filters groups after aggregation.'],
  [/\bCASE\b/i, 'CASE can assign a value or label based on a condition.'],
  [/\bGROUP\s+BY\b/i, 'GROUP BY determines which rows are combined into each result.'],
  [/\bWITH\b/i, 'A CTE can separate an intermediate result from the final query.'],
  [/\bORDER\s+BY\b/i, 'Check which values need to be ordered and how ties should be handled.']
];

const topicGuidance = {
  'Two Pointers': 'Consider which end or position each pointer should start from.',
  'Sliding Window': 'Track what changes when the window grows or shrinks.',
  'Binary Search': 'Identify the condition that lets you discard half the search range.',
  'Linked List': 'Consider using a dummy head to handle changes at the first node.',
  'Stack & Queue': 'Decide which item must be processed next and which end stores it.',
  'Dynamic Programming': 'Define what one stored state represents before choosing the transition.',
  'Graphs': 'Track visited nodes so a cycle does not cause repeated work.',
  'Trees & BST': 'Decide what information each subtree needs to return.',
  'Backtracking': 'Identify the choice to undo after exploring a branch.',
  'Hash Maps & Dicts': 'Decide what each key should map to and when to update it.',
  'Arrays': 'Check empty inputs, repeated values, and index boundaries.',
  'Strings': 'Check whether character order, case, or repeated characters matter.'
};

export function getGuidedHints(question, keywordHints, originalHint) {
  if (question.difficulty === 'Easy') return keywordHints;
  const guidance = question.track === 'sql'
    ? sqlGuidance.find(([pattern]) => pattern.test(question.solution || ''))?.[1]
    : topicGuidance[question.topic];
  const specific = originalHint || question.hints?.[0];
  return [...new Set([...keywordHints, specific, guidance].filter(Boolean))].slice(0, 3);
}
