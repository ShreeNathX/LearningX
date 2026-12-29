import { compilerSql, compilerPython, compilerSchema, compilerTableExamples } from './analystCompilerData.js';
import sqlOutputs from './analystSqlOutputs.json' with { type: 'json' };

const titles = {
  'analyst-sql-2': 'Second-highest salary per department with employee ties',
  'analyst-sql-3': 'Top three products by revenue in each region',
  'analyst-sql-5': 'Customers ordering on three consecutive days',
  'analyst-sql-6': 'Products sold in every month of a quarter',
  'analyst-sql-8': 'Running revenue and seven-day moving average',
  'analyst-sql-9': 'First and latest completed order by customer',
  'analyst-sql-10': 'Monthly signup cohort retention',
  'analyst-sql-11': 'Signup conversion within 30 days',
  'analyst-sql-12': 'Regional revenue against monthly targets',
  'analyst-sql-depth-6': 'Longest consecutive purchase streak',
  'analyst-sql-depth-7': 'Customers who bought every Office product',
  'analyst-sql-depth-8': 'Daily sales compared with the same day last week',
  'analyst-python-3': 'Parse order CSV and report invalid rows',
  'analyst-python-4': 'Flatten a matrix and total rows and columns',
  'analyst-python-6': 'Find missing required columns',
  'analyst-python-7': 'Group orders by customer',
  'analyst-library-1': 'Parse CSV dates with pandas',
  'analyst-library-2': 'Merge orders with customer validation',
  'analyst-library-3': 'Monthly revenue by region with pandas',
  'analyst-library-4': 'Top products per category with ties',
  'analyst-library-5': 'Pivot monthly revenue by region',
  'analyst-library-6': 'Keep the latest order record',
  'analyst-library-7': 'Fill missing values by group median',
  'analyst-library-8': 'Standardize values with NumPy',
  'analyst-library-9': 'Seven-day rolling metric with missing dates',
  'analyst-library-depth-11': 'Weekly customer retention with pandas',
  'analyst-library-depth-12': 'Pairwise differences with NumPy',
  'analyst-library-depth-14': 'Compare two groups with SciPy',
};

function tableText(tables) {
  return compilerTableExamples(tables).map(({ name, columns, rows }) =>
    'Table: ' + name + '\n' + columns.join(' | ') + '\n' + rows.map((row) => row.join(' | ')).join('\n')
  ).join('\n\n');
}

const sqlTopics = {
  'analyst-sql-2': 'Window Functions', 'analyst-sql-3': 'Window Functions',
  'analyst-sql-5': 'String & Date Functions', 'analyst-sql-6': 'GROUP BY & HAVING',
  'analyst-sql-8': 'Window Functions', 'analyst-sql-9': 'Aggregate Functions',
  'analyst-sql-10': 'Joins', 'analyst-sql-11': 'Aggregate Functions',
  'analyst-sql-12': 'Joins', 'analyst-sql-depth-6': 'Window Functions',
  'analyst-sql-depth-7': 'GROUP BY & HAVING', 'analyst-sql-depth-8': 'Joins',
};
const sqlOrdering = {
  'analyst-sql-2': 'department, employee_id',
  'analyst-sql-3': 'region, revenue descending, product_id',
  'analyst-sql-5': 'customer_id',
  'analyst-sql-6': 'product_id',
  'analyst-sql-8': 'day',
  'analyst-sql-9': 'customer_id',
  'analyst-sql-10': 'cohort, activity_month',
  'analyst-sql-12': 'month, region',
  'analyst-sql-depth-8': 'day',
};
export const analystCompilerSqlQuestions = compilerSql.map((task) => ({
  id: task.id, title: titles[task.id], track: 'sql', topic: sqlTopics[task.id], analystCompiler: true,
  difficulty: task.id.endsWith('-2') || task.id.endsWith('-5') || task.id.endsWith('-7') || task.id.endsWith('-9') ? 'Medium' : 'Hard',
  description: titles[task.id] + '. ' + (task.detail || '') + ' Return columns ' + task.columns + '.' +
    (sqlOrdering[task.id] ? ' Order by ' + sqlOrdering[task.id] + '.' : ''),
  starterCode: '-- Write your SQL query here\n',
  schemaSql: compilerSchema(task.tables),
  sqlTestCases: [0, 1, 2].map((variant) => ({ schemaSql: compilerSchema(task.tables, variant), hidden: variant > 0 })),
  expectedQuery: task.query, solution: task.query,
  examples: [{ input: tableText(task.tables), output: sqlOutputs[task.id] || 'No rows' }],
}));

