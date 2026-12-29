import { sqlExercises, pythonExercises, getPracticeTables } from './analystExercises.js';
import { referenceExamples } from './analystReferenceExamples.js';

const sqlLinks = {
  1: 'sql-practice-053', 4: 'da-sql-02', 7: 'sql-practice-146',
};
const pythonLinks = { 1: 'prog-11', 2: 'prog-27', 5: 'prog-70' };

export const compilerLinks = Object.fromEntries([
  ...Array.from({ length: 12 }, (_, i) => {
    const n = i + 1;
    return ['sql-practical-sql-' + n, sqlLinks[n] || 'analyst-sql-' + n];
  }),
  ...Array.from({ length: 7 }, (_, i) => {
    const n = i + 1;
    return ['python-fundamentals-practical-coding-' + n, pythonLinks[n] || 'analyst-python-' + n];
  }),
  ...Array.from({ length: 9 }, (_, i) => {
    const n = i + 1;
    return ['python-libraries-for-analysis-practical-coding-' + n, 'analyst-library-' + n];
  }),
  ...[6, 7, 8].map((n) => ['additional-interview-rounds-sql-depth-' + n, 'analyst-sql-depth-' + n]),
  ...[11, 12, 14].map((n) => ['additional-interview-rounds-python-libraries-depth-' + n, 'analyst-library-depth-' + n]),
]);

const sqlDepth = [
  [6, ['Orders'], 'customer_id, longest_streak'],
  [7, ['Orders', 'OrderItems', 'Products'], 'customer_id'],
  [8, ['Orders', 'OrderItems'], 'day, revenue, prior_week'],
];
export const compilerSql = [
  ...Object.entries(sqlExercises).filter(([id]) => !sqlLinks[Number(id.split('-').at(-1))])
    .map(([id, task]) => ({ ...task, id: compilerLinks[id], sourceId: id })),
  ...sqlDepth.map(([n, tables, columns]) => ({
    id: 'analyst-sql-depth-' + n, sourceId: 'additional-interview-rounds-sql-depth-' + n,
    tables, columns, query: referenceExamples['additional-interview-rounds-sql-depth-' + n],
    detail: n === 7 ? 'Use the Office category and completed orders.' :
      n === 8 ? 'Use completed orders. Return NULL when the prior week has no sales.' : 'Use completed orders and count distinct calendar days.',
  })),
];

// Keep example tables compact while preserving the relationships between them.
const names = ['Customers', 'Orders', 'OrderItems', 'Products', 'Targets', 'Salaries', 'CustomerHistory'];
const sample = Object.fromEntries(getPracticeTables(names).map((table) => [table.name, {
  columns: table.columns, rows: table.rows.map((row) => [...row]),
}]));
sample.Orders.rows = sample.Orders.rows.slice(0, 15);
sample.OrderItems.rows = sample.OrderItems.rows.filter((row) => row[0] <= 115 && ![105, 112].includes(row[0]));
sample.Products.rows[4][1] = 'Home';
sample.Products.rows.push([6,'Home','Chair'], [7,'Home','Monitor'], [8,'Home','Table'], [9,'Home','Mouse'], [10,'Home','Clock']);
sample.OrderItems.rows.find((row) => row[0] === 101 && row[1] === 2)[1] = 3;
sample.OrderItems.rows.find((row) => row[0] === 103)[1] = 4;
sample.Targets.rows.push(['2025-04','East',160]);
sample.CustomerHistory.rows.push([7,5,'West','2025-01-06'],[8,6,'East','2025-01-07'],[9,7,'North','2025-01-08'],[10,8,'West','2025-01-09']);

