import { allQuestions } from '../src/data/allQuestions.js';
import { dataAnalystQuestions } from '../src/data/dataAnalystQuestions.js';
import { TOPIC_TAGS } from '../src/data/categories.js';

const errors = [];
const seenIds = new Set();

for (const question of allQuestions) {
  if (!question.id || !question.title || !question.track) {
    errors.push('A question is missing its id, title, or track.');
    continue;
  }

  if (seenIds.has(question.id)) {
    errors.push(`${question.id}: question IDs must be unique.`);
  }
  seenIds.add(question.id);

  if (question.topic && !TOPIC_TAGS.includes(question.topic)) {
    errors.push(`${question.id}: topic '${question.topic}' is missing from the filter catalog.`);
  }

  const minimumExamples = question.track === 'sql' || question.analystCompiler ? 1 : 2;
  if (!Array.isArray(question.examples) || question.examples.length < minimumExamples) {
    errors.push(question.id + ': add at least ' + minimumExamples + ' example(s).');
  } else {
    for (const [index, example] of question.examples.entries()) {
      if (typeof example.input !== 'string' || !example.input.trim() || typeof example.output !== 'string' || !example.output.trim()) {
        errors.push(`${question.id}: example ${index + 1} needs non-empty input and output text.`);
      }
    }
  }

  if (question.track === 'sql') {
    if (!Array.isArray(question.examples) || question.examples.length !== 1) {
      errors.push(question.id + ': expose exactly one SQL example.');
    }
    const example = question.examples?.[0];
    if (example?.input && example?.output) {
      const tables = example.input.split('\n\n').filter((block) => block.startsWith('Table:'));
      if (tables.some((table) => {
        const rows = table.split('\n').length - 2;
        return rows < 10 || rows > 15;
      })) {
        errors.push(question.id + ': each example input table needs 10 to 15 rows.');
      }
      const outputRows = example.output.split('\n').slice(2);
      if (!outputRows.some((row) => row.split('|').some((cell) => {
        const value = cell.trim();
        return value && value !== 'NULL' && value !== '(no rows)';
      }))) {
        errors.push(question.id + ': choose an example with a meaningful output.');
      }
    }
    if (!Array.isArray(question.sqlTestCases) || question.sqlTestCases.length !== 3) {
      errors.push(question.id + ': add exactly three SQL test cases.');
    } else if (question.sqlTestCases.filter((testCase) => testCase.hidden).length !== 2) {
      errors.push(question.id + ': exactly two SQL test cases must be hidden.');
    } else if (question.sqlTestCases.some((testCase) => typeof testCase.schemaSql !== 'string' || typeof testCase.hidden !== 'boolean')) {
      errors.push(question.id + ': each SQL test case needs a schema and visibility flag.');
    }
    if (typeof question.starterCode !== 'string' || !question.schemaSql || !question.expectedQuery) {
      errors.push(`${question.id}: SQL questions need starter code, schema SQL, and an expected query.`);
    }
    if (typeof question.solution === 'string' && /^\s*(UPDATE|DELETE|INSERT)\b/i.test(question.solution) && !question.resultQuery) {
      errors.push(`${question.id}: SQL statement solutions need a resultQuery so their effects can be verified.`);
    }
    continue;
  }

  const starter = question.starterCode?.python;
  if (!starter || !/^\s*def\s+[A-Za-z_]\w*\s*\(/m.test(starter)) {
    errors.push(`${question.id}: Python starter code must define a callable function.`);
  }
  if (!Array.isArray(question.testCases) || question.testCases.length < 2) {
    errors.push(`${question.id}: Add at least two test cases.`);
  }
  for (const [index, testCase] of (question.testCases || []).entries()) {
    if (!Object.hasOwn(testCase, 'input') || !Object.hasOwn(testCase, 'expected')) {
      errors.push(`${question.id}: test case ${index + 1} needs both input and expected output.`);
    }
  }
}

const analystSqlCount = allQuestions.filter((question) => question.analystPrep).length;
const analystQuestionIds = new Set();
for (const question of dataAnalystQuestions) {
  if (!question.id || !question.category || !question.title || !question.prompt || !question.answer || !question.followUp) {
    errors.push('Each data analyst interview prompt needs an id, category, title, prompt, answer, and follow-up.');
    continue;
  }
  if (seenIds.has(question.id) || analystQuestionIds.has(question.id)) {
    errors.push(`${question.id}: data analyst question IDs must be unique.`);
  }
  analystQuestionIds.add(question.id);
}

if (analystSqlCount + dataAnalystQuestions.length < 50) {
  errors.push(`Data Analyst Interview Prep needs at least 50 questions; found ${analystSqlCount + dataAnalystQuestions.length}.`);
}

if (errors.length) {
  console.error(`Catalog validation failed:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

console.log(`Catalog valid: ${allQuestions.length} browser-ready challenges and ${analystSqlCount + dataAnalystQuestions.length} data analyst interview questions.`);