const libraryTopics = ['Data Cleaning', 'Joins & Subqueries', 'Grouping & Aggregation', 'Grouping & Aggregation',
  'DataFrames', 'Data Cleaning', 'Data Cleaning', 'NumPy Arrays', 'Time Series'];
const pythonHints = {
  'analyst-python-3': 'Use csv.DictReader and catch conversion errors per row.',
  'analyst-python-4': 'zip(*matrix) gives columns. A nested comprehension can flatten rows.',
  'analyst-python-6': 'Subtract the set of actual names from the set of required names.',
  'analyst-python-7': 'Use setdefault or defaultdict to collect order IDs per customer.',
  'analyst-library-1': 'Read the text with StringIO and use to_datetime with errors="coerce".',
  'analyst-library-2': 'merge(validate="many_to_one") checks the customer keys.',
  'analyst-library-3': 'Group by month and region, then sum revenue.',
  'analyst-library-4': 'Aggregate first, then use rank(method="dense", ascending=False) within each category.',
  'analyst-library-5': 'pivot_table can sum duplicate month-region combinations.',
  'analyst-library-6': 'Sort timestamps stably before drop_duplicates(keep="last").',
  'analyst-library-7': 'Use groupby and transform("median") with fillna.',
  'analyst-library-8': 'Use NumPy mean and std, checking for zero standard deviation.',
  'analyst-library-9': 'Reindex to daily dates before rolling(7, min_periods=1).',
  'analyst-library-depth-11': 'Find each customer’s earliest week with groupby and transform.',
  'analyst-library-depth-12': 'Add axes with x[:, None] and x[None, :] to broadcast.',
  'analyst-library-depth-14': 'scipy.stats.ttest_ind accepts equal_var=False for Welch’s test.',
};

function pythonLiteral(value, depth = 0) {
  if (value === null) return 'None';
  if (typeof value === 'boolean') return value ? 'True' : 'False';
  if (typeof value !== 'object') return JSON.stringify(value);
  const array = Array.isArray(value);
  const entries = array ? value.map((item) => pythonLiteral(item, depth + 1)) :
    Object.entries(value).map(([key, item]) => JSON.stringify(key) + ': ' + pythonLiteral(item, depth + 1));
  const [open, close] = array ? ['[', ']'] : ['{', '}'];
  if (!entries.length) return open + close;
  if (entries.every((entry) => !entry.includes('\n')) && entries.join(', ').length < 60) {
    return open + entries.join(', ') + close;
  }
  const indent = '    '.repeat(depth + 1);
  return open + '\n' + indent + entries.join(',\n' + indent) + '\n' + '    '.repeat(depth) + close;
}

export const analystCompilerPythonQuestions = compilerPython.map((task) => {
  const library = task.id.startsWith('analyst-library-');
  const signature = task.contract.match(/Define (solve\([^)]*\))/)?.[1] || 'solve(values)';
  const visible = task.testCases[0];
  const topic = task.id.startsWith('analyst-library-depth-')
    ? (task.id.endsWith('12') ? 'NumPy Arrays' : task.id.endsWith('14') ? 'Statistics' : 'Time Series')
    : library ? libraryTopics[Number(task.id.split('-').at(-1)) - 1] : 'Arrays';
  return {
    id: task.id, title: titles[task.id], track: library ? 'python-libraries' : 'python', topic,
    analystCompiler: true, difficulty: library ? 'Medium' : 'Easy',
    description: task.contract, packages: task.packages || [],
    hints: [pythonHints[task.id]],
    starterCode: { python: 'def ' + signature + ':\n    # Write your solution here\n    pass\n' },
    testCases: task.testCases,
    examples: [{
      input: 'solve(' + visible.input.map((value) => pythonLiteral(value)).join(', ') + ')',
      output: pythonLiteral(visible.expected),
    }],
    solution: { python: task.solution, explanation: 'Compare the returned value with the example and test edge cases.' },
  };
});
