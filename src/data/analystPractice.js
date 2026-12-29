import bankText from '../../docs/data-analyst-interview-bank.md?raw';
import answerText from './analystAnswerBank.txt?raw';
import { parseAnalystBank } from './analystBankParser';
import { dataAnalystQuestions } from './dataAnalystQuestions';
import { sqlExercises, pythonExercises } from './analystExercises';
import { referenceExamples } from './analystReferenceExamples';

const legacyTopics = {
  Statistics: 'Analytics, statistics and communication',
  'Business case': 'Analytics, statistics and communication',
  'Project discussion': 'Analytics, statistics and communication',
  'Python / Pandas': 'Python libraries for analysis',
};
const legacyTheory = new Set([
  'da-sql-null', 'da-excel-lookup', 'da-stats-median', 'da-stats-test',
  'da-stats-corr', 'da-powerbi-measures', 'da-excel-powerquery', 'da-stats-confidence',
]);

export const analystPractice = [
  ...parseAnalystBank(bankText, answerText),
  ...dataAnalystQuestions.map((question) => ({
    id: question.id,
    topic: legacyTopics[question.category] || question.category,
    type: legacyTheory.has(question.id) ? 'Theory' : 'Scenarios',
    prompt: question.prompt,
    answer: question.answer,
    followUp: question.followUp,
  })),
].map((question) => ({
  ...question,
  exercise: sqlExercises[question.id] || pythonExercises[question.id],
  reference: referenceExamples[question.id],
}));
