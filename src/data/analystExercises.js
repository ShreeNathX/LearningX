const tables = {
  Customers: {
    columns: ['customer_id', 'region', 'signup_date', 'segment'],
    rows: [
      [1,'East','2025-01-01','Retail'], [2,'West','2025-01-03','Business'],
      [3,'East','2025-01-05','Retail'], [4,'North','2025-01-09','Retail'],
      [5,'West','2025-01-14','Business'], [6,'East','2025-02-01','Retail'],
      [7,'North','2025-02-05','Business'], [8,'West','2025-02-12','Retail'],
      [9,'East','2025-02-20','Retail'], [10,'North','2025-03-01','Business'],
      [11,'West','2025-03-07','Retail'], [12,'East','2025-03-11','Retail'],
    ],
  },
  Orders: {
    columns: ['order_id','customer_id','order_date','status','channel'],
    rows: [
      [101,1,'2025-01-02','Completed','Web'], [102,1,'2025-01-03','Completed','Web'],
      [103,1,'2025-01-04','Completed','Store'], [104,2,'2025-01-10','Completed','Store'],
      [105,3,'2025-01-20','Cancelled','Web'], [106,4,'2025-01-22','Completed','Web'],
      [107,2,'2025-02-02','Completed','Web'], [108,5,'2025-02-05','Completed','Store'],
      [109,6,'2025-02-08','Completed','Web'], [110,7,'2025-02-10','Completed','Store'],
      [111,1,'2025-02-15','Completed','Web'], [112,8,'2025-02-20','Cancelled','Web'],
      [113,9,'2025-03-01','Completed','Web'], [114,10,'2025-03-03','Completed','Store'],
      [115,2,'2025-03-08','Completed','Store'], [116,6,'2025-03-12','Completed','Web'],
    ],
  },
  OrderItems: {
    columns: ['order_id','product_id','quantity','unit_price','unit_cost'],
    rows: [
      [101,1,2,20,12], [101,2,1,30,18], [102,2,2,30,18], [103,1,1,20,12],
      [104,3,3,15,9], [105,4,1,40,25], [106,1,2,20,12], [107,1,3,20,12],
      [108,2,1,30,18], [109,3,2,15,9], [110,4,2,40,25], [111,1,1,20,12],
      [112,2,1,30,18], [113,2,3,30,18], [114,4,1,40,25], [115,3,2,15,9],
      [116,1,2,20,12],
    ],
  },
  Products: {
    columns: ['product_id','category','product_name'],
    rows: [[1,'Home','Lamp'],[2,'Home','Shelf'],[3,'Office','Pen'],[4,'Office','Desk'],[5,'Office','Chair']],
  },
  Targets: {
    columns: ['month','region','revenue_target'],
    rows: [
      ['2025-01','East',150],['2025-01','West',100],['2025-01','North',100],
      ['2025-02','East',180],['2025-02','West',120],['2025-02','North',110],
      ['2025-03','East',130],['2025-03','West',100],['2025-03','North',100],
    ],
  },
  Salaries: {
    columns: ['employee_id','department','salary'],
    rows: [[1,'Sales',100],[2,'Sales',90],[3,'Sales',90],[4,'Sales',70],
      [5,'IT',120],[6,'IT',110],[7,'IT',110],[8,'IT',80],[9,'HR',75],[10,'HR',70]],
  },
  CustomerHistory: {
    columns: ['record_id','customer_id','region','updated_at'],
    rows: [[1,1,'West','2025-01-01'],[2,1,'East','2025-01-02'],[3,2,'West','2025-01-03'],
      [4,3,'North','2025-01-04'],[5,3,'East','2025-01-04'],[6,4,'North','2025-01-05']],
  },
};

function sqlValue(value) {
  return value === null ? 'NULL' : typeof value === 'number' ? String(value) : "'" + String(value).replaceAll("'", "''") + "'";
}