export function compilerSchema(tables, variant = 0) {
  const quote = (value) => typeof value === 'number' ? String(value) : "'" + String(value).replaceAll("'", "''") + "'";
  let sql = tables.map((name) => {
    const { columns, rows } = sample[name];
    const fields = columns.map((column, i) => column + (typeof rows[0][i] === 'number' ? ' INTEGER' : ' TEXT'));
    return 'CREATE TABLE ' + name + ' (' + fields.join(', ') + ');\n\nINSERT INTO ' + name +
      ' VALUES ' + rows.map((row) => '(' + row.map(quote).join(', ') + ')').join(',\n') + ';';
  }).join('\n\n');
  if (variant === 1) {
    if (tables.includes('Orders')) sql += '\nDELETE FROM Orders WHERE order_id IN (103, 109, 115);';
    if (tables.includes('OrderItems')) sql += '\nDELETE FROM OrderItems WHERE order_id IN (103, 109, 115);';
    if (tables.includes('Salaries')) sql += '\nUPDATE Salaries SET salary = salary + 5 WHERE employee_id IN (2, 6);';
    if (tables.includes('CustomerHistory')) sql += '\nDELETE FROM CustomerHistory WHERE record_id = 5;';
  }
  if (variant === 2) {
    if (tables.includes('Customers')) sql += "\nINSERT INTO Customers VALUES (13, 'North', '2025-03-15', 'Retail');";
    if (tables.includes('Orders')) sql += "\nINSERT INTO Orders VALUES (117, 13, '2025-03-16', 'Completed', 'Web');";
    if (tables.includes('OrderItems')) sql += '\nINSERT INTO OrderItems VALUES (117, 5, 2, 25, 15);';
    if (tables.includes('Salaries')) sql += "\nINSERT INTO Salaries VALUES (11, 'HR', 90);";
    if (tables.includes('CustomerHistory')) sql += "\nINSERT INTO CustomerHistory VALUES (7, 4, 'West', '2025-02-01');";
  }
  return sql;
}

export function compilerTableExamples(tables) {
  return tables.map((name) => ({ name, ...sample[name] }));
}

const pythonDepth = [
  {
    n: 11, packages: ['pandas'], contract: 'Define solve(rows). Each row has customer_id and week (ISO week-start date). Return records with cohort, week, active and retention, sorted by cohort and week. Cohort is the first week; retention is rounded to four decimals.',
    tests: [
      [[[{customer_id:1,week:'2025-01-06'},{customer_id:2,week:'2025-01-06'},{customer_id:1,week:'2025-01-13'}]], [{cohort:'2025-01-06',week:'2025-01-06',active:2,retention:1},{cohort:'2025-01-06',week:'2025-01-13',active:1,retention:0.5}]],
      [[[]], []],
      [[[{customer_id:3,week:'2025-02-03'},{customer_id:3,week:'2025-02-03'}]], [{cohort:'2025-02-03',week:'2025-02-03',active:1,retention:1}]],
    ],
    solution: `import pandas as pd

def solve(rows):
    if not rows: return []
    df = pd.DataFrame(rows).drop_duplicates()
    df["cohort"] = df.groupby("customer_id")["week"].transform("min")
    sizes = df.groupby("cohort")["customer_id"].nunique()
    result = df.groupby(["cohort", "week"])["customer_id"].nunique().reset_index(name="active")
    result["retention"] = (result["active"] / result["cohort"].map(sizes)).round(4)
    return result.to_dict("records")`,
  },
  {
    n: 12, packages: ['numpy'], contract: 'Define solve(values). Return a square list where cell [i][j] is values[i] minus values[j].',
    tests: [[[[120,150,110]], [[0,-30,10],[30,0,40],[-10,-40,0]]], [[[]], []], [[[5]], [[0]]]],
    solution: `import numpy as np

def solve(values):
    x = np.array(values)
    return (x[:, None] - x[None, :]).tolist()`,
  },
  {
    n: 14, packages: ['scipy'], contract: 'Define solve(first, second). Return the two-sided Welch t-test p-value rounded to six decimals for independent numeric samples.',
    tests: [[[[120,150,110,135],[90,105,100,115]], 0.050616], [[[1,2,3],[1,2,3]], 1], [[[1,2,3],[4,5,6]], 0.021312]],
    solution: `from scipy.stats import ttest_ind

def solve(first, second):
    return round(float(ttest_ind(first, second, equal_var=False).pvalue), 6)`,
  },
];

export const compilerPython = [
  ...Object.entries(pythonExercises).filter(([id]) => !pythonLinks[Number(id.split('-').at(-1))] || id.startsWith('python-libraries-'))
    .map(([sourceId, task]) => ({ ...task, id: compilerLinks[sourceId], sourceId }))
    .filter((task) => task.id),
  ...pythonDepth.map(({ n, ...task }) => ({
    ...task, id: 'analyst-library-depth-' + n, sourceId: 'additional-interview-rounds-python-libraries-depth-' + n,
    testCases: task.tests.map(([input, expected], i) => ({ input, expected, hidden: i > 0 })),
  })),
];
