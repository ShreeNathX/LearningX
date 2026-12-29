const alternatives = {
  'sql-01': {
    brute: 'SELECT (SELECT DISTINCT salary FROM Employee ORDER BY salary DESC LIMIT 1 OFFSET 1) AS SecondHighestSalary;',
    optimized: 'SELECT MAX(salary) AS SecondHighestSalary FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);'
  },
  'sql-02': {
    brute: 'SELECT DISTINCT p.email FROM Person p WHERE (SELECT COUNT(p2.email) FROM Person p2 WHERE p2.email = p.email) > 1;',
    optimized: 'SELECT email FROM Person GROUP BY email HAVING COUNT(email) > 1;'
  },
  'sql-03': {
    brute: 'SELECT e.name AS Employee FROM Employee e WHERE e.salary > (SELECT m.salary FROM Employee m WHERE m.id = e.managerId);',
    optimized: 'SELECT e.name AS Employee FROM Employee e JOIN Employee m ON e.managerId = m.id WHERE e.salary > m.salary;'
  },
  'sql-04': {
    brute: 'SELECT c.name AS Customers FROM Customers c WHERE (SELECT COUNT(*) FROM Orders o WHERE o.customerId = c.id) = 0;',
    optimized: 'SELECT c.name AS Customers FROM Customers c LEFT JOIN Orders o ON c.id = o.customerId WHERE o.customerId IS NULL;'
  },
  'sql-05': {
    brute: 'SELECT d.name AS Department, e.name AS Employee, e.salary AS Salary FROM Employee e JOIN Department d ON e.departmentId = d.id WHERE e.salary = (SELECT MAX(e2.salary) FROM Employee e2 WHERE e2.departmentId = e.departmentId);',
    optimized: 'WITH Ranked AS (SELECT departmentId, name, salary, DENSE_RANK() OVER (PARTITION BY departmentId ORDER BY salary DESC) AS rnk FROM Employee) SELECT d.name AS Department, r.name AS Employee, r.salary AS Salary FROM Ranked r JOIN Department d ON r.departmentId = d.id WHERE r.rnk = 1;'
  },
  'sql-practice-067': {
    brute: 'SELECT (SELECT DISTINCT salary FROM Employees WHERE salary IS NOT NULL ORDER BY salary DESC LIMIT 1 OFFSET 1) AS second_highest_salary;',
    optimized: 'SELECT MAX(salary) AS second_highest_salary FROM Employees WHERE salary < (SELECT MAX(salary) FROM Employees);'
  },
  'sql-practice-031': {
    brute: 'SELECT DISTINCT e.department_id, (SELECT COUNT(*) FROM Employees x WHERE x.department_id IS e.department_id) AS employee_count FROM Employees e;',
    optimized: 'SELECT department_id, COUNT(*) AS employee_count FROM Employees GROUP BY department_id;'
  },
  'sql-practice-053': {
    brute: 'SELECT c.customer_id, c.customer_name FROM Customers c WHERE (SELECT COUNT(*) FROM Orders o WHERE o.customer_id = c.customer_id) = 0;',
    optimized: 'SELECT c.customer_id, c.customer_name FROM Customers c WHERE NOT EXISTS (SELECT 1 FROM Orders o WHERE o.customer_id = c.customer_id);'
  },
  'sql-practice-054': {
    brute: 'SELECT e.employee_name AS employee, (SELECT m.employee_name FROM Employees m WHERE m.employee_id = e.manager_id) AS manager FROM Employees e;',
    optimized: 'SELECT e.employee_name AS employee, m.employee_name AS manager FROM Employees e LEFT JOIN Employees m ON m.employee_id = e.manager_id;'
  },
  'sql-practice-111': {
    brute: 'SELECT e.employee_id, e.employee_name, e.department_id, e.salary FROM Employees e WHERE e.salary IS NOT NULL AND (SELECT COUNT(DISTINCT x.salary) FROM Employees x WHERE x.department_id IS e.department_id AND x.salary > e.salary) < 3;',
    optimized: 'WITH ranked AS (SELECT employee_id, employee_name, department_id, salary, DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS salary_rank FROM Employees WHERE salary IS NOT NULL) SELECT employee_id, employee_name, department_id, salary FROM ranked WHERE salary_rank <= 3;'
  },
  'sql-practice-112': {
    brute: 'SELECT e.department_id, e.salary FROM Employees e WHERE e.salary IS NOT NULL AND (SELECT COUNT(DISTINCT x.salary) FROM Employees x WHERE x.department_id IS e.department_id AND x.salary > e.salary) = 1;',
    optimized: 'WITH ranked AS (SELECT department_id, salary, DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS salary_rank FROM Employees WHERE salary IS NOT NULL) SELECT department_id, salary FROM ranked WHERE salary_rank = 2;'
  },
  'sql-practice-113': {
    brute: 'SELECT e.employee_id, e.salary, (SELECT SUM(COALESCE(x.salary, 0)) FROM Employees x WHERE x.employee_id <= e.employee_id) AS running_salary FROM Employees e ORDER BY e.employee_id;',
    optimized: 'SELECT employee_id, salary, SUM(COALESCE(salary, 0)) OVER (ORDER BY employee_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_salary FROM Employees;'
  },
  'prog-01': {
    brute: 'def reverse_string(s: str) -> str:\n    result = ""\n    for char in s:\n        result = char + result\n    return result',
    optimized: 'def reverse_string(s: str) -> str:\n    return s[::-1]'
  },
  'prog-07': {
    brute: 'def second_largest(nums: list) -> int:\n    unique = sorted(set(nums))\n    return unique[-2] if len(unique) >= 2 else -1',
    optimized: 'def second_largest(nums: list) -> int:\n    first = second = None\n    for value in nums:\n        if first is None or value > first:\n            second, first = first, value\n        elif value != first and (second is None or value > second):\n            second = value\n    return second if second is not None else -1'
  }
};

