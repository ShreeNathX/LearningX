const depthTopics = {
  'SQL depth': 'SQL',
  'Python libraries depth': 'Python libraries for analysis',
  'Power BI depth': 'Power BI',
  'Tableau depth': 'Tableau',
  'Excel depth': 'Excel',
  'Senior cross tool case': 'Analytics, statistics and communication',
};

const depthPractical = new Set([
  ...[6, 7, 8].map((n) => 'additional-interview-rounds-sql-depth-' + n),
  ...[11, 12, 13, 14].map((n) => 'additional-interview-rounds-python-libraries-depth-' + n),
  ...[5, 6, 7].map((n) => 'additional-interview-rounds-power-bi-depth-' + n),
  ...[3, 4, 5].map((n) => 'additional-interview-rounds-tableau-depth-' + n),
  ...[3, 4, 5, 6].map((n) => 'additional-interview-rounds-excel-depth-' + n),
]);

export function parseAnalystBank(bankText, answerText) {
  const answers = new Map();
  for (const line of answerText.split(/\r?\n/)) {
    if (!line.trim() || line.startsWith('@@ ')) continue;
    const match = /^([a-z0-9-]+) \| (.+)$/.exec(line.trim());
    if (!match || answers.has(match[1])) throw new Error('Invalid or duplicate interview answer: ' + line);
    answers.set(match[1], match[2]);
  }

  const questions = [];
  const seen = new Set();
  let topic = '';
  let section = '';
  for (const line of bankText.split(/\r?\n/)) {
    if (line.startsWith('## ')) {
      topic = line.slice(3).trim();
      section = '';
    } else if (line.startsWith('### ')) {
      section = line.slice(4).trim();
    } else if (line.startsWith('- ') && section) {
      const match = /^- \[([a-z0-9-]+)\] (.+)$/.exec(line);
      if (!match || seen.has(match[1])) throw new Error('Invalid or duplicate interview question: ' + line);
      const [, id, prompt] = match;
      const key = topic + ' / ' + section;
      const answer = answers.get(id);
      if (!answer) throw new Error('Missing interview answer for ' + id);
      seen.add(id);
      let type = 'Theory';
      if (/scenario|case/i.test(section)) type = 'Scenarios';
      else if (/practical/i.test(section) || depthPractical.has(id)) type = 'Practical';
      questions.push({
        id, topic: depthTopics[section] || topic, type, prompt, answer,
        round: Number(prompt.match(/^Round (\d+):/)?.[1]) || null,
        series: /^(Round \d+):/.test(prompt) ? key : null,
      });
    }
  }
  for (const id of answers.keys()) {
    if (!seen.has(id)) throw new Error('Interview answer has no question: ' + id);
  }
  return questions;
}