export function makeSchema(names, variant = 0) {
  let sql = names.map((name) => {
    const { columns, rows } = tables[name];
    const fields = columns.map((column, index) => column + (typeof rows[0][index] === 'number' ? ' INTEGER' : ' TEXT'));
    return 'CREATE TABLE ' + name + ' (' + fields.join(', ') + ');\nINSERT INTO ' + name +
      ' VALUES ' + rows.map((row) => '(' + row.map(sqlValue).join(', ') + ')').join(',\n') + ';';
  }).join('\n');
  if (variant === 1) {
    if (names.includes('Orders')) sql += "\nDELETE FROM Orders WHERE order_id IN (103, 109, 115);";
    if (names.includes('OrderItems')) sql += "\nDELETE FROM OrderItems WHERE order_id IN (103, 109, 115);";
    if (names.includes('Salaries')) sql += "\nUPDATE Salaries SET salary = salary + 5 WHERE employee_id IN (2, 6);";
    if (names.includes('CustomerHistory')) sql += "\nDELETE FROM CustomerHistory WHERE record_id = 5;";
  }
  if (variant === 2) {
    if (names.includes('Customers')) sql += "\nINSERT INTO Customers VALUES (13, 'North', '2025-03-15', 'Retail');";
    if (names.includes('Orders')) sql += "\nINSERT INTO Orders VALUES (117, 13, '2025-03-16', 'Completed', 'Web');";
    if (names.includes('OrderItems')) sql += "\nINSERT INTO OrderItems VALUES (117, 5, 2, 25, 15);";
    if (names.includes('Salaries')) sql += "\nINSERT INTO Salaries VALUES (11, 'HR', 90);";
    if (names.includes('CustomerHistory')) sql += "\nINSERT INTO CustomerHistory VALUES (7, 4, 'West', '2025-02-01');";
  }
  return sql;
}

export function getPracticeTables(names) {
  return names.map((name) => ({ name, ...tables[name] }));
}

const sales = `SELECT o.order_id, o.customer_id, o.order_date, c.region, i.product_id,
  i.quantity * i.unit_price AS revenue
FROM Orders o JOIN Customers c ON c.customer_id = o.customer_id
JOIN OrderItems i ON i.order_id = o.order_id WHERE o.status = 'Completed'`;

