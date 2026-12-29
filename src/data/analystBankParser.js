const depthTopics = {
  'SQL depth': 'SQL',
  'Python libraries depth': 'Python libraries for analysis',
  'Power BI depth': 'Power BI',
  'Tableau depth': 'Tableau',
  'Excel depth': 'Excel',
  'Senior cross tool case': 'Analytics, statistics and communication',
};

const depthPractical = {
  'SQL depth': [6, 7, 8],
  'Python libraries depth': [11, 12, 13, 14],
  'Power BI depth': [5, 6, 7],
  'Tableau depth': [3, 4, 5],
  'Excel depth': [3, 4, 5, 6],
};

export function parseAnalystBank(bankText, answerText) {
  const answers = new Map();
  let answerSection = '';
  for (const line of answerText.split(/\r?\n/)) {
    if (line.startsWith('@@ ')) {
      answerSection = line.slice(3).trim();
      answers.set(answerSection, []);
    } else if (line.trim() && answerSection) {
      answers.get(answerSection).push(line.trim());
    }
  }

  const questions = [];
  let topic = '';
  let section = '';
  let sectionIndex = 0;
  for (const line of bankText.split(/\r?\n/)) {
    if (line.startsWith('## ')) {
      topic = line.slice(3).trim();
      section = '';
    } else if (line.startsWith('### ')) {
      section = line.slice(4).trim();
      sectionIndex = 0;
    } else if (line.startsWith('- ') && section) {
      sectionIndex += 1;
      const key = topic + ' / ' + section;
      const answer = answers.get(key)?.[sectionIndex - 1];
      if (!answer) throw new Error('Missing interview answer for ' + key + ' ' + sectionIndex);
      let type = 'Theory';
      if (/scenario|case/i.test(section)) type = 'Scenarios';
      else if (/practical/i.test(section) || depthPractical[section]?.includes(sectionIndex)) type = 'Practical';
      const id = (key + ' ' + sectionIndex).toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const prompt = line.slice(2).trim();
      questions.push({
        id, topic: depthTopics[section] || topic, type, prompt, answer,
        round: Number(prompt.match(/^Round (\d+):/)?.[1]) || null,
        series: /^(Round \d+):/.test(prompt) ? key : null,
      });
    }
  }
  return questions;
}
