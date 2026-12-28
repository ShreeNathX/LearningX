import { programmingQuestions } from './programmingQuestions.js';
import { dsaQuestions } from './dsaQuestions.js';
import { sqlQuestions } from './sqlQuestions.js';
import { analystSqlQuestions } from './analystSqlQuestions.js';
import { analystSqlAdvancedQuestions } from './analystSqlAdvancedQuestions.js';
import { sqlPracticeQuestions } from './sqlPracticeQuestions.js';
import { sqlExamples } from './sqlExamples.js';
import { sqlTestCases } from './sqlTestCases.js';
import { getPracticeHint } from './practiceHints.js';
import { getQuestionTopic } from './questionCategories.js';

function createOnlySchema(schemaSql) {
  return schemaSql.split(';')
    .map((statement) => statement.trim())
    .filter((statement) => /^CREATE TABLE\b/i.test(statement))
    .map((statement) => statement + ';')
    .join('\n\n');
}

const sqlQuestionsWithExamples = [
  ...sqlQuestions,
  ...analystSqlQuestions,
  ...analystSqlAdvancedQuestions,
  ...sqlPracticeQuestions
].map((question) => {
  const schema = createOnlySchema(question.schemaSql);
  const cases = sqlTestCases[question.id]?.map((testCase) => ({
    schemaSql: schema + (testCase.insertSql ? '\n\n' + testCase.insertSql : ''),
    hidden: testCase.hidden
  }));
  return {
    ...question,
    schemaSql: cases?.[0]?.schemaSql || question.schemaSql,
    examples: [sqlExamples[question.id]],
    sqlTestCases: cases
  };
});

export const allQuestions = [
  ...programmingQuestions,
  ...dsaQuestions,
  ...sqlQuestionsWithExamples
].map((question) => {
  const hint = getPracticeHint(question.id);
  return {
    ...question,
    topic: getQuestionTopic(question),
    hints: hint ? [hint] : question.hints
  };
});

export const getQuestionById = (id) => {
  return allQuestions.find((q) => q.id === id);
};

export const getQuestionsByTrack = (track) => {
  if (!track || track === 'all') return allQuestions;
  return allQuestions.filter((q) => q.track === track);
};