// Preserve quoted text while placing SQL clauses on separate lines.
export function formatSqlSolution(sql) {
  if (!sql) return '';
  const tokens = sql.match(/'(?:''|[^'])*'|"(?:""|[^"])*"|\b[A-Za-z_]\w*\b|\s+|./gs) || [];
  const clauses = new Set(['SELECT', 'FROM', 'WHERE', 'GROUP', 'HAVING', 'ORDER', 'LIMIT', 'OFFSET', 'LEFT', 'INNER', 'CROSS', 'JOIN', 'UNION', 'ON']);
  let result = '', space = false, depth = 0, previous = '';
  for (const token of tokens) {
    if (/^\s+$/.test(token)) { space = true; continue; }
    const upper = token.toUpperCase();
    const joined = upper === 'JOIN' && ['LEFT', 'INNER', 'CROSS', 'OUTER'].includes(previous);
    if (clauses.has(upper) && !joined && result && !result.endsWith('(')) {
      result = result.trimEnd() + '\n' + '  '.repeat(depth);
    } else if (space && result && !/\s$/.test(result)) {
      result += ' ';
    }
    result += clauses.has(upper) ? upper : token;
    if (upper === 'SELECT') result += '\n' + '  '.repeat(depth + 1);
    if (token === '(') depth++;
    if (token === ')') depth = Math.max(0, depth - 1);
    previous = upper;
    space = false;
  }
  return result.trim();
}

export function getReferenceSolutions(question) {
  const pair = alternatives[question.id];
  const format = (code) => question.track === 'sql' ? formatSqlSolution(code) : code;
  if (pair) return [
    { label: 'Brute Force', code: format(pair.brute) },
    { label: 'Optimised', code: format(pair.optimized) }
  ];
  const code = question.track === 'sql' ? question.solution : question.solution?.python;
  return code ? [{ label: 'Reference Solution', code: format(code) }] : [];
}