const sqlTasks = [
  { tables: ['Customers','Orders'], columns: 'customer_id, region', query: `SELECT c.customer_id, c.region FROM Customers c
WHERE NOT EXISTS (SELECT 1 FROM Orders o WHERE o.customer_id = c.customer_id)
ORDER BY c.customer_id;` },
  { tables: ['Salaries'], columns: 'department, employee_id, salary', detail: 'Return all employees tied at the second distinct salary.', query: `WITH ranked AS (
  SELECT *, DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS r FROM Salaries
)
SELECT department, employee_id, salary FROM ranked WHERE r = 2 ORDER BY department, employee_id;` },
  { tables: ['Orders','Customers','OrderItems','Products'], columns: 'region, product_id, revenue', detail: 'Use completed orders and include ties at rank three.', query: `WITH sales AS (${sales}
), totals AS (
  SELECT region, product_id, SUM(revenue) AS revenue FROM sales GROUP BY region, product_id
), ranked AS (
  SELECT *, DENSE_RANK() OVER (PARTITION BY region ORDER BY revenue DESC) AS r FROM totals
)
SELECT region, product_id, revenue FROM ranked WHERE r <= 3 ORDER BY region, revenue DESC, product_id;` },
  { tables: ['Orders','Customers','OrderItems'], columns: 'month, revenue, growth', detail: 'Use completed orders. Growth is a decimal ratio or NULL when prior revenue is zero or absent. Include months with sales.', query: `WITH sales AS (${sales}
), monthly AS (
  SELECT strftime('%Y-%m', order_date) AS month, SUM(revenue) AS revenue FROM sales GROUP BY 1
), previous AS (
  SELECT *, LAG(revenue) OVER (ORDER BY month) AS prior FROM monthly
)
SELECT month, revenue, ROUND(1.0 * (revenue - prior) / NULLIF(prior, 0), 4) AS growth
FROM previous ORDER BY month;` },
  { tables: ['Orders'], columns: 'customer_id', detail: 'Use completed orders; count each calendar day once.', query: `WITH days AS (SELECT DISTINCT customer_id, order_date AS d FROM Orders WHERE status = 'Completed')
SELECT DISTINCT a.customer_id FROM days a JOIN days b ON b.customer_id = a.customer_id AND b.d = date(a.d, '+1 day')
JOIN days c ON c.customer_id = a.customer_id AND c.d = date(a.d, '+2 days') ORDER BY a.customer_id;` },
  { tables: ['Orders','OrderItems','Products'], columns: 'product_id', detail: 'Use completed orders in January through March 2025.', query: `SELECT i.product_id FROM OrderItems i JOIN Orders o ON o.order_id = i.order_id
WHERE o.status = 'Completed' AND o.order_date >= '2025-01-01' AND o.order_date < '2025-04-01'
GROUP BY i.product_id HAVING COUNT(DISTINCT strftime('%Y-%m', o.order_date)) = 3 ORDER BY i.product_id;` },
  { tables: ['CustomerHistory'], columns: 'customer_id, region, updated_at', detail: 'For equal timestamps, keep the larger record_id.', query: `WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC, record_id DESC) AS r FROM CustomerHistory
)
SELECT customer_id, region, updated_at FROM ranked WHERE r = 1 ORDER BY customer_id;` },
  { tables: ['Orders','Customers','OrderItems'], columns: 'day, revenue, running_total, moving_average', detail: 'Use completed sales. Fill missing days between the first and last sale with zero; average up to seven available calendar days, rounded to two decimals.', query: `WITH RECURSIVE sales AS (${sales}
), daily AS (
  SELECT order_date AS day, SUM(revenue) AS revenue FROM sales GROUP BY 1
), days(day) AS (
  SELECT MIN(day) FROM daily UNION ALL SELECT date(day, '+1 day') FROM days WHERE day < (SELECT MAX(day) FROM daily)
), filled AS (
  SELECT d.day, COALESCE(s.revenue, 0) AS revenue FROM days d LEFT JOIN daily s ON s.day = d.day
)
SELECT day, revenue, SUM(revenue) OVER (ORDER BY day) AS running_total,
ROUND(AVG(revenue) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW), 2) AS moving_average
FROM filled ORDER BY day;` },
  { tables: ['Orders','Customers'], columns: 'customer_id, first_order, last_order', detail: 'Return dates for customers with at least one completed order.', query: `SELECT customer_id, MIN(order_date) AS first_order, MAX(order_date) AS last_order
FROM Orders WHERE status = 'Completed' GROUP BY customer_id ORDER BY customer_id;` },
  { tables: ['Customers','Orders'], columns: 'cohort, activity_month, active_customers, cohort_size, retention', detail: 'Cohort is signup month. Count distinct customers with completed orders in each activity month; retention is a ratio rounded to four decimals.', query: `WITH cohorts AS (
  SELECT strftime('%Y-%m', signup_date) AS cohort, COUNT(*) AS cohort_size FROM Customers GROUP BY 1
), activity AS (
  SELECT strftime('%Y-%m', c.signup_date) AS cohort, strftime('%Y-%m', o.order_date) AS activity_month,
  COUNT(DISTINCT c.customer_id) AS active_customers FROM Customers c JOIN Orders o ON o.customer_id = c.customer_id
  WHERE o.status = 'Completed' GROUP BY 1, 2
)
SELECT a.cohort, a.activity_month, a.active_customers, c.cohort_size,
ROUND(1.0 * a.active_customers / c.cohort_size, 4) AS retention
FROM activity a JOIN cohorts c ON c.cohort = a.cohort ORDER BY a.cohort, a.activity_month;` },
  { tables: ['Customers','Orders'], columns: 'converted, eligible, conversion', detail: 'All customers are eligible. Count a completed order from signup day through day 29; round the ratio to four decimals.', query: `WITH flags AS (
  SELECT c.customer_id, EXISTS (SELECT 1 FROM Orders o WHERE o.customer_id = c.customer_id
  AND o.status = 'Completed' AND o.order_date >= c.signup_date AND o.order_date < date(c.signup_date, '+30 days')) AS converted
  FROM Customers c
)
SELECT SUM(converted) AS converted, COUNT(*) AS eligible,
ROUND(1.0 * SUM(converted) / NULLIF(COUNT(*), 0), 4) AS conversion FROM flags;` },
  { tables: ['Customers','Orders','OrderItems','Targets'], columns: 'month, region, revenue, revenue_target', detail: 'Return every target row, treating absent completed sales as zero.', query: `WITH sales AS (${sales}
), totals AS (
  SELECT strftime('%Y-%m', order_date) AS month, region, SUM(revenue) AS revenue FROM sales GROUP BY 1, 2
)
SELECT t.month, t.region, COALESCE(s.revenue, 0) AS revenue, t.revenue_target
FROM Targets t LEFT JOIN totals s ON s.month = t.month AND s.region = t.region ORDER BY t.month, t.region;` },
];

