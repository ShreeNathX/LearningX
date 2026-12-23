export const sqlPracticeExamples = {
  "sql-practice-001": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-002": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary |\n| Aarav | 72000 |\n| Aisha | 45000 |\n| Amara | 60000 |\n| Ben | 40000 |\n| Beatrice | 90000 |\n| Carlos | 55000 |\n| Diana | 50000 |\n| Ethan | 30000 |\n| Farah | NULL |\n| Grace | -100 |\n| Hannah | 50000 |\n| Mira | 45000 |\n| Alex | 38000 |\n| Jaya | 52000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-003": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_id | employee_name | salary |\n| 1 | Aarav | 72000 |\n| 2 | Aisha | 45000 |\n| 3 | Amara | 60000 |\n| 5 | Beatrice | 90000 |\n| 6 | Carlos | 55000 |\n| 7 | Diana | 50000 |\n| 11 | Hannah | 50000 |\n| 12 | Mira | 45000 |\n| 14 | Jaya | 52000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-004": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name |\n| Aarav |\n| Aisha |\n| Amara |\n| Alex |\n| Jaya |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-005": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary |\n| Beatrice | 90000 |\n| Aarav | 72000 |\n| Amara | 60000 |\n| Carlos | 55000 |\n| Jaya | 52000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-006": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary |\n| Aisha | 45000 |\n| Amara | 60000 |\n| Ben | 40000 |\n| Carlos | 55000 |\n| Diana | 50000 |\n| Ethan | 30000 |\n| Hannah | 50000 |\n| Mira | 45000 |\n| Alex | 38000 |\n| Jaya | 52000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-007": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name |\n| Aarav |\n| Aisha |\n| Amara |\n| Diana |\n| Mira |\n| Alex |\n| Jaya |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-008": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | department_id |\n| Diana | 103 |\n| Ethan | 103 |\n| Farah | 103 |\n| Grace | 104 |\n| Hannah | 104 |\n| Mira | 999 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-009": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | hire_date |\n| Amara | 2024-03-02 |\n| Ethan | 2024-05-15 |\n| Alex | 2024-07-12 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-010": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| third_highest_salary |\n| 60000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-011": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_id | employee_name | salary |\n| 5 | Beatrice | 90000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-012": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary |\n| Aisha | 45000 |\n| Mira | 45000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-013": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name |\n| Aarav |\n| Aisha |\n| Amara |\n| Diana |\n| Ethan |\n| Farah |\n| Grace |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-014": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | hire_date |\n| Jaya | 2026-10-23 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-015": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary |\n| Beatrice | 90000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-016": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_count |\n| 14 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| employee_count |\n| 0 |"
    }
  ],
  "sql-practice-017": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| average_salary |\n| 48223.07692307692 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| average_salary |\n| NULL |"
    }
  ],
  "sql-practice-018": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| maximum_salary |\n| 90000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| maximum_salary |\n| NULL |"
    }
  ],
  "sql-practice-019": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| minimum_salary |\n| -100 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| minimum_salary |\n| NULL |"
    }
  ],
  "sql-practice-020": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| total_payroll |\n| 626900 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| total_payroll |\n| NULL |"
    }
  ],
  "sql-practice-021": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_count |\n| 9 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| employee_count |\n| 0 |"
    }
  ],
  "sql-practice-022": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| average_salary |\n| 48223.07692307692 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| average_salary |\n| NULL |"
    }
  ],
  "sql-practice-023": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| salary_range |\n| 90100 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| salary_range |\n| NULL |"
    }
  ],
  "sql-practice-024": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_count |\n| 5 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| department_count |\n| 0 |"
    }
  ],
  "sql-practice-025": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| completed_revenue |\n| 1280 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| completed_revenue |\n| NULL |"
    }
  ],
  "sql-practice-026": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| pct_over_50000 |\n| 35.71 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| pct_over_50000 |\n| NULL |"
    }
  ],
  "sql-practice-027": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| salary_ratio |\n| 3 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| salary_ratio |\n| NULL |"
    }
  ],
  "sql-practice-028": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | average_order_value |\n| 1 | 150 |\n| 2 | 200 |\n| 3 | 80 |\n| 4 | 150 |\n| 5 | 0 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-029": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| null_salary_pct |\n| 7.14 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| null_salary_pct |\n| NULL |"
    }
  ],
  "sql-practice-030": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | revenue_pct |\n| 1 | 35.16 |\n| 2 | 46.88 |\n| 3 | 6.25 |\n| 4 | 11.72 |\n| 5 | 0 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-031": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id | employee_count |\n| 101 | 5 |\n| 102 | 3 |\n| 103 | 3 |\n| 104 | 2 |\n| 999 | 1 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-032": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id | average_salary |\n| 101 | 53400 |\n| 102 | 61666.666666666664 |\n| 103 | 40000 |\n| 104 | 24950 |\n| 999 | 45000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-033": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id | maximum_salary |\n| 101 | 72000 |\n| 102 | 90000 |\n| 103 | 50000 |\n| 104 | 50000 |\n| 999 | 45000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-034": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id | payroll |\n| 101 | 267000 |\n| 102 | 185000 |\n| 103 | 80000 |\n| 104 | 49900 |\n| 999 | 45000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-035": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| status | order_count |\n| cancelled | 1 |\n| complete | 1 |\n| completed | 9 |\n| pending | 2 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-036": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id |\n| 101 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-037": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id | average_salary |\n| 101 | 53400 |\n| 102 | 61666.666666666664 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-038": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | order_count |\n| 1 | 4 |\n| 2 | 3 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-039": [
    {
      "input": "Table: Categories\n| category_id | category_name |\n| 1 | Electronics |\n| 2 | Clothing |\n| 3 | Home |\n\nTable: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n| 2 | Phone | 1 | 800 |\n| 3 | Shirt | 2 | 30 |\n| 4 | Jacket | 2 | 100 |\n| 5 | Mug | 3 | 20 |\n| 6 | Headphones | 1 | 120 |\n| 7 | Old Stock | 3 | 0 |\n| 8 | Invalid Item | 3 | -5 |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n| 2 | 201 | 3 | 2 | 30 |\n| 3 | 202 | 2 | 1 | 800 |\n| 4 | 203 | 4 | 1 | 100 |\n| 5 | 205 | 1 | 1 | 1200 |\n| 6 | 205 | 5 | 3 | 20 |\n| 7 | 207 | 3 | 4 | 30 |\n| 8 | 209 | 6 | 1 | 120 |\n| 9 | 210 | 5 | 2 | 20 |\n| 10 | 201 | 5 | 1 | 20 |\n| 11 | 203 | 6 | 1 | 120 |\n| 12 | 201 | 1 | 10 | 1200 |\n| 13 | 202 | 2 | 14 | 800 |\n| 14 | 203 | 6 | 84 | 120 |\n| 15 | 203 | 2 | 1 | 800 |",
      "output": "Expected output\n| category_name | revenue |\n| Electronics | 37520 |"
    },
    {
      "input": "Table: Categories\n| category_id | category_name |\n(no rows)\n\nTable: Products\n| product_id | product_name | category_id | price |\n(no rows)\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-040": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |",
      "output": "Expected output\n| city | customer_count |\n| Pune | 5 |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-041": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id | average_salary |\n| 101 | 53400 |\n| 102 | 61666.666666666664 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-042": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | total_spending |\n| 1 | 450 |\n| 2 | 600 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-043": [
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n| 2 | Phone | 1 | 800 |\n| 3 | Shirt | 2 | 30 |\n| 4 | Jacket | 2 | 100 |\n| 5 | Mug | 3 | 20 |\n| 6 | Headphones | 1 | 120 |\n| 7 | Old Stock | 3 | 0 |\n| 8 | Invalid Item | 3 | -5 |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n| 2 | 201 | 3 | 2 | 30 |\n| 3 | 202 | 2 | 1 | 800 |\n| 4 | 203 | 4 | 1 | 100 |\n| 5 | 205 | 1 | 1 | 1200 |\n| 6 | 205 | 5 | 3 | 20 |\n| 7 | 207 | 3 | 4 | 30 |\n| 8 | 209 | 6 | 1 | 120 |\n| 9 | 210 | 5 | 2 | 20 |\n| 10 | 201 | 5 | 1 | 20 |\n| 11 | 203 | 6 | 1 | 120 |\n| 12 | 201 | 1 | 10 | 1200 |\n| 13 | 202 | 2 | 14 | 800 |\n| 14 | 203 | 6 | 84 | 120 |\n| 15 | 203 | 2 | 1 | 800 |",
      "output": "Expected output\n| category_id |\n| 1 |"
    },
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n(no rows)\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-044": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id |\n| 101 |\n| 102 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-045": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id |\n| 1 |\n| 2 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-046": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |\n\nTable: Departments\n| department_id | department_name |\n| 101 | Engineering |\n| 102 | Sales |\n| 103 | Analytics |\n| 104 | Legal |\n| 105 | Research |",
      "output": "Expected output\n| employee_name | department_name |\n| Aarav | Engineering |\n| Aisha | Engineering |\n| Amara | Engineering |\n| Ben | Sales |\n| Beatrice | Sales |\n| Carlos | Sales |\n| Diana | Analytics |\n| Ethan | Analytics |\n| Farah | Analytics |\n| Grace | Legal |\n| Hannah | Legal |\n| Alex | Engineering |\n| Jaya | Engineering |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nTable: Departments\n| department_id | department_name |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-047": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |\n\nTable: Departments\n| department_id | department_name |\n| 101 | Engineering |\n| 102 | Sales |\n| 103 | Analytics |\n| 104 | Legal |\n| 105 | Research |",
      "output": "Expected output\n| employee_name | department_name |\n| Aarav | Engineering |\n| Aisha | Engineering |\n| Amara | Engineering |\n| Ben | Sales |\n| Beatrice | Sales |\n| Carlos | Sales |\n| Diana | Analytics |\n| Ethan | Analytics |\n| Farah | Analytics |\n| Grace | Legal |\n| Hannah | Legal |\n| Mira | NULL |\n| Alex | Engineering |\n| Jaya | Engineering |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nTable: Departments\n| department_id | department_name |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-048": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |\n\nTable: Departments\n| department_id | department_name |\n| 101 | Engineering |\n| 102 | Sales |\n| 103 | Analytics |\n| 104 | Legal |\n| 105 | Research |",
      "output": "Expected output\n| department_name | employee_name |\n| Engineering | Aarav |\n| Engineering | Aisha |\n| Engineering | Amara |\n| Sales | Ben |\n| Sales | Beatrice |\n| Sales | Carlos |\n| Analytics | Diana |\n| Analytics | Ethan |\n| Analytics | Farah |\n| Legal | Grace |\n| Legal | Hannah |\n| Engineering | Alex |\n| Engineering | Jaya |\n| Research | NULL |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nTable: Departments\n| department_id | department_name |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-049": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_name | order_id |\n| Asha | 201 |\n| Asha | 202 |\n| Asha | 203 |\n| Asha | 204 |\n| Ben | 205 |\n| Ben | 206 |\n| Ben | 212 |\n| Asha | 207 |\n| Dev | 208 |\n| Dev | 209 |\n| Esha | 210 |\n| Farah | 211 |\n| Gita | NULL |\n| Hari | NULL |\n| Ira | 213 |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-050": [
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n| 2 | Phone | 1 | 800 |\n| 3 | Shirt | 2 | 30 |\n| 4 | Jacket | 2 | 100 |\n| 5 | Mug | 3 | 20 |\n| 6 | Headphones | 1 | 120 |\n| 7 | Old Stock | 3 | 0 |\n| 8 | Invalid Item | 3 | -5 |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n| 2 | 201 | 3 | 2 | 30 |\n| 3 | 202 | 2 | 1 | 800 |\n| 4 | 203 | 4 | 1 | 100 |\n| 5 | 205 | 1 | 1 | 1200 |\n| 6 | 205 | 5 | 3 | 20 |\n| 7 | 207 | 3 | 4 | 30 |\n| 8 | 209 | 6 | 1 | 120 |\n| 9 | 210 | 5 | 2 | 20 |\n| 10 | 201 | 5 | 1 | 20 |\n| 11 | 203 | 6 | 1 | 120 |\n| 12 | 201 | 1 | 10 | 1200 |\n| 13 | 202 | 2 | 14 | 800 |\n| 14 | 203 | 6 | 84 | 120 |\n| 15 | 203 | 2 | 1 | 800 |",
      "output": "Expected output\n| product_name | price | quantity_sold |\n| Laptop | 1200 | 12 |\n| Phone | 800 | 16 |\n| Shirt | 30 | 6 |\n| Jacket | 100 | 1 |\n| Mug | 20 | 6 |\n| Headphones | 120 | 86 |\n| Old Stock | 0 | 0 |\n| Invalid Item | -5 | 0 |"
    },
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n(no rows)\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-051": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |\n\nTable: Departments\n| department_id | department_name |\n| 101 | Engineering |\n| 102 | Sales |\n| 103 | Analytics |\n| 104 | Legal |\n| 105 | Research |",
      "output": "Expected output\n| employee_id | employee_name |\n| 12 | Mira |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nTable: Departments\n| department_id | department_name |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-052": [
    {
      "input": "Table: Departments\n| department_id | department_name |\n| 101 | Engineering |\n| 102 | Sales |\n| 103 | Analytics |\n| 104 | Legal |\n| 105 | Research |\n\nTable: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id | department_name |\n| 105 | Research |"
    },
    {
      "input": "Table: Departments\n| department_id | department_name |\n(no rows)\n\nTable: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-053": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | customer_name |\n| 7 | Gita |\n| 8 | Hari |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-054": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee | manager |\n| Aarav | NULL |\n| Aisha | Aarav |\n| Amara | Aarav |\n| Ben | NULL |\n| Beatrice | Ben |\n| Carlos | Beatrice |\n| Diana | NULL |\n| Ethan | Diana |\n| Farah | Diana |\n| Grace | NULL |\n| Hannah | Grace |\n| Mira | Hannah |\n| Alex | Aarav |\n| Jaya | Aarav |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-055": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | customer_name | total_amount |\n| 1 | Asha | 450 |\n| 2 | Ben | 600 |\n| 3 | Asha | 80 |\n| 4 | Dev | 150 |\n| 5 | Esha | 0 |\n| 6 | Farah | 0 |\n| 7 | Gita | 0 |\n| 8 | Hari | 0 |\n| 9 | Ira | 0 |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-056": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |\n\nTable: Departments\n| department_id | department_name |\n| 101 | Engineering |\n| 102 | Sales |\n| 103 | Analytics |\n| 104 | Legal |\n| 105 | Research |",
      "output": "Expected output\n| department_name | employee_name | salary |\n| Engineering | Aarav | 72000 |\n| Sales | Beatrice | 90000 |\n| Analytics | Diana | 50000 |\n| Legal | Hannah | 50000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nTable: Departments\n| department_id | department_name |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-057": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee |\n| Beatrice |\n| Hannah |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-058": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n| 2 | 201 | 3 | 2 | 30 |\n| 3 | 202 | 2 | 1 | 800 |\n| 4 | 203 | 4 | 1 | 100 |\n| 5 | 205 | 1 | 1 | 1200 |\n| 6 | 205 | 5 | 3 | 20 |\n| 7 | 207 | 3 | 4 | 30 |\n| 8 | 209 | 6 | 1 | 120 |\n| 9 | 210 | 5 | 2 | 20 |\n| 10 | 201 | 5 | 1 | 20 |\n| 11 | 203 | 6 | 1 | 120 |\n| 12 | 201 | 1 | 10 | 1200 |\n| 13 | 202 | 2 | 14 | 800 |\n| 14 | 203 | 6 | 84 | 120 |\n| 15 | 203 | 2 | 1 | 800 |\n\nTable: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n| 2 | Phone | 1 | 800 |\n| 3 | Shirt | 2 | 30 |\n| 4 | Jacket | 2 | 100 |\n| 5 | Mug | 3 | 20 |\n| 6 | Headphones | 1 | 120 |\n| 7 | Old Stock | 3 | 0 |\n| 8 | Invalid Item | 3 | -5 |",
      "output": "Expected output\n| customer_id |\n| 1 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n(no rows)\n\nTable: Products\n| product_id | product_name | category_id | price |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-059": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_1 | employee_2 | department_id |\n| Aarav | Aisha | 101 |\n| Aarav | Alex | 101 |\n| Aarav | Amara | 101 |\n| Aarav | Jaya | 101 |\n| Aisha | Alex | 101 |\n| Aisha | Amara | 101 |\n| Aisha | Jaya | 101 |\n| Amara | Alex | 101 |\n| Amara | Jaya | 101 |\n| Ben | Beatrice | 102 |\n| Ben | Carlos | 102 |\n| Beatrice | Carlos | 102 |\n| Diana | Ethan | 103 |\n| Diana | Farah | 103 |\n| Ethan | Farah | 103 |\n| Grace | Hannah | 104 |\n| Alex | Jaya | 101 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-060": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n| 2 | Phone | 1 | 800 |\n| 3 | Shirt | 2 | 30 |\n| 4 | Jacket | 2 | 100 |\n| 5 | Mug | 3 | 20 |\n| 6 | Headphones | 1 | 120 |\n| 7 | Old Stock | 3 | 0 |\n| 8 | Invalid Item | 3 | -5 |\n\nTable: Categories\n| category_id | category_name |\n| 1 | Electronics |\n| 2 | Clothing |\n| 3 | Home |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n| 2 | 201 | 3 | 2 | 30 |\n| 3 | 202 | 2 | 1 | 800 |\n| 4 | 203 | 4 | 1 | 100 |\n| 5 | 205 | 1 | 1 | 1200 |\n| 6 | 205 | 5 | 3 | 20 |\n| 7 | 207 | 3 | 4 | 30 |\n| 8 | 209 | 6 | 1 | 120 |\n| 9 | 210 | 5 | 2 | 20 |\n| 10 | 201 | 5 | 1 | 20 |\n| 11 | 203 | 6 | 1 | 120 |\n| 12 | 201 | 1 | 10 | 1200 |\n| 13 | 202 | 2 | 14 | 800 |\n| 14 | 203 | 6 | 84 | 120 |\n| 15 | 203 | 2 | 1 | 800 |",
      "output": "Expected output\n| customer_id |\n| 1 |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: Products\n| product_id | product_name | category_id | price |\n(no rows)\n\nTable: Categories\n| category_id | category_name |\n(no rows)\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-061": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary |\n| Aarav | 72000 |\n| Amara | 60000 |\n| Beatrice | 90000 |\n| Carlos | 55000 |\n| Diana | 50000 |\n| Hannah | 50000 |\n| Jaya | 52000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-062": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary |\n| Beatrice | 90000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-063": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |\n\nTable: Departments\n| department_id | department_name |\n| 101 | Engineering |\n| 102 | Sales |\n| 103 | Analytics |\n| 104 | Legal |\n| 105 | Research |",
      "output": "Expected output\n| employee_name |\n| Aarav |\n| Aisha |\n| Amara |\n| Alex |\n| Jaya |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nTable: Departments\n| department_id | department_name |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-064": [
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n| 2 | Phone | 1 | 800 |\n| 3 | Shirt | 2 | 30 |\n| 4 | Jacket | 2 | 100 |\n| 5 | Mug | 3 | 20 |\n| 6 | Headphones | 1 | 120 |\n| 7 | Old Stock | 3 | 0 |\n| 8 | Invalid Item | 3 | -5 |",
      "output": "Expected output\n| product_name | price |\n| Laptop | 1200 |\n| Phone | 800 |"
    },
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-065": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | customer_name |\n| 1 | Asha |\n| 2 | Ben |\n| 3 | Asha |\n| 4 | Dev |\n| 5 | Esha |\n| 6 | Farah |\n| 9 | Ira |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-066": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary |\n| Aarav | 72000 |\n| Amara | 60000 |\n| Beatrice | 90000 |\n| Diana | 50000 |\n| Hannah | 50000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-067": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| second_highest_salary |\n| 72000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| second_highest_salary |\n| NULL |"
    }
  ],
  "sql-practice-068": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id |\n| 101 |\n| 102 |\n| 103 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-069": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | customer_name |\n| 7 | Gita |\n| 8 | Hari |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-070": [
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n| 2 | Phone | 1 | 800 |\n| 3 | Shirt | 2 | 30 |\n| 4 | Jacket | 2 | 100 |\n| 5 | Mug | 3 | 20 |\n| 6 | Headphones | 1 | 120 |\n| 7 | Old Stock | 3 | 0 |\n| 8 | Invalid Item | 3 | -5 |\n\nTable: Categories\n| category_id | category_name |\n| 1 | Electronics |\n| 2 | Clothing |\n| 3 | Home |",
      "output": "Expected output\n| product_name | price |\n| Laptop | 1200 |\n| Phone | 800 |\n| Shirt | 30 |\n| Jacket | 100 |\n| Headphones | 120 |"
    },
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n(no rows)\n\nTable: Categories\n| category_id | category_name |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-071": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | department_id | salary |\n| Aarav | 101 | 72000 |\n| Beatrice | 102 | 90000 |\n| Diana | 103 | 50000 |\n| Hannah | 104 | 50000 |\n| Mira | 999 | 45000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-072": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | customer_name | city | total_spending |\n| 1 | Asha | Pune | 450 |\n| 2 | Ben | Mumbai | 600 |\n| 4 | Dev | Delhi | 150 |\n| 6 | Farah | Chennai | 0 |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-073": [
    {
      "input": "Table: Departments\n| department_id | department_name |\n| 101 | Engineering |\n| 102 | Sales |\n| 103 | Analytics |\n| 104 | Legal |\n| 105 | Research |\n\nTable: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id |\n| 101 |\n| 102 |"
    },
    {
      "input": "Table: Departments\n| department_id | department_name |\n(no rows)\n\nTable: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-074": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n| 2 | Phone | 1 | 800 |\n| 3 | Shirt | 2 | 30 |\n| 4 | Jacket | 2 | 100 |\n| 5 | Mug | 3 | 20 |\n| 6 | Headphones | 1 | 120 |\n| 7 | Old Stock | 3 | 0 |\n| 8 | Invalid Item | 3 | -5 |\n\nTable: Categories\n| category_id | category_name |\n| 1 | Electronics |\n| 2 | Clothing |\n| 3 | Home |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n| 2 | 201 | 3 | 2 | 30 |\n| 3 | 202 | 2 | 1 | 800 |\n| 4 | 203 | 4 | 1 | 100 |\n| 5 | 205 | 1 | 1 | 1200 |\n| 6 | 205 | 5 | 3 | 20 |\n| 7 | 207 | 3 | 4 | 30 |\n| 8 | 209 | 6 | 1 | 120 |\n| 9 | 210 | 5 | 2 | 20 |\n| 10 | 201 | 5 | 1 | 20 |\n| 11 | 203 | 6 | 1 | 120 |\n| 12 | 201 | 1 | 10 | 1200 |\n| 13 | 202 | 2 | 14 | 800 |\n| 14 | 203 | 6 | 84 | 120 |\n| 15 | 203 | 2 | 1 | 800 |",
      "output": "Expected output\n| customer_id |\n| 1 |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: Products\n| product_id | product_name | category_id | price |\n(no rows)\n\nTable: Categories\n| category_id | category_name |\n(no rows)\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-075": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary |\n| Aarav | 72000 |\n| Aisha | 45000 |\n| Amara | 60000 |\n| Ben | 40000 |\n| Beatrice | 90000 |\n| Carlos | 55000 |\n| Diana | 50000 |\n| Hannah | 50000 |\n| Jaya | 52000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-076": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary_band |\n| Aarav | High |\n| Aisha | Medium |\n| Amara | High |\n| Ben | Medium |\n| Beatrice | High |\n| Carlos | Medium |\n| Diana | Medium |\n| Ethan | Low |\n| Grace | Low |\n| Hannah | Medium |\n| Mira | Medium |\n| Alex | Low |\n| Jaya | Medium |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-077": [
    {
      "input": "Table: Students\n| student_id | student_name | marks |\n| 1 | Neha | 82 |\n| 2 | Omar | 39 |\n| 3 | Pia | 67 |\n| 4 | Ravi | 40 |",
      "output": "Expected output\n| student_name | result |\n| Neha | Pass |\n| Omar | Fail |\n| Pia | Pass |\n| Ravi | Pass |"
    },
    {
      "input": "Table: Students\n| student_id | student_name | marks |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-078": [
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n| 2 | Phone | 1 | 800 |\n| 3 | Shirt | 2 | 30 |\n| 4 | Jacket | 2 | 100 |\n| 5 | Mug | 3 | 20 |\n| 6 | Headphones | 1 | 120 |\n| 7 | Old Stock | 3 | 0 |\n| 8 | Invalid Item | 3 | -5 |",
      "output": "Expected output\n| product_name | price_label |\n| Laptop | Expensive |\n| Phone | Expensive |\n| Shirt | Affordable |\n| Jacket | Affordable |\n| Mug | Affordable |\n| Headphones | Affordable |\n| Old Stock | Affordable |\n| Invalid Item | Affordable |"
    },
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-079": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| order_id | status_label |\n| 201 | Completed |\n| 202 | Completed |\n| 203 | Completed |\n| 204 | Pending |\n| 205 | Completed |\n| 206 | Completed |\n| 207 | Completed |\n| 208 | Other |\n| 209 | Completed |\n| 210 | Completed |\n| 211 | Other |\n| 212 | Completed |\n| 213 | Pending |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-080": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: CustomerArchive\n| customer_id | customer_name | city |\n| 101 | Ravi | Pune |\n| 102 | Mira | Jaipur |\n| 103 | Ben | Mumbai |",
      "output": "Expected output\n| city |\n| Chennai |\n| Delhi |\n| Jaipur |\n| Mumbai |\n| Pune |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: CustomerArchive\n| customer_id | customer_name | city |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-081": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| high_count | medium_count | low_count |\n| 3 | 7 | 3 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| high_count | medium_count | low_count |\n| NULL | NULL | NULL |"
    }
  ],
  "sql-practice-082": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id | high_count | medium_count | low_count |\n| 101 | 2 | 2 | 1 |\n| 102 | 1 | 2 | 0 |\n| 103 | 0 | 1 | 1 |\n| 104 | 0 | 1 | 1 |\n| 999 | 0 | 1 | 0 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-083": [
    {
      "input": "Table: SalesNorth\n| order_id | amount |\n| 900 | 100 |\n| 901 | 200 |\n\nTable: SalesSouth\n| order_id | amount |\n| 900 | 100 |\n| 902 | 300 |",
      "output": "Expected output\n| order_id | amount |\n| 900 | 100 |\n| 901 | 200 |\n| 900 | 100 |\n| 902 | 300 |"
    },
    {
      "input": "Table: SalesNorth\n| order_id | amount |\n(no rows)\n\nTable: SalesSouth\n| order_id | amount |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-084": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary |\n| Aarav | 72000 |\n| Ben | 40000 |\n| Beatrice | 90000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-085": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: CustomerArchive\n| customer_id | customer_name | city |\n| 101 | Ravi | Pune |\n| 102 | Mira | Jaipur |\n| 103 | Ben | Mumbai |",
      "output": "Expected output\n| city |\n| Chennai |\n| Delhi |\n| Jaipur |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: CustomerArchive\n| customer_id | customer_name | city |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-086": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id | salary_band | average_salary | employee_count |\n| 101 | High | 66000 | 2 |\n| 101 | Low | 38000 | 1 |\n| 101 | Medium | 48500 | 2 |\n| 102 | High | 90000 | 1 |\n| 102 | Medium | 47500 | 2 |\n| 103 | Low | 30000 | 1 |\n| 103 | Medium | 50000 | 1 |\n| 104 | Low | -100 | 1 |\n| 104 | Medium | 50000 | 1 |\n| 999 | Medium | 45000 | 1 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-087": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n| 2 | 201 | 3 | 2 | 30 |\n| 3 | 202 | 2 | 1 | 800 |\n| 4 | 203 | 4 | 1 | 100 |\n| 5 | 205 | 1 | 1 | 1200 |\n| 6 | 205 | 5 | 3 | 20 |\n| 7 | 207 | 3 | 4 | 30 |\n| 8 | 209 | 6 | 1 | 120 |\n| 9 | 210 | 5 | 2 | 20 |\n| 10 | 201 | 5 | 1 | 20 |\n| 11 | 203 | 6 | 1 | 120 |\n| 12 | 201 | 1 | 10 | 1200 |\n| 13 | 202 | 2 | 14 | 800 |\n| 14 | 203 | 6 | 84 | 120 |\n| 15 | 203 | 2 | 1 | 800 |\n\nTable: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n| 2 | Phone | 1 | 800 |\n| 3 | Shirt | 2 | 30 |\n| 4 | Jacket | 2 | 100 |\n| 5 | Mug | 3 | 20 |\n| 6 | Headphones | 1 | 120 |\n| 7 | Old Stock | 3 | 0 |\n| 8 | Invalid Item | 3 | -5 |\n\nTable: Categories\n| category_id | category_name |\n| 1 | Electronics |\n| 2 | Clothing |\n| 3 | Home |",
      "output": "Expected output\n| customer_id |\n| 1 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n(no rows)\n\nTable: Products\n| product_id | product_name | category_id | price |\n(no rows)\n\nTable: Categories\n| category_id | category_name |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-088": [
    {
      "input": "Table: EmployeeSnapshots\n| employee_id | snapshot_year | department_id |\n| 1 | 2024 | 101 |\n| 2 | 2024 | 101 |\n| 3 | 2024 | 102 |\n| 1 | 2025 | 101 |\n| 2 | 2025 | 102 |\n| 3 | 2025 | 102 |",
      "output": "Expected output\n| employee_id | old_department | new_department |\n| 2 | 101 | 102 |"
    },
    {
      "input": "Table: EmployeeSnapshots\n| employee_id | snapshot_year | department_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-089": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | order_count | spend | segment |\n| 1 | 3 | 450 | VIP |\n| 2 | 3 | 600 | VIP |\n| 3 | 1 | 80 | New |\n| 4 | 1 | 150 | New |\n| 5 | 1 | 0 | New |\n| 6 | 0 | 0 | New |\n| 7 | 0 | 0 | New |\n| 8 | 0 | 0 | New |\n| 9 | 0 | 0 | New |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-090": [
    {
      "input": "Table: SalesNorth\n| order_id | amount |\n| 900 | 100 |\n| 901 | 200 |\n\nTable: SalesSouth\n| order_id | amount |\n| 900 | 100 |\n| 902 | 300 |",
      "output": "Expected output\n| total_revenue |\n| 700 |"
    },
    {
      "input": "Table: SalesNorth\n| order_id | amount |\n(no rows)\n\nTable: SalesSouth\n| order_id | amount |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| total_revenue |\n| NULL |"
    }
  ],
  "sql-practice-091": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_id | employee_name | salary |\n| 1 | Aarav | 72000 |\n| 2 | Aisha | 45000 |\n| 3 | Amara | 60000 |\n| 5 | Beatrice | 90000 |\n| 6 | Carlos | 55000 |\n| 7 | Diana | 50000 |\n| 11 | Hannah | 50000 |\n| 12 | Mira | 45000 |\n| 14 | Jaya | 52000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-092": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| average_salary |\n| 48223.07692307692 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n| average_salary |\n| NULL |"
    }
  ],
  "sql-practice-093": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name |\n| Aarav |\n| Aisha |\n| Amara |\n| Alex |\n| Jaya |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-094": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| order_id | customer_id | amount |\n| 201 | 1 | 100 |\n| 202 | 1 | 150 |\n| 203 | 1 | 200 |\n| 205 | 2 | 300 |\n| 206 | 2 | 200 |\n| 207 | 3 | 80 |\n| 209 | 4 | 150 |\n| 210 | 5 | 0 |\n| 212 | 2 | 100 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-095": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id | employee_count |\n| 101 | 5 |\n| 102 | 3 |\n| 103 | 3 |\n| 104 | 2 |\n| 999 | 1 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-096": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | department_id | salary |\n| Aarav | 101 | 72000 |\n| Amara | 101 | 60000 |\n| Beatrice | 102 | 90000 |\n| Diana | 103 | 50000 |\n| Hannah | 104 | 50000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-097": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |\n\nTable: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |",
      "output": "Expected output\n| customer_id | total_spending |\n| 1 | 450 |\n| 2 | 600 |\n| 3 | 80 |\n| 4 | 150 |\n| 5 | 0 |\n| 6 | 0 |\n| 7 | 0 |\n| 8 | 0 |\n| 9 | 0 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nTable: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-098": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| second_highest_salary |\n| 72000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-099": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id | employee_count | average_salary |\n| 101 | 5 | 53400 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-100": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary |\n| Aarav | 72000 |\n| Amara | 60000 |\n| Beatrice | 90000 |\n| Carlos | 55000 |\n| Diana | 50000 |\n| Hannah | 50000 |\n| Jaya | 52000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-101": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | customer_name | city | revenue | city_rank |\n| 4 | Dev | Delhi | 150 | 1 |\n| 2 | Ben | Mumbai | 600 | 1 |\n| 5 | Esha | Mumbai | 0 | 2 |\n| 1 | Asha | Pune | 450 | 1 |\n| 3 | Asha | Pune | 80 | 2 |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-102": [
    {
      "input": "No source tables: this query generates its own rows.",
      "output": "Expected output\n| n |\n| 1 |\n| 2 |\n| 3 |\n| 4 |\n| 5 |\n| 6 |\n| 7 |\n| 8 |\n| 9 |\n| 10 |\n| 11 |\n| 12 |\n| 13 |\n| 14 |\n| 15 |\n| 16 |\n| 17 |\n| 18 |\n| 19 |\n| 20 |\n| 21 |\n| 22 |\n| 23 |\n| 24 |\n| 25 |\n| 26 |\n| 27 |\n| 28 |\n| 29 |\n| 30 |\n| 31 |\n| 32 |\n| 33 |\n| 34 |\n| 35 |\n| 36 |\n| 37 |\n| 38 |\n| 39 |\n| 40 |\n| 41 |\n| 42 |\n| 43 |\n| 44 |\n| 45 |\n| 46 |\n| 47 |\n| 48 |\n| 49 |\n| 50 |\n| 51 |\n| 52 |\n| 53 |\n| 54 |\n| 55 |\n| 56 |\n| 57 |\n| 58 |\n| 59 |\n| 60 |\n| 61 |\n| 62 |\n| 63 |\n| 64 |\n| 65 |\n| 66 |\n| 67 |\n| 68 |\n| 69 |\n| 70 |\n| 71 |\n| 72 |\n| 73 |\n| 74 |\n| 75 |\n| 76 |\n| 77 |\n| 78 |\n| 79 |\n| 80 |\n| 81 |\n| 82 |\n| 83 |\n| 84 |\n| 85 |\n| 86 |\n| 87 |\n| 88 |\n| 89 |\n| 90 |\n| 91 |\n| 92 |\n| 93 |\n| 94 |\n| 95 |\n| 96 |\n| 97 |\n| 98 |\n| 99 |\n| 100 |"
    },
    {
      "input": "No source tables: this query generates its own rows.\n\nRun the query against these empty tables.",
      "output": "Expected output\n| n |\n| 1 |\n| 2 |\n| 3 |\n| 4 |\n| 5 |\n| 6 |\n| 7 |\n| 8 |\n| 9 |\n| 10 |\n| 11 |\n| 12 |\n| 13 |\n| 14 |\n| 15 |\n| 16 |\n| 17 |\n| 18 |\n| 19 |\n| 20 |\n| 21 |\n| 22 |\n| 23 |\n| 24 |\n| 25 |\n| 26 |\n| 27 |\n| 28 |\n| 29 |\n| 30 |\n| 31 |\n| 32 |\n| 33 |\n| 34 |\n| 35 |\n| 36 |\n| 37 |\n| 38 |\n| 39 |\n| 40 |\n| 41 |\n| 42 |\n| 43 |\n| 44 |\n| 45 |\n| 46 |\n| 47 |\n| 48 |\n| 49 |\n| 50 |\n| 51 |\n| 52 |\n| 53 |\n| 54 |\n| 55 |\n| 56 |\n| 57 |\n| 58 |\n| 59 |\n| 60 |\n| 61 |\n| 62 |\n| 63 |\n| 64 |\n| 65 |\n| 66 |\n| 67 |\n| 68 |\n| 69 |\n| 70 |\n| 71 |\n| 72 |\n| 73 |\n| 74 |\n| 75 |\n| 76 |\n| 77 |\n| 78 |\n| 79 |\n| 80 |\n| 81 |\n| 82 |\n| 83 |\n| 84 |\n| 85 |\n| 86 |\n| 87 |\n| 88 |\n| 89 |\n| 90 |\n| 91 |\n| 92 |\n| 93 |\n| 94 |\n| 95 |\n| 96 |\n| 97 |\n| 98 |\n| 99 |\n| 100 |"
    }
  ],
  "sql-practice-103": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_id | employee_name | manager_id | level |\n| 1 | Aarav | NULL | 0 |\n| 4 | Ben | NULL | 0 |\n| 7 | Diana | NULL | 0 |\n| 10 | Grace | NULL | 0 |\n| 2 | Aisha | 1 | 1 |\n| 13 | Alex | 1 | 1 |\n| 3 | Amara | 1 | 1 |\n| 14 | Jaya | 1 | 1 |\n| 5 | Beatrice | 4 | 1 |\n| 8 | Ethan | 7 | 1 |\n| 9 | Farah | 7 | 1 |\n| 11 | Hannah | 10 | 1 |\n| 6 | Carlos | 5 | 2 |\n| 12 | Mira | 11 | 2 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-104": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id |\n| 1 |\n| 2 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-105": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| month | revenue | previous_revenue | growth_pct |\n| 2026-10 | 400 | NULL | NULL |\n| 2026-11 | 430 | 400 | 7.5 |\n| 2026-12 | 450 | 430 | 4.65 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-106": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_id | employee_name | salary | row_num |\n| 5 | Beatrice | 90000 | 1 |\n| 1 | Aarav | 72000 | 2 |\n| 3 | Amara | 60000 | 3 |\n| 6 | Carlos | 55000 | 4 |\n| 14 | Jaya | 52000 | 5 |\n| 7 | Diana | 50000 | 6 |\n| 11 | Hannah | 50000 | 7 |\n| 2 | Aisha | 45000 | 8 |\n| 12 | Mira | 45000 | 9 |\n| 4 | Ben | 40000 | 10 |\n| 13 | Alex | 38000 | 11 |\n| 8 | Ethan | 30000 | 12 |\n| 10 | Grace | -100 | 13 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-107": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary | salary_rank |\n| Beatrice | 90000 | 1 |\n| Aarav | 72000 | 2 |\n| Amara | 60000 | 3 |\n| Carlos | 55000 | 4 |\n| Jaya | 52000 | 5 |\n| Diana | 50000 | 6 |\n| Hannah | 50000 | 6 |\n| Aisha | 45000 | 8 |\n| Mira | 45000 | 8 |\n| Ben | 40000 | 10 |\n| Alex | 38000 | 11 |\n| Ethan | 30000 | 12 |\n| Grace | -100 | 13 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-108": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary | salary_rank |\n| Beatrice | 90000 | 1 |\n| Aarav | 72000 | 2 |\n| Amara | 60000 | 3 |\n| Carlos | 55000 | 4 |\n| Jaya | 52000 | 5 |\n| Diana | 50000 | 6 |\n| Hannah | 50000 | 6 |\n| Aisha | 45000 | 7 |\n| Mira | 45000 | 7 |\n| Ben | 40000 | 8 |\n| Alex | 38000 | 9 |\n| Ethan | 30000 | 10 |\n| Grace | -100 | 11 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-109": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | salary | company_average |\n| Aarav | 72000 | 48223.07692307692 |\n| Aisha | 45000 | 48223.07692307692 |\n| Amara | 60000 | 48223.07692307692 |\n| Ben | 40000 | 48223.07692307692 |\n| Beatrice | 90000 | 48223.07692307692 |\n| Carlos | 55000 | 48223.07692307692 |\n| Diana | 50000 | 48223.07692307692 |\n| Ethan | 30000 | 48223.07692307692 |\n| Farah | NULL | 48223.07692307692 |\n| Grace | -100 | 48223.07692307692 |\n| Hannah | 50000 | 48223.07692307692 |\n| Mira | 45000 | 48223.07692307692 |\n| Alex | 38000 | 48223.07692307692 |\n| Jaya | 52000 | 48223.07692307692 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-110": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | department_id | salary | department_average |\n| Aarav | 101 | 72000 | 53400 |\n| Aisha | 101 | 45000 | 53400 |\n| Amara | 101 | 60000 | 53400 |\n| Alex | 101 | 38000 | 53400 |\n| Jaya | 101 | 52000 | 53400 |\n| Ben | 102 | 40000 | 61666.666666666664 |\n| Beatrice | 102 | 90000 | 61666.666666666664 |\n| Carlos | 102 | 55000 | 61666.666666666664 |\n| Diana | 103 | 50000 | 40000 |\n| Ethan | 103 | 30000 | 40000 |\n| Farah | 103 | NULL | 40000 |\n| Grace | 104 | -100 | 24950 |\n| Hannah | 104 | 50000 | 24950 |\n| Mira | 999 | 45000 | 45000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-111": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_id | employee_name | department_id | salary |\n| 1 | Aarav | 101 | 72000 |\n| 3 | Amara | 101 | 60000 |\n| 14 | Jaya | 101 | 52000 |\n| 5 | Beatrice | 102 | 90000 |\n| 6 | Carlos | 102 | 55000 |\n| 4 | Ben | 102 | 40000 |\n| 7 | Diana | 103 | 50000 |\n| 8 | Ethan | 103 | 30000 |\n| 11 | Hannah | 104 | 50000 |\n| 10 | Grace | 104 | -100 |\n| 12 | Mira | 999 | 45000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-112": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| department_id | salary |\n| 101 | 60000 |\n| 102 | 55000 |\n| 103 | 30000 |\n| 104 | -100 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-113": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_id | salary | running_salary |\n| 1 | 72000 | 72000 |\n| 2 | 45000 | 117000 |\n| 3 | 60000 | 177000 |\n| 4 | 40000 | 217000 |\n| 5 | 90000 | 307000 |\n| 6 | 55000 | 362000 |\n| 7 | 50000 | 412000 |\n| 8 | 30000 | 442000 |\n| 9 | NULL | 442000 |\n| 10 | -100 | 441900 |\n| 11 | 50000 | 491900 |\n| 12 | 45000 | 536900 |\n| 13 | 38000 | 574900 |\n| 14 | 52000 | 626900 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-114": [
    {
      "input": "Table: SalaryHistory\n| employee_id | effective_date | salary |\n| 1 | 2023-01-01 | 65000 |\n| 1 | 2024-01-01 | 72000 |\n| 2 | 2023-01-01 | 42000 |\n| 2 | 2024-01-01 | 45000 |\n| 3 | 2024-03-02 | 60000 |\n| 4 | 2022-01-01 | 40000 |",
      "output": "Expected output\n| employee_id | effective_date | salary | previous_salary |\n| 1 | 2023-01-01 | 65000 | NULL |\n| 1 | 2024-01-01 | 72000 | 65000 |\n| 2 | 2023-01-01 | 42000 | NULL |\n| 2 | 2024-01-01 | 45000 | 42000 |\n| 3 | 2024-03-02 | 60000 | NULL |\n| 4 | 2022-01-01 | 40000 | NULL |"
    },
    {
      "input": "Table: SalaryHistory\n| employee_id | effective_date | salary |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-115": [
    {
      "input": "Table: SalaryHistory\n| employee_id | effective_date | salary |\n| 1 | 2023-01-01 | 65000 |\n| 1 | 2024-01-01 | 72000 |\n| 2 | 2023-01-01 | 42000 |\n| 2 | 2024-01-01 | 45000 |\n| 3 | 2024-03-02 | 60000 |\n| 4 | 2022-01-01 | 40000 |",
      "output": "Expected output\n| employee_id | effective_date | salary | salary_change |\n| 1 | 2023-01-01 | 65000 | NULL |\n| 1 | 2024-01-01 | 72000 | 7000 |\n| 2 | 2023-01-01 | 42000 | NULL |\n| 2 | 2024-01-01 | 45000 | 3000 |\n| 3 | 2024-03-02 | 60000 | NULL |\n| 4 | 2022-01-01 | 40000 | NULL |"
    },
    {
      "input": "Table: SalaryHistory\n| employee_id | effective_date | salary |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-116": [
    {
      "input": "Table: SalaryHistory\n| employee_id | effective_date | salary |\n| 1 | 2023-01-01 | 65000 |\n| 1 | 2024-01-01 | 72000 |\n| 2 | 2023-01-01 | 42000 |\n| 2 | 2024-01-01 | 45000 |\n| 3 | 2024-03-02 | 60000 |\n| 4 | 2022-01-01 | 40000 |",
      "output": "Expected output\n| employee_id | effective_date | previous_salary | salary |\n| 1 | 2024-01-01 | 65000 | 72000 |\n| 2 | 2024-01-01 | 42000 | 45000 |"
    },
    {
      "input": "Table: SalaryHistory\n| employee_id | effective_date | salary |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-117": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| month | revenue | growth_pct |\n| 2026-10 | 400 | NULL |\n| 2026-11 | 430 | 7.5 |\n| 2026-12 | 450 | 4.65 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-118": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | customer_name | city | total_spending | spending_rank |\n| 6 | Farah | Chennai | 0 | 1 |\n| 4 | Dev | Delhi | 150 | 1 |\n| 2 | Ben | Mumbai | 600 | 1 |\n| 5 | Esha | Mumbai | 0 | 2 |\n| 1 | Asha | Pune | 450 | 1 |\n| 3 | Asha | Pune | 80 | 2 |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-119": [
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n| 2 | Phone | 1 | 800 |\n| 3 | Shirt | 2 | 30 |\n| 4 | Jacket | 2 | 100 |\n| 5 | Mug | 3 | 20 |\n| 6 | Headphones | 1 | 120 |\n| 7 | Old Stock | 3 | 0 |\n| 8 | Invalid Item | 3 | -5 |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n| 2 | 201 | 3 | 2 | 30 |\n| 3 | 202 | 2 | 1 | 800 |\n| 4 | 203 | 4 | 1 | 100 |\n| 5 | 205 | 1 | 1 | 1200 |\n| 6 | 205 | 5 | 3 | 20 |\n| 7 | 207 | 3 | 4 | 30 |\n| 8 | 209 | 6 | 1 | 120 |\n| 9 | 210 | 5 | 2 | 20 |\n| 10 | 201 | 5 | 1 | 20 |\n| 11 | 203 | 6 | 1 | 120 |\n| 12 | 201 | 1 | 10 | 1200 |\n| 13 | 202 | 2 | 14 | 800 |\n| 14 | 203 | 6 | 84 | 120 |\n| 15 | 203 | 2 | 1 | 800 |",
      "output": "Expected output\n| product_id | product_name | category_id | revenue | category_pct |\n| 1 | Laptop | 1 | 14400 | 38.38 |\n| 2 | Phone | 1 | 12800 | 34.12 |\n| 6 | Headphones | 1 | 10320 | 27.51 |\n| 3 | Shirt | 2 | 180 | 64.29 |\n| 4 | Jacket | 2 | 100 | 35.71 |\n| 5 | Mug | 3 | 120 | 100 |"
    },
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n(no rows)\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-120": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id |\n| 1 |\n| 2 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-121": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name_upper |\n| AARAV |\n| AISHA |\n| AMARA |\n| BEN |\n| BEATRICE |\n| CARLOS |\n| DIANA |\n| ETHAN |\n| FARAH |\n| GRACE |\n| HANNAH |\n| MIRA |\n| ALEX |\n| JAYA |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-122": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | name_length |\n| Aarav | 5 |\n| Aisha | 5 |\n| Amara | 5 |\n| Ben | 3 |\n| Beatrice | 8 |\n| Carlos | 6 |\n| Diana | 5 |\n| Ethan | 5 |\n| Farah | 5 |\n| Grace | 5 |\n| Hannah | 6 |\n| Mira | 4 |\n| Alex | 4 |\n| Jaya | 4 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-123": [
    {
      "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |\n| 2 | 1 | Asha | Pune | 2025-01-01 |\n| 3 | 2 | Ben | Mumbai | 2024-02-01 |\n| 4 | 2 | Ben  | Mumbai | 2025-02-01 |\n| 5 | 3 | Dev | Delhi | 2024-03-01 |",
      "output": "Expected output\n| record_id | clean_name |\n| 1 | Asha |\n| 2 | Asha |\n| 3 | Ben |\n| 4 | Ben |\n| 5 | Dev |"
    },
    {
      "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-124": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | hire_year |\n| Aarav | 2018 |\n| Aisha | 2021 |\n| Amara | 2024 |\n| Ben | 2019 |\n| Beatrice | 2022 |\n| Carlos | 2023 |\n| Diana | 2020 |\n| Ethan | 2024 |\n| Farah | 2025 |\n| Grace | 2017 |\n| Hannah | 2025 |\n| Mira | 2025 |\n| Alex | 2024 |\n| Jaya | 2026 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-125": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| order_id | order_date | amount |\n| 203 | 2026-12-05 | 200 |\n| 204 | 2026-12-21 | 40 |\n| 209 | 2026-12-15 | 150 |\n| 210 | 2026-12-03 | 0 |\n| 211 | 2026-12-18 | 75 |\n| 212 | 2026-12-03 | 100 |\n| 213 | 2026-12-22 | NULL |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-126": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | name_prefix |\n| Aarav | Aar |\n| Aisha | Ais |\n| Amara | Ama |\n| Ben | Ben |\n| Beatrice | Bea |\n| Carlos | Car |\n| Diana | Dia |\n| Ethan | Eth |\n| Farah | Far |\n| Grace | Gra |\n| Hannah | Han |\n| Mira | Mir |\n| Alex | Ale |\n| Jaya | Jay |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-127": [
    {
      "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |\n| 2 | 1 | Asha | Pune | 2025-01-01 |\n| 3 | 2 | Ben | Mumbai | 2024-02-01 |\n| 4 | 2 | Ben  | Mumbai | 2025-02-01 |\n| 5 | 3 | Dev | Delhi | 2024-03-01 |",
      "output": "Expected output\n| record_id | customer_name |\n| 1 |  Asha  |\n| 4 | Ben  |"
    },
    {
      "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-128": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_name | days_employed |\n| Aarav | 3269 |\n| Aisha | 1956 |\n| Amara | 1026 |\n| Ben | 2812 |\n| Beatrice | 1647 |\n| Carlos | 1417 |\n| Diana | 2215 |\n| Ethan | 952 |\n| Farah | 720 |\n| Grace | 3534 |\n| Hannah | 540 |\n| Mira | 469 |\n| Alex | 894 |\n| Jaya | 61 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-129": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_1 | employee_2 | hire_year |\n| Amara | Ethan | 2024 |\n| Amara | Alex | 2024 |\n| Ethan | Alex | 2024 |\n| Farah | Hannah | 2025 |\n| Farah | Mira | 2025 |\n| Hannah | Mira | 2025 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-130": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| month | revenue |\n| 2026-10 | 400 |\n| 2026-11 | 430 |\n| 2026-12 | 450 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-131": [
    {
      "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |\n| 2 | 1 | Asha | Pune | 2025-01-01 |\n| 3 | 2 | Ben | Mumbai | 2024-02-01 |\n| 4 | 2 | Ben  | Mumbai | 2025-02-01 |\n| 5 | 3 | Dev | Delhi | 2024-03-01 |",
      "output": "Expected output\n| record_id | standardized_name |\n| 1 | ASHA |\n| 2 | ASHA |\n| 3 | BEN |\n| 4 | BEN |\n| 5 | DEV |"
    },
    {
      "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-132": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |\n\nTable: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |",
      "output": "Expected output\n| customer_id | customer_name | first_order_date |\n| 1 | Asha | 2026-10-04 |\n| 3 | Asha | 2026-11-18 |\n| 5 | Esha | 2026-12-03 |\n| 6 | Farah | 2026-12-18 |\n| 9 | Ira | 2026-12-22 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nTable: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-133": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| order_id | order_date | amount |\n| 201 | 2026-10-04 | 100 |\n| 202 | 2026-11-09 | 150 |\n| 203 | 2026-12-05 | 200 |\n| 204 | 2026-12-21 | 40 |\n| 205 | 2026-10-03 | 300 |\n| 206 | 2026-11-04 | 200 |\n| 207 | 2026-11-18 | 80 |\n| 209 | 2026-12-15 | 150 |\n| 210 | 2026-12-03 | 0 |\n| 211 | 2026-12-18 | 75 |\n| 212 | 2026-12-03 | 100 |\n| 213 | 2026-12-22 | NULL |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-134": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | customer_name |\n| 7 | Gita |\n| 8 | Hari |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-135": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id | order_id | order_date | days_since_previous |\n| 1 | 201 | 2026-10-04 | NULL |\n| 1 | 202 | 2026-11-09 | 36 |\n| 1 | 203 | 2026-12-05 | 26 |\n| 1 | 204 | 2026-12-21 | 16 |\n| 2 | 205 | 2026-10-03 | NULL |\n| 2 | 206 | 2026-11-04 | 32 |\n| 2 | 212 | 2026-12-03 | 29 |\n| 3 | 207 | 2026-11-18 | NULL |\n| 4 | 208 | 2026-09-14 | NULL |\n| 4 | 209 | 2026-12-15 | 92 |\n| 5 | 210 | 2026-12-03 | NULL |\n| 6 | 211 | 2026-12-18 | NULL |\n| 9 | 213 | 2026-12-22 | NULL |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-136": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_id | employee_name |\n| 9 | Farah |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-137": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |",
      "output": "Expected output\n| customer_name | duplicate_count |\n| Asha | 2 |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-138": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_id | employee_name | salary |\n| 10 | Grace | -100 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-139": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| order_id | customer_id |\n| 213 | 9 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-140": [
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n| 2 | Phone | 1 | 800 |\n| 3 | Shirt | 2 | 30 |\n| 4 | Jacket | 2 | 100 |\n| 5 | Mug | 3 | 20 |\n| 6 | Headphones | 1 | 120 |\n| 7 | Old Stock | 3 | 0 |\n| 8 | Invalid Item | 3 | -5 |",
      "output": "Expected output\n| product_id | product_name | price |\n| 7 | Old Stock | 0 |\n| 8 | Invalid Item | -5 |"
    },
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-141": [
    {
      "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |\n| 2 | 1 | Asha | Pune | 2025-01-01 |\n| 3 | 2 | Ben | Mumbai | 2024-02-01 |\n| 4 | 2 | Ben  | Mumbai | 2025-02-01 |\n| 5 | 3 | Dev | Delhi | 2024-03-01 |",
      "output": "Expected output\n| record_id | customer_id | customer_name | city | updated_at |\n| 2 | 1 | Asha | Pune | 2025-01-01 |\n| 4 | 2 | Ben  | Mumbai | 2025-02-01 |\n| 5 | 3 | Dev | Delhi | 2024-03-01 |"
    },
    {
      "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-142": [
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n| 2 | Aisha | 45000 | 101 | 2021-08-15 | 1 |\n| 3 | Amara | 60000 | 101 | 2024-03-02 | 1 |\n| 4 | Ben | 40000 | 102 | 2019-04-12 | NULL |\n| 5 | Beatrice | 90000 | 102 | 2022-06-20 | 4 |\n| 6 | Carlos | 55000 | 102 | 2023-02-05 | 5 |\n| 7 | Diana | 50000 | 103 | 2020-11-29 | NULL |\n| 8 | Ethan | 30000 | 103 | 2024-05-15 | 7 |\n| 9 | Farah | NULL | 103 | 2025-01-02 | 7 |\n| 10 | Grace | -100 | 104 | 2017-04-20 | NULL |\n| 11 | Hannah | 50000 | 104 | 2025-07-01 | 10 |\n| 12 | Mira | 45000 | 999 | 2025-09-10 | 11 |\n| 13 | Alex | 38000 | 101 | 2024-07-12 | 1 |\n| 14 | Jaya | 52000 | 101 | 2026-10-23 | 1 |",
      "output": "Expected output\n| employee_id | salary |\n| 1 | 72000 |\n| 2 | 45000 |\n| 3 | 60000 |\n| 4 | 40000 |\n| 5 | 90000 |\n| 6 | 55000 |\n| 7 | 50000 |\n| 8 | 30000 |\n| 9 | 40000 |\n| 10 | -100 |\n| 11 | 50000 |\n| 12 | 45000 |\n| 13 | 38000 |\n| 14 | 52000 |"
    },
    {
      "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-143": [
    {
      "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |\n| 2 | 1 | Asha | Pune | 2025-01-01 |\n| 3 | 2 | Ben | Mumbai | 2024-02-01 |\n| 4 | 2 | Ben  | Mumbai | 2025-02-01 |\n| 5 | 3 | Dev | Delhi | 2024-03-01 |",
      "output": "Expected output\n| record_id | standardized_name |\n| 1 | Asha |\n| 2 | Asha |\n| 3 | Ben |\n| 4 | Ben |\n| 5 | Dev |"
    },
    {
      "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-144": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| order_id | status |\n| 211 | complete |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-145": [
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n| 2 | Ben | Mumbai | 2026-10-14 |\n| 3 | Asha | Pune | 2026-11-03 |\n| 4 | Dev | Delhi | 2026-11-13 |\n| 5 | Esha | Mumbai | 2026-11-28 |\n| 6 | Farah | Chennai | 2026-12-13 |\n| 7 | Gita | Pune | 2026-12-08 |\n| 8 | Hari | Pune | 2026-12-03 |\n| 9 | Ira | Pune | 2026-11-23 |",
      "output": "Expected output\n| customer_name | city | duplicate_count |\n| Asha | Pune | 2 |"
    },
    {
      "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-146": [
    {
      "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |\n| 2 | 1 | Asha | Pune | 2025-01-01 |\n| 3 | 2 | Ben | Mumbai | 2024-02-01 |\n| 4 | 2 | Ben  | Mumbai | 2025-02-01 |\n| 5 | 3 | Dev | Delhi | 2024-03-01 |",
      "output": "Expected output\n| record_id | customer_id | customer_name | city | updated_at |\n| 2 | 1 | Asha | Pune | 2025-01-01 |\n| 4 | 2 | Ben  | Mumbai | 2025-02-01 |\n| 5 | 3 | Dev | Delhi | 2024-03-01 |"
    },
    {
      "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-147": [
    {
      "input": "Table: Transactions\n| transaction_id | customer_id | reference | amount | transaction_date |\n| 1 | 1 | TX-A | 120 | 2025-01-01 |\n| 2 | 1 | TX-A | 120 | 2025-01-01 |\n| 3 | 2 | TX-B | 250 | 2025-01-02 |\n| 4 | 3 | TX-C | 100000 | 2025-01-03 |\n| 5 | 4 | TX-D | 80 | 2025-01-04 |",
      "output": "Expected output\n| transaction_id | customer_id | amount |\n| 4 | 3 | 100000 |"
    },
    {
      "input": "Table: Transactions\n| transaction_id | customer_id | reference | amount | transaction_date |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-148": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| customer_id |\n| 2 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-149": [
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n| 2 | Phone | 1 | 800 |\n| 3 | Shirt | 2 | 30 |\n| 4 | Jacket | 2 | 100 |\n| 5 | Mug | 3 | 20 |\n| 6 | Headphones | 1 | 120 |\n| 7 | Old Stock | 3 | 0 |\n| 8 | Invalid Item | 3 | -5 |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n| 2 | 201 | 3 | 2 | 30 |\n| 3 | 202 | 2 | 1 | 800 |\n| 4 | 203 | 4 | 1 | 100 |\n| 5 | 205 | 1 | 1 | 1200 |\n| 6 | 205 | 5 | 3 | 20 |\n| 7 | 207 | 3 | 4 | 30 |\n| 8 | 209 | 6 | 1 | 120 |\n| 9 | 210 | 5 | 2 | 20 |\n| 10 | 201 | 5 | 1 | 20 |\n| 11 | 203 | 6 | 1 | 120 |\n| 12 | 201 | 1 | 10 | 1200 |\n| 13 | 202 | 2 | 14 | 800 |\n| 14 | 203 | 6 | 84 | 120 |\n| 15 | 203 | 2 | 1 | 800 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| product_id | product_name |\n| 7 | Old Stock |\n| 8 | Invalid Item |"
    },
    {
      "input": "Table: Products\n| product_id | product_name | category_id | price |\n(no rows)\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n(no rows)\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ],
  "sql-practice-150": [
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n| 202 | 1 | 2026-11-09 | 150 | completed |\n| 203 | 1 | 2026-12-05 | 200 | completed |\n| 204 | 1 | 2026-12-21 | 40 | pending |\n| 205 | 2 | 2026-10-03 | 300 | completed |\n| 206 | 2 | 2026-11-04 | 200 | completed |\n| 207 | 3 | 2026-11-18 | 80 | completed |\n| 208 | 4 | 2026-09-14 | 500 | cancelled |\n| 209 | 4 | 2026-12-15 | 150 | completed |\n| 210 | 5 | 2026-12-03 | 0 | completed |\n| 211 | 6 | 2026-12-18 | 75 | complete |\n| 212 | 2 | 2026-12-03 | 100 | completed |\n| 213 | 9 | 2026-12-22 | NULL | pending |",
      "output": "Expected output\n| month | total_revenue | unique_customers | average_order_value | growth_pct |\n| 2026-10 | 400 | 2 | 200 | NULL |\n| 2026-11 | 430 | 3 | 143.33 | 7.5 |\n| 2026-12 | 450 | 4 | 112.5 | 4.65 |"
    },
    {
      "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n(no rows)\n\nRun the query against these empty tables.",
      "output": "Expected output\n|  |\n(no rows)"
    }
  ]
};
