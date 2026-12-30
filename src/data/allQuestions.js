import { programmingQuestions } from './programmingQuestions.js';
import { matrixQuestions } from './matrixQuestions.js';
import { dsaQuestions } from './dsaQuestions.js';
import { sqlQuestions } from './sqlQuestions.js';
import { analystSqlQuestions } from './analystSqlQuestions.js';
import { analystSqlAdvancedQuestions } from './analystSqlAdvancedQuestions.js';
import { sqlPracticeQuestions } from './sqlPracticeQuestions.js';
import { sqlExamples } from './sqlExamples.js';
import { sqlTestCases } from './sqlTestCases.js';
import { getPracticeHint } from './practiceHints.js';
import { getQuestionTopic } from './questionCategories.js';
import { getSqlPresentation } from './sqlPresentation.js';
import { getPythonHintKeywords } from './pythonHintKeywords.js';
import { getGuidedHints } from './guidedHints.js';
import { analystCompilerSqlQuestions, analystCompilerPythonQuestions } from './analystCompilerQuestions.js';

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
  ...matrixQuestions,
  ...dsaQuestions,
  ...analystCompilerPythonQuestions,
  ...sqlQuestionsWithExamples,
  ...analystCompilerSqlQuestions
].map((question) => {
  const hint = getPracticeHint(question.id);
  const topic = getQuestionTopic(question);
  if (question.track === 'sql') {
    const { schema, hints, extraSql } = getSqlPresentation({ ...question, topic });
    const withColumns = (sql) => [sql, extraSql].filter(Boolean).join('\n\n');
    return {
      ...question,
      topic,
      description: question.description
        .replace(/\s*;?\s*this workspace runs SQLite\.?/gi, '')
        .replace(/[^.!?]*\balias(?:es)?\b[^.!?]*[.!?]?/gi, '')
        .trim(),
      displaySchema: schema,
      schemaSql: withColumns(question.schemaSql),
      sqlTestCases: question.sqlTestCases.map((test) => ({ ...test, schemaSql: withColumns(test.schemaSql) })),
      hints: getGuidedHints(question, hints, hint),
      examples: [sqlExamples[question.id] || question.examples[0]]
    };
  }
  const prepared = {
    ...question,
    topic,
    hints: hint ? [hint] : question.hints
  };
  return { ...prepared, hints: getGuidedHints(question, getPythonHintKeywords(prepared), hint) };
});