export const sqlExercises = Object.fromEntries(sqlTasks.map((task, index) => [
  'sql-practical-sql-' + (index + 1),
  { ...task, language: 'sql', starter: '-- Write your SQL query here\n', schemaSql: makeSchema(task.tables),
    testCases: [0, 1, 2].map((variant) => ({ schemaSql: makeSchema(task.tables, variant), hidden: variant > 0 })) },
]));

const pythonTasks = [
  {
    contract: 'Define solve(categories). Return a dictionary mapping each category to its count.',
    tests: [[[['Home','Office','Home','Food']], {Home:2,Office:1,Food:1}], [[[]], {}], [[['A','A','A']], {A:3}]],
    solution: `def solve(categories):
    counts = {}
    for category in categories:
        counts[category] = counts.get(category, 0) + 1
    return counts`,
  },
  {
    contract: 'Define solve(first, second). Return the sorted unique IDs present in both lists.',
    tests: [[[[3,1,2,2],[2,3,4]], [2,3]], [[[],[1]], []], [[[5,5],[5]], [5]]],
    solution: `def solve(first, second):
    return sorted(set(first) & set(second))`,
  },
  {
    contract: 'Define solve(text). CSV has headers order_id,amount. Return {"valid": [{"order_id": int, "amount": float}], "rejected": [line numbers]}. Reject missing or invalid numbers. The header is line 1.',
    tests: [[['order_id,amount\n1,12.5\n2,bad\n3,8'], {valid:[{order_id:1,amount:12.5},{order_id:3,amount:8}],rejected:[3]}],
      [['order_id,amount\n4,'], {valid:[],rejected:[2]}], [['order_id,amount'], {valid:[],rejected:[]}]],
    solution: `import csv
from io import StringIO

def solve(text):
    valid, rejected = [], []
    for line, row in enumerate(csv.DictReader(StringIO(text)), start=2):
        try:
            valid.append({"order_id": int(row["order_id"]), "amount": float(row["amount"])})
        except (ValueError, TypeError, KeyError):
            rejected.append(line)
    return {"valid": valid, "rejected": rejected}`,
  },
  {
    contract: 'Define solve(matrix). Return {"flat": [...], "rows": [row sums], "columns": [column sums]}. An empty matrix returns empty lists.',
    tests: [[[[[1,2],[3,4]]], {flat:[1,2,3,4],rows:[3,7],columns:[4,6]}],
      [[[]], {flat:[],rows:[],columns:[]}], [[[[5,6,7]]], {flat:[5,6,7],rows:[18],columns:[5,6,7]}]],
    solution: `def solve(matrix):
    return {"flat": [v for row in matrix for v in row],
            "rows": [sum(row) for row in matrix],
            "columns": [sum(col) for col in zip(*matrix)]}`,
  },
  {
    contract: 'Define solve(values). Return the length in days of the longest strictly increasing consecutive run. Empty input has length 0.',
    tests: [[[[3,4,5,2,3]], 3], [[[]], 0], [[[4,4,4]], 1]],
    solution: `def solve(values):
    best = run = 0
    for i, value in enumerate(values):
        run = run + 1 if i and value > values[i - 1] else 1
        best = max(best, run)
    return best`,
  },
  {
    contract: 'Define solve(actual, required). Return a sorted list of missing required column names.',
    tests: [[[[ 'id','date'], ['id','amount','date']], ['amount']], [[['a'],['a']], []], [[[],['b','a']], ['a','b']]],
    solution: `def solve(actual, required):
    return sorted(set(required) - set(actual))`,
  },
  {
    contract: 'Define solve(orders). Each order has customer_id and order_id. Return a dictionary from customer ID to the list of order IDs in input order. Keys may be strings in the displayed result.',
    tests: [[[[{customer_id:1,order_id:10},{customer_id:2,order_id:11},{customer_id:1,order_id:12}]], {'1':[10,12],'2':[11]}],
      [[[]], {}], [[[{customer_id:3,order_id:9}]], {'3':[9]}]],
    solution: `def solve(orders):
    result = {}
    for order in orders:
        result.setdefault(str(order["customer_id"]), []).append(order["order_id"])
    return result`,
  },
];

const pandasTasks = [
  {
    contract: 'Define solve(text). Read CSV text with headers id,date. Parse ISO dates, reject invalid dates and return {"valid": [ids], "rejected": [ids]} in input order.',
    tests: [[['id,date\n1,2025-01-01\n2,bad'], {valid:[1],rejected:[2]}],
      [['id,date'], {valid:[],rejected:[]}], [['id,date\n3,2025-02-01'], {valid:[3],rejected:[]}]],
    solution: `import pandas as pd
from io import StringIO

def solve(text):
    df = pd.read_csv(StringIO(text))
    dates = pd.to_datetime(df["date"], errors="coerce", format="ISO8601")
    return {"valid": df.loc[dates.notna(), "id"].tolist(),
            "rejected": df.loc[dates.isna(), "id"].tolist()}`,
  },
  {
    contract: 'Define solve(orders, customers). Merge on customer_id, requiring unique customers. Return the list of matched order_id values in input order. Raise ValueError for duplicate customer IDs.',
    tests: [[[[{order_id:1,customer_id:2},{order_id:2,customer_id:3}],[{customer_id:2}]], [1]],
      [[[[{order_id:3,customer_id:1}],[{customer_id:1}]]][0], [3]],
      [[[[{order_id:4,customer_id:9}],[{customer_id:8}]]][0], []]],
    solution: `import pandas as pd

def solve(orders, customers):
    if not orders or not customers: return []
    merged = pd.DataFrame(orders).merge(pd.DataFrame(customers), on="customer_id", validate="many_to_one")
    return merged["order_id"].tolist()`,
  },
  {
    contract: 'Define solve(rows). Each row has month, region and revenue. Return records with those fields, summed and sorted by month then region.',
    tests: [[[[{month:'2025-01',region:'East',revenue:10},{month:'2025-01',region:'East',revenue:5}]], [{month:'2025-01',region:'East',revenue:15}]],
      [[[]], []], [[[{month:'2025-02',region:'West',revenue:7},{month:'2025-01',region:'East',revenue:2}]], [{month:'2025-01',region:'East',revenue:2},{month:'2025-02',region:'West',revenue:7}]]],
    solution: `import pandas as pd

def solve(rows):
    if not rows: return []
    return pd.DataFrame(rows).groupby(["month","region"], as_index=False)["revenue"].sum().to_dict("records")`,
  },
  {
    contract: 'Define solve(rows). Rows have category, product and revenue. Sum by category and product, retain the top two distinct revenue ranks including ties, and return records sorted by category, descending revenue, then product.',
    tests: [[[[{category:'A',product:'x',revenue:10},{category:'A',product:'y',revenue:5},{category:'A',product:'z',revenue:5},{category:'A',product:'w',revenue:1}]], [{category:'A',product:'x',revenue:10},{category:'A',product:'y',revenue:5},{category:'A',product:'z',revenue:5}]],
      [[[]], []], [[[{category:'B',product:'x',revenue:3}]], [{category:'B',product:'x',revenue:3}]]],
    solution: `import pandas as pd

def solve(rows):
    if not rows: return []
    df = pd.DataFrame(rows).groupby(["category","product"], as_index=False)["revenue"].sum()
    rank = df.groupby("category")["revenue"].rank(method="dense", ascending=False)
    return df[rank <= 2].sort_values(["category","revenue","product"], ascending=[True,False,True]).to_dict("records")`,
  },
  {
    contract: 'Define solve(rows). Rows have month, region and revenue. Return a dictionary of month to region-to-total dictionaries; omit missing combinations.',
    tests: [[[[{month:'Jan',region:'East',revenue:4},{month:'Jan',region:'West',revenue:6},{month:'Jan',region:'East',revenue:1}]], {Jan:{East:5,West:6}}],
      [[[]], {}], [[[{month:'Feb',region:'North',revenue:7}]], {Feb:{North:7}}]],
    solution: `import pandas as pd

def solve(rows):
    if not rows: return {}
    df = pd.DataFrame(rows)
    return df.pivot_table(index="month", columns="region", values="revenue", aggfunc="sum").stack().unstack().apply(lambda row: row.dropna().to_dict(), axis=1).to_dict()`,
  },
  {
    contract: 'Define solve(rows). Rows have order_id and timestamp (ISO date). Keep the latest row per order_id; for equal timestamps keep the last input row. Return records sorted by order_id.',
    tests: [[[[{order_id:1,timestamp:'2025-01-01'},{order_id:1,timestamp:'2025-01-03'},{order_id:2,timestamp:'2025-01-02'}]], [{order_id:1,timestamp:'2025-01-03'},{order_id:2,timestamp:'2025-01-02'}]],
      [[[]], []], [[[{order_id:4,timestamp:'2025-01-01'}]], [{order_id:4,timestamp:'2025-01-01'}]]],
    solution: `import pandas as pd

def solve(rows):
    if not rows: return []
    df = pd.DataFrame(rows).sort_values("timestamp", kind="stable")
    return df.drop_duplicates("order_id", keep="last").sort_values("order_id").to_dict("records")`,
  },
  {
    contract: 'Define solve(rows). Rows have group and value, which may be null. Fill null values with their group median; leave null if the group has no values. Return the values in input order.',
    tests: [[[[{group:'A',value:2},{group:'A',value:null},{group:'A',value:6}]], [2,4,6]],
      [[[{group:'B',value:null}]], [null]], [[[]], []]],
    solution: `import pandas as pd

def solve(rows):
    if not rows: return []
    df = pd.DataFrame(rows)
    values = pd.to_numeric(df["value"])
    filled = values.fillna(values.groupby(df["group"]).transform("median"))
    return [None if pd.isna(v) else float(v) for v in filled]`,
  },
  {
    contract: 'Define solve(values). Return population z-scores rounded to six decimals. For a constant list return zeros; for an empty list return [].',
    tests: [[[[1,2,3]], [-1.224745,0,1.224745]], [[[5,5]], [0,0]], [[[]], []]],
    solution: `import numpy as np

def solve(values):
    if not values: return []
    x = np.array(values, dtype=float)
    return np.round((x - x.mean()) / x.std(), 6).tolist() if x.std() else [0] * len(x)`,
  },
  {
    contract: 'Define solve(rows). Rows have ISO day and revenue. Sum by day, fill missing days between the first and last date with zero, and return seven-day trailing averages (up to seven available days), rounded to two decimals.',
    tests: [[[[{day:'2025-01-01',revenue:10},{day:'2025-01-03',revenue:20}]], [10,5,10]],
      [[[]], []], [[[{day:'2025-02-01',revenue:6}]], [6]]],
    solution: `import pandas as pd

def solve(rows):
    if not rows: return []
    df = pd.DataFrame(rows)
    daily = df.groupby(pd.to_datetime(df["day"]))["revenue"].sum().asfreq("D", fill_value=0)
    return daily.rolling(7, min_periods=1).mean().round(2).tolist()`,
  },
];

function makePythonExercise(task, packages = []) {
  return {
    ...task, language: 'python', packages,
    starter: 'def solve(values):\n    # Write your solution here\n    pass\n',
    testCases: task.tests.map(([input, expected], index) => ({ input, expected, hidden: index > 0 })),
  };
}

export const pythonExercises = Object.fromEntries([
  ...pythonTasks.map((task, index) => ['python-fundamentals-practical-coding-' + (index + 1), makePythonExercise(task)]),
  ...pandasTasks.map((task, index) => ['python-libraries-for-analysis-practical-coding-' + (index + 1), makePythonExercise(task, ['pandas', 'numpy'])]),
]);
