const fixtures = {
  "sql-01": [
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"salary\") VALUES (1, 100),\n  (2, 200),\n  (3, 300),\n  (4, 120),\n  (5, 250),\n  (6, 315),\n  (7, 110),\n  (8, 230),\n  (9, 360),\n  (10, 125),\n  (11, 210),\n  (12, 330);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"salary\") VALUES (1, 100),\n  (2, 200),\n  (3, 300),\n  (4, 120),\n  (5, 250);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"salary\") VALUES (1, 100),\n  (2, 200),\n  (3, 300),\n  (4, 120),\n  (5, 250),\n  (6, 315),\n  (7, 110),\n  (8, 230),\n  (9, 360),\n  (10, 125),\n  (11, 210),\n  (12, 330),\n  (13, 115),\n  (14, 240),\n  (15, 375),\n  (16, 105),\n  (17, 220),\n  (18, 345);",
      "hidden": true
    }
  ],
  "sql-02": [
    {
      "insertSql": "INSERT INTO \"Person\" (\"id\", \"email\") VALUES (1, 'a@b.com'),\n  (2, 'c@d.com'),\n  (3, 'a@b.com'),\n  (4, 'a@b.com'),\n  (5, 'c@d.com'),\n  (6, 'a@b.com'),\n  (7, 'a@b.com'),\n  (8, 'c@d.com'),\n  (9, 'a@b.com'),\n  (10, 'a@b.com'),\n  (11, 'c@d.com'),\n  (12, 'a@b.com');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Person\" (\"id\", \"email\") VALUES (1, 'a@b.com'),\n  (2, 'c@d.com'),\n  (3, 'a@b.com'),\n  (4, 'a@b.com'),\n  (5, 'c@d.com');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Person\" (\"id\", \"email\") VALUES (1, 'a@b.com'),\n  (2, 'c@d.com'),\n  (3, 'a@b.com'),\n  (4, 'a@b.com'),\n  (5, 'c@d.com'),\n  (6, 'a@b.com'),\n  (7, 'a@b.com'),\n  (8, 'c@d.com'),\n  (9, 'a@b.com'),\n  (10, 'a@b.com'),\n  (11, 'c@d.com'),\n  (12, 'a@b.com'),\n  (13, 'a@b.com'),\n  (14, 'c@d.com'),\n  (15, 'a@b.com'),\n  (16, 'a@b.com'),\n  (17, 'c@d.com'),\n  (18, 'a@b.com');",
      "hidden": true
    }
  ],
  "sql-03": [
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"salary\", \"managerId\") VALUES (1, 'Joe', 70000, 3),\n  (2, 'Henry', 80000, 4),\n  (3, 'Sam', 60000, NULL),\n  (4, 'Max', 90000, NULL),\n  (5, 'Joe 5', 87500, 3),\n  (6, 'Henry 6', 84000, 4),\n  (7, 'Sam 7', 66000, NULL),\n  (8, 'Max 8', 103500, NULL),\n  (9, 'Joe 9', 84000, 3),\n  (10, 'Henry 10', 100000, 4),\n  (11, 'Sam 11', 63000, NULL),\n  (12, 'Max 12', 99000, NULL);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"salary\", \"managerId\") VALUES (1, 'Joe', 70000, 3),\n  (2, 'Henry', 80000, 4),\n  (3, 'Sam', 60000, NULL),\n  (4, 'Max', 90000, NULL),\n  (5, 'Joe 5', 87500, 3);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"salary\", \"managerId\") VALUES (1, 'Joe', 70000, 3),\n  (2, 'Henry', 80000, 4),\n  (3, 'Sam', 60000, NULL),\n  (4, 'Max', 90000, NULL),\n  (5, 'Joe 5', 87500, 3),\n  (6, 'Henry 6', 84000, 4),\n  (7, 'Sam 7', 66000, NULL),\n  (8, 'Max 8', 103500, NULL),\n  (9, 'Joe 9', 84000, 3),\n  (10, 'Henry 10', 100000, 4),\n  (11, 'Sam 11', 63000, NULL),\n  (12, 'Max 12', 99000, NULL),\n  (13, 'Joe 13', 80500, 3),\n  (14, 'Henry 14', 96000, 4),\n  (15, 'Sam 15', 75000, NULL),\n  (16, 'Max 16', 94500, NULL),\n  (17, 'Joe 17', 77000, 3),\n  (18, 'Henry 18', 92000, 4);",
      "hidden": true
    }
  ],
  "sql-04": [
    {
      "insertSql": "INSERT INTO \"Customers\" (\"id\", \"name\") VALUES (1, 'Joe'),\n  (2, 'Henry'),\n  (3, 'Sam'),\n  (4, 'Max'),\n  (5, 'Joe 5'),\n  (6, 'Henry 6'),\n  (7, 'Sam 7'),\n  (8, 'Max 8'),\n  (9, 'Joe 9'),\n  (10, 'Henry 10'),\n  (11, 'Sam 11'),\n  (12, 'Max 12');\n\nINSERT INTO \"Orders\" (\"id\", \"customerId\") VALUES (1, 3),\n  (2, 1),\n  (3, 3),\n  (4, 1),\n  (5, 3),\n  (6, 1),\n  (7, 3),\n  (8, 1),\n  (9, 3),\n  (10, 1),\n  (11, 3),\n  (12, 1);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Customers\" (\"id\", \"name\") VALUES (1, 'Joe'),\n  (2, 'Henry'),\n  (3, 'Sam'),\n  (4, 'Max'),\n  (5, 'Joe 5');\n\nINSERT INTO \"Orders\" (\"id\", \"customerId\") VALUES (1, 3),\n  (2, 1),\n  (3, 3),\n  (4, 1),\n  (5, 3);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Customers\" (\"id\", \"name\") VALUES (1, 'Joe'),\n  (2, 'Henry'),\n  (3, 'Sam'),\n  (4, 'Max'),\n  (5, 'Joe 5'),\n  (6, 'Henry 6'),\n  (7, 'Sam 7'),\n  (8, 'Max 8'),\n  (9, 'Joe 9'),\n  (10, 'Henry 10'),\n  (11, 'Sam 11'),\n  (12, 'Max 12'),\n  (13, 'Joe 13'),\n  (14, 'Henry 14'),\n  (15, 'Sam 15'),\n  (16, 'Max 16'),\n  (17, 'Joe 17'),\n  (18, 'Henry 18');\n\nINSERT INTO \"Orders\" (\"id\", \"customerId\") VALUES (1, 3),\n  (2, 1),\n  (3, 3),\n  (4, 1),\n  (5, 3),\n  (6, 1),\n  (7, 3),\n  (8, 1),\n  (9, 3),\n  (10, 1),\n  (11, 3),\n  (12, 1),\n  (13, 3),\n  (14, 1),\n  (15, 3),\n  (16, 1),\n  (17, 3),\n  (18, 1);",
      "hidden": true
    }
  ],
  "sql-05": [
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"salary\", \"departmentId\") VALUES (1, 'Joe', 70000, 1),\n  (2, 'Jim', 90000, 1),\n  (3, 'Henry', 80000, 2),\n  (4, 'Sam', 60000, 2),\n  (5, 'Max', 90000, 1),\n  (6, 'Joe 6', 73500, 1),\n  (7, 'Jim 7', 99000, 1),\n  (8, 'Henry 8', 92000, 2),\n  (9, 'Sam 9', 72000, 2),\n  (10, 'Max 10', 112500, 1),\n  (11, 'Joe 11', 73500, 1),\n  (12, 'Jim 12', 99000, 1);\n\nINSERT INTO \"Department\" (\"id\", \"name\") VALUES (1, 'IT'),\n  (2, 'Sales'),\n  (3, 'IT 3'),\n  (4, 'Sales 4'),\n  (5, 'IT 5'),\n  (6, 'Sales 6'),\n  (7, 'IT 7'),\n  (8, 'Sales 8'),\n  (9, 'IT 9'),\n  (10, 'Sales 10'),\n  (11, 'IT 11'),\n  (12, 'Sales 12');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"salary\", \"departmentId\") VALUES (1, 'Joe', 70000, 1),\n  (2, 'Jim', 90000, 1),\n  (3, 'Henry', 80000, 2),\n  (4, 'Sam', 60000, 2),\n  (5, 'Max', 90000, 1);\n\nINSERT INTO \"Department\" (\"id\", \"name\") VALUES (1, 'IT'),\n  (2, 'Sales'),\n  (3, 'IT 3'),\n  (4, 'Sales 4'),\n  (5, 'IT 5');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"salary\", \"departmentId\") VALUES (1, 'Joe', 70000, 1),\n  (2, 'Jim', 90000, 1),\n  (3, 'Henry', 80000, 2),\n  (4, 'Sam', 60000, 2),\n  (5, 'Max', 90000, 1),\n  (6, 'Joe 6', 73500, 1),\n  (7, 'Jim 7', 99000, 1),\n  (8, 'Henry 8', 92000, 2),\n  (9, 'Sam 9', 72000, 2),\n  (10, 'Max 10', 112500, 1),\n  (11, 'Joe 11', 73500, 1),\n  (12, 'Jim 12', 99000, 1),\n  (13, 'Henry 13', 92000, 2),\n  (14, 'Sam 14', 72000, 2),\n  (15, 'Max 15', 112500, 1),\n  (16, 'Joe 16', 73500, 1),\n  (17, 'Jim 17', 99000, 1),\n  (18, 'Henry 18', 92000, 2);\n\nINSERT INTO \"Department\" (\"id\", \"name\") VALUES (1, 'IT'),\n  (2, 'Sales'),\n  (3, 'IT 3'),\n  (4, 'Sales 4'),\n  (5, 'IT 5'),\n  (6, 'Sales 6'),\n  (7, 'IT 7'),\n  (8, 'Sales 8'),\n  (9, 'IT 9'),\n  (10, 'Sales 10'),\n  (11, 'IT 11'),\n  (12, 'Sales 12'),\n  (13, 'IT 13'),\n  (14, 'Sales 14'),\n  (15, 'IT 15'),\n  (16, 'Sales 16'),\n  (17, 'IT 17'),\n  (18, 'Sales 18');",
      "hidden": true
    }
  ],
  "sql-06": [
    {
      "insertSql": "INSERT INTO \"Person\" (\"id\", \"email\") VALUES (1, 'john@example.com'),\n  (2, 'bob@example.com'),\n  (3, 'john@example.com'),\n  (4, 'john@example.com'),\n  (5, 'bob@example.com'),\n  (6, 'john@example.com'),\n  (7, 'john@example.com'),\n  (8, 'bob@example.com'),\n  (9, 'john@example.com'),\n  (10, 'john@example.com'),\n  (11, 'bob@example.com'),\n  (12, 'john@example.com');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Person\" (\"id\", \"email\") VALUES (1, 'john@example.com'),\n  (2, 'bob@example.com'),\n  (3, 'john@example.com'),\n  (4, 'john@example.com'),\n  (5, 'bob@example.com');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Person\" (\"id\", \"email\") VALUES (1, 'john@example.com'),\n  (2, 'bob@example.com'),\n  (3, 'john@example.com'),\n  (4, 'john@example.com'),\n  (5, 'bob@example.com'),\n  (6, 'john@example.com'),\n  (7, 'john@example.com'),\n  (8, 'bob@example.com'),\n  (9, 'john@example.com'),\n  (10, 'john@example.com'),\n  (11, 'bob@example.com'),\n  (12, 'john@example.com'),\n  (13, 'john@example.com'),\n  (14, 'bob@example.com'),\n  (15, 'john@example.com'),\n  (16, 'john@example.com'),\n  (17, 'bob@example.com'),\n  (18, 'john@example.com');",
      "hidden": true
    }
  ],
  "sql-07": [
    {
      "insertSql": "INSERT INTO \"Weather\" (\"id\", \"recordDate\", \"temperature\") VALUES (1, '2015-01-01', 10),\n  (2, '2015-01-02', 25),\n  (3, '2015-01-03', 20),\n  (4, '2015-01-04', 30),\n  (5, '2015-01-01', 12.5),\n  (6, '2015-01-02', 26.25),\n  (7, '2015-01-03', 22),\n  (8, '2015-01-04', 34.5),\n  (9, '2015-01-01', 12),\n  (10, '2015-01-02', 31.25),\n  (11, '2015-01-03', 21),\n  (12, '2015-01-04', 33);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Weather\" (\"id\", \"recordDate\", \"temperature\") VALUES (1, '2015-01-01', 10),\n  (2, '2015-01-02', 25),\n  (3, '2015-01-03', 20),\n  (4, '2015-01-04', 30),\n  (5, '2015-01-01', 12.5);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Weather\" (\"id\", \"recordDate\", \"temperature\") VALUES (1, '2015-01-01', 10),\n  (2, '2015-01-02', 25),\n  (3, '2015-01-03', 20),\n  (4, '2015-01-04', 30),\n  (5, '2015-01-01', 12.5),\n  (6, '2015-01-02', 26.25),\n  (7, '2015-01-03', 22),\n  (8, '2015-01-04', 34.5),\n  (9, '2015-01-01', 12),\n  (10, '2015-01-02', 31.25),\n  (11, '2015-01-03', 21),\n  (12, '2015-01-04', 33),\n  (13, '2015-01-01', 11.5),\n  (14, '2015-01-02', 30),\n  (15, '2015-01-03', 25),\n  (16, '2015-01-04', 31.5),\n  (17, '2015-01-01', 11),\n  (18, '2015-01-02', 28.75);",
      "hidden": true
    }
  ],
  "sql-08": [
    {
      "insertSql": "INSERT INTO \"World\" (\"name\", \"continent\", \"area\", \"population\", \"gdp\") VALUES ('Afghanistan', 'Asia', 652230, 25500100, 20343000),\n  ('Albania', 'Europe', 28748, 2831741, 12960000),\n  ('Algeria', 'Africa', 2381741, 37100000, 188681000),\n  ('Andorra', 'Europe', 468, 78115, 3712000),\n  ('Angola', 'Africa', 1246700, 20609294, 100990000),\n  ('Afghanistan 6', 'Asia', 652230, 25500100, 20343000),\n  ('Albania 7', 'Europe', 28748, 2831741, 12960000),\n  ('Algeria 8', 'Africa', 2381741, 37100000, 188681000),\n  ('Andorra 9', 'Europe', 468, 78115, 3712000),\n  ('Angola 10', 'Africa', 1246700, 20609294, 100990000),\n  ('Afghanistan 11', 'Asia', 652230, 25500100, 20343000),\n  ('Albania 12', 'Europe', 28748, 2831741, 12960000);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"World\" (\"name\", \"continent\", \"area\", \"population\", \"gdp\") VALUES ('Afghanistan', 'Asia', 652230, 25500100, 20343000),\n  ('Albania', 'Europe', 28748, 2831741, 12960000),\n  ('Algeria', 'Africa', 2381741, 37100000, 188681000),\n  ('Andorra', 'Europe', 468, 78115, 3712000),\n  ('Angola', 'Africa', 1246700, 20609294, 100990000);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"World\" (\"name\", \"continent\", \"area\", \"population\", \"gdp\") VALUES ('Afghanistan', 'Asia', 652230, 25500100, 20343000),\n  ('Albania', 'Europe', 28748, 2831741, 12960000),\n  ('Algeria', 'Africa', 2381741, 37100000, 188681000),\n  ('Andorra', 'Europe', 468, 78115, 3712000),\n  ('Angola', 'Africa', 1246700, 20609294, 100990000),\n  ('Afghanistan 6', 'Asia', 652230, 25500100, 20343000),\n  ('Albania 7', 'Europe', 28748, 2831741, 12960000),\n  ('Algeria 8', 'Africa', 2381741, 37100000, 188681000),\n  ('Andorra 9', 'Europe', 468, 78115, 3712000),\n  ('Angola 10', 'Africa', 1246700, 20609294, 100990000),\n  ('Afghanistan 11', 'Asia', 652230, 25500100, 20343000),\n  ('Albania 12', 'Europe', 28748, 2831741, 12960000),\n  ('Algeria 13', 'Africa', 2381741, 37100000, 188681000),\n  ('Andorra 14', 'Europe', 468, 78115, 3712000),\n  ('Angola 15', 'Africa', 1246700, 20609294, 100990000),\n  ('Afghanistan 16', 'Asia', 652230, 25500100, 20343000),\n  ('Albania 17', 'Europe', 28748, 2831741, 12960000),\n  ('Algeria 18', 'Africa', 2381741, 37100000, 188681000);",
      "hidden": true
    }
  ],
  "sql-09": [
    {
      "insertSql": "INSERT INTO \"Courses\" (\"student\", \"class\") VALUES ('A', 'Math'),\n  ('B', 'English'),\n  ('C', 'Math'),\n  ('D', 'Biology'),\n  ('E', 'Math'),\n  ('F', 'Computer'),\n  ('G', 'Math'),\n  ('H', 'Math'),\n  ('I', 'Math'),\n  ('A', 'Math'),\n  ('B', 'English'),\n  ('C', 'Math');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Courses\" (\"student\", \"class\") VALUES ('A', 'Math'),\n  ('B', 'English'),\n  ('C', 'Math'),\n  ('D', 'Biology'),\n  ('E', 'Math');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Courses\" (\"student\", \"class\") VALUES ('A', 'Math'),\n  ('B', 'English'),\n  ('C', 'Math'),\n  ('D', 'Biology'),\n  ('E', 'Math'),\n  ('F', 'Computer'),\n  ('G', 'Math'),\n  ('H', 'Math'),\n  ('I', 'Math'),\n  ('A', 'Math'),\n  ('B', 'English'),\n  ('C', 'Math'),\n  ('D', 'Biology'),\n  ('E', 'Math'),\n  ('F', 'Computer'),\n  ('G', 'Math'),\n  ('H', 'Math'),\n  ('I', 'Math');",
      "hidden": true
    }
  ],
  "sql-10": [
    {
      "insertSql": "INSERT INTO \"Cinema\" (\"id\", \"movie\", \"description\", \"rating\") VALUES (1, 'War', 'great 3D', 8.9),\n  (2, 'Science', 'fiction', 8.5),\n  (3, 'irish', 'boring', 6.2),\n  (4, 'Ice song', 'Fantacy', 8.6),\n  (5, 'House card', 'Interesting', 9.1),\n  (6, 'War', 'great 3D', 9.35),\n  (7, 'Science', 'fiction', 9.35),\n  (8, 'irish', 'boring', 7.13),\n  (9, 'Ice song', 'Fantacy', 10.32),\n  (10, 'House card', 'Interesting', 11.38),\n  (11, 'War', 'great 3D', 9.35),\n  (12, 'Science', 'fiction', 9.35);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Cinema\" (\"id\", \"movie\", \"description\", \"rating\") VALUES (1, 'War', 'great 3D', 8.9),\n  (2, 'Science', 'fiction', 8.5),\n  (3, 'irish', 'boring', 6.2),\n  (4, 'Ice song', 'Fantacy', 8.6),\n  (5, 'House card', 'Interesting', 9.1);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Cinema\" (\"id\", \"movie\", \"description\", \"rating\") VALUES (1, 'War', 'great 3D', 8.9),\n  (2, 'Science', 'fiction', 8.5),\n  (3, 'irish', 'boring', 6.2),\n  (4, 'Ice song', 'Fantacy', 8.6),\n  (5, 'House card', 'Interesting', 9.1),\n  (6, 'War', 'great 3D', 9.35),\n  (7, 'Science', 'fiction', 9.35),\n  (8, 'irish', 'boring', 7.13),\n  (9, 'Ice song', 'Fantacy', 10.32),\n  (10, 'House card', 'Interesting', 11.38),\n  (11, 'War', 'great 3D', 9.35),\n  (12, 'Science', 'fiction', 9.35),\n  (13, 'irish', 'boring', 7.13),\n  (14, 'Ice song', 'Fantacy', 10.32),\n  (15, 'House card', 'Interesting', 11.38),\n  (16, 'War', 'great 3D', 9.35),\n  (17, 'Science', 'fiction', 9.35),\n  (18, 'irish', 'boring', 7.13);",
      "hidden": true
    }
  ],
  "sql-11": [
    {
      "insertSql": "INSERT INTO \"Salary\" (\"id\", \"name\", \"sex\", \"salary\") VALUES (1, 'A', 'm', 2500),\n  (2, 'B', 'f', 1500),\n  (3, 'C', 'm', 5500),\n  (4, 'D', 'f', 500),\n  (5, 'A 5', 'm', 3125),\n  (6, 'B 6', 'f', 1575),\n  (7, 'C 7', 'm', 6050),\n  (8, 'D 8', 'f', 575),\n  (9, 'A 9', 'm', 3000),\n  (10, 'B 10', 'f', 1875),\n  (11, 'C 11', 'm', 5775),\n  (12, 'D 12', 'f', 550);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Salary\" (\"id\", \"name\", \"sex\", \"salary\") VALUES (1, 'A', 'm', 2500),\n  (2, 'B', 'f', 1500),\n  (3, 'C', 'm', 5500),\n  (4, 'D', 'f', 500),\n  (5, 'A 5', 'm', 3125);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Salary\" (\"id\", \"name\", \"sex\", \"salary\") VALUES (1, 'A', 'm', 2500),\n  (2, 'B', 'f', 1500),\n  (3, 'C', 'm', 5500),\n  (4, 'D', 'f', 500),\n  (5, 'A 5', 'm', 3125),\n  (6, 'B 6', 'f', 1575),\n  (7, 'C 7', 'm', 6050),\n  (8, 'D 8', 'f', 575),\n  (9, 'A 9', 'm', 3000),\n  (10, 'B 10', 'f', 1875),\n  (11, 'C 11', 'm', 5775),\n  (12, 'D 12', 'f', 550),\n  (13, 'A 13', 'm', 2875),\n  (14, 'B 14', 'f', 1800),\n  (15, 'C 15', 'm', 6875),\n  (16, 'D 16', 'f', 525),\n  (17, 'A 17', 'm', 2750),\n  (18, 'B 18', 'f', 1725);",
      "hidden": true
    }
  ],
  "sql-12": [
    {
      "insertSql": "INSERT INTO \"Sales\" (\"sale_id\", \"product_id\", \"year\", \"quantity\", \"price\") VALUES (1, 100, 2008, 10, 5000),\n  (2, 100, 2009, 12, 5000),\n  (7, 200, 2011, 15, 9000),\n  (8, 100, 2008, 12, 6000),\n  (9, 100, 2009, 15, 6250),\n  (10, 200, 2011, 15.75, 9450),\n  (11, 100, 2008, 11, 5500),\n  (12, 100, 2009, 13.8, 5750),\n  (13, 200, 2011, 18, 10800),\n  (14, 100, 2008, 12.5, 6250),\n  (15, 100, 2009, 12.6, 5250),\n  (16, 200, 2011, 16.5, 9900);\n\nINSERT INTO \"Product\" (\"product_id\", \"product_name\") VALUES (100, 'Nokia'),\n  (200, 'Apple'),\n  (300, 'Samsung'),\n  (301, 'Nokia 4'),\n  (302, 'Apple 5'),\n  (303, 'Samsung 6'),\n  (304, 'Nokia 7'),\n  (305, 'Apple 8'),\n  (306, 'Samsung 9'),\n  (307, 'Nokia 10'),\n  (308, 'Apple 11'),\n  (309, 'Samsung 12');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Sales\" (\"sale_id\", \"product_id\", \"year\", \"quantity\", \"price\") VALUES (1, 100, 2008, 10, 5000),\n  (2, 100, 2009, 12, 5000),\n  (7, 200, 2011, 15, 9000),\n  (8, 100, 2008, 12, 6000),\n  (9, 100, 2009, 15, 6250);\n\nINSERT INTO \"Product\" (\"product_id\", \"product_name\") VALUES (100, 'Nokia'),\n  (200, 'Apple'),\n  (300, 'Samsung'),\n  (301, 'Nokia 4'),\n  (302, 'Apple 5');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Sales\" (\"sale_id\", \"product_id\", \"year\", \"quantity\", \"price\") VALUES (1, 100, 2008, 10, 5000),\n  (2, 100, 2009, 12, 5000),\n  (7, 200, 2011, 15, 9000),\n  (8, 100, 2008, 12, 6000),\n  (9, 100, 2009, 15, 6250),\n  (10, 200, 2011, 15.75, 9450),\n  (11, 100, 2008, 11, 5500),\n  (12, 100, 2009, 13.8, 5750),\n  (13, 200, 2011, 18, 10800),\n  (14, 100, 2008, 12.5, 6250),\n  (15, 100, 2009, 12.6, 5250),\n  (16, 200, 2011, 16.5, 9900),\n  (17, 100, 2008, 11.5, 5750),\n  (18, 100, 2009, 14.4, 6000),\n  (19, 200, 2011, 18.75, 11250),\n  (20, 100, 2008, 10.5, 5250),\n  (21, 100, 2009, 13.2, 5500),\n  (22, 200, 2011, 17.25, 10350);\n\nINSERT INTO \"Product\" (\"product_id\", \"product_name\") VALUES (100, 'Nokia'),\n  (200, 'Apple'),\n  (300, 'Samsung'),\n  (301, 'Nokia 4'),\n  (302, 'Apple 5'),\n  (303, 'Samsung 6'),\n  (304, 'Nokia 7'),\n  (305, 'Apple 8'),\n  (306, 'Samsung 9'),\n  (307, 'Nokia 10'),\n  (308, 'Apple 11'),\n  (309, 'Samsung 12'),\n  (310, 'Nokia 13'),\n  (311, 'Apple 14'),\n  (312, 'Samsung 15'),\n  (313, 'Nokia 16'),\n  (314, 'Apple 17'),\n  (315, 'Samsung 18');",
      "hidden": true
    }
  ],
  "sql-13": [
    {
      "insertSql": "INSERT INTO \"Prices\" (\"product_id\", \"start_date\", \"end_date\", \"price\") VALUES (1, '2019-02-17', '2019-02-28', 5),\n  (1, '2019-03-01', '2019-03-22', 20),\n  (2, '2019-02-01', '2019-02-20', 15),\n  (1, '2019-02-17', '2019-02-28', 6),\n  (1, '2019-03-01', '2019-03-22', 25),\n  (2, '2019-02-01', '2019-02-20', 15.75),\n  (1, '2019-02-17', '2019-02-28', 5.5),\n  (1, '2019-03-01', '2019-03-22', 23),\n  (2, '2019-02-01', '2019-02-20', 18),\n  (1, '2019-02-17', '2019-02-28', 6.25),\n  (1, '2019-03-01', '2019-03-22', 21),\n  (2, '2019-02-01', '2019-02-20', 16.5);\n\nINSERT INTO \"UnitsSold\" (\"product_id\", \"purchase_date\", \"units\") VALUES (1, '2019-02-25', 100),\n  (1, '2019-03-01', 15),\n  (2, '2019-02-10', 200),\n  (1, '2019-02-25', 100),\n  (1, '2019-03-01', 15),\n  (2, '2019-02-10', 200),\n  (1, '2019-02-25', 100),\n  (1, '2019-03-01', 15),\n  (2, '2019-02-10', 200),\n  (1, '2019-02-25', 100),\n  (1, '2019-03-01', 15),\n  (2, '2019-02-10', 200);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Prices\" (\"product_id\", \"start_date\", \"end_date\", \"price\") VALUES (1, '2019-02-17', '2019-02-28', 5),\n  (1, '2019-03-01', '2019-03-22', 20),\n  (2, '2019-02-01', '2019-02-20', 15),\n  (1, '2019-02-17', '2019-02-28', 6),\n  (1, '2019-03-01', '2019-03-22', 25);\n\nINSERT INTO \"UnitsSold\" (\"product_id\", \"purchase_date\", \"units\") VALUES (1, '2019-02-25', 100),\n  (1, '2019-03-01', 15),\n  (2, '2019-02-10', 200),\n  (1, '2019-02-25', 100),\n  (1, '2019-03-01', 15);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Prices\" (\"product_id\", \"start_date\", \"end_date\", \"price\") VALUES (1, '2019-02-17', '2019-02-28', 5),\n  (1, '2019-03-01', '2019-03-22', 20),\n  (2, '2019-02-01', '2019-02-20', 15),\n  (1, '2019-02-17', '2019-02-28', 6),\n  (1, '2019-03-01', '2019-03-22', 25),\n  (2, '2019-02-01', '2019-02-20', 15.75),\n  (1, '2019-02-17', '2019-02-28', 5.5),\n  (1, '2019-03-01', '2019-03-22', 23),\n  (2, '2019-02-01', '2019-02-20', 18),\n  (1, '2019-02-17', '2019-02-28', 6.25),\n  (1, '2019-03-01', '2019-03-22', 21),\n  (2, '2019-02-01', '2019-02-20', 16.5),\n  (1, '2019-02-17', '2019-02-28', 5.75),\n  (1, '2019-03-01', '2019-03-22', 24),\n  (2, '2019-02-01', '2019-02-20', 18.75),\n  (1, '2019-02-17', '2019-02-28', 5.25),\n  (1, '2019-03-01', '2019-03-22', 22),\n  (2, '2019-02-01', '2019-02-20', 17.25);\n\nINSERT INTO \"UnitsSold\" (\"product_id\", \"purchase_date\", \"units\") VALUES (1, '2019-02-25', 100),\n  (1, '2019-03-01', 15),\n  (2, '2019-02-10', 200),\n  (1, '2019-02-25', 100),\n  (1, '2019-03-01', 15),\n  (2, '2019-02-10', 200),\n  (1, '2019-02-25', 100),\n  (1, '2019-03-01', 15),\n  (2, '2019-02-10', 200),\n  (1, '2019-02-25', 100),\n  (1, '2019-03-01', 15),\n  (2, '2019-02-10', 200),\n  (1, '2019-02-25', 100),\n  (1, '2019-03-01', 15),\n  (2, '2019-02-10', 200),\n  (1, '2019-02-25', 100),\n  (1, '2019-03-01', 15),\n  (2, '2019-02-10', 200);",
      "hidden": true
    }
  ],
  "sql-14": [
    {
      "insertSql": "INSERT INTO \"Project\" (\"project_id\", \"employee_id\") VALUES (1, 1),\n  (1, 2),\n  (1, 3),\n  (2, 1),\n  (2, 4),\n  (1, 1),\n  (1, 2),\n  (1, 3),\n  (2, 1),\n  (2, 4),\n  (1, 1),\n  (1, 2);\n\nINSERT INTO \"Employee\" (\"employee_id\", \"name\", \"experience_years\") VALUES (1, 'Khaled', 3),\n  (2, 'Ali', 2),\n  (3, 'John', 1),\n  (4, 'Doe', 2),\n  (5, 'Khaled 5', 3),\n  (6, 'Ali 6', 2),\n  (7, 'John 7', 1),\n  (8, 'Doe 8', 2),\n  (9, 'Khaled 9', 3),\n  (10, 'Ali 10', 2),\n  (11, 'John 11', 1),\n  (12, 'Doe 12', 2);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Project\" (\"project_id\", \"employee_id\") VALUES (1, 1),\n  (1, 2),\n  (1, 3),\n  (2, 1),\n  (2, 4);\n\nINSERT INTO \"Employee\" (\"employee_id\", \"name\", \"experience_years\") VALUES (1, 'Khaled', 3),\n  (2, 'Ali', 2),\n  (3, 'John', 1),\n  (4, 'Doe', 2),\n  (5, 'Khaled 5', 3);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Project\" (\"project_id\", \"employee_id\") VALUES (1, 1),\n  (1, 2),\n  (1, 3),\n  (2, 1),\n  (2, 4),\n  (1, 1),\n  (1, 2),\n  (1, 3),\n  (2, 1),\n  (2, 4),\n  (1, 1),\n  (1, 2),\n  (1, 3),\n  (2, 1),\n  (2, 4),\n  (1, 1),\n  (1, 2),\n  (1, 3);\n\nINSERT INTO \"Employee\" (\"employee_id\", \"name\", \"experience_years\") VALUES (1, 'Khaled', 3),\n  (2, 'Ali', 2),\n  (3, 'John', 1),\n  (4, 'Doe', 2),\n  (5, 'Khaled 5', 3),\n  (6, 'Ali 6', 2),\n  (7, 'John 7', 1),\n  (8, 'Doe 8', 2),\n  (9, 'Khaled 9', 3),\n  (10, 'Ali 10', 2),\n  (11, 'John 11', 1),\n  (12, 'Doe 12', 2),\n  (13, 'Khaled 13', 3),\n  (14, 'Ali 14', 2),\n  (15, 'John 15', 1),\n  (16, 'Doe 16', 2),\n  (17, 'Khaled 17', 3),\n  (18, 'Ali 18', 2);",
      "hidden": true
    }
  ],
  "sql-15": [
    {
      "insertSql": "INSERT INTO \"Students\" (\"student_id\", \"student_name\") VALUES (1, 'Alice'),\n  (2, 'Bob'),\n  (13, 'John'),\n  (14, 'Alice 4'),\n  (15, 'Bob 5'),\n  (16, 'John 6'),\n  (17, 'Alice 7'),\n  (18, 'Bob 8'),\n  (19, 'John 9'),\n  (20, 'Alice 10'),\n  (21, 'Bob 11'),\n  (22, 'John 12');\n\nINSERT INTO \"Subjects\" (\"subject_name\") VALUES ('Math'),\n  ('Physics'),\n  ('Programming'),\n  ('Math 4'),\n  ('Physics 5'),\n  ('Programming 6'),\n  ('Math 7'),\n  ('Physics 8'),\n  ('Programming 9'),\n  ('Math 10'),\n  ('Physics 11'),\n  ('Programming 12');\n\nINSERT INTO \"Examinations\" (\"student_id\", \"subject_name\") VALUES (1, 'Math'),\n  (1, 'Physics'),\n  (1, 'Programming'),\n  (2, 'Programming'),\n  (1, 'Physics'),\n  (1, 'Math'),\n  (1, 'Math 7'),\n  (1, 'Physics 8'),\n  (1, 'Programming 9'),\n  (2, 'Programming 10'),\n  (1, 'Physics 11'),\n  (1, 'Math 12');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Students\" (\"student_id\", \"student_name\") VALUES (1, 'Alice'),\n  (2, 'Bob'),\n  (13, 'John'),\n  (14, 'Alice 4'),\n  (15, 'Bob 5');\n\nINSERT INTO \"Subjects\" (\"subject_name\") VALUES ('Math'),\n  ('Physics'),\n  ('Programming'),\n  ('Math 4'),\n  ('Physics 5');\n\nINSERT INTO \"Examinations\" (\"student_id\", \"subject_name\") VALUES (1, 'Math'),\n  (1, 'Physics'),\n  (1, 'Programming'),\n  (2, 'Programming'),\n  (1, 'Physics');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Students\" (\"student_id\", \"student_name\") VALUES (1, 'Alice'),\n  (2, 'Bob'),\n  (13, 'John'),\n  (14, 'Alice 4'),\n  (15, 'Bob 5'),\n  (16, 'John 6'),\n  (17, 'Alice 7'),\n  (18, 'Bob 8'),\n  (19, 'John 9'),\n  (20, 'Alice 10'),\n  (21, 'Bob 11'),\n  (22, 'John 12'),\n  (23, 'Alice 13'),\n  (24, 'Bob 14'),\n  (25, 'John 15'),\n  (26, 'Alice 16'),\n  (27, 'Bob 17'),\n  (28, 'John 18');\n\nINSERT INTO \"Subjects\" (\"subject_name\") VALUES ('Math'),\n  ('Physics'),\n  ('Programming'),\n  ('Math 4'),\n  ('Physics 5'),\n  ('Programming 6'),\n  ('Math 7'),\n  ('Physics 8'),\n  ('Programming 9'),\n  ('Math 10'),\n  ('Physics 11'),\n  ('Programming 12'),\n  ('Math 13'),\n  ('Physics 14'),\n  ('Programming 15'),\n  ('Math 16'),\n  ('Physics 17'),\n  ('Programming 18');\n\nINSERT INTO \"Examinations\" (\"student_id\", \"subject_name\") VALUES (1, 'Math'),\n  (1, 'Physics'),\n  (1, 'Programming'),\n  (2, 'Programming'),\n  (1, 'Physics'),\n  (1, 'Math'),\n  (1, 'Math 7'),\n  (1, 'Physics 8'),\n  (1, 'Programming 9'),\n  (2, 'Programming 10'),\n  (1, 'Physics 11'),\n  (1, 'Math 12'),\n  (1, 'Math 13'),\n  (1, 'Physics 14'),\n  (1, 'Programming 15'),\n  (2, 'Programming 16'),\n  (1, 'Physics 17'),\n  (1, 'Math 18');",
      "hidden": true
    }
  ],
  "sql-16": [
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"department\", \"managerId\") VALUES (101, 'John', 'A', NULL),\n  (102, 'Dan', 'A', 101),\n  (103, 'James', 'A', 101),\n  (104, 'Amy', 'A', 101),\n  (105, 'Anne', 'A', 101),\n  (106, 'Ron', 'B', 101),\n  (107, 'John 7', 'A', NULL),\n  (108, 'Dan 8', 'A', 101),\n  (109, 'James 9', 'A', 101),\n  (110, 'Amy 10', 'A', 101),\n  (111, 'Anne 11', 'A', 101),\n  (112, 'Ron 12', 'B', 101);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"department\", \"managerId\") VALUES (101, 'John', 'A', NULL),\n  (102, 'Dan', 'A', 101),\n  (103, 'James', 'A', 101),\n  (104, 'Amy', 'A', 101),\n  (105, 'Anne', 'A', 101);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"department\", \"managerId\") VALUES (101, 'John', 'A', NULL),\n  (102, 'Dan', 'A', 101),\n  (103, 'James', 'A', 101),\n  (104, 'Amy', 'A', 101),\n  (105, 'Anne', 'A', 101),\n  (106, 'Ron', 'B', 101),\n  (107, 'John 7', 'A', NULL),\n  (108, 'Dan 8', 'A', 101),\n  (109, 'James 9', 'A', 101),\n  (110, 'Amy 10', 'A', 101),\n  (111, 'Anne 11', 'A', 101),\n  (112, 'Ron 12', 'B', 101),\n  (113, 'John 13', 'A', NULL),\n  (114, 'Dan 14', 'A', 101),\n  (115, 'James 15', 'A', 101),\n  (116, 'Amy 16', 'A', 101),\n  (117, 'Anne 17', 'A', 101),\n  (118, 'Ron 18', 'B', 101);",
      "hidden": true
    }
  ],
  "sql-17": [
    {
      "insertSql": "INSERT INTO \"Signups\" (\"user_id\", \"time_stamp\") VALUES (3, '2020-03-21 10:16:13'),\n  (7, '2020-01-04 13:57:59'),\n  (2, '2020-07-29 23:09:44'),\n  (3, '2020-03-21 10:16:13'),\n  (7, '2020-01-04 13:57:59'),\n  (2, '2020-07-29 23:09:44'),\n  (3, '2020-03-21 10:16:13'),\n  (7, '2020-01-04 13:57:59'),\n  (2, '2020-07-29 23:09:44'),\n  (3, '2020-03-21 10:16:13'),\n  (7, '2020-01-04 13:57:59'),\n  (2, '2020-07-29 23:09:44');\n\nINSERT INTO \"Confirmations\" (\"user_id\", \"time_stamp\", \"action\") VALUES (3, '2021-01-06 03:30:46', 'timeout'),\n  (3, '2021-07-14 14:00:00', 'confirmed'),\n  (7, '2021-06-12 11:57:29', 'confirmed'),\n  (3, '2021-01-06 03:30:46', 'timeout'),\n  (3, '2021-07-14 14:00:00', 'confirmed'),\n  (7, '2021-06-12 11:57:29', 'confirmed'),\n  (3, '2021-01-06 03:30:46', 'timeout'),\n  (3, '2021-07-14 14:00:00', 'confirmed'),\n  (7, '2021-06-12 11:57:29', 'confirmed'),\n  (3, '2021-01-06 03:30:46', 'timeout'),\n  (3, '2021-07-14 14:00:00', 'confirmed'),\n  (7, '2021-06-12 11:57:29', 'confirmed');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Signups\" (\"user_id\", \"time_stamp\") VALUES (3, '2020-03-21 10:16:13'),\n  (7, '2020-01-04 13:57:59'),\n  (2, '2020-07-29 23:09:44'),\n  (3, '2020-03-21 10:16:13'),\n  (7, '2020-01-04 13:57:59');\n\nINSERT INTO \"Confirmations\" (\"user_id\", \"time_stamp\", \"action\") VALUES (3, '2021-01-06 03:30:46', 'timeout'),\n  (3, '2021-07-14 14:00:00', 'confirmed'),\n  (7, '2021-06-12 11:57:29', 'confirmed'),\n  (3, '2021-01-06 03:30:46', 'timeout'),\n  (3, '2021-07-14 14:00:00', 'confirmed');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Signups\" (\"user_id\", \"time_stamp\") VALUES (3, '2020-03-21 10:16:13'),\n  (7, '2020-01-04 13:57:59'),\n  (2, '2020-07-29 23:09:44'),\n  (3, '2020-03-21 10:16:13'),\n  (7, '2020-01-04 13:57:59'),\n  (2, '2020-07-29 23:09:44'),\n  (3, '2020-03-21 10:16:13'),\n  (7, '2020-01-04 13:57:59'),\n  (2, '2020-07-29 23:09:44'),\n  (3, '2020-03-21 10:16:13'),\n  (7, '2020-01-04 13:57:59'),\n  (2, '2020-07-29 23:09:44'),\n  (3, '2020-03-21 10:16:13'),\n  (7, '2020-01-04 13:57:59'),\n  (2, '2020-07-29 23:09:44'),\n  (3, '2020-03-21 10:16:13'),\n  (7, '2020-01-04 13:57:59'),\n  (2, '2020-07-29 23:09:44');\n\nINSERT INTO \"Confirmations\" (\"user_id\", \"time_stamp\", \"action\") VALUES (3, '2021-01-06 03:30:46', 'timeout'),\n  (3, '2021-07-14 14:00:00', 'confirmed'),\n  (7, '2021-06-12 11:57:29', 'confirmed'),\n  (3, '2021-01-06 03:30:46', 'timeout'),\n  (3, '2021-07-14 14:00:00', 'confirmed'),\n  (7, '2021-06-12 11:57:29', 'confirmed'),\n  (3, '2021-01-06 03:30:46', 'timeout'),\n  (3, '2021-07-14 14:00:00', 'confirmed'),\n  (7, '2021-06-12 11:57:29', 'confirmed'),\n  (3, '2021-01-06 03:30:46', 'timeout'),\n  (3, '2021-07-14 14:00:00', 'confirmed'),\n  (7, '2021-06-12 11:57:29', 'confirmed'),\n  (3, '2021-01-06 03:30:46', 'timeout'),\n  (3, '2021-07-14 14:00:00', 'confirmed'),\n  (7, '2021-06-12 11:57:29', 'confirmed'),\n  (3, '2021-01-06 03:30:46', 'timeout'),\n  (3, '2021-07-14 14:00:00', 'confirmed'),\n  (7, '2021-06-12 11:57:29', 'confirmed');",
      "hidden": true
    }
  ],
  "sql-18": [
    {
      "insertSql": "INSERT INTO \"Triangle\" (\"x\", \"y\", \"z\") VALUES (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Triangle\" (\"x\", \"y\", \"z\") VALUES (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Triangle\" (\"x\", \"y\", \"z\") VALUES (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15),\n  (13, 15, 30),\n  (10, 20, 15);",
      "hidden": true
    }
  ],
  "sql-19": [
    {
      "insertSql": "INSERT INTO \"MyNumbers\" (\"num\") VALUES (8),\n  (8),\n  (3),\n  (3),\n  (1),\n  (4),\n  (5),\n  (6),\n  (8),\n  (8),\n  (3),\n  (3);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"MyNumbers\" (\"num\") VALUES (8),\n  (8),\n  (3),\n  (3),\n  (1);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"MyNumbers\" (\"num\") VALUES (8),\n  (8),\n  (3),\n  (3),\n  (1),\n  (4),\n  (5),\n  (6),\n  (8),\n  (8),\n  (3),\n  (3),\n  (1),\n  (4),\n  (5),\n  (6),\n  (8),\n  (8);",
      "hidden": true
    }
  ],
  "sql-20": [
    {
      "insertSql": "INSERT INTO \"Logs\" (\"id\", \"num\") VALUES (1, 1),\n  (2, 1),\n  (3, 1),\n  (4, 2),\n  (5, 1),\n  (6, 2),\n  (7, 2),\n  (8, 1),\n  (9, 1),\n  (10, 1),\n  (11, 2),\n  (12, 1);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Logs\" (\"id\", \"num\") VALUES (1, 1),\n  (2, 1),\n  (3, 1),\n  (4, 2),\n  (5, 1);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Logs\" (\"id\", \"num\") VALUES (1, 1),\n  (2, 1),\n  (3, 1),\n  (4, 2),\n  (5, 1),\n  (6, 2),\n  (7, 2),\n  (8, 1),\n  (9, 1),\n  (10, 1),\n  (11, 2),\n  (12, 1),\n  (13, 2),\n  (14, 2),\n  (15, 1),\n  (16, 1),\n  (17, 1),\n  (18, 2);",
      "hidden": true
    }
  ],
  "sql-21": [
    {
      "insertSql": "INSERT INTO \"Scores\" (\"id\", \"score\") VALUES (1, 3.5),\n  (2, 3.65),\n  (3, 4),\n  (4, 3.85),\n  (5, 4),\n  (6, 3.65),\n  (7, 3.85),\n  (8, 4.2),\n  (9, 4.8),\n  (10, 4.81),\n  (11, 4.2),\n  (12, 4.02);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Scores\" (\"id\", \"score\") VALUES (1, 3.5),\n  (2, 3.65),\n  (3, 4),\n  (4, 3.85),\n  (5, 4);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Scores\" (\"id\", \"score\") VALUES (1, 3.5),\n  (2, 3.65),\n  (3, 4),\n  (4, 3.85),\n  (5, 4),\n  (6, 3.65),\n  (7, 3.85),\n  (8, 4.2),\n  (9, 4.8),\n  (10, 4.81),\n  (11, 4.2),\n  (12, 4.02),\n  (13, 4.02),\n  (14, 4.38),\n  (15, 5),\n  (16, 4.04),\n  (17, 4.4),\n  (18, 4.2);",
      "hidden": true
    }
  ],
  "sql-22": [
    {
      "insertSql": "INSERT INTO \"Accounts\" (\"account_id\", \"income\") VALUES (3, 108939),\n  (2, 12747),\n  (8, 87709),\n  (6, 91796),\n  (9, 136173.75),\n  (10, 13384.35),\n  (11, 96479.9),\n  (12, 105565.4),\n  (13, 130726.8),\n  (14, 15933.75),\n  (15, 92094.45),\n  (16, 100975.6);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Accounts\" (\"account_id\", \"income\") VALUES (3, 108939),\n  (2, 12747),\n  (8, 87709),\n  (6, 91796),\n  (9, 136173.75);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Accounts\" (\"account_id\", \"income\") VALUES (3, 108939),\n  (2, 12747),\n  (8, 87709),\n  (6, 91796),\n  (9, 136173.75),\n  (10, 13384.35),\n  (11, 96479.9),\n  (12, 105565.4),\n  (13, 130726.8),\n  (14, 15933.75),\n  (15, 92094.45),\n  (16, 100975.6),\n  (17, 125279.85),\n  (18, 15296.4),\n  (19, 109636.25),\n  (20, 96385.8),\n  (21, 119832.9),\n  (22, 14659.05);",
      "hidden": true
    }
  ],
  "sql-23": [
    {
      "insertSql": "INSERT INTO \"Activity\" (\"user_id\", \"session_id\", \"activity_date\", \"activity_type\") VALUES (1, 1, '2019-07-20', 'open_session'),\n  (1, 1, '2019-07-20', 'scroll_down'),\n  (2, 4, '2019-07-20', 'open_session'),\n  (2, 4, '2019-07-21', 'send_message'),\n  (3, 2, '2019-07-21', 'open_session'),\n  (4, 3, '2019-06-25', 'open_session'),\n  (1, 1, '2019-07-20', 'open_session'),\n  (1, 1, '2019-07-20', 'scroll_down'),\n  (2, 4, '2019-07-20', 'open_session'),\n  (2, 4, '2019-07-21', 'send_message'),\n  (3, 2, '2019-07-21', 'open_session'),\n  (4, 3, '2019-06-25', 'open_session');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Activity\" (\"user_id\", \"session_id\", \"activity_date\", \"activity_type\") VALUES (1, 1, '2019-07-20', 'open_session'),\n  (1, 1, '2019-07-20', 'scroll_down'),\n  (2, 4, '2019-07-20', 'open_session'),\n  (2, 4, '2019-07-21', 'send_message'),\n  (3, 2, '2019-07-21', 'open_session');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Activity\" (\"user_id\", \"session_id\", \"activity_date\", \"activity_type\") VALUES (1, 1, '2019-07-20', 'open_session'),\n  (1, 1, '2019-07-20', 'scroll_down'),\n  (2, 4, '2019-07-20', 'open_session'),\n  (2, 4, '2019-07-21', 'send_message'),\n  (3, 2, '2019-07-21', 'open_session'),\n  (4, 3, '2019-06-25', 'open_session'),\n  (1, 1, '2019-07-20', 'open_session'),\n  (1, 1, '2019-07-20', 'scroll_down'),\n  (2, 4, '2019-07-20', 'open_session'),\n  (2, 4, '2019-07-21', 'send_message'),\n  (3, 2, '2019-07-21', 'open_session'),\n  (4, 3, '2019-06-25', 'open_session'),\n  (1, 1, '2019-07-20', 'open_session'),\n  (1, 1, '2019-07-20', 'scroll_down'),\n  (2, 4, '2019-07-20', 'open_session'),\n  (2, 4, '2019-07-21', 'send_message'),\n  (3, 2, '2019-07-21', 'open_session'),\n  (4, 3, '2019-06-25', 'open_session');",
      "hidden": true
    }
  ],
  "sql-24": [
    {
      "insertSql": "INSERT INTO \"Employees\" (\"emp_id\", \"event_day\", \"in_time\", \"out_time\") VALUES (1, '2020-11-28', 4, 32),\n  (1, '2020-11-28', 55, 200),\n  (1, '2020-12-03', 1, 42),\n  (2, '2020-11-28', 3, 33),\n  (2, '2020-12-09', 47, 74),\n  (1, '2020-11-28', 4, 32),\n  (1, '2020-11-28', 55, 200),\n  (1, '2020-12-03', 1, 42),\n  (2, '2020-11-28', 3, 33),\n  (2, '2020-12-09', 47, 74),\n  (1, '2020-11-28', 4, 32),\n  (1, '2020-11-28', 55, 200);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Employees\" (\"emp_id\", \"event_day\", \"in_time\", \"out_time\") VALUES (1, '2020-11-28', 4, 32),\n  (1, '2020-11-28', 55, 200),\n  (1, '2020-12-03', 1, 42),\n  (2, '2020-11-28', 3, 33),\n  (2, '2020-12-09', 47, 74);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Employees\" (\"emp_id\", \"event_day\", \"in_time\", \"out_time\") VALUES (1, '2020-11-28', 4, 32),\n  (1, '2020-11-28', 55, 200),\n  (1, '2020-12-03', 1, 42),\n  (2, '2020-11-28', 3, 33),\n  (2, '2020-12-09', 47, 74),\n  (1, '2020-11-28', 4, 32),\n  (1, '2020-11-28', 55, 200),\n  (1, '2020-12-03', 1, 42),\n  (2, '2020-11-28', 3, 33),\n  (2, '2020-12-09', 47, 74),\n  (1, '2020-11-28', 4, 32),\n  (1, '2020-11-28', 55, 200),\n  (1, '2020-12-03', 1, 42),\n  (2, '2020-11-28', 3, 33),\n  (2, '2020-12-09', 47, 74),\n  (1, '2020-11-28', 4, 32),\n  (1, '2020-11-28', 55, 200),\n  (1, '2020-12-03', 1, 42);",
      "hidden": true
    }
  ],
  "sql-25": [
    {
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"low_fats\", \"recyclable\") VALUES (0, 'Y', 'N'),\n  (1, 'Y', 'Y'),\n  (2, 'N', 'Y'),\n  (3, 'Y', 'Y'),\n  (4, 'N', 'N'),\n  (5, 'Y', 'N'),\n  (6, 'Y', 'Y'),\n  (7, 'N', 'Y'),\n  (8, 'Y', 'Y'),\n  (9, 'N', 'N'),\n  (10, 'Y', 'N'),\n  (11, 'Y', 'Y');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"low_fats\", \"recyclable\") VALUES (0, 'Y', 'N'),\n  (1, 'Y', 'Y'),\n  (2, 'N', 'Y'),\n  (3, 'Y', 'Y'),\n  (4, 'N', 'N');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"low_fats\", \"recyclable\") VALUES (0, 'Y', 'N'),\n  (1, 'Y', 'Y'),\n  (2, 'N', 'Y'),\n  (3, 'Y', 'Y'),\n  (4, 'N', 'N'),\n  (5, 'Y', 'N'),\n  (6, 'Y', 'Y'),\n  (7, 'N', 'Y'),\n  (8, 'Y', 'Y'),\n  (9, 'N', 'N'),\n  (10, 'Y', 'N'),\n  (11, 'Y', 'Y'),\n  (12, 'N', 'Y'),\n  (13, 'Y', 'Y'),\n  (14, 'N', 'N'),\n  (15, 'Y', 'N'),\n  (16, 'Y', 'Y'),\n  (17, 'N', 'Y');",
      "hidden": true
    }
  ],
  "sql-26": [
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_number\", \"customer_number\") VALUES (1, 1),\n  (2, 2),\n  (3, 3),\n  (4, 3),\n  (1, 1),\n  (2, 2),\n  (3, 3),\n  (4, 3),\n  (1, 1),\n  (2, 2),\n  (3, 3),\n  (4, 3);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_number\", \"customer_number\") VALUES (1, 1),\n  (2, 2),\n  (3, 3),\n  (4, 3),\n  (1, 1);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_number\", \"customer_number\") VALUES (1, 1),\n  (2, 2),\n  (3, 3),\n  (4, 3),\n  (1, 1),\n  (2, 2),\n  (3, 3),\n  (4, 3),\n  (1, 1),\n  (2, 2),\n  (3, 3),\n  (4, 3),\n  (1, 1),\n  (2, 2),\n  (3, 3),\n  (4, 3),\n  (1, 1),\n  (2, 2);",
      "hidden": true
    }
  ],
  "sql-27": [
    {
      "insertSql": "INSERT INTO \"Activity\" (\"player_id\", \"device_id\", \"event_date\", \"games_played\") VALUES (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-05-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-05-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-05-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-05-02', 6),\n  (2, 3, '2017-06-25', 1);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Activity\" (\"player_id\", \"device_id\", \"event_date\", \"games_played\") VALUES (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-05-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-05-02', 6);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Activity\" (\"player_id\", \"device_id\", \"event_date\", \"games_played\") VALUES (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-05-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-05-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-05-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-05-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-05-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-05-02', 6),\n  (2, 3, '2017-06-25', 1);",
      "hidden": true
    }
  ],
  "sql-28": [
    {
      "insertSql": "INSERT INTO \"Activity\" (\"player_id\", \"device_id\", \"event_date\", \"games_played\") VALUES (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-03-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (3, 1, '2016-03-02', 0),\n  (3, 4, '2018-07-03', 5),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-03-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (3, 1, '2016-03-02', 0),\n  (3, 4, '2018-07-03', 5),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-03-02', 6);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Activity\" (\"player_id\", \"device_id\", \"event_date\", \"games_played\") VALUES (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-03-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (3, 1, '2016-03-02', 0),\n  (3, 4, '2018-07-03', 5);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Activity\" (\"player_id\", \"device_id\", \"event_date\", \"games_played\") VALUES (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-03-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (3, 1, '2016-03-02', 0),\n  (3, 4, '2018-07-03', 5),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-03-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (3, 1, '2016-03-02', 0),\n  (3, 4, '2018-07-03', 5),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-03-02', 6),\n  (2, 3, '2017-06-25', 1),\n  (3, 1, '2016-03-02', 0),\n  (3, 4, '2018-07-03', 5),\n  (1, 2, '2016-03-01', 5),\n  (1, 2, '2016-03-02', 6),\n  (2, 3, '2017-06-25', 1);",
      "hidden": true
    }
  ],
  "sql-29": [
    {
      "insertSql": "INSERT INTO \"SalesPerson\" (\"sales_id\", \"name\", \"salary\") VALUES (1, 'John', 100000),\n  (2, 'Amy', 120000),\n  (3, 'Mark', 65000),\n  (1, 'John 4', 120000),\n  (2, 'Amy 5', 150000),\n  (3, 'Mark 6', 68250),\n  (1, 'John 7', 110000),\n  (2, 'Amy 8', 138000),\n  (3, 'Mark 9', 78000),\n  (1, 'John 10', 125000),\n  (2, 'Amy 11', 126000),\n  (3, 'Mark 12', 71500);\n\nINSERT INTO \"Company\" (\"com_id\", \"name\") VALUES (1, 'RED'),\n  (2, 'ORANGE'),\n  (1, 'RED 3'),\n  (2, 'ORANGE 4'),\n  (1, 'RED 5'),\n  (2, 'ORANGE 6'),\n  (1, 'RED 7'),\n  (2, 'ORANGE 8'),\n  (1, 'RED 9'),\n  (2, 'ORANGE 10'),\n  (1, 'RED 11'),\n  (2, 'ORANGE 12');\n\nINSERT INTO \"Orders\" (\"order_id\", \"com_id\", \"sales_id\", \"amount\") VALUES (1, 1, 1, 10000),\n  (2, 2, 2, 5000),\n  (3, 1, 1, 11500),\n  (4, 2, 2, 6000),\n  (5, 1, 1, 12500),\n  (6, 2, 2, 5250),\n  (7, 1, 1, 11000),\n  (8, 2, 2, 5750),\n  (9, 1, 1, 12000),\n  (10, 2, 2, 6250),\n  (11, 1, 1, 10500),\n  (12, 2, 2, 5500);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"SalesPerson\" (\"sales_id\", \"name\", \"salary\") VALUES (1, 'John', 100000),\n  (2, 'Amy', 120000),\n  (3, 'Mark', 65000),\n  (1, 'John 4', 120000),\n  (2, 'Amy 5', 150000);\n\nINSERT INTO \"Company\" (\"com_id\", \"name\") VALUES (1, 'RED'),\n  (2, 'ORANGE'),\n  (1, 'RED 3'),\n  (2, 'ORANGE 4'),\n  (1, 'RED 5');\n\nINSERT INTO \"Orders\" (\"order_id\", \"com_id\", \"sales_id\", \"amount\") VALUES (1, 1, 1, 10000),\n  (2, 2, 2, 5000),\n  (3, 1, 1, 11500),\n  (4, 2, 2, 6000),\n  (5, 1, 1, 12500);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"SalesPerson\" (\"sales_id\", \"name\", \"salary\") VALUES (1, 'John', 100000),\n  (2, 'Amy', 120000),\n  (3, 'Mark', 65000),\n  (1, 'John 4', 120000),\n  (2, 'Amy 5', 150000),\n  (3, 'Mark 6', 68250),\n  (1, 'John 7', 110000),\n  (2, 'Amy 8', 138000),\n  (3, 'Mark 9', 78000),\n  (1, 'John 10', 125000),\n  (2, 'Amy 11', 126000),\n  (3, 'Mark 12', 71500),\n  (1, 'John 13', 115000),\n  (2, 'Amy 14', 144000),\n  (3, 'Mark 15', 81250),\n  (1, 'John 16', 105000),\n  (2, 'Amy 17', 132000),\n  (3, 'Mark 18', 74750);\n\nINSERT INTO \"Company\" (\"com_id\", \"name\") VALUES (1, 'RED'),\n  (2, 'ORANGE'),\n  (1, 'RED 3'),\n  (2, 'ORANGE 4'),\n  (1, 'RED 5'),\n  (2, 'ORANGE 6'),\n  (1, 'RED 7'),\n  (2, 'ORANGE 8'),\n  (1, 'RED 9'),\n  (2, 'ORANGE 10'),\n  (1, 'RED 11'),\n  (2, 'ORANGE 12'),\n  (1, 'RED 13'),\n  (2, 'ORANGE 14'),\n  (1, 'RED 15'),\n  (2, 'ORANGE 16'),\n  (1, 'RED 17'),\n  (2, 'ORANGE 18');\n\nINSERT INTO \"Orders\" (\"order_id\", \"com_id\", \"sales_id\", \"amount\") VALUES (1, 1, 1, 10000),\n  (2, 2, 2, 5000),\n  (3, 1, 1, 11500),\n  (4, 2, 2, 6000),\n  (5, 1, 1, 12500),\n  (6, 2, 2, 5250),\n  (7, 1, 1, 11000),\n  (8, 2, 2, 5750),\n  (9, 1, 1, 12000),\n  (10, 2, 2, 6250),\n  (11, 1, 1, 10500),\n  (12, 2, 2, 5500),\n  (13, 1, 1, 11500),\n  (14, 2, 2, 6000),\n  (15, 1, 1, 12500),\n  (16, 2, 2, 5250),\n  (17, 1, 1, 11000),\n  (18, 2, 2, 5750);",
      "hidden": true
    }
  ],
  "sql-30": [
    {
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"new_price\", \"change_date\") VALUES (1, 20, '2019-08-14'),\n  (2, 50, '2019-08-14'),\n  (1, 30, '2019-08-15'),\n  (1, 35, '2019-08-16'),\n  (2, 65, '2019-08-17'),\n  (3, 20, '2019-08-18'),\n  (1, 22, '2019-08-14'),\n  (2, 57.5, '2019-08-14'),\n  (1, 36, '2019-08-15'),\n  (1, 43.75, '2019-08-16'),\n  (2, 68.25, '2019-08-17'),\n  (3, 22, '2019-08-18');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"new_price\", \"change_date\") VALUES (1, 20, '2019-08-14'),\n  (2, 50, '2019-08-14'),\n  (1, 30, '2019-08-15'),\n  (1, 35, '2019-08-16'),\n  (2, 65, '2019-08-17');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"new_price\", \"change_date\") VALUES (1, 20, '2019-08-14'),\n  (2, 50, '2019-08-14'),\n  (1, 30, '2019-08-15'),\n  (1, 35, '2019-08-16'),\n  (2, 65, '2019-08-17'),\n  (3, 20, '2019-08-18'),\n  (1, 22, '2019-08-14'),\n  (2, 57.5, '2019-08-14'),\n  (1, 36, '2019-08-15'),\n  (1, 43.75, '2019-08-16'),\n  (2, 68.25, '2019-08-17'),\n  (3, 22, '2019-08-18'),\n  (1, 23, '2019-08-14'),\n  (2, 60, '2019-08-14'),\n  (1, 37.5, '2019-08-15'),\n  (1, 36.75, '2019-08-16'),\n  (2, 71.5, '2019-08-17'),\n  (3, 23, '2019-08-18');",
      "hidden": true
    }
  ],
  "sql-31": [
    {
      "insertSql": "INSERT INTO \"Tree\" (\"id\", \"p_id\") VALUES (1, NULL),\n  (2, 1),\n  (3, 1),\n  (4, 2),\n  (5, 2),\n  (6, NULL),\n  (7, 1),\n  (8, 1),\n  (9, 2),\n  (10, 2),\n  (11, NULL),\n  (12, 1);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Tree\" (\"id\", \"p_id\") VALUES (1, NULL),\n  (2, 1),\n  (3, 1),\n  (4, 2),\n  (5, 2);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Tree\" (\"id\", \"p_id\") VALUES (1, NULL),\n  (2, 1),\n  (3, 1),\n  (4, 2),\n  (5, 2),\n  (6, NULL),\n  (7, 1),\n  (8, 1),\n  (9, 2),\n  (10, 2),\n  (11, NULL),\n  (12, 1),\n  (13, 1),\n  (14, 2),\n  (15, 2),\n  (16, NULL),\n  (17, 1),\n  (18, 1);",
      "hidden": true
    }
  ],
  "sql-32": [
    {
      "insertSql": "INSERT INTO \"Insurance\" (\"pid\", \"tiv_2015\", \"tiv_2016\", \"lat\", \"lon\") VALUES (1, 10, 5, 10, 10),\n  (2, 20, 20, 20, 20),\n  (3, 10, 30, 20, 20),\n  (4, 10, 40, 40, 40),\n  (5, 10, 5, 10.005, 10.005),\n  (6, 20, 20, 20.006, 20.006),\n  (7, 10, 30, 20.007, 20.007),\n  (8, 10, 40, 40.008, 40.008),\n  (9, 10, 5, 10.009, 10.009),\n  (10, 20, 20, 20.01, 20.01),\n  (11, 10, 30, 20.011, 20.011),\n  (12, 10, 40, 40.012, 40.012);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Insurance\" (\"pid\", \"tiv_2015\", \"tiv_2016\", \"lat\", \"lon\") VALUES (1, 10, 5, 10, 10),\n  (2, 20, 20, 20, 20),\n  (3, 10, 30, 20, 20),\n  (4, 10, 40, 40, 40),\n  (5, 10, 5, 10.005, 10.005);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Insurance\" (\"pid\", \"tiv_2015\", \"tiv_2016\", \"lat\", \"lon\") VALUES (1, 10, 5, 10, 10),\n  (2, 20, 20, 20, 20),\n  (3, 10, 30, 20, 20),\n  (4, 10, 40, 40, 40),\n  (5, 10, 5, 10.005, 10.005),\n  (6, 20, 20, 20.006, 20.006),\n  (7, 10, 30, 20.007, 20.007),\n  (8, 10, 40, 40.008, 40.008),\n  (9, 10, 5, 10.009, 10.009),\n  (10, 20, 20, 20.01, 20.01),\n  (11, 10, 30, 20.011, 20.011),\n  (12, 10, 40, 40.012, 40.012),\n  (13, 10, 5, 10.013, 10.013),\n  (14, 20, 20, 20.014, 20.014),\n  (15, 10, 30, 20.015, 20.015),\n  (16, 10, 40, 40.016, 40.016),\n  (17, 10, 5, 10.017, 10.017),\n  (18, 20, 20, 20.018, 20.018);",
      "hidden": true
    }
  ],
  "sql-33": [
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"salary\", \"departmentId\") VALUES (1, 'Joe', 85000, 1),\n  (2, 'Henry', 80000, 2),\n  (3, 'Sam', 60000, 2),\n  (4, 'Max', 90000, 1),\n  (5, 'Janet', 69000, 1),\n  (6, 'Randy', 85000, 1),\n  (7, 'Will', 70000, 1),\n  (8, 'Joe 8', 97750, 1),\n  (9, 'Henry 9', 96000, 2),\n  (10, 'Sam 10', 75000, 2),\n  (11, 'Max 11', 94500, 1),\n  (12, 'Janet 12', 75900, 1);\n\nINSERT INTO \"Department\" (\"id\", \"name\") VALUES (1, 'IT'),\n  (2, 'Sales'),\n  (3, 'IT 3'),\n  (4, 'Sales 4'),\n  (5, 'IT 5'),\n  (6, 'Sales 6'),\n  (7, 'IT 7'),\n  (8, 'Sales 8'),\n  (9, 'IT 9'),\n  (10, 'Sales 10'),\n  (11, 'IT 11'),\n  (12, 'Sales 12');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"salary\", \"departmentId\") VALUES (1, 'Joe', 85000, 1),\n  (2, 'Henry', 80000, 2),\n  (3, 'Sam', 60000, 2),\n  (4, 'Max', 90000, 1),\n  (5, 'Janet', 69000, 1);\n\nINSERT INTO \"Department\" (\"id\", \"name\") VALUES (1, 'IT'),\n  (2, 'Sales'),\n  (3, 'IT 3'),\n  (4, 'Sales 4'),\n  (5, 'IT 5');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"salary\", \"departmentId\") VALUES (1, 'Joe', 85000, 1),\n  (2, 'Henry', 80000, 2),\n  (3, 'Sam', 60000, 2),\n  (4, 'Max', 90000, 1),\n  (5, 'Janet', 69000, 1),\n  (6, 'Randy', 85000, 1),\n  (7, 'Will', 70000, 1),\n  (8, 'Joe 8', 97750, 1),\n  (9, 'Henry 9', 96000, 2),\n  (10, 'Sam 10', 75000, 2),\n  (11, 'Max 11', 94500, 1),\n  (12, 'Janet 12', 75900, 1),\n  (13, 'Randy 13', 97750, 1),\n  (14, 'Will 14', 84000, 1),\n  (15, 'Joe 15', 106250, 1),\n  (16, 'Henry 16', 84000, 2),\n  (17, 'Sam 17', 66000, 2),\n  (18, 'Max 18', 103500, 1);\n\nINSERT INTO \"Department\" (\"id\", \"name\") VALUES (1, 'IT'),\n  (2, 'Sales'),\n  (3, 'IT 3'),\n  (4, 'Sales 4'),\n  (5, 'IT 5'),\n  (6, 'Sales 6'),\n  (7, 'IT 7'),\n  (8, 'Sales 8'),\n  (9, 'IT 9'),\n  (10, 'Sales 10'),\n  (11, 'IT 11'),\n  (12, 'Sales 12'),\n  (13, 'IT 13'),\n  (14, 'Sales 14'),\n  (15, 'IT 15'),\n  (16, 'Sales 16'),\n  (17, 'IT 17'),\n  (18, 'Sales 18');",
      "hidden": true
    }
  ],
  "sql-34": [
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"month\", \"salary\") VALUES (1, 1, 20),\n  (1, 2, 30),\n  (1, 3, 40),\n  (1, 4, 60),\n  (2, 1, 20),\n  (2, 2, 30),\n  (1, 1, 22),\n  (1, 2, 34.5),\n  (1, 3, 48),\n  (1, 4, 75),\n  (2, 1, 21),\n  (2, 2, 33);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"month\", \"salary\") VALUES (1, 1, 20),\n  (1, 2, 30),\n  (1, 3, 40),\n  (1, 4, 60),\n  (2, 1, 20);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"month\", \"salary\") VALUES (1, 1, 20),\n  (1, 2, 30),\n  (1, 3, 40),\n  (1, 4, 60),\n  (2, 1, 20),\n  (2, 2, 30),\n  (1, 1, 22),\n  (1, 2, 34.5),\n  (1, 3, 48),\n  (1, 4, 75),\n  (2, 1, 21),\n  (2, 2, 33),\n  (1, 1, 23),\n  (1, 2, 36),\n  (1, 3, 50),\n  (1, 4, 63),\n  (2, 1, 22),\n  (2, 2, 34.5);",
      "hidden": true
    }
  ],
  "sql-35": [
    {
      "insertSql": "INSERT INTO \"Transactions\" (\"id\", \"country\", \"state\", \"amount\", \"trans_date\") VALUES (121, 'US', 'approved', 1000, '2018-12-18'),\n  (122, 'US', 'declined', 2000, '2018-12-19'),\n  (123, 'US', 'approved', 2000, '2019-01-01'),\n  (124, 'DE', 'approved', 2000, '2019-01-07'),\n  (125, 'US', 'approved', 1250, '2018-12-18'),\n  (126, 'US', 'declined', 2100, '2018-12-19'),\n  (127, 'US', 'approved', 2200, '2019-01-01'),\n  (128, 'DE', 'approved', 2300, '2019-01-07'),\n  (129, 'US', 'approved', 1200, '2018-12-18'),\n  (130, 'US', 'declined', 2500, '2018-12-19'),\n  (131, 'US', 'approved', 2100, '2019-01-01'),\n  (132, 'DE', 'approved', 2200, '2019-01-07');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Transactions\" (\"id\", \"country\", \"state\", \"amount\", \"trans_date\") VALUES (121, 'US', 'approved', 1000, '2018-12-18'),\n  (122, 'US', 'declined', 2000, '2018-12-19'),\n  (123, 'US', 'approved', 2000, '2019-01-01'),\n  (124, 'DE', 'approved', 2000, '2019-01-07'),\n  (125, 'US', 'approved', 1250, '2018-12-18');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Transactions\" (\"id\", \"country\", \"state\", \"amount\", \"trans_date\") VALUES (121, 'US', 'approved', 1000, '2018-12-18'),\n  (122, 'US', 'declined', 2000, '2018-12-19'),\n  (123, 'US', 'approved', 2000, '2019-01-01'),\n  (124, 'DE', 'approved', 2000, '2019-01-07'),\n  (125, 'US', 'approved', 1250, '2018-12-18'),\n  (126, 'US', 'declined', 2100, '2018-12-19'),\n  (127, 'US', 'approved', 2200, '2019-01-01'),\n  (128, 'DE', 'approved', 2300, '2019-01-07'),\n  (129, 'US', 'approved', 1200, '2018-12-18'),\n  (130, 'US', 'declined', 2500, '2018-12-19'),\n  (131, 'US', 'approved', 2100, '2019-01-01'),\n  (132, 'DE', 'approved', 2200, '2019-01-07'),\n  (133, 'US', 'approved', 1150, '2018-12-18'),\n  (134, 'US', 'declined', 2400, '2018-12-19'),\n  (135, 'US', 'approved', 2500, '2019-01-01'),\n  (136, 'DE', 'approved', 2100, '2019-01-07'),\n  (137, 'US', 'approved', 1100, '2018-12-18'),\n  (138, 'US', 'declined', 2300, '2018-12-19');",
      "hidden": true
    }
  ],
  "sql-36": [
    {
      "insertSql": "INSERT INTO \"Delivery\" (\"delivery_id\", \"customer_id\", \"order_date\", \"customer_pref_delivery_date\") VALUES (1, 1, '2019-08-01', '2019-08-02'),\n  (2, 5, '2019-08-02', '2019-08-02'),\n  (3, 1, '2019-08-11', '2019-08-11'),\n  (4, 3, '2019-08-24', '2019-08-26'),\n  (5, 1, '2019-08-01', '2019-08-02'),\n  (6, 5, '2019-08-02', '2019-08-02'),\n  (7, 1, '2019-08-11', '2019-08-11'),\n  (8, 3, '2019-08-24', '2019-08-26'),\n  (9, 1, '2019-08-01', '2019-08-02'),\n  (10, 5, '2019-08-02', '2019-08-02'),\n  (11, 1, '2019-08-11', '2019-08-11'),\n  (12, 3, '2019-08-24', '2019-08-26');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Delivery\" (\"delivery_id\", \"customer_id\", \"order_date\", \"customer_pref_delivery_date\") VALUES (1, 1, '2019-08-01', '2019-08-02'),\n  (2, 5, '2019-08-02', '2019-08-02'),\n  (3, 1, '2019-08-11', '2019-08-11'),\n  (4, 3, '2019-08-24', '2019-08-26'),\n  (5, 1, '2019-08-01', '2019-08-02');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Delivery\" (\"delivery_id\", \"customer_id\", \"order_date\", \"customer_pref_delivery_date\") VALUES (1, 1, '2019-08-01', '2019-08-02'),\n  (2, 5, '2019-08-02', '2019-08-02'),\n  (3, 1, '2019-08-11', '2019-08-11'),\n  (4, 3, '2019-08-24', '2019-08-26'),\n  (5, 1, '2019-08-01', '2019-08-02'),\n  (6, 5, '2019-08-02', '2019-08-02'),\n  (7, 1, '2019-08-11', '2019-08-11'),\n  (8, 3, '2019-08-24', '2019-08-26'),\n  (9, 1, '2019-08-01', '2019-08-02'),\n  (10, 5, '2019-08-02', '2019-08-02'),\n  (11, 1, '2019-08-11', '2019-08-11'),\n  (12, 3, '2019-08-24', '2019-08-26'),\n  (13, 1, '2019-08-01', '2019-08-02'),\n  (14, 5, '2019-08-02', '2019-08-02'),\n  (15, 1, '2019-08-11', '2019-08-11'),\n  (16, 3, '2019-08-24', '2019-08-26'),\n  (17, 1, '2019-08-01', '2019-08-02'),\n  (18, 5, '2019-08-02', '2019-08-02');",
      "hidden": true
    }
  ],
  "sql-37": [
    {
      "insertSql": "INSERT INTO \"Queue\" (\"person_id\", \"person_name\", \"weight\", \"turn\") VALUES (5, 'Alice', 250, 1),\n  (4, 'Bob', 175, 2),\n  (3, 'Alex', 350, 3),\n  (6, 'John Cena', 400, 4),\n  (1, 'Winston', 500, 6),\n  (2, 'Marie', 200, 5),\n  (5, 'Alice 7', 250, 1),\n  (4, 'Bob 8', 175, 2),\n  (3, 'Alex 9', 350, 3),\n  (6, 'John Cena 10', 400, 4),\n  (1, 'Winston 11', 500, 6),\n  (2, 'Marie 12', 200, 5);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Queue\" (\"person_id\", \"person_name\", \"weight\", \"turn\") VALUES (5, 'Alice', 250, 1),\n  (4, 'Bob', 175, 2),\n  (3, 'Alex', 350, 3),\n  (6, 'John Cena', 400, 4),\n  (1, 'Winston', 500, 6);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Queue\" (\"person_id\", \"person_name\", \"weight\", \"turn\") VALUES (5, 'Alice', 250, 1),\n  (4, 'Bob', 175, 2),\n  (3, 'Alex', 350, 3),\n  (6, 'John Cena', 400, 4),\n  (1, 'Winston', 500, 6),\n  (2, 'Marie', 200, 5),\n  (5, 'Alice 7', 250, 1),\n  (4, 'Bob 8', 175, 2),\n  (3, 'Alex 9', 350, 3),\n  (6, 'John Cena 10', 400, 4),\n  (1, 'Winston 11', 500, 6),\n  (2, 'Marie 12', 200, 5),\n  (5, 'Alice 13', 250, 1),\n  (4, 'Bob 14', 175, 2),\n  (3, 'Alex 15', 350, 3),\n  (6, 'John Cena 16', 400, 4),\n  (1, 'Winston 17', 500, 6),\n  (2, 'Marie 18', 200, 5);",
      "hidden": true
    }
  ],
  "sql-38": [
    {
      "insertSql": "INSERT INTO \"Users\" (\"user_id\", \"join_date\", \"favorite_brand\") VALUES (1, '2018-01-01', 'Lenovo'),\n  (2, '2018-02-09', 'Samsung'),\n  (3, '2019-01-19', 'LG'),\n  (4, '2018-01-01', 'Lenovo'),\n  (5, '2018-02-09', 'Samsung'),\n  (6, '2019-01-19', 'LG'),\n  (7, '2018-01-01', 'Lenovo'),\n  (8, '2018-02-09', 'Samsung'),\n  (9, '2019-01-19', 'LG'),\n  (10, '2018-01-01', 'Lenovo'),\n  (11, '2018-02-09', 'Samsung'),\n  (12, '2019-01-19', 'LG');\n\nINSERT INTO \"Orders\" (\"order_id\", \"order_date\", \"item_id\", \"buyer_id\", \"seller_id\") VALUES (1, '2019-08-01', 4, 1, 2),\n  (2, '2018-08-02', 2, 1, 3),\n  (3, '2019-08-03', 3, 2, 3),\n  (4, '2019-08-01', 4, 1, 2),\n  (5, '2018-08-02', 2, 1, 3),\n  (6, '2019-08-03', 3, 2, 3),\n  (7, '2019-08-01', 4, 1, 2),\n  (8, '2018-08-02', 2, 1, 3),\n  (9, '2019-08-03', 3, 2, 3),\n  (10, '2019-08-01', 4, 1, 2),\n  (11, '2018-08-02', 2, 1, 3),\n  (12, '2019-08-03', 3, 2, 3);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Users\" (\"user_id\", \"join_date\", \"favorite_brand\") VALUES (1, '2018-01-01', 'Lenovo'),\n  (2, '2018-02-09', 'Samsung'),\n  (3, '2019-01-19', 'LG'),\n  (4, '2018-01-01', 'Lenovo'),\n  (5, '2018-02-09', 'Samsung');\n\nINSERT INTO \"Orders\" (\"order_id\", \"order_date\", \"item_id\", \"buyer_id\", \"seller_id\") VALUES (1, '2019-08-01', 4, 1, 2),\n  (2, '2018-08-02', 2, 1, 3),\n  (3, '2019-08-03', 3, 2, 3),\n  (4, '2019-08-01', 4, 1, 2),\n  (5, '2018-08-02', 2, 1, 3);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Users\" (\"user_id\", \"join_date\", \"favorite_brand\") VALUES (1, '2018-01-01', 'Lenovo'),\n  (2, '2018-02-09', 'Samsung'),\n  (3, '2019-01-19', 'LG'),\n  (4, '2018-01-01', 'Lenovo'),\n  (5, '2018-02-09', 'Samsung'),\n  (6, '2019-01-19', 'LG'),\n  (7, '2018-01-01', 'Lenovo'),\n  (8, '2018-02-09', 'Samsung'),\n  (9, '2019-01-19', 'LG'),\n  (10, '2018-01-01', 'Lenovo'),\n  (11, '2018-02-09', 'Samsung'),\n  (12, '2019-01-19', 'LG'),\n  (13, '2018-01-01', 'Lenovo'),\n  (14, '2018-02-09', 'Samsung'),\n  (15, '2019-01-19', 'LG'),\n  (16, '2018-01-01', 'Lenovo'),\n  (17, '2018-02-09', 'Samsung'),\n  (18, '2019-01-19', 'LG');\n\nINSERT INTO \"Orders\" (\"order_id\", \"order_date\", \"item_id\", \"buyer_id\", \"seller_id\") VALUES (1, '2019-08-01', 4, 1, 2),\n  (2, '2018-08-02', 2, 1, 3),\n  (3, '2019-08-03', 3, 2, 3),\n  (4, '2019-08-01', 4, 1, 2),\n  (5, '2018-08-02', 2, 1, 3),\n  (6, '2019-08-03', 3, 2, 3),\n  (7, '2019-08-01', 4, 1, 2),\n  (8, '2018-08-02', 2, 1, 3),\n  (9, '2019-08-03', 3, 2, 3),\n  (10, '2019-08-01', 4, 1, 2),\n  (11, '2018-08-02', 2, 1, 3),\n  (12, '2019-08-03', 3, 2, 3),\n  (13, '2019-08-01', 4, 1, 2),\n  (14, '2018-08-02', 2, 1, 3),\n  (15, '2019-08-03', 3, 2, 3),\n  (16, '2019-08-01', 4, 1, 2),\n  (17, '2018-08-02', 2, 1, 3),\n  (18, '2019-08-03', 3, 2, 3);",
      "hidden": true
    }
  ],
  "sql-39": [
    {
      "insertSql": "INSERT INTO \"Users\" (\"user_id\", \"name\") VALUES (1, 'aLice'),\n  (2, 'bOB'),\n  (3, 'aLice 3'),\n  (4, 'bOB 4'),\n  (5, 'aLice 5'),\n  (6, 'bOB 6'),\n  (7, 'aLice 7'),\n  (8, 'bOB 8'),\n  (9, 'aLice 9'),\n  (10, 'bOB 10'),\n  (11, 'aLice 11'),\n  (12, 'bOB 12');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Users\" (\"user_id\", \"name\") VALUES (1, 'aLice'),\n  (2, 'bOB'),\n  (3, 'aLice 3'),\n  (4, 'bOB 4'),\n  (5, 'aLice 5');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Users\" (\"user_id\", \"name\") VALUES (1, 'aLice'),\n  (2, 'bOB'),\n  (3, 'aLice 3'),\n  (4, 'bOB 4'),\n  (5, 'aLice 5'),\n  (6, 'bOB 6'),\n  (7, 'aLice 7'),\n  (8, 'bOB 8'),\n  (9, 'aLice 9'),\n  (10, 'bOB 10'),\n  (11, 'aLice 11'),\n  (12, 'bOB 12'),\n  (13, 'aLice 13'),\n  (14, 'bOB 14'),\n  (15, 'aLice 15'),\n  (16, 'bOB 16'),\n  (17, 'aLice 17'),\n  (18, 'bOB 18');",
      "hidden": true
    }
  ],
  "sql-40": [
    {
      "insertSql": "INSERT INTO \"Patients\" (\"patient_id\", \"patient_name\", \"conditions\") VALUES (1, 'Daniel', 'YFEV COUGH'),\n  (2, 'Alice', ''),\n  (3, 'Bob', 'DIAB100 MYOP'),\n  (4, 'George', 'ACNE DIAB100'),\n  (5, 'Alain', 'DIAB201'),\n  (6, 'Daniel 6', 'YFEV COUGH'),\n  (7, 'Alice 7', ''),\n  (8, 'Bob 8', 'DIAB100 MYOP'),\n  (9, 'George 9', 'ACNE DIAB100'),\n  (10, 'Alain 10', 'DIAB201'),\n  (11, 'Daniel 11', 'YFEV COUGH'),\n  (12, 'Alice 12', '');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Patients\" (\"patient_id\", \"patient_name\", \"conditions\") VALUES (1, 'Daniel', 'YFEV COUGH'),\n  (2, 'Alice', ''),\n  (3, 'Bob', 'DIAB100 MYOP'),\n  (4, 'George', 'ACNE DIAB100'),\n  (5, 'Alain', 'DIAB201');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Patients\" (\"patient_id\", \"patient_name\", \"conditions\") VALUES (1, 'Daniel', 'YFEV COUGH'),\n  (2, 'Alice', ''),\n  (3, 'Bob', 'DIAB100 MYOP'),\n  (4, 'George', 'ACNE DIAB100'),\n  (5, 'Alain', 'DIAB201'),\n  (6, 'Daniel 6', 'YFEV COUGH'),\n  (7, 'Alice 7', ''),\n  (8, 'Bob 8', 'DIAB100 MYOP'),\n  (9, 'George 9', 'ACNE DIAB100'),\n  (10, 'Alain 10', 'DIAB201'),\n  (11, 'Daniel 11', 'YFEV COUGH'),\n  (12, 'Alice 12', ''),\n  (13, 'Bob 13', 'DIAB100 MYOP'),\n  (14, 'George 14', 'ACNE DIAB100'),\n  (15, 'Alain 15', 'DIAB201'),\n  (16, 'Daniel 16', 'YFEV COUGH'),\n  (17, 'Alice 17', ''),\n  (18, 'Bob 18', 'DIAB100 MYOP');",
      "hidden": true
    }
  ],
  "sql-41": [
    {
      "insertSql": "INSERT INTO \"Users\" (\"id\", \"name\") VALUES (1, 'Alice'),\n  (2, 'Bob'),\n  (3, 'Alex'),\n  (4, 'Alice 4'),\n  (5, 'Bob 5'),\n  (6, 'Alex 6'),\n  (7, 'Alice 7'),\n  (8, 'Bob 8'),\n  (9, 'Alex 9'),\n  (10, 'Alice 10'),\n  (11, 'Bob 11'),\n  (12, 'Alex 12');\n\nINSERT INTO \"Rides\" (\"id\", \"user_id\", \"distance\") VALUES (1, 1, 120),\n  (2, 2, 317),\n  (3, 3, 222),\n  (4, 1, 100),\n  (5, 1, 120),\n  (6, 2, 317),\n  (7, 3, 222),\n  (8, 1, 100),\n  (9, 1, 120),\n  (10, 2, 317),\n  (11, 3, 222),\n  (12, 1, 100);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Users\" (\"id\", \"name\") VALUES (1, 'Alice'),\n  (2, 'Bob'),\n  (3, 'Alex'),\n  (4, 'Alice 4'),\n  (5, 'Bob 5');\n\nINSERT INTO \"Rides\" (\"id\", \"user_id\", \"distance\") VALUES (1, 1, 120),\n  (2, 2, 317),\n  (3, 3, 222),\n  (4, 1, 100),\n  (5, 1, 120);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Users\" (\"id\", \"name\") VALUES (1, 'Alice'),\n  (2, 'Bob'),\n  (3, 'Alex'),\n  (4, 'Alice 4'),\n  (5, 'Bob 5'),\n  (6, 'Alex 6'),\n  (7, 'Alice 7'),\n  (8, 'Bob 8'),\n  (9, 'Alex 9'),\n  (10, 'Alice 10'),\n  (11, 'Bob 11'),\n  (12, 'Alex 12'),\n  (13, 'Alice 13'),\n  (14, 'Bob 14'),\n  (15, 'Alex 15'),\n  (16, 'Alice 16'),\n  (17, 'Bob 17'),\n  (18, 'Alex 18');\n\nINSERT INTO \"Rides\" (\"id\", \"user_id\", \"distance\") VALUES (1, 1, 120),\n  (2, 2, 317),\n  (3, 3, 222),\n  (4, 1, 100),\n  (5, 1, 120),\n  (6, 2, 317),\n  (7, 3, 222),\n  (8, 1, 100),\n  (9, 1, 120),\n  (10, 2, 317),\n  (11, 3, 222),\n  (12, 1, 100),\n  (13, 1, 120),\n  (14, 2, 317),\n  (15, 3, 222),\n  (16, 1, 100),\n  (17, 1, 120),\n  (18, 2, 317);",
      "hidden": true
    }
  ],
  "sql-42": [
    {
      "insertSql": "INSERT INTO \"Users\" (\"account\", \"name\") VALUES (900001, 'Alice'),\n  (900002, 'Bob'),\n  (900001, 'Alice 3'),\n  (900002, 'Bob 4'),\n  (900001, 'Alice 5'),\n  (900002, 'Bob 6'),\n  (900001, 'Alice 7'),\n  (900002, 'Bob 8'),\n  (900001, 'Alice 9'),\n  (900002, 'Bob 10'),\n  (900001, 'Alice 11'),\n  (900002, 'Bob 12');\n\nINSERT INTO \"Transactions\" (\"trans_id\", \"account\", \"amount\", \"trans_date\") VALUES (1, 900001, 7000, '2020-08-01'),\n  (2, 900001, 7000, '2020-09-01'),\n  (3, 900002, 1000, '2020-09-07'),\n  (1, 900001, 8400, '2020-08-01'),\n  (2, 900001, 8750, '2020-09-01'),\n  (3, 900002, 1050, '2020-09-07'),\n  (1, 900001, 7700, '2020-08-01'),\n  (2, 900001, 8050, '2020-09-01'),\n  (3, 900002, 1200, '2020-09-07'),\n  (1, 900001, 8750, '2020-08-01'),\n  (2, 900001, 7350, '2020-09-01'),\n  (3, 900002, 1100, '2020-09-07');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Users\" (\"account\", \"name\") VALUES (900001, 'Alice'),\n  (900002, 'Bob'),\n  (900001, 'Alice 3'),\n  (900002, 'Bob 4'),\n  (900001, 'Alice 5');\n\nINSERT INTO \"Transactions\" (\"trans_id\", \"account\", \"amount\", \"trans_date\") VALUES (1, 900001, 7000, '2020-08-01'),\n  (2, 900001, 7000, '2020-09-01'),\n  (3, 900002, 1000, '2020-09-07'),\n  (1, 900001, 8400, '2020-08-01'),\n  (2, 900001, 8750, '2020-09-01');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Users\" (\"account\", \"name\") VALUES (900001, 'Alice'),\n  (900002, 'Bob'),\n  (900001, 'Alice 3'),\n  (900002, 'Bob 4'),\n  (900001, 'Alice 5'),\n  (900002, 'Bob 6'),\n  (900001, 'Alice 7'),\n  (900002, 'Bob 8'),\n  (900001, 'Alice 9'),\n  (900002, 'Bob 10'),\n  (900001, 'Alice 11'),\n  (900002, 'Bob 12'),\n  (900001, 'Alice 13'),\n  (900002, 'Bob 14'),\n  (900001, 'Alice 15'),\n  (900002, 'Bob 16'),\n  (900001, 'Alice 17'),\n  (900002, 'Bob 18');\n\nINSERT INTO \"Transactions\" (\"trans_id\", \"account\", \"amount\", \"trans_date\") VALUES (1, 900001, 7000, '2020-08-01'),\n  (2, 900001, 7000, '2020-09-01'),\n  (3, 900002, 1000, '2020-09-07'),\n  (1, 900001, 8400, '2020-08-01'),\n  (2, 900001, 8750, '2020-09-01'),\n  (3, 900002, 1050, '2020-09-07'),\n  (1, 900001, 7700, '2020-08-01'),\n  (2, 900001, 8050, '2020-09-01'),\n  (3, 900002, 1200, '2020-09-07'),\n  (1, 900001, 8750, '2020-08-01'),\n  (2, 900001, 7350, '2020-09-01'),\n  (3, 900002, 1100, '2020-09-07'),\n  (1, 900001, 8050, '2020-08-01'),\n  (2, 900001, 8400, '2020-09-01'),\n  (3, 900002, 1250, '2020-09-07'),\n  (1, 900001, 7350, '2020-08-01'),\n  (2, 900001, 7700, '2020-09-01'),\n  (3, 900002, 1150, '2020-09-07');",
      "hidden": true
    }
  ],
  "sql-43": [
    {
      "insertSql": "INSERT INTO \"Product\" (\"product_id\", \"product_name\") VALUES (1, 'S8'),\n  (2, 'G4'),\n  (3, 'iPhone'),\n  (4, 'S8 4'),\n  (5, 'G4 5'),\n  (6, 'iPhone 6'),\n  (7, 'S8 7'),\n  (8, 'G4 8'),\n  (9, 'iPhone 9'),\n  (10, 'S8 10'),\n  (11, 'G4 11'),\n  (12, 'iPhone 12');\n\nINSERT INTO \"Sales\" (\"seller_id\", \"product_id\", \"buyer_id\", \"sale_date\", \"quantity\", \"price\") VALUES (1, 1, 1, '2019-01-21', 2, 2000),\n  (1, 2, 2, '2019-02-17', 1, 800),\n  (2, 2, 3, '2019-06-02', 1, 800),\n  (3, 3, 4, '2019-05-13', 2, 2800),\n  (1, 1, 1, '2019-01-21', 2.5, 2500),\n  (1, 2, 2, '2019-02-17', 1.05, 840),\n  (2, 2, 3, '2019-06-02', 1.1, 880),\n  (3, 3, 4, '2019-05-13', 2.3, 3220),\n  (1, 1, 1, '2019-01-21', 2.4, 2400),\n  (1, 2, 2, '2019-02-17', 1.25, 1000),\n  (2, 2, 3, '2019-06-02', 1.05, 840),\n  (3, 3, 4, '2019-05-13', 2.2, 3080);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Product\" (\"product_id\", \"product_name\") VALUES (1, 'S8'),\n  (2, 'G4'),\n  (3, 'iPhone'),\n  (4, 'S8 4'),\n  (5, 'G4 5');\n\nINSERT INTO \"Sales\" (\"seller_id\", \"product_id\", \"buyer_id\", \"sale_date\", \"quantity\", \"price\") VALUES (1, 1, 1, '2019-01-21', 2, 2000),\n  (1, 2, 2, '2019-02-17', 1, 800),\n  (2, 2, 3, '2019-06-02', 1, 800),\n  (3, 3, 4, '2019-05-13', 2, 2800),\n  (1, 1, 1, '2019-01-21', 2.5, 2500);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Product\" (\"product_id\", \"product_name\") VALUES (1, 'S8'),\n  (2, 'G4'),\n  (3, 'iPhone'),\n  (4, 'S8 4'),\n  (5, 'G4 5'),\n  (6, 'iPhone 6'),\n  (7, 'S8 7'),\n  (8, 'G4 8'),\n  (9, 'iPhone 9'),\n  (10, 'S8 10'),\n  (11, 'G4 11'),\n  (12, 'iPhone 12'),\n  (13, 'S8 13'),\n  (14, 'G4 14'),\n  (15, 'iPhone 15'),\n  (16, 'S8 16'),\n  (17, 'G4 17'),\n  (18, 'iPhone 18');\n\nINSERT INTO \"Sales\" (\"seller_id\", \"product_id\", \"buyer_id\", \"sale_date\", \"quantity\", \"price\") VALUES (1, 1, 1, '2019-01-21', 2, 2000),\n  (1, 2, 2, '2019-02-17', 1, 800),\n  (2, 2, 3, '2019-06-02', 1, 800),\n  (3, 3, 4, '2019-05-13', 2, 2800),\n  (1, 1, 1, '2019-01-21', 2.5, 2500),\n  (1, 2, 2, '2019-02-17', 1.05, 840),\n  (2, 2, 3, '2019-06-02', 1.1, 880),\n  (3, 3, 4, '2019-05-13', 2.3, 3220),\n  (1, 1, 1, '2019-01-21', 2.4, 2400),\n  (1, 2, 2, '2019-02-17', 1.25, 1000),\n  (2, 2, 3, '2019-06-02', 1.05, 840),\n  (3, 3, 4, '2019-05-13', 2.2, 3080),\n  (1, 1, 1, '2019-01-21', 2.3, 2300),\n  (1, 2, 2, '2019-02-17', 1.2, 960),\n  (2, 2, 3, '2019-06-02', 1.25, 1000),\n  (3, 3, 4, '2019-05-13', 2.1, 2940),\n  (1, 1, 1, '2019-01-21', 2.2, 2200),\n  (1, 2, 2, '2019-02-17', 1.15, 920);",
      "hidden": true
    }
  ],
  "sql-44": [
    {
      "insertSql": "INSERT INTO \"Followers\" (\"user_id\", \"follower_id\") VALUES (0, 1),\n  (1, 0),\n  (2, 0),\n  (2, 1),\n  (0, 1),\n  (1, 0),\n  (2, 0),\n  (2, 1),\n  (0, 1),\n  (1, 0),\n  (2, 0),\n  (2, 1);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Followers\" (\"user_id\", \"follower_id\") VALUES (0, 1),\n  (1, 0),\n  (2, 0),\n  (2, 1),\n  (0, 1);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Followers\" (\"user_id\", \"follower_id\") VALUES (0, 1),\n  (1, 0),\n  (2, 0),\n  (2, 1),\n  (0, 1),\n  (1, 0),\n  (2, 0),\n  (2, 1),\n  (0, 1),\n  (1, 0),\n  (2, 0),\n  (2, 1),\n  (0, 1),\n  (1, 0),\n  (2, 0),\n  (2, 1),\n  (0, 1),\n  (1, 0);",
      "hidden": true
    }
  ],
  "sql-45": [
    {
      "insertSql": "INSERT INTO \"DailySales\" (\"date_id\", \"make_name\", \"lead_id\", \"partner_id\") VALUES ('2020-12-8', 'toyota', 0, 1),\n  ('2020-12-8', 'toyota', 1, 0),\n  ('2020-12-8', 'toyota', 1, 2),\n  ('2020-12-7', 'toyota', 0, 2),\n  ('2020-12-7', 'honda', 1, 2),\n  ('2020-12-8', 'toyota 6', 0, 1),\n  ('2020-12-8', 'toyota 7', 1, 0),\n  ('2020-12-8', 'toyota 8', 1, 2),\n  ('2020-12-7', 'toyota 9', 0, 2),\n  ('2020-12-7', 'honda 10', 1, 2),\n  ('2020-12-8', 'toyota 11', 0, 1),\n  ('2020-12-8', 'toyota 12', 1, 0);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"DailySales\" (\"date_id\", \"make_name\", \"lead_id\", \"partner_id\") VALUES ('2020-12-8', 'toyota', 0, 1),\n  ('2020-12-8', 'toyota', 1, 0),\n  ('2020-12-8', 'toyota', 1, 2),\n  ('2020-12-7', 'toyota', 0, 2),\n  ('2020-12-7', 'honda', 1, 2);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"DailySales\" (\"date_id\", \"make_name\", \"lead_id\", \"partner_id\") VALUES ('2020-12-8', 'toyota', 0, 1),\n  ('2020-12-8', 'toyota', 1, 0),\n  ('2020-12-8', 'toyota', 1, 2),\n  ('2020-12-7', 'toyota', 0, 2),\n  ('2020-12-7', 'honda', 1, 2),\n  ('2020-12-8', 'toyota 6', 0, 1),\n  ('2020-12-8', 'toyota 7', 1, 0),\n  ('2020-12-8', 'toyota 8', 1, 2),\n  ('2020-12-7', 'toyota 9', 0, 2),\n  ('2020-12-7', 'honda 10', 1, 2),\n  ('2020-12-8', 'toyota 11', 0, 1),\n  ('2020-12-8', 'toyota 12', 1, 0),\n  ('2020-12-8', 'toyota 13', 1, 2),\n  ('2020-12-7', 'toyota 14', 0, 2),\n  ('2020-12-7', 'honda 15', 1, 2),\n  ('2020-12-8', 'toyota 16', 0, 1),\n  ('2020-12-8', 'toyota 17', 1, 0),\n  ('2020-12-8', 'toyota 18', 1, 2);",
      "hidden": true
    }
  ],
  "sql-46": [
    {
      "insertSql": "INSERT INTO \"Users\" (\"user_id\", \"name\", \"mail\") VALUES (1, 'Winston', 'winston@learningx.com'),\n  (2, 'Jonathan', 'jonathan@is-great.com'),\n  (3, 'Annabelle', 'bella-@learningx.com'),\n  (4, 'Winston 4', 'winston@learningx.com'),\n  (5, 'Jonathan 5', 'jonathan@is-great.com'),\n  (6, 'Annabelle 6', 'bella-@learningx.com'),\n  (7, 'Winston 7', 'winston@learningx.com'),\n  (8, 'Jonathan 8', 'jonathan@is-great.com'),\n  (9, 'Annabelle 9', 'bella-@learningx.com'),\n  (10, 'Winston 10', 'winston@learningx.com'),\n  (11, 'Jonathan 11', 'jonathan@is-great.com'),\n  (12, 'Annabelle 12', 'bella-@learningx.com');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Users\" (\"user_id\", \"name\", \"mail\") VALUES (1, 'Winston', 'winston@learningx.com'),\n  (2, 'Jonathan', 'jonathan@is-great.com'),\n  (3, 'Annabelle', 'bella-@learningx.com'),\n  (4, 'Winston 4', 'winston@learningx.com'),\n  (5, 'Jonathan 5', 'jonathan@is-great.com');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Users\" (\"user_id\", \"name\", \"mail\") VALUES (1, 'Winston', 'winston@learningx.com'),\n  (2, 'Jonathan', 'jonathan@is-great.com'),\n  (3, 'Annabelle', 'bella-@learningx.com'),\n  (4, 'Winston 4', 'winston@learningx.com'),\n  (5, 'Jonathan 5', 'jonathan@is-great.com'),\n  (6, 'Annabelle 6', 'bella-@learningx.com'),\n  (7, 'Winston 7', 'winston@learningx.com'),\n  (8, 'Jonathan 8', 'jonathan@is-great.com'),\n  (9, 'Annabelle 9', 'bella-@learningx.com'),\n  (10, 'Winston 10', 'winston@learningx.com'),\n  (11, 'Jonathan 11', 'jonathan@is-great.com'),\n  (12, 'Annabelle 12', 'bella-@learningx.com'),\n  (13, 'Winston 13', 'winston@learningx.com'),\n  (14, 'Jonathan 14', 'jonathan@is-great.com'),\n  (15, 'Annabelle 15', 'bella-@learningx.com'),\n  (16, 'Winston 16', 'winston@learningx.com'),\n  (17, 'Jonathan 17', 'jonathan@is-great.com'),\n  (18, 'Annabelle 18', 'bella-@learningx.com');",
      "hidden": true
    }
  ],
  "sql-47": [
    {
      "insertSql": "INSERT INTO \"ActorDirector\" (\"actor_id\", \"director_id\", \"timestamp\") VALUES (1, 1, 0),\n  (1, 1, 1),\n  (1, 1, 2),\n  (1, 2, 3),\n  (1, 2, 4),\n  (2, 1, 5),\n  (2, 1, 6),\n  (1, 1, 0),\n  (1, 1, 1),\n  (1, 1, 2),\n  (1, 2, 3),\n  (1, 2, 4);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"ActorDirector\" (\"actor_id\", \"director_id\", \"timestamp\") VALUES (1, 1, 0),\n  (1, 1, 1),\n  (1, 1, 2),\n  (1, 2, 3),\n  (1, 2, 4);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"ActorDirector\" (\"actor_id\", \"director_id\", \"timestamp\") VALUES (1, 1, 0),\n  (1, 1, 1),\n  (1, 1, 2),\n  (1, 2, 3),\n  (1, 2, 4),\n  (2, 1, 5),\n  (2, 1, 6),\n  (1, 1, 0),\n  (1, 1, 1),\n  (1, 1, 2),\n  (1, 2, 3),\n  (1, 2, 4),\n  (2, 1, 5),\n  (2, 1, 6),\n  (1, 1, 0),\n  (1, 1, 1),\n  (1, 1, 2),\n  (1, 2, 3);",
      "hidden": true
    }
  ],
  "sql-48": [
    {
      "insertSql": "INSERT INTO \"Employee\" (\"employee_id\", \"department_id\", \"primary_flag\") VALUES (1, 1, 'N'),\n  (2, 1, 'Y'),\n  (2, 2, 'N'),\n  (3, 3, 'N'),\n  (4, 2, 'N'),\n  (4, 3, 'Y'),\n  (4, 4, 'N'),\n  (1, 1, 'N'),\n  (2, 1, 'Y'),\n  (2, 2, 'N'),\n  (3, 3, 'N'),\n  (4, 2, 'N');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"employee_id\", \"department_id\", \"primary_flag\") VALUES (1, 1, 'N'),\n  (2, 1, 'Y'),\n  (2, 2, 'N'),\n  (3, 3, 'N'),\n  (4, 2, 'N');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Employee\" (\"employee_id\", \"department_id\", \"primary_flag\") VALUES (1, 1, 'N'),\n  (2, 1, 'Y'),\n  (2, 2, 'N'),\n  (3, 3, 'N'),\n  (4, 2, 'N'),\n  (4, 3, 'Y'),\n  (4, 4, 'N'),\n  (1, 1, 'N'),\n  (2, 1, 'Y'),\n  (2, 2, 'N'),\n  (3, 3, 'N'),\n  (4, 2, 'N'),\n  (4, 3, 'Y'),\n  (4, 4, 'N'),\n  (1, 1, 'N'),\n  (2, 1, 'Y'),\n  (2, 2, 'N'),\n  (3, 3, 'N');",
      "hidden": true
    }
  ],
  "sql-49": [
    {
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"name\", \"reports_to\", \"age\") VALUES (9, 'Hercy', NULL, 43),\n  (6, 'Alice', 9, 41),\n  (4, 'Bob', 9, 36),\n  (2, 'Winston', NULL, 37),\n  (10, 'Hercy 5', NULL, 43),\n  (11, 'Alice 6', 9, 41),\n  (12, 'Bob 7', 9, 36),\n  (13, 'Winston 8', NULL, 37),\n  (14, 'Hercy 9', NULL, 43),\n  (15, 'Alice 10', 9, 41),\n  (16, 'Bob 11', 9, 36),\n  (17, 'Winston 12', NULL, 37);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"name\", \"reports_to\", \"age\") VALUES (9, 'Hercy', NULL, 43),\n  (6, 'Alice', 9, 41),\n  (4, 'Bob', 9, 36),\n  (2, 'Winston', NULL, 37),\n  (10, 'Hercy 5', NULL, 43);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"name\", \"reports_to\", \"age\") VALUES (9, 'Hercy', NULL, 43),\n  (6, 'Alice', 9, 41),\n  (4, 'Bob', 9, 36),\n  (2, 'Winston', NULL, 37),\n  (10, 'Hercy 5', NULL, 43),\n  (11, 'Alice 6', 9, 41),\n  (12, 'Bob 7', 9, 36),\n  (13, 'Winston 8', NULL, 37),\n  (14, 'Hercy 9', NULL, 43),\n  (15, 'Alice 10', 9, 41),\n  (16, 'Bob 11', 9, 36),\n  (17, 'Winston 12', NULL, 37),\n  (18, 'Hercy 13', NULL, 43),\n  (19, 'Alice 14', 9, 41),\n  (20, 'Bob 15', 9, 36),\n  (21, 'Winston 16', NULL, 37),\n  (22, 'Hercy 17', NULL, 43),\n  (23, 'Alice 18', 9, 41);",
      "hidden": true
    }
  ],
  "sql-50": [
    {
      "insertSql": "INSERT INTO \"Sides\" (\"id\", \"x\", \"y\", \"z\") VALUES (1, 3, 4, 5),\n  (2, 1, 2, 3),\n  (3, 5, 5, 5),\n  (4, 3, 4, 5),\n  (5, 1, 2, 3),\n  (6, 5, 5, 5),\n  (7, 3, 4, 5),\n  (8, 1, 2, 3),\n  (9, 5, 5, 5),\n  (10, 3, 4, 5),\n  (11, 1, 2, 3),\n  (12, 5, 5, 5);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Sides\" (\"id\", \"x\", \"y\", \"z\") VALUES (1, 3, 4, 5),\n  (2, 1, 2, 3),\n  (3, 5, 5, 5),\n  (4, 3, 4, 5),\n  (5, 1, 2, 3);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Sides\" (\"id\", \"x\", \"y\", \"z\") VALUES (1, 3, 4, 5),\n  (2, 1, 2, 3),\n  (3, 5, 5, 5),\n  (4, 3, 4, 5),\n  (5, 1, 2, 3),\n  (6, 5, 5, 5),\n  (7, 3, 4, 5),\n  (8, 1, 2, 3),\n  (9, 5, 5, 5),\n  (10, 3, 4, 5),\n  (11, 1, 2, 3),\n  (12, 5, 5, 5),\n  (13, 3, 4, 5),\n  (14, 1, 2, 3),\n  (15, 5, 5, 5),\n  (16, 3, 4, 5),\n  (17, 1, 2, 3),\n  (18, 5, 5, 5);",
      "hidden": true
    }
  ],
  "sql-51": [
    {
      "insertSql": "INSERT INTO \"Activities\" (\"sell_date\", \"product\") VALUES ('2020-05-30', 'Headphone'),\n  ('2020-06-01', 'Pencil'),\n  ('2020-06-02', 'Mask'),\n  ('2020-05-30', 'Basketball'),\n  ('2020-06-01', 'Bible'),\n  ('2020-05-30', 'Headphone'),\n  ('2020-06-01', 'Pencil'),\n  ('2020-06-02', 'Mask'),\n  ('2020-05-30', 'Basketball'),\n  ('2020-06-01', 'Bible'),\n  ('2020-05-30', 'Headphone'),\n  ('2020-06-01', 'Pencil');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Activities\" (\"sell_date\", \"product\") VALUES ('2020-05-30', 'Headphone'),\n  ('2020-06-01', 'Pencil'),\n  ('2020-06-02', 'Mask'),\n  ('2020-05-30', 'Basketball'),\n  ('2020-06-01', 'Bible');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Activities\" (\"sell_date\", \"product\") VALUES ('2020-05-30', 'Headphone'),\n  ('2020-06-01', 'Pencil'),\n  ('2020-06-02', 'Mask'),\n  ('2020-05-30', 'Basketball'),\n  ('2020-06-01', 'Bible'),\n  ('2020-05-30', 'Headphone'),\n  ('2020-06-01', 'Pencil'),\n  ('2020-06-02', 'Mask'),\n  ('2020-05-30', 'Basketball'),\n  ('2020-06-01', 'Bible'),\n  ('2020-05-30', 'Headphone'),\n  ('2020-06-01', 'Pencil'),\n  ('2020-06-02', 'Mask'),\n  ('2020-05-30', 'Basketball'),\n  ('2020-06-01', 'Bible'),\n  ('2020-05-30', 'Headphone'),\n  ('2020-06-01', 'Pencil'),\n  ('2020-06-02', 'Mask');",
      "hidden": true
    }
  ],
  "sql-52": [
    {
      "insertSql": "INSERT INTO \"Department\" (\"id\", \"revenue\", \"month\") VALUES (1, 8000, 'Jan'),\n  (2, 9000, 'Jan'),\n  (3, 10000, 'Feb'),\n  (1, 7000, 'Feb'),\n  (1, 6000, 'Mar'),\n  (1, 8400, 'Jan'),\n  (2, 9900, 'Jan'),\n  (3, 11500, 'Feb'),\n  (1, 8400, 'Feb'),\n  (1, 7500, 'Mar'),\n  (1, 8400, 'Jan'),\n  (2, 9900, 'Jan');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Department\" (\"id\", \"revenue\", \"month\") VALUES (1, 8000, 'Jan'),\n  (2, 9000, 'Jan'),\n  (3, 10000, 'Feb'),\n  (1, 7000, 'Feb'),\n  (1, 6000, 'Mar');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Department\" (\"id\", \"revenue\", \"month\") VALUES (1, 8000, 'Jan'),\n  (2, 9000, 'Jan'),\n  (3, 10000, 'Feb'),\n  (1, 7000, 'Feb'),\n  (1, 6000, 'Mar'),\n  (1, 8400, 'Jan'),\n  (2, 9900, 'Jan'),\n  (3, 11500, 'Feb'),\n  (1, 8400, 'Feb'),\n  (1, 7500, 'Mar'),\n  (1, 8400, 'Jan'),\n  (2, 9900, 'Jan'),\n  (3, 11500, 'Feb'),\n  (1, 8400, 'Feb'),\n  (1, 7500, 'Mar'),\n  (1, 8400, 'Jan'),\n  (2, 9900, 'Jan'),\n  (3, 11500, 'Feb');",
      "hidden": true
    }
  ],
  "sql-53": [
    {
      "insertSql": "INSERT INTO \"Views\" (\"article_id\", \"author_id\", \"viewer_id\", \"view_date\") VALUES (1, 3, 5, '2019-08-01'),\n  (2, 7, 7, '2019-08-01'),\n  (2, 7, 6, '2019-08-02'),\n  (4, 7, 1, '2019-07-22'),\n  (1, 3, 5, '2019-08-01'),\n  (2, 7, 7, '2019-08-01'),\n  (2, 7, 6, '2019-08-02'),\n  (4, 7, 1, '2019-07-22'),\n  (1, 3, 5, '2019-08-01'),\n  (2, 7, 7, '2019-08-01'),\n  (2, 7, 6, '2019-08-02'),\n  (4, 7, 1, '2019-07-22');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Views\" (\"article_id\", \"author_id\", \"viewer_id\", \"view_date\") VALUES (1, 3, 5, '2019-08-01'),\n  (2, 7, 7, '2019-08-01'),\n  (2, 7, 6, '2019-08-02'),\n  (4, 7, 1, '2019-07-22'),\n  (1, 3, 5, '2019-08-01');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Views\" (\"article_id\", \"author_id\", \"viewer_id\", \"view_date\") VALUES (1, 3, 5, '2019-08-01'),\n  (2, 7, 7, '2019-08-01'),\n  (2, 7, 6, '2019-08-02'),\n  (4, 7, 1, '2019-07-22'),\n  (1, 3, 5, '2019-08-01'),\n  (2, 7, 7, '2019-08-01'),\n  (2, 7, 6, '2019-08-02'),\n  (4, 7, 1, '2019-07-22'),\n  (1, 3, 5, '2019-08-01'),\n  (2, 7, 7, '2019-08-01'),\n  (2, 7, 6, '2019-08-02'),\n  (4, 7, 1, '2019-07-22'),\n  (1, 3, 5, '2019-08-01'),\n  (2, 7, 7, '2019-08-01'),\n  (2, 7, 6, '2019-08-02'),\n  (4, 7, 1, '2019-07-22'),\n  (1, 3, 5, '2019-08-01'),\n  (2, 7, 7, '2019-08-01');",
      "hidden": true
    }
  ],
  "sql-54": [
    {
      "insertSql": "INSERT INTO \"Visits\" (\"visit_id\", \"customer_id\") VALUES (1, 23),\n  (2, 9),\n  (4, 30),\n  (5, 54),\n  (6, 96),\n  (7, 54),\n  (8, 54),\n  (9, 23),\n  (10, 9),\n  (11, 30),\n  (12, 54),\n  (13, 96);\n\nINSERT INTO \"Transactions\" (\"transaction_id\", \"visit_id\", \"amount\") VALUES (2, 5, 310),\n  (3, 5, 300),\n  (9, 5, 200),\n  (12, 1, 910),\n  (13, 2, 970),\n  (14, 5, 325.5),\n  (15, 5, 330),\n  (16, 5, 230),\n  (17, 1, 1092),\n  (18, 2, 1212.5),\n  (19, 5, 325.5),\n  (20, 5, 330);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Visits\" (\"visit_id\", \"customer_id\") VALUES (1, 23),\n  (2, 9),\n  (4, 30),\n  (5, 54),\n  (6, 96);\n\nINSERT INTO \"Transactions\" (\"transaction_id\", \"visit_id\", \"amount\") VALUES (2, 5, 310),\n  (3, 5, 300),\n  (9, 5, 200),\n  (12, 1, 910),\n  (13, 2, 970);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Visits\" (\"visit_id\", \"customer_id\") VALUES (1, 23),\n  (2, 9),\n  (4, 30),\n  (5, 54),\n  (6, 96),\n  (7, 54),\n  (8, 54),\n  (9, 23),\n  (10, 9),\n  (11, 30),\n  (12, 54),\n  (13, 96),\n  (14, 54),\n  (15, 54),\n  (16, 23),\n  (17, 9),\n  (18, 30),\n  (19, 54);\n\nINSERT INTO \"Transactions\" (\"transaction_id\", \"visit_id\", \"amount\") VALUES (2, 5, 310),\n  (3, 5, 300),\n  (9, 5, 200),\n  (12, 1, 910),\n  (13, 2, 970),\n  (14, 5, 325.5),\n  (15, 5, 330),\n  (16, 5, 230),\n  (17, 1, 1092),\n  (18, 2, 1212.5),\n  (19, 5, 325.5),\n  (20, 5, 330),\n  (21, 5, 230),\n  (22, 1, 1092),\n  (23, 2, 1212.5),\n  (24, 5, 325.5),\n  (25, 5, 330),\n  (26, 5, 230);",
      "hidden": true
    }
  ],
  "sql-55": [
    {
      "insertSql": "INSERT INTO \"Customer\" (\"customer_id\", \"name\", \"visited_on\", \"amount\") VALUES (1, 'Jhon', '2019-01-01', 100),\n  (2, 'Daniel', '2019-01-02', 110),\n  (3, 'Jade', '2019-01-03', 120),\n  (4, 'Khaled', '2019-01-04', 130),\n  (5, 'Winston', '2019-01-05', 110),\n  (6, 'Elvis', '2019-01-06', 140),\n  (7, 'Anna', '2019-01-07', 150),\n  (8, 'Maria', '2019-01-08', 80),\n  (9, 'Jhon 9', '2019-01-01', 120),\n  (10, 'Daniel 10', '2019-01-02', 137.5),\n  (11, 'Jade 11', '2019-01-03', 126),\n  (12, 'Khaled 12', '2019-01-04', 143);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Customer\" (\"customer_id\", \"name\", \"visited_on\", \"amount\") VALUES (1, 'Jhon', '2019-01-01', 100),\n  (2, 'Daniel', '2019-01-02', 110),\n  (3, 'Jade', '2019-01-03', 120),\n  (4, 'Khaled', '2019-01-04', 130),\n  (5, 'Winston', '2019-01-05', 110);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Customer\" (\"customer_id\", \"name\", \"visited_on\", \"amount\") VALUES (1, 'Jhon', '2019-01-01', 100),\n  (2, 'Daniel', '2019-01-02', 110),\n  (3, 'Jade', '2019-01-03', 120),\n  (4, 'Khaled', '2019-01-04', 130),\n  (5, 'Winston', '2019-01-05', 110),\n  (6, 'Elvis', '2019-01-06', 140),\n  (7, 'Anna', '2019-01-07', 150),\n  (8, 'Maria', '2019-01-08', 80),\n  (9, 'Jhon 9', '2019-01-01', 120),\n  (10, 'Daniel 10', '2019-01-02', 137.5),\n  (11, 'Jade 11', '2019-01-03', 126),\n  (12, 'Khaled 12', '2019-01-04', 143),\n  (13, 'Winston 13', '2019-01-05', 126.5),\n  (14, 'Elvis 14', '2019-01-06', 168),\n  (15, 'Anna 15', '2019-01-07', 187.5),\n  (16, 'Maria 16', '2019-01-08', 84),\n  (17, 'Jhon 17', '2019-01-01', 110),\n  (18, 'Daniel 18', '2019-01-02', 126.5);",
      "hidden": true
    }
  ],
  "da-sql-01": [
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"region\", \"order_date\", \"amount\") VALUES (1, 'West', '2025-01-03', 120),\n  (2, 'East', '2025-01-18', 80),\n  (3, 'West', '2025-02-02', 50),\n  (4, 'East', '2025-02-20', 220),\n  (5, 'West', '2025-02-27', 30),\n  (6, 'West', '2025-01-03', 126),\n  (7, 'East', '2025-01-18', 88),\n  (8, 'West', '2025-02-02', 57.5),\n  (9, 'East', '2025-02-20', 264),\n  (10, 'West', '2025-02-27', 37.5),\n  (11, 'West', '2025-01-03', 126),\n  (12, 'East', '2025-01-18', 88);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"region\", \"order_date\", \"amount\") VALUES (1, 'West', '2025-01-03', 120),\n  (2, 'East', '2025-01-18', 80),\n  (3, 'West', '2025-02-02', 50),\n  (4, 'East', '2025-02-20', 220),\n  (5, 'West', '2025-02-27', 30);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"region\", \"order_date\", \"amount\") VALUES (1, 'West', '2025-01-03', 120),\n  (2, 'East', '2025-01-18', 80),\n  (3, 'West', '2025-02-02', 50),\n  (4, 'East', '2025-02-20', 220),\n  (5, 'West', '2025-02-27', 30),\n  (6, 'West', '2025-01-03', 126),\n  (7, 'East', '2025-01-18', 88),\n  (8, 'West', '2025-02-02', 57.5),\n  (9, 'East', '2025-02-20', 264),\n  (10, 'West', '2025-02-27', 37.5),\n  (11, 'West', '2025-01-03', 126),\n  (12, 'East', '2025-01-18', 88),\n  (13, 'West', '2025-02-02', 57.5),\n  (14, 'East', '2025-02-20', 264),\n  (15, 'West', '2025-02-27', 37.5),\n  (16, 'West', '2025-01-03', 126),\n  (17, 'East', '2025-01-18', 88),\n  (18, 'West', '2025-02-02', 57.5);",
      "hidden": true
    }
  ],
  "da-sql-02": [
    {
      "insertSql": "INSERT INTO \"Sales\" (\"sale_date\", \"revenue\") VALUES ('2025-01-02', 100),\n  ('2025-01-20', 50),\n  ('2025-02-04', 180),\n  ('2025-03-11', 150),\n  ('2025-01-02', 125),\n  ('2025-01-20', 52.5),\n  ('2025-02-04', 198),\n  ('2025-03-11', 172.5),\n  ('2025-01-02', 120),\n  ('2025-01-20', 62.5),\n  ('2025-02-04', 189),\n  ('2025-03-11', 165);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Sales\" (\"sale_date\", \"revenue\") VALUES ('2025-01-02', 100),\n  ('2025-01-20', 50),\n  ('2025-02-04', 180),\n  ('2025-03-11', 150),\n  ('2025-01-02', 125);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Sales\" (\"sale_date\", \"revenue\") VALUES ('2025-01-02', 100),\n  ('2025-01-20', 50),\n  ('2025-02-04', 180),\n  ('2025-03-11', 150),\n  ('2025-01-02', 125),\n  ('2025-01-20', 52.5),\n  ('2025-02-04', 198),\n  ('2025-03-11', 172.5),\n  ('2025-01-02', 120),\n  ('2025-01-20', 62.5),\n  ('2025-02-04', 189),\n  ('2025-03-11', 165),\n  ('2025-01-02', 115),\n  ('2025-01-20', 60),\n  ('2025-02-04', 225),\n  ('2025-03-11', 157.5),\n  ('2025-01-02', 110),\n  ('2025-01-20', 57.5);",
      "hidden": true
    }
  ],
  "da-sql-03": [
    {
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"product\", \"category\") VALUES (1, 'Tea', 'Grocery'),\n  (2, 'Coffee', 'Grocery'),\n  (3, 'Rice', 'Grocery'),\n  (4, 'Mug', 'Home'),\n  (5, 'Tea', 'Grocery'),\n  (6, 'Coffee', 'Grocery'),\n  (7, 'Rice', 'Grocery'),\n  (8, 'Mug', 'Home'),\n  (9, 'Tea', 'Grocery'),\n  (10, 'Coffee', 'Grocery'),\n  (11, 'Rice', 'Grocery'),\n  (12, 'Mug', 'Home');\n\nINSERT INTO \"OrderItems\" (\"product_id\", \"quantity\", \"unit_price\") VALUES (1, 10, 3),\n  (2, 5, 5),\n  (3, 4, 5),\n  (4, 8, 4),\n  (1, 2, 3),\n  (1, 10.5, 3.15),\n  (2, 5.5, 5.5),\n  (3, 4.6, 5.75),\n  (4, 9.6, 4.8),\n  (1, 2.5, 3.75),\n  (1, 10.5, 3.15),\n  (2, 5.5, 5.5);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"product\", \"category\") VALUES (1, 'Tea', 'Grocery'),\n  (2, 'Coffee', 'Grocery'),\n  (3, 'Rice', 'Grocery'),\n  (4, 'Mug', 'Home'),\n  (5, 'Tea', 'Grocery');\n\nINSERT INTO \"OrderItems\" (\"product_id\", \"quantity\", \"unit_price\") VALUES (1, 10, 3),\n  (2, 5, 5),\n  (3, 4, 5),\n  (4, 8, 4),\n  (1, 2, 3);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"product\", \"category\") VALUES (1, 'Tea', 'Grocery'),\n  (2, 'Coffee', 'Grocery'),\n  (3, 'Rice', 'Grocery'),\n  (4, 'Mug', 'Home'),\n  (5, 'Tea', 'Grocery'),\n  (6, 'Coffee', 'Grocery'),\n  (7, 'Rice', 'Grocery'),\n  (8, 'Mug', 'Home'),\n  (9, 'Tea', 'Grocery'),\n  (10, 'Coffee', 'Grocery'),\n  (11, 'Rice', 'Grocery'),\n  (12, 'Mug', 'Home'),\n  (13, 'Tea', 'Grocery'),\n  (14, 'Coffee', 'Grocery'),\n  (15, 'Rice', 'Grocery'),\n  (16, 'Mug', 'Home'),\n  (17, 'Tea', 'Grocery'),\n  (18, 'Coffee', 'Grocery');\n\nINSERT INTO \"OrderItems\" (\"product_id\", \"quantity\", \"unit_price\") VALUES (1, 10, 3),\n  (2, 5, 5),\n  (3, 4, 5),\n  (4, 8, 4),\n  (1, 2, 3),\n  (1, 10.5, 3.15),\n  (2, 5.5, 5.5),\n  (3, 4.6, 5.75),\n  (4, 9.6, 4.8),\n  (1, 2.5, 3.75),\n  (1, 10.5, 3.15),\n  (2, 5.5, 5.5),\n  (3, 4.6, 5.75),\n  (4, 9.6, 4.8),\n  (1, 2.5, 3.75),\n  (1, 10.5, 3.15),\n  (2, 5.5, 5.5),\n  (3, 4.6, 5.75);",
      "hidden": true
    }
  ],
  "da-sql-04": [
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\") VALUES (1, 10),\n  (2, 10),\n  (3, 20),\n  (4, 30),\n  (5, 30),\n  (6, 30),\n  (7, 40),\n  (8, 10),\n  (9, 10),\n  (10, 20),\n  (11, 30),\n  (12, 30);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\") VALUES (1, 10),\n  (2, 10),\n  (3, 20),\n  (4, 30),\n  (5, 30);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\") VALUES (1, 10),\n  (2, 10),\n  (3, 20),\n  (4, 30),\n  (5, 30),\n  (6, 30),\n  (7, 40),\n  (8, 10),\n  (9, 10),\n  (10, 20),\n  (11, 30),\n  (12, 30),\n  (13, 30),\n  (14, 40),\n  (15, 10),\n  (16, 10),\n  (17, 20),\n  (18, 30);",
      "hidden": true
    }
  ],
  "da-sql-05": [
    {
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"segment\") VALUES (1, 'Consumer'),\n  (2, 'Business'),\n  (3, 'Consumer'),\n  (4, 'Consumer'),\n  (5, 'Business'),\n  (6, 'Consumer'),\n  (7, 'Consumer'),\n  (8, 'Business'),\n  (9, 'Consumer'),\n  (10, 'Consumer'),\n  (11, 'Business'),\n  (12, 'Consumer');\n\nINSERT INTO \"OrderItems\" (\"order_id\", \"customer_id\", \"quantity\", \"unit_price\") VALUES (101, 1, 2, 10),\n  (101, 1, 1, 5),\n  (102, 2, 1, 40),\n  (103, 3, 1, 20),\n  (101, 1, 2.5, 12.5),\n  (101, 1, 1.05, 5.25),\n  (102, 2, 1.1, 44),\n  (103, 3, 1.15, 23),\n  (101, 1, 2.4, 12),\n  (101, 1, 1.25, 6.25),\n  (102, 2, 1.05, 42),\n  (103, 3, 1.1, 22);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"segment\") VALUES (1, 'Consumer'),\n  (2, 'Business'),\n  (3, 'Consumer'),\n  (4, 'Consumer'),\n  (5, 'Business');\n\nINSERT INTO \"OrderItems\" (\"order_id\", \"customer_id\", \"quantity\", \"unit_price\") VALUES (101, 1, 2, 10),\n  (101, 1, 1, 5),\n  (102, 2, 1, 40),\n  (103, 3, 1, 20),\n  (101, 1, 2.5, 12.5);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"segment\") VALUES (1, 'Consumer'),\n  (2, 'Business'),\n  (3, 'Consumer'),\n  (4, 'Consumer'),\n  (5, 'Business'),\n  (6, 'Consumer'),\n  (7, 'Consumer'),\n  (8, 'Business'),\n  (9, 'Consumer'),\n  (10, 'Consumer'),\n  (11, 'Business'),\n  (12, 'Consumer'),\n  (13, 'Consumer'),\n  (14, 'Business'),\n  (15, 'Consumer'),\n  (16, 'Consumer'),\n  (17, 'Business'),\n  (18, 'Consumer');\n\nINSERT INTO \"OrderItems\" (\"order_id\", \"customer_id\", \"quantity\", \"unit_price\") VALUES (101, 1, 2, 10),\n  (101, 1, 1, 5),\n  (102, 2, 1, 40),\n  (103, 3, 1, 20),\n  (101, 1, 2.5, 12.5),\n  (101, 1, 1.05, 5.25),\n  (102, 2, 1.1, 44),\n  (103, 3, 1.15, 23),\n  (101, 1, 2.4, 12),\n  (101, 1, 1.25, 6.25),\n  (102, 2, 1.05, 42),\n  (103, 3, 1.1, 22),\n  (101, 1, 2.3, 11.5),\n  (101, 1, 1.2, 6),\n  (102, 2, 1.25, 50),\n  (103, 3, 1.05, 21),\n  (101, 1, 2.2, 11),\n  (101, 1, 1.15, 5.75);",
      "hidden": true
    }
  ],
  "da-sql-06": [
    {
      "insertSql": "INSERT INTO \"Events\" (\"user_id\", \"event_name\") VALUES (1, 'visit'),\n  (1, 'signup'),\n  (1, 'purchase'),\n  (2, 'visit'),\n  (2, 'signup'),\n  (3, 'visit'),\n  (4, 'visit'),\n  (4, 'signup'),\n  (4, 'purchase'),\n  (5, 'signup'),\n  (1, 'visit 11'),\n  (1, 'signup 12');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Events\" (\"user_id\", \"event_name\") VALUES (1, 'visit'),\n  (1, 'signup'),\n  (1, 'purchase'),\n  (2, 'visit'),\n  (2, 'signup');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Events\" (\"user_id\", \"event_name\") VALUES (1, 'visit'),\n  (1, 'signup'),\n  (1, 'purchase'),\n  (2, 'visit'),\n  (2, 'signup'),\n  (3, 'visit'),\n  (4, 'visit'),\n  (4, 'signup'),\n  (4, 'purchase'),\n  (5, 'signup'),\n  (1, 'visit 11'),\n  (1, 'signup 12'),\n  (1, 'purchase 13'),\n  (2, 'visit 14'),\n  (2, 'signup 15'),\n  (3, 'visit 16'),\n  (4, 'visit 17'),\n  (4, 'signup 18');",
      "hidden": true
    }
  ],
  "da-sql-07": [
    {
      "insertSql": "INSERT INTO \"Activity\" (\"user_id\", \"activity_date\") VALUES (1, '2025-01-02'),\n  (1, '2025-01-18'),\n  (2, '2025-01-20'),\n  (2, '2025-02-01'),\n  (3, '2025-02-10'),\n  (1, '2025-01-02'),\n  (1, '2025-01-18'),\n  (2, '2025-01-20'),\n  (2, '2025-02-01'),\n  (3, '2025-02-10'),\n  (1, '2025-01-02'),\n  (1, '2025-01-18');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Activity\" (\"user_id\", \"activity_date\") VALUES (1, '2025-01-02'),\n  (1, '2025-01-18'),\n  (2, '2025-01-20'),\n  (2, '2025-02-01'),\n  (3, '2025-02-10');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Activity\" (\"user_id\", \"activity_date\") VALUES (1, '2025-01-02'),\n  (1, '2025-01-18'),\n  (2, '2025-01-20'),\n  (2, '2025-02-01'),\n  (3, '2025-02-10'),\n  (1, '2025-01-02'),\n  (1, '2025-01-18'),\n  (2, '2025-01-20'),\n  (2, '2025-02-01'),\n  (3, '2025-02-10'),\n  (1, '2025-01-02'),\n  (1, '2025-01-18'),\n  (2, '2025-01-20'),\n  (2, '2025-02-01'),\n  (3, '2025-02-10'),\n  (1, '2025-01-02'),\n  (1, '2025-01-18'),\n  (2, '2025-01-20');",
      "hidden": true
    }
  ],
  "da-sql-08": [
    {
      "insertSql": "INSERT INTO \"Transactions\" (\"transaction_id\", \"reference\", \"amount\") VALUES (1, 'A-100', 25),\n  (2, 'A-101', 40),\n  (3, 'A-100', 25),\n  (4, 'A-102', 10),\n  (5, 'A-101', 40),\n  (6, 'A-101', 40),\n  (7, 'A-100', 27.5),\n  (8, 'A-101', 46),\n  (9, 'A-100', 30),\n  (10, 'A-102', 12.5),\n  (11, 'A-101', 42),\n  (12, 'A-101', 44);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Transactions\" (\"transaction_id\", \"reference\", \"amount\") VALUES (1, 'A-100', 25),\n  (2, 'A-101', 40),\n  (3, 'A-100', 25),\n  (4, 'A-102', 10),\n  (5, 'A-101', 40);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Transactions\" (\"transaction_id\", \"reference\", \"amount\") VALUES (1, 'A-100', 25),\n  (2, 'A-101', 40),\n  (3, 'A-100', 25),\n  (4, 'A-102', 10),\n  (5, 'A-101', 40),\n  (6, 'A-101', 40),\n  (7, 'A-100', 27.5),\n  (8, 'A-101', 46),\n  (9, 'A-100', 30),\n  (10, 'A-102', 12.5),\n  (11, 'A-101', 42),\n  (12, 'A-101', 44),\n  (13, 'A-100', 28.75),\n  (14, 'A-101', 48),\n  (15, 'A-100', 31.25),\n  (16, 'A-102', 10.5),\n  (17, 'A-101', 44),\n  (18, 'A-101', 46);",
      "hidden": true
    }
  ],
  "da-sql-09": [
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\") VALUES (1, 10, '2025-01-01', 30),\n  (2, 10, '2025-02-01', 20),\n  (3, 20, '2025-01-03', 50),\n  (4, 30, '2025-01-05', 10),\n  (5, 30, '2025-03-01', 40),\n  (6, 10, '2025-01-01', 31.5),\n  (7, 10, '2025-02-01', 22),\n  (8, 20, '2025-01-03', 57.5),\n  (9, 30, '2025-01-05', 12),\n  (10, 30, '2025-03-01', 50),\n  (11, 10, '2025-01-01', 31.5),\n  (12, 10, '2025-02-01', 22);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\") VALUES (1, 10, '2025-01-01', 30),\n  (2, 10, '2025-02-01', 20),\n  (3, 20, '2025-01-03', 50),\n  (4, 30, '2025-01-05', 10),\n  (5, 30, '2025-03-01', 40);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\") VALUES (1, 10, '2025-01-01', 30),\n  (2, 10, '2025-02-01', 20),\n  (3, 20, '2025-01-03', 50),\n  (4, 30, '2025-01-05', 10),\n  (5, 30, '2025-03-01', 40),\n  (6, 10, '2025-01-01', 31.5),\n  (7, 10, '2025-02-01', 22),\n  (8, 20, '2025-01-03', 57.5),\n  (9, 30, '2025-01-05', 12),\n  (10, 30, '2025-03-01', 50),\n  (11, 10, '2025-01-01', 31.5),\n  (12, 10, '2025-02-01', 22),\n  (13, 20, '2025-01-03', 57.5),\n  (14, 30, '2025-01-05', 12),\n  (15, 30, '2025-03-01', 50),\n  (16, 10, '2025-01-01', 31.5),\n  (17, 10, '2025-02-01', 22),\n  (18, 20, '2025-01-03', 57.5);",
      "hidden": true
    }
  ],
  "da-sql-10": [
    {
      "insertSql": "INSERT INTO \"Segments\" (\"segment\") VALUES ('Consumer'),\n  ('Business'),\n  ('Home Office'),\n  ('Consumer'),\n  ('Business'),\n  ('Home Office'),\n  ('Consumer'),\n  ('Business'),\n  ('Home Office'),\n  ('Consumer'),\n  ('Business'),\n  ('Home Office');\n\nINSERT INTO \"Customers\" (\"customer_id\", \"segment\") VALUES (1, 'Consumer'),\n  (2, 'Business'),\n  (3, 'Consumer'),\n  (4, 'Consumer'),\n  (5, 'Business'),\n  (6, 'Consumer'),\n  (7, 'Consumer'),\n  (8, 'Business'),\n  (9, 'Consumer'),\n  (10, 'Consumer'),\n  (11, 'Business'),\n  (12, 'Consumer');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Segments\" (\"segment\") VALUES ('Consumer'),\n  ('Business'),\n  ('Home Office'),\n  ('Consumer'),\n  ('Business');\n\nINSERT INTO \"Customers\" (\"customer_id\", \"segment\") VALUES (1, 'Consumer'),\n  (2, 'Business'),\n  (3, 'Consumer'),\n  (4, 'Consumer'),\n  (5, 'Business');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Segments\" (\"segment\") VALUES ('Consumer'),\n  ('Business'),\n  ('Home Office'),\n  ('Consumer'),\n  ('Business'),\n  ('Home Office'),\n  ('Consumer'),\n  ('Business'),\n  ('Home Office'),\n  ('Consumer'),\n  ('Business'),\n  ('Home Office'),\n  ('Consumer'),\n  ('Business'),\n  ('Home Office'),\n  ('Consumer'),\n  ('Business'),\n  ('Home Office');\n\nINSERT INTO \"Customers\" (\"customer_id\", \"segment\") VALUES (1, 'Consumer'),\n  (2, 'Business'),\n  (3, 'Consumer'),\n  (4, 'Consumer'),\n  (5, 'Business'),\n  (6, 'Consumer'),\n  (7, 'Consumer'),\n  (8, 'Business'),\n  (9, 'Consumer'),\n  (10, 'Consumer'),\n  (11, 'Business'),\n  (12, 'Consumer'),\n  (13, 'Consumer'),\n  (14, 'Business'),\n  (15, 'Consumer'),\n  (16, 'Consumer'),\n  (17, 'Business'),\n  (18, 'Consumer');",
      "hidden": true
    }
  ],
  "da-sql-11": [
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"region\", \"amount\", \"status\") VALUES (1, 'North', 100, 'complete'),\n  (2, 'South', 80, 'complete'),\n  (3, 'North', 50, 'cancelled'),\n  (4, 'South', 120, 'complete'),\n  (5, 'East', 30, 'complete'),\n  (6, 'North', 105, 'complete'),\n  (7, 'South', 88, 'complete'),\n  (8, 'North', 57.5, 'cancelled'),\n  (9, 'South', 144, 'complete'),\n  (10, 'East', 37.5, 'complete'),\n  (11, 'North', 105, 'complete'),\n  (12, 'South', 88, 'complete');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"region\", \"amount\", \"status\") VALUES (1, 'North', 100, 'complete'),\n  (2, 'South', 80, 'complete'),\n  (3, 'North', 50, 'cancelled'),\n  (4, 'South', 120, 'complete'),\n  (5, 'East', 30, 'complete');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"region\", \"amount\", \"status\") VALUES (1, 'North', 100, 'complete'),\n  (2, 'South', 80, 'complete'),\n  (3, 'North', 50, 'cancelled'),\n  (4, 'South', 120, 'complete'),\n  (5, 'East', 30, 'complete'),\n  (6, 'North', 105, 'complete'),\n  (7, 'South', 88, 'complete'),\n  (8, 'North', 57.5, 'cancelled'),\n  (9, 'South', 144, 'complete'),\n  (10, 'East', 37.5, 'complete'),\n  (11, 'North', 105, 'complete'),\n  (12, 'South', 88, 'complete'),\n  (13, 'North', 57.5, 'cancelled'),\n  (14, 'South', 144, 'complete'),\n  (15, 'East', 37.5, 'complete'),\n  (16, 'North', 105, 'complete'),\n  (17, 'South', 88, 'complete'),\n  (18, 'North', 57.5, 'cancelled');",
      "hidden": true
    }
  ],
  "da-sql-12": [
    {
      "insertSql": "INSERT INTO \"Events\" (\"user_id\", \"channel\", \"event_name\") VALUES (1, 'Search', 'visit'),\n  (1, 'Search', 'purchase'),\n  (2, 'Search', 'visit'),\n  (3, 'Social', 'visit'),\n  (3, 'Social', 'purchase'),\n  (4, 'Social', 'visit'),\n  (5, 'Email', 'purchase'),\n  (1, 'Search', 'visit 8'),\n  (1, 'Search', 'purchase 9'),\n  (2, 'Search', 'visit 10'),\n  (3, 'Social', 'visit 11'),\n  (3, 'Social', 'purchase 12');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Events\" (\"user_id\", \"channel\", \"event_name\") VALUES (1, 'Search', 'visit'),\n  (1, 'Search', 'purchase'),\n  (2, 'Search', 'visit'),\n  (3, 'Social', 'visit'),\n  (3, 'Social', 'purchase');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Events\" (\"user_id\", \"channel\", \"event_name\") VALUES (1, 'Search', 'visit'),\n  (1, 'Search', 'purchase'),\n  (2, 'Search', 'visit'),\n  (3, 'Social', 'visit'),\n  (3, 'Social', 'purchase'),\n  (4, 'Social', 'visit'),\n  (5, 'Email', 'purchase'),\n  (1, 'Search', 'visit 8'),\n  (1, 'Search', 'purchase 9'),\n  (2, 'Search', 'visit 10'),\n  (3, 'Social', 'visit 11'),\n  (3, 'Social', 'purchase 12'),\n  (4, 'Social', 'visit 13'),\n  (5, 'Email', 'purchase 14'),\n  (1, 'Search', 'visit 15'),\n  (1, 'Search', 'purchase 16'),\n  (2, 'Search', 'visit 17'),\n  (3, 'Social', 'visit 18');",
      "hidden": true
    }
  ],
  "da-sql-13": [
    {
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"category\") VALUES (1, 'Hardware'),\n  (2, 'Software'),\n  (3, 'Hardware'),\n  (4, 'Hardware'),\n  (5, 'Software'),\n  (6, 'Hardware'),\n  (7, 'Hardware'),\n  (8, 'Software'),\n  (9, 'Hardware'),\n  (10, 'Hardware'),\n  (11, 'Software'),\n  (12, 'Hardware');\n\nINSERT INTO \"Sales\" (\"product_id\", \"quantity\", \"unit_price\", \"unit_cost\") VALUES (1, 2, 50, 30),\n  (2, 1, 100, 20),\n  (3, 1, 40, 25),\n  (1, 2.4, 60, 36),\n  (2, 1.25, 125, 25),\n  (3, 1.05, 42, 26.25),\n  (1, 2.2, 55, 33),\n  (2, 1.15, 115, 23),\n  (3, 1.2, 48, 30),\n  (1, 2.5, 62.5, 37.5),\n  (2, 1.05, 105, 21),\n  (3, 1.1, 44, 27.5);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"category\") VALUES (1, 'Hardware'),\n  (2, 'Software'),\n  (3, 'Hardware'),\n  (4, 'Hardware'),\n  (5, 'Software');\n\nINSERT INTO \"Sales\" (\"product_id\", \"quantity\", \"unit_price\", \"unit_cost\") VALUES (1, 2, 50, 30),\n  (2, 1, 100, 20),\n  (3, 1, 40, 25),\n  (1, 2.4, 60, 36),\n  (2, 1.25, 125, 25);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"category\") VALUES (1, 'Hardware'),\n  (2, 'Software'),\n  (3, 'Hardware'),\n  (4, 'Hardware'),\n  (5, 'Software'),\n  (6, 'Hardware'),\n  (7, 'Hardware'),\n  (8, 'Software'),\n  (9, 'Hardware'),\n  (10, 'Hardware'),\n  (11, 'Software'),\n  (12, 'Hardware'),\n  (13, 'Hardware'),\n  (14, 'Software'),\n  (15, 'Hardware'),\n  (16, 'Hardware'),\n  (17, 'Software'),\n  (18, 'Hardware');\n\nINSERT INTO \"Sales\" (\"product_id\", \"quantity\", \"unit_price\", \"unit_cost\") VALUES (1, 2, 50, 30),\n  (2, 1, 100, 20),\n  (3, 1, 40, 25),\n  (1, 2.4, 60, 36),\n  (2, 1.25, 125, 25),\n  (3, 1.05, 42, 26.25),\n  (1, 2.2, 55, 33),\n  (2, 1.15, 115, 23),\n  (3, 1.2, 48, 30),\n  (1, 2.5, 62.5, 37.5),\n  (2, 1.05, 105, 21),\n  (3, 1.1, 44, 27.5),\n  (1, 2.3, 57.5, 34.5),\n  (2, 1.2, 120, 24),\n  (3, 1.25, 50, 31.25),\n  (1, 2.1, 52.5, 31.5),\n  (2, 1.1, 110, 22),\n  (3, 1.15, 46, 28.75);",
      "hidden": true
    }
  ],
  "da-sql-14": [
    {
      "insertSql": "INSERT INTO \"Orders\" (\"customer_id\", \"order_date\") VALUES (1, '2025-01-02'),\n  (1, '2025-02-04'),\n  (1, '2025-02-10'),\n  (2, '2025-01-20'),\n  (3, '2025-02-01'),\n  (3, '2025-03-12'),\n  (1, '2025-01-02'),\n  (1, '2025-02-04'),\n  (1, '2025-02-10'),\n  (2, '2025-01-20'),\n  (3, '2025-02-01'),\n  (3, '2025-03-12');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Orders\" (\"customer_id\", \"order_date\") VALUES (1, '2025-01-02'),\n  (1, '2025-02-04'),\n  (1, '2025-02-10'),\n  (2, '2025-01-20'),\n  (3, '2025-02-01');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Orders\" (\"customer_id\", \"order_date\") VALUES (1, '2025-01-02'),\n  (1, '2025-02-04'),\n  (1, '2025-02-10'),\n  (2, '2025-01-20'),\n  (3, '2025-02-01'),\n  (3, '2025-03-12'),\n  (1, '2025-01-02'),\n  (1, '2025-02-04'),\n  (1, '2025-02-10'),\n  (2, '2025-01-20'),\n  (3, '2025-02-01'),\n  (3, '2025-03-12'),\n  (1, '2025-01-02'),\n  (1, '2025-02-04'),\n  (1, '2025-02-10'),\n  (2, '2025-01-20'),\n  (3, '2025-02-01'),\n  (3, '2025-03-12');",
      "hidden": true
    }
  ],
  "da-sql-15": [
    {
      "insertSql": "INSERT INTO \"Events\" (\"user_id\", \"event_time\") VALUES (1, '2025-01-01 09:00:00'),\n  (1, '2025-01-01 09:20:00'),\n  (1, '2025-01-01 10:00:00'),\n  (1, '2025-01-01 10:25:00'),\n  (2, '2025-01-01 11:00:00'),\n  (1, '2025-01-01 09:00:00'),\n  (1, '2025-01-01 09:20:00'),\n  (1, '2025-01-01 10:00:00'),\n  (1, '2025-01-01 10:25:00'),\n  (2, '2025-01-01 11:00:00'),\n  (1, '2025-01-01 09:00:00'),\n  (1, '2025-01-01 09:20:00');",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Events\" (\"user_id\", \"event_time\") VALUES (1, '2025-01-01 09:00:00'),\n  (1, '2025-01-01 09:20:00'),\n  (1, '2025-01-01 10:00:00'),\n  (1, '2025-01-01 10:25:00'),\n  (2, '2025-01-01 11:00:00');",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Events\" (\"user_id\", \"event_time\") VALUES (1, '2025-01-01 09:00:00'),\n  (1, '2025-01-01 09:20:00'),\n  (1, '2025-01-01 10:00:00'),\n  (1, '2025-01-01 10:25:00'),\n  (2, '2025-01-01 11:00:00'),\n  (1, '2025-01-01 09:00:00'),\n  (1, '2025-01-01 09:20:00'),\n  (1, '2025-01-01 10:00:00'),\n  (1, '2025-01-01 10:25:00'),\n  (2, '2025-01-01 11:00:00'),\n  (1, '2025-01-01 09:00:00'),\n  (1, '2025-01-01 09:20:00'),\n  (1, '2025-01-01 10:00:00'),\n  (1, '2025-01-01 10:25:00'),\n  (2, '2025-01-01 11:00:00'),\n  (1, '2025-01-01 09:00:00'),\n  (1, '2025-01-01 09:20:00'),\n  (1, '2025-01-01 10:00:00');",
      "hidden": true
    }
  ],
  "da-sql-16": [
    {
      "insertSql": "INSERT INTO \"Sales\" (\"sale_date\", \"revenue\") VALUES ('2025-01-01', 100),\n  ('2025-01-02', 110),\n  ('2025-01-04', 130),\n  ('2025-01-05', 110),\n  ('2025-01-06', 140),\n  ('2025-01-07', 150),\n  ('2025-01-09', 80),\n  ('2025-01-01', 115),\n  ('2025-01-02', 132),\n  ('2025-01-04', 162.5),\n  ('2025-01-05', 115.5),\n  ('2025-01-06', 154);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Sales\" (\"sale_date\", \"revenue\") VALUES ('2025-01-01', 100),\n  ('2025-01-02', 110),\n  ('2025-01-04', 130),\n  ('2025-01-05', 110),\n  ('2025-01-06', 140);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Sales\" (\"sale_date\", \"revenue\") VALUES ('2025-01-01', 100),\n  ('2025-01-02', 110),\n  ('2025-01-04', 130),\n  ('2025-01-05', 110),\n  ('2025-01-06', 140),\n  ('2025-01-07', 150),\n  ('2025-01-09', 80),\n  ('2025-01-01', 115),\n  ('2025-01-02', 132),\n  ('2025-01-04', 162.5),\n  ('2025-01-05', 115.5),\n  ('2025-01-06', 154),\n  ('2025-01-07', 172.5),\n  ('2025-01-09', 96),\n  ('2025-01-01', 125),\n  ('2025-01-02', 115.5),\n  ('2025-01-04', 143),\n  ('2025-01-05', 126.5);",
      "hidden": true
    }
  ],
  "sql-practice-001": [
    {
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL),\n  (2, 'Aisha', 45000, 101, '2021-08-15', 1),\n  (3, 'Amara', 60000, 101, '2024-03-02', 1),\n  (4, 'Ben', 40000, 102, '2019-04-12', NULL),\n  (5, 'Beatrice', 90000, 102, '2022-06-20', 4),\n  (6, 'Carlos', 55000, 102, '2023-02-05', 5),\n  (7, 'Diana', 50000, 103, '2020-11-29', NULL),\n  (8, 'Ethan', 30000, 103, '2024-05-15', 7),\n  (9, 'Farah', NULL, 103, '2025-01-02', 7),\n  (10, 'Grace', -100, 104, '2017-04-20', NULL),\n  (11, 'Hannah', 50000, 104, '2025-07-01', 10),\n  (12, 'Mira', 45000, 999, '2025-09-10', 11),\n  (13, 'Alex', 38000, 101, '2024-07-12', 1),\n  (14, 'Jaya', 52000, 101, '2026-10-26', 1);\n\nINSERT INTO \"Departments\" (\"department_id\", \"department_name\") VALUES (101, 'Engineering'),\n  (102, 'Sales'),\n  (103, 'Analytics'),\n  (104, 'Legal'),\n  (105, 'Research'),\n  (106, 'Engineering 6'),\n  (107, 'Sales 7'),\n  (108, 'Analytics 8'),\n  (109, 'Legal 9'),\n  (110, 'Research 10'),\n  (111, 'Engineering 11'),\n  (112, 'Sales 12');\n\nINSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-07'),\n  (2, 'Ben', 'Mumbai', '2026-10-17'),\n  (3, 'Asha', 'Pune', '2026-11-06'),\n  (4, 'Dev', 'Delhi', '2026-11-16'),\n  (5, 'Esha', 'Mumbai', '2026-12-01'),\n  (6, 'Farah', 'Chennai', '2026-12-16'),\n  (7, 'Gita', 'Pune', '2026-12-11'),\n  (8, 'Hari', 'Pune', '2026-12-06'),\n  (9, 'Ira', 'Pune', '2026-11-26'),\n  (10, 'Asha 10', 'Pune', '2026-10-07'),\n  (11, 'Ben 11', 'Mumbai', '2026-10-17'),\n  (12, 'Asha 12', 'Pune', '2026-11-06');\n\nINSERT INTO \"CustomerArchive\" (\"customer_id\", \"customer_name\", \"city\") VALUES (101, 'Ravi', 'Pune'),\n  (102, 'Mira', 'Jaipur'),\n  (103, 'Ben', 'Mumbai'),\n  (101, 'Ravi 4', 'Pune'),\n  (102, 'Mira 5', 'Jaipur'),\n  (103, 'Ben 6', 'Mumbai'),\n  (101, 'Ravi 7', 'Pune'),\n  (102, 'Mira 8', 'Jaipur'),\n  (103, 'Ben 9', 'Mumbai'),\n  (101, 'Ravi 10', 'Pune'),\n  (102, 'Mira 11', 'Jaipur'),\n  (103, 'Ben 12', 'Mumbai');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed'),\n  (202, 1, '2026-11-09', 150, 'completed'),\n  (203, 1, '2026-12-05', 200, 'completed'),\n  (204, 1, '2026-12-24', 40, 'pending'),\n  (205, 2, '2026-10-03', 300, 'completed'),\n  (206, 2, '2026-11-04', 200, 'completed'),\n  (207, 3, '2026-11-21', 80, 'completed'),\n  (208, 4, '2026-09-17', 500, 'cancelled'),\n  (209, 4, '2026-12-18', 150, 'completed'),\n  (210, 5, '2026-12-06', 0, 'completed'),\n  (211, 6, '2026-12-21', 75, 'complete'),\n  (212, 2, '2026-12-03', 100, 'completed'),\n  (213, 9, '2026-12-25', NULL, 'pending');\n\nINSERT INTO \"Categories\" (\"category_id\", \"category_name\") VALUES (1, 'Electronics'),\n  (2, 'Clothing'),\n  (3, 'Home'),\n  (4, 'Kitchen'),\n  (5, 'Books'),\n  (6, 'Sports'),\n  (7, 'Garden'),\n  (8, 'Office'),\n  (9, 'Beauty'),\n  (10, 'Travel'),\n  (11, 'Pets'),\n  (12, 'Crafts');\n\nINSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200),\n  (2, 'Phone', 1, 800),\n  (3, 'Shirt', 2, 30),\n  (4, 'Jacket', 2, 100),\n  (5, 'Mug', 3, 20),\n  (6, 'Headphones', 1, 120),\n  (7, 'Old Stock', 3, 0),\n  (8, 'Invalid Item', 3, -5),\n  (9, 'Kitchen item 9', 4, 1440),\n  (10, 'Kitchen item 10', 4, 1000),\n  (11, 'Kitchen item 11', 4, 31.5),\n  (12, 'Kitchen item 12', 4, 110);\n\nINSERT INTO \"OrderItems\" (\"item_id\", \"order_id\", \"product_id\", \"quantity\", \"unit_price\") VALUES (1, 201, 1, 1, 1200),\n  (2, 201, 3, 2, 30),\n  (3, 202, 2, 1, 800),\n  (4, 203, 4, 1, 100),\n  (5, 205, 1, 1, 1200),\n  (6, 205, 5, 3, 20),\n  (7, 207, 3, 4, 30),\n  (8, 209, 6, 1, 120),\n  (9, 210, 5, 2, 20),\n  (10, 201, 5, 1, 20),\n  (11, 203, 6, 1, 120),\n  (12, 201, 1, 10, 1200),\n  (13, 202, 2, 14, 800),\n  (14, 203, 6, 84, 120),\n  (15, 203, 2, 1, 800);\n\nINSERT INTO \"EmployeeSnapshots\" (\"employee_id\", \"snapshot_year\", \"department_id\") VALUES (1, 2024, 101),\n  (2, 2024, 101),\n  (3, 2024, 102),\n  (1, 2025, 101),\n  (2, 2025, 102),\n  (3, 2025, 102),\n  (1, 2024, 101),\n  (2, 2024, 101),\n  (3, 2024, 102),\n  (1, 2025, 101),\n  (2, 2025, 102),\n  (3, 2025, 102);\n\nINSERT INTO \"SalaryHistory\" (\"employee_id\", \"effective_date\", \"salary\") VALUES (1, '2023-01-01', 65000),\n  (1, '2024-01-01', 72000),\n  (2, '2023-01-01', 42000),\n  (2, '2024-01-01', 45000),\n  (3, '2024-03-02', 60000),\n  (4, '2022-01-01', 40000),\n  (1, '2023-01-01', 71500),\n  (1, '2024-01-01', 82800),\n  (2, '2023-01-01', 50400),\n  (2, '2024-01-01', 56250),\n  (3, '2024-03-02', 63000),\n  (4, '2022-01-01', 44000);\n\nINSERT INTO \"CustomerRecords\" (\"record_id\", \"customer_id\", \"customer_name\", \"city\", \"updated_at\") VALUES (1, 1, ' Asha ', 'Pune', '2024-01-01'),\n  (2, 1, 'Asha', 'Pune', '2025-01-01'),\n  (3, 2, 'Ben', 'Mumbai', '2024-02-01'),\n  (4, 2, 'Ben ', 'Mumbai', '2025-02-01'),\n  (5, 3, 'Dev', 'Delhi', '2024-03-01'),\n  (6, 1, ' Asha  6', 'Pune', '2024-01-01'),\n  (7, 1, 'Asha 7', 'Pune', '2025-01-01'),\n  (8, 2, 'Ben 8', 'Mumbai', '2024-02-01'),\n  (9, 2, 'Ben  9', 'Mumbai', '2025-02-01'),\n  (10, 3, 'Dev 10', 'Delhi', '2024-03-01'),\n  (11, 1, ' Asha  11', 'Pune', '2024-01-01'),\n  (12, 1, 'Asha 12', 'Pune', '2025-01-01');\n\nINSERT INTO \"Transactions\" (\"transaction_id\", \"customer_id\", \"reference\", \"amount\", \"transaction_date\") VALUES (1, 1, 'TX-A', 120, '2025-01-01'),\n  (2, 1, 'TX-A', 120, '2025-01-01'),\n  (3, 2, 'TX-B', 250, '2025-01-02'),\n  (4, 3, 'TX-C', 100000, '2025-01-03'),\n  (5, 4, 'TX-D', 80, '2025-01-04'),\n  (6, 1, 'TX-A', 126, '2025-01-01'),\n  (7, 1, 'TX-A', 132, '2025-01-01'),\n  (8, 2, 'TX-B', 287.5, '2025-01-02'),\n  (9, 3, 'TX-C', 120000, '2025-01-03'),\n  (10, 4, 'TX-D', 100, '2025-01-04'),\n  (11, 1, 'TX-A', 126, '2025-01-01'),\n  (12, 1, 'TX-A', 132, '2025-01-01');\n\nINSERT INTO \"SalesNorth\" (\"order_id\", \"amount\") VALUES (900, 100),\n  (901, 200),\n  (900, 115),\n  (901, 240),\n  (900, 125),\n  (901, 210),\n  (900, 110),\n  (901, 230),\n  (900, 120),\n  (901, 250),\n  (900, 105),\n  (901, 220);\n\nINSERT INTO \"SalesSouth\" (\"order_id\", \"amount\") VALUES (900, 100),\n  (902, 300),\n  (900, 115),\n  (902, 360),\n  (900, 125),\n  (902, 315),\n  (900, 110),\n  (902, 345),\n  (900, 120),\n  (902, 375),\n  (900, 105),\n  (902, 330);\n\nINSERT INTO \"Students\" (\"student_id\", \"student_name\", \"marks\") VALUES (1, 'Neha', 82),\n  (2, 'Omar', 39),\n  (3, 'Pia', 67),\n  (4, 'Ravi', 40),\n  (5, 'Neha 5', 102.5),\n  (6, 'Omar 6', 40.95),\n  (7, 'Pia 7', 73.7),\n  (8, 'Ravi 8', 46),\n  (9, 'Neha 9', 98.4),\n  (10, 'Omar 10', 48.75),\n  (11, 'Pia 11', 70.35),\n  (12, 'Ravi 12', 44);",
      "hidden": false
    },
    {
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL),\n  (2, 'Aisha', 45000, 101, '2021-08-15', 1),\n  (3, 'Amara', 60000, 101, '2024-03-02', 1),\n  (4, 'Ben', 40000, 102, '2019-04-12', NULL),\n  (5, 'Beatrice', 90000, 102, '2022-06-20', 4);\n\nINSERT INTO \"Departments\" (\"department_id\", \"department_name\") VALUES (101, 'Engineering'),\n  (102, 'Sales'),\n  (103, 'Analytics'),\n  (104, 'Legal'),\n  (105, 'Research');\n\nINSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-07'),\n  (2, 'Ben', 'Mumbai', '2026-10-17'),\n  (3, 'Asha', 'Pune', '2026-11-06'),\n  (4, 'Dev', 'Delhi', '2026-11-16'),\n  (5, 'Esha', 'Mumbai', '2026-12-01');\n\nINSERT INTO \"CustomerArchive\" (\"customer_id\", \"customer_name\", \"city\") VALUES (101, 'Ravi', 'Pune'),\n  (102, 'Mira', 'Jaipur'),\n  (103, 'Ben', 'Mumbai'),\n  (101, 'Ravi 4', 'Pune'),\n  (102, 'Mira 5', 'Jaipur');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed'),\n  (202, 1, '2026-11-09', 150, 'completed'),\n  (203, 1, '2026-12-05', 200, 'completed'),\n  (204, 1, '2026-12-24', 40, 'pending'),\n  (205, 2, '2026-10-03', 300, 'completed');\n\nINSERT INTO \"Categories\" (\"category_id\", \"category_name\") VALUES (1, 'Electronics'),\n  (2, 'Clothing'),\n  (3, 'Home'),\n  (4, 'Kitchen'),\n  (5, 'Books');\n\nINSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200),\n  (2, 'Phone', 1, 800),\n  (3, 'Shirt', 2, 30),\n  (4, 'Jacket', 2, 100),\n  (5, 'Mug', 3, 20);\n\nINSERT INTO \"OrderItems\" (\"item_id\", \"order_id\", \"product_id\", \"quantity\", \"unit_price\") VALUES (1, 201, 1, 1, 1200),\n  (2, 201, 3, 2, 30),\n  (3, 202, 2, 1, 800),\n  (4, 203, 4, 1, 100),\n  (5, 205, 1, 1, 1200);\n\nINSERT INTO \"EmployeeSnapshots\" (\"employee_id\", \"snapshot_year\", \"department_id\") VALUES (1, 2024, 101),\n  (2, 2024, 101),\n  (3, 2024, 102),\n  (1, 2025, 101),\n  (2, 2025, 102);\n\nINSERT INTO \"SalaryHistory\" (\"employee_id\", \"effective_date\", \"salary\") VALUES (1, '2023-01-01', 65000),\n  (1, '2024-01-01', 72000),\n  (2, '2023-01-01', 42000),\n  (2, '2024-01-01', 45000),\n  (3, '2024-03-02', 60000);\n\nINSERT INTO \"CustomerRecords\" (\"record_id\", \"customer_id\", \"customer_name\", \"city\", \"updated_at\") VALUES (1, 1, ' Asha ', 'Pune', '2024-01-01'),\n  (2, 1, 'Asha', 'Pune', '2025-01-01'),\n  (3, 2, 'Ben', 'Mumbai', '2024-02-01'),\n  (4, 2, 'Ben ', 'Mumbai', '2025-02-01'),\n  (5, 3, 'Dev', 'Delhi', '2024-03-01');\n\nINSERT INTO \"Transactions\" (\"transaction_id\", \"customer_id\", \"reference\", \"amount\", \"transaction_date\") VALUES (1, 1, 'TX-A', 120, '2025-01-01'),\n  (2, 1, 'TX-A', 120, '2025-01-01'),\n  (3, 2, 'TX-B', 250, '2025-01-02'),\n  (4, 3, 'TX-C', 100000, '2025-01-03'),\n  (5, 4, 'TX-D', 80, '2025-01-04');\n\nINSERT INTO \"SalesNorth\" (\"order_id\", \"amount\") VALUES (900, 100),\n  (901, 200),\n  (900, 115),\n  (901, 240),\n  (900, 125);\n\nINSERT INTO \"SalesSouth\" (\"order_id\", \"amount\") VALUES (900, 100),\n  (902, 300),\n  (900, 115),\n  (902, 360),\n  (900, 125);\n\nINSERT INTO \"Students\" (\"student_id\", \"student_name\", \"marks\") VALUES (1, 'Neha', 82),\n  (2, 'Omar', 39),\n  (3, 'Pia', 67),\n  (4, 'Ravi', 40),\n  (5, 'Neha 5', 102.5);",
      "hidden": true
    },
    {
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL),\n  (2, 'Aisha', 45000, 101, '2021-08-15', 1),\n  (3, 'Amara', 60000, 101, '2024-03-02', 1),\n  (4, 'Ben', 40000, 102, '2019-04-12', NULL),\n  (5, 'Beatrice', 90000, 102, '2022-06-20', 4),\n  (6, 'Carlos', 55000, 102, '2023-02-05', 5),\n  (7, 'Diana', 50000, 103, '2020-11-29', NULL),\n  (8, 'Ethan', 30000, 103, '2024-05-15', 7),\n  (9, 'Farah', NULL, 103, '2025-01-02', 7),\n  (10, 'Grace', -100, 104, '2017-04-20', NULL),\n  (11, 'Hannah', 50000, 104, '2025-07-01', 10),\n  (12, 'Mira', 45000, 999, '2025-09-10', 11),\n  (13, 'Alex', 38000, 101, '2024-07-12', 1),\n  (14, 'Jaya', 52000, 101, '2026-10-26', 1),\n  (15, 'Aarav 15', 90000, 101, '2018-01-10', NULL),\n  (16, 'Aisha 16', 47250, 101, '2021-08-15', 1),\n  (17, 'Amara 17', 66000, 101, '2024-03-02', 1),\n  (18, 'Ben 18', 46000, 102, '2019-04-12', NULL);\n\nINSERT INTO \"Departments\" (\"department_id\", \"department_name\") VALUES (101, 'Engineering'),\n  (102, 'Sales'),\n  (103, 'Analytics'),\n  (104, 'Legal'),\n  (105, 'Research'),\n  (106, 'Engineering 6'),\n  (107, 'Sales 7'),\n  (108, 'Analytics 8'),\n  (109, 'Legal 9'),\n  (110, 'Research 10'),\n  (111, 'Engineering 11'),\n  (112, 'Sales 12'),\n  (113, 'Analytics 13'),\n  (114, 'Legal 14'),\n  (115, 'Research 15'),\n  (116, 'Engineering 16'),\n  (117, 'Sales 17'),\n  (118, 'Analytics 18');\n\nINSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-07'),\n  (2, 'Ben', 'Mumbai', '2026-10-17'),\n  (3, 'Asha', 'Pune', '2026-11-06'),\n  (4, 'Dev', 'Delhi', '2026-11-16'),\n  (5, 'Esha', 'Mumbai', '2026-12-01'),\n  (6, 'Farah', 'Chennai', '2026-12-16'),\n  (7, 'Gita', 'Pune', '2026-12-11'),\n  (8, 'Hari', 'Pune', '2026-12-06'),\n  (9, 'Ira', 'Pune', '2026-11-26'),\n  (10, 'Asha 10', 'Pune', '2026-10-07'),\n  (11, 'Ben 11', 'Mumbai', '2026-10-17'),\n  (12, 'Asha 12', 'Pune', '2026-11-06'),\n  (13, 'Dev 13', 'Delhi', '2026-11-16'),\n  (14, 'Esha 14', 'Mumbai', '2026-12-01'),\n  (15, 'Farah 15', 'Chennai', '2026-12-16'),\n  (16, 'Gita 16', 'Pune', '2026-12-11'),\n  (17, 'Hari 17', 'Pune', '2026-12-06'),\n  (18, 'Ira 18', 'Pune', '2026-11-26');\n\nINSERT INTO \"CustomerArchive\" (\"customer_id\", \"customer_name\", \"city\") VALUES (101, 'Ravi', 'Pune'),\n  (102, 'Mira', 'Jaipur'),\n  (103, 'Ben', 'Mumbai'),\n  (101, 'Ravi 4', 'Pune'),\n  (102, 'Mira 5', 'Jaipur'),\n  (103, 'Ben 6', 'Mumbai'),\n  (101, 'Ravi 7', 'Pune'),\n  (102, 'Mira 8', 'Jaipur'),\n  (103, 'Ben 9', 'Mumbai'),\n  (101, 'Ravi 10', 'Pune'),\n  (102, 'Mira 11', 'Jaipur'),\n  (103, 'Ben 12', 'Mumbai'),\n  (101, 'Ravi 13', 'Pune'),\n  (102, 'Mira 14', 'Jaipur'),\n  (103, 'Ben 15', 'Mumbai'),\n  (101, 'Ravi 16', 'Pune'),\n  (102, 'Mira 17', 'Jaipur'),\n  (103, 'Ben 18', 'Mumbai');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed'),\n  (202, 1, '2026-11-09', 150, 'completed'),\n  (203, 1, '2026-12-05', 200, 'completed'),\n  (204, 1, '2026-12-24', 40, 'pending'),\n  (205, 2, '2026-10-03', 300, 'completed'),\n  (206, 2, '2026-11-04', 200, 'completed'),\n  (207, 3, '2026-11-21', 80, 'completed'),\n  (208, 4, '2026-09-17', 500, 'cancelled'),\n  (209, 4, '2026-12-18', 150, 'completed'),\n  (210, 5, '2026-12-06', 0, 'completed'),\n  (211, 6, '2026-12-21', 75, 'complete'),\n  (212, 2, '2026-12-03', 100, 'completed'),\n  (213, 9, '2026-12-25', NULL, 'pending'),\n  (214, 1, '2026-10-04', 120, 'completed'),\n  (215, 1, '2026-11-09', 187.5, 'completed'),\n  (216, 1, '2026-12-05', 210, 'completed'),\n  (217, 1, '2026-12-24', 44, 'pending'),\n  (218, 2, '2026-10-03', 345, 'completed');\n\nINSERT INTO \"Categories\" (\"category_id\", \"category_name\") VALUES (1, 'Electronics'),\n  (2, 'Clothing'),\n  (3, 'Home'),\n  (4, 'Kitchen'),\n  (5, 'Books'),\n  (6, 'Sports'),\n  (7, 'Garden'),\n  (8, 'Office'),\n  (9, 'Beauty'),\n  (10, 'Travel'),\n  (11, 'Pets'),\n  (12, 'Crafts'),\n  (13, 'Kitchen'),\n  (14, 'Books'),\n  (15, 'Sports'),\n  (16, 'Garden'),\n  (17, 'Office'),\n  (18, 'Beauty');\n\nINSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200),\n  (2, 'Phone', 1, 800),\n  (3, 'Shirt', 2, 30),\n  (4, 'Jacket', 2, 100),\n  (5, 'Mug', 3, 20),\n  (6, 'Headphones', 1, 120),\n  (7, 'Old Stock', 3, 0),\n  (8, 'Invalid Item', 3, -5),\n  (9, 'Kitchen item 9', 4, 1440),\n  (10, 'Kitchen item 10', 4, 1000),\n  (11, 'Kitchen item 11', 4, 31.5),\n  (12, 'Kitchen item 12', 4, 110),\n  (13, 'Kitchen item 13', 4, 23),\n  (14, 'Kitchen item 14', 4, 144),\n  (15, 'Kitchen item 15', 4, 0),\n  (16, 'Kitchen item 16', 4, -5.25),\n  (17, 'Kitchen item 17', 4, 1320),\n  (18, 'Kitchen item 18', 4, 920);\n\nINSERT INTO \"OrderItems\" (\"item_id\", \"order_id\", \"product_id\", \"quantity\", \"unit_price\") VALUES (1, 201, 1, 1, 1200),\n  (2, 201, 3, 2, 30),\n  (3, 202, 2, 1, 800),\n  (4, 203, 4, 1, 100),\n  (5, 205, 1, 1, 1200),\n  (6, 205, 5, 3, 20),\n  (7, 207, 3, 4, 30),\n  (8, 209, 6, 1, 120),\n  (9, 210, 5, 2, 20),\n  (10, 201, 5, 1, 20),\n  (11, 203, 6, 1, 120),\n  (12, 201, 1, 10, 1200),\n  (13, 202, 2, 14, 800),\n  (14, 203, 6, 84, 120),\n  (15, 203, 2, 1, 800),\n  (16, 201, 1, 1.05, 1260),\n  (17, 201, 3, 2.2, 33),\n  (18, 202, 2, 1.15, 920);\n\nINSERT INTO \"EmployeeSnapshots\" (\"employee_id\", \"snapshot_year\", \"department_id\") VALUES (1, 2024, 101),\n  (2, 2024, 101),\n  (3, 2024, 102),\n  (1, 2025, 101),\n  (2, 2025, 102),\n  (3, 2025, 102),\n  (1, 2024, 101),\n  (2, 2024, 101),\n  (3, 2024, 102),\n  (1, 2025, 101),\n  (2, 2025, 102),\n  (3, 2025, 102),\n  (1, 2024, 101),\n  (2, 2024, 101),\n  (3, 2024, 102),\n  (1, 2025, 101),\n  (2, 2025, 102),\n  (3, 2025, 102);\n\nINSERT INTO \"SalaryHistory\" (\"employee_id\", \"effective_date\", \"salary\") VALUES (1, '2023-01-01', 65000),\n  (1, '2024-01-01', 72000),\n  (2, '2023-01-01', 42000),\n  (2, '2024-01-01', 45000),\n  (3, '2024-03-02', 60000),\n  (4, '2022-01-01', 40000),\n  (1, '2023-01-01', 71500),\n  (1, '2024-01-01', 82800),\n  (2, '2023-01-01', 50400),\n  (2, '2024-01-01', 56250),\n  (3, '2024-03-02', 63000),\n  (4, '2022-01-01', 44000),\n  (1, '2023-01-01', 74750),\n  (1, '2024-01-01', 86400),\n  (2, '2023-01-01', 52500),\n  (2, '2024-01-01', 47250),\n  (3, '2024-03-02', 66000),\n  (4, '2022-01-01', 46000);\n\nINSERT INTO \"CustomerRecords\" (\"record_id\", \"customer_id\", \"customer_name\", \"city\", \"updated_at\") VALUES (1, 1, ' Asha ', 'Pune', '2024-01-01'),\n  (2, 1, 'Asha', 'Pune', '2025-01-01'),\n  (3, 2, 'Ben', 'Mumbai', '2024-02-01'),\n  (4, 2, 'Ben ', 'Mumbai', '2025-02-01'),\n  (5, 3, 'Dev', 'Delhi', '2024-03-01'),\n  (6, 1, ' Asha  6', 'Pune', '2024-01-01'),\n  (7, 1, 'Asha 7', 'Pune', '2025-01-01'),\n  (8, 2, 'Ben 8', 'Mumbai', '2024-02-01'),\n  (9, 2, 'Ben  9', 'Mumbai', '2025-02-01'),\n  (10, 3, 'Dev 10', 'Delhi', '2024-03-01'),\n  (11, 1, ' Asha  11', 'Pune', '2024-01-01'),\n  (12, 1, 'Asha 12', 'Pune', '2025-01-01'),\n  (13, 2, 'Ben 13', 'Mumbai', '2024-02-01'),\n  (14, 2, 'Ben  14', 'Mumbai', '2025-02-01'),\n  (15, 3, 'Dev 15', 'Delhi', '2024-03-01'),\n  (16, 1, ' Asha  16', 'Pune', '2024-01-01'),\n  (17, 1, 'Asha 17', 'Pune', '2025-01-01'),\n  (18, 2, 'Ben 18', 'Mumbai', '2024-02-01');\n\nINSERT INTO \"Transactions\" (\"transaction_id\", \"customer_id\", \"reference\", \"amount\", \"transaction_date\") VALUES (1, 1, 'TX-A', 120, '2025-01-01'),\n  (2, 1, 'TX-A', 120, '2025-01-01'),\n  (3, 2, 'TX-B', 250, '2025-01-02'),\n  (4, 3, 'TX-C', 100000, '2025-01-03'),\n  (5, 4, 'TX-D', 80, '2025-01-04'),\n  (6, 1, 'TX-A', 126, '2025-01-01'),\n  (7, 1, 'TX-A', 132, '2025-01-01'),\n  (8, 2, 'TX-B', 287.5, '2025-01-02'),\n  (9, 3, 'TX-C', 120000, '2025-01-03'),\n  (10, 4, 'TX-D', 100, '2025-01-04'),\n  (11, 1, 'TX-A', 126, '2025-01-01'),\n  (12, 1, 'TX-A', 132, '2025-01-01'),\n  (13, 2, 'TX-B', 287.5, '2025-01-02'),\n  (14, 3, 'TX-C', 120000, '2025-01-03'),\n  (15, 4, 'TX-D', 100, '2025-01-04'),\n  (16, 1, 'TX-A', 126, '2025-01-01'),\n  (17, 1, 'TX-A', 132, '2025-01-01'),\n  (18, 2, 'TX-B', 287.5, '2025-01-02');\n\nINSERT INTO \"SalesNorth\" (\"order_id\", \"amount\") VALUES (900, 100),\n  (901, 200),\n  (900, 115),\n  (901, 240),\n  (900, 125),\n  (901, 210),\n  (900, 110),\n  (901, 230),\n  (900, 120),\n  (901, 250),\n  (900, 105),\n  (901, 220),\n  (900, 115),\n  (901, 240),\n  (900, 125),\n  (901, 210),\n  (900, 110),\n  (901, 230);\n\nINSERT INTO \"SalesSouth\" (\"order_id\", \"amount\") VALUES (900, 100),\n  (902, 300),\n  (900, 115),\n  (902, 360),\n  (900, 125),\n  (902, 315),\n  (900, 110),\n  (902, 345),\n  (900, 120),\n  (902, 375),\n  (900, 105),\n  (902, 330),\n  (900, 115),\n  (902, 360),\n  (900, 125),\n  (902, 315),\n  (900, 110),\n  (902, 345);\n\nINSERT INTO \"Students\" (\"student_id\", \"student_name\", \"marks\") VALUES (1, 'Neha', 82),\n  (2, 'Omar', 39),\n  (3, 'Pia', 67),\n  (4, 'Ravi', 40),\n  (5, 'Neha 5', 102.5),\n  (6, 'Omar 6', 40.95),\n  (7, 'Pia 7', 73.7),\n  (8, 'Ravi 8', 46),\n  (9, 'Neha 9', 98.4),\n  (10, 'Omar 10', 48.75),\n  (11, 'Pia 11', 70.35),\n  (12, 'Ravi 12', 44),\n  (13, 'Neha 13', 94.3),\n  (14, 'Omar 14', 46.8),\n  (15, 'Pia 15', 83.75),\n  (16, 'Ravi 16', 42),\n  (17, 'Neha 17', 90.2),\n  (18, 'Omar 18', 44.85);",
      "hidden": true
    }
  ]
};
const fixtureIds = {
  "sql-01": "sql-01",
  "sql-02": "sql-02",
  "sql-03": "sql-03",
  "sql-04": "sql-04",
  "sql-05": "sql-05",
  "sql-06": "sql-06",
  "sql-07": "sql-07",
  "sql-08": "sql-08",
  "sql-09": "sql-09",
  "sql-10": "sql-10",
  "sql-11": "sql-11",
  "sql-12": "sql-12",
  "sql-13": "sql-13",
  "sql-14": "sql-14",
  "sql-15": "sql-15",
  "sql-16": "sql-16",
  "sql-17": "sql-17",
  "sql-18": "sql-18",
  "sql-19": "sql-19",
  "sql-20": "sql-20",
  "sql-21": "sql-21",
  "sql-22": "sql-22",
  "sql-23": "sql-23",
  "sql-24": "sql-24",
  "sql-25": "sql-25",
  "sql-26": "sql-26",
  "sql-27": "sql-27",
  "sql-28": "sql-28",
  "sql-29": "sql-29",
  "sql-30": "sql-30",
  "sql-31": "sql-31",
  "sql-32": "sql-32",
  "sql-33": "sql-33",
  "sql-34": "sql-34",
  "sql-35": "sql-35",
  "sql-36": "sql-36",
  "sql-37": "sql-37",
  "sql-38": "sql-38",
  "sql-39": "sql-39",
  "sql-40": "sql-40",
  "sql-41": "sql-41",
  "sql-42": "sql-42",
  "sql-43": "sql-43",
  "sql-44": "sql-44",
  "sql-45": "sql-45",
  "sql-46": "sql-46",
  "sql-47": "sql-47",
  "sql-48": "sql-48",
  "sql-49": "sql-49",
  "sql-50": "sql-50",
  "sql-51": "sql-51",
  "sql-52": "sql-52",
  "sql-53": "sql-53",
  "sql-54": "sql-54",
  "sql-55": "sql-55",
  "da-sql-01": "da-sql-01",
  "da-sql-02": "da-sql-02",
  "da-sql-03": "da-sql-03",
  "da-sql-04": "da-sql-04",
  "da-sql-05": "da-sql-05",
  "da-sql-06": "da-sql-06",
  "da-sql-07": "da-sql-07",
  "da-sql-08": "da-sql-08",
  "da-sql-09": "da-sql-09",
  "da-sql-10": "da-sql-10",
  "da-sql-11": "da-sql-11",
  "da-sql-12": "da-sql-12",
  "da-sql-13": "da-sql-13",
  "da-sql-14": "da-sql-14",
  "da-sql-15": "da-sql-15",
  "da-sql-16": "da-sql-16",
  "sql-practice-001": "sql-practice-001",
  "sql-practice-002": "sql-practice-001",
  "sql-practice-003": "sql-practice-001",
  "sql-practice-004": "sql-practice-001",
  "sql-practice-005": "sql-practice-001",
  "sql-practice-006": "sql-practice-001",
  "sql-practice-007": "sql-practice-001",
  "sql-practice-008": "sql-practice-001",
  "sql-practice-009": "sql-practice-001",
  "sql-practice-010": "sql-practice-001",
  "sql-practice-011": "sql-practice-001",
  "sql-practice-012": "sql-practice-001",
  "sql-practice-013": "sql-practice-001",
  "sql-practice-014": "sql-practice-001",
  "sql-practice-015": "sql-practice-001",
  "sql-practice-016": "sql-practice-001",
  "sql-practice-017": "sql-practice-001",
  "sql-practice-018": "sql-practice-001",
  "sql-practice-019": "sql-practice-001",
  "sql-practice-020": "sql-practice-001",
  "sql-practice-021": "sql-practice-001",
  "sql-practice-022": "sql-practice-001",
  "sql-practice-023": "sql-practice-001",
  "sql-practice-024": "sql-practice-001",
  "sql-practice-025": "sql-practice-001",
  "sql-practice-026": "sql-practice-001",
  "sql-practice-027": "sql-practice-001",
  "sql-practice-028": "sql-practice-001",
  "sql-practice-029": "sql-practice-001",
  "sql-practice-030": "sql-practice-001",
  "sql-practice-031": "sql-practice-001",
  "sql-practice-032": "sql-practice-001",
  "sql-practice-033": "sql-practice-001",
  "sql-practice-034": "sql-practice-001",
  "sql-practice-035": "sql-practice-001",
  "sql-practice-036": "sql-practice-001",
  "sql-practice-037": "sql-practice-001",
  "sql-practice-038": "sql-practice-001",
  "sql-practice-039": "sql-practice-001",
  "sql-practice-040": "sql-practice-001",
  "sql-practice-041": "sql-practice-001",
  "sql-practice-042": "sql-practice-001",
  "sql-practice-043": "sql-practice-001",
  "sql-practice-044": "sql-practice-001",
  "sql-practice-045": "sql-practice-001",
  "sql-practice-046": "sql-practice-001",
  "sql-practice-047": "sql-practice-001",
  "sql-practice-048": "sql-practice-001",
  "sql-practice-049": "sql-practice-001",
  "sql-practice-050": "sql-practice-001",
  "sql-practice-051": "sql-practice-001",
  "sql-practice-052": "sql-practice-001",
  "sql-practice-053": "sql-practice-001",
  "sql-practice-054": "sql-practice-001",
  "sql-practice-055": "sql-practice-001",
  "sql-practice-056": "sql-practice-001",
  "sql-practice-057": "sql-practice-001",
  "sql-practice-058": "sql-practice-001",
  "sql-practice-059": "sql-practice-001",
  "sql-practice-060": "sql-practice-001",
  "sql-practice-061": "sql-practice-001",
  "sql-practice-062": "sql-practice-001",
  "sql-practice-063": "sql-practice-001",
  "sql-practice-064": "sql-practice-001",
  "sql-practice-065": "sql-practice-001",
  "sql-practice-066": "sql-practice-001",
  "sql-practice-067": "sql-practice-001",
  "sql-practice-068": "sql-practice-001",
  "sql-practice-069": "sql-practice-001",
  "sql-practice-070": "sql-practice-001",
  "sql-practice-071": "sql-practice-001",
  "sql-practice-072": "sql-practice-001",
  "sql-practice-073": "sql-practice-001",
  "sql-practice-074": "sql-practice-001",
  "sql-practice-075": "sql-practice-001",
  "sql-practice-076": "sql-practice-001",
  "sql-practice-077": "sql-practice-001",
  "sql-practice-078": "sql-practice-001",
  "sql-practice-079": "sql-practice-001",
  "sql-practice-080": "sql-practice-001",
  "sql-practice-081": "sql-practice-001",
  "sql-practice-082": "sql-practice-001",
  "sql-practice-083": "sql-practice-001",
  "sql-practice-084": "sql-practice-001",
  "sql-practice-085": "sql-practice-001",
  "sql-practice-086": "sql-practice-001",
  "sql-practice-087": "sql-practice-001",
  "sql-practice-088": "sql-practice-001",
  "sql-practice-089": "sql-practice-001",
  "sql-practice-090": "sql-practice-001",
  "sql-practice-091": "sql-practice-001",
  "sql-practice-092": "sql-practice-001",
  "sql-practice-093": "sql-practice-001",
  "sql-practice-094": "sql-practice-001",
  "sql-practice-095": "sql-practice-001",
  "sql-practice-096": "sql-practice-001",
  "sql-practice-097": "sql-practice-001",
  "sql-practice-098": "sql-practice-001",
  "sql-practice-099": "sql-practice-001",
  "sql-practice-100": "sql-practice-001",
  "sql-practice-101": "sql-practice-001",
  "sql-practice-102": "sql-practice-001",
  "sql-practice-103": "sql-practice-001",
  "sql-practice-104": "sql-practice-001",
  "sql-practice-105": "sql-practice-001",
  "sql-practice-106": "sql-practice-001",
  "sql-practice-107": "sql-practice-001",
  "sql-practice-108": "sql-practice-001",
  "sql-practice-109": "sql-practice-001",
  "sql-practice-110": "sql-practice-001",
  "sql-practice-111": "sql-practice-001",
  "sql-practice-112": "sql-practice-001",
  "sql-practice-113": "sql-practice-001",
  "sql-practice-114": "sql-practice-001",
  "sql-practice-115": "sql-practice-001",
  "sql-practice-116": "sql-practice-001",
  "sql-practice-117": "sql-practice-001",
  "sql-practice-118": "sql-practice-001",
  "sql-practice-119": "sql-practice-001",
  "sql-practice-120": "sql-practice-001",
  "sql-practice-121": "sql-practice-001",
  "sql-practice-122": "sql-practice-001",
  "sql-practice-123": "sql-practice-001",
  "sql-practice-124": "sql-practice-001",
  "sql-practice-125": "sql-practice-001",
  "sql-practice-126": "sql-practice-001",
  "sql-practice-127": "sql-practice-001",
  "sql-practice-128": "sql-practice-001",
  "sql-practice-129": "sql-practice-001",
  "sql-practice-130": "sql-practice-001",
  "sql-practice-131": "sql-practice-001",
  "sql-practice-132": "sql-practice-001",
  "sql-practice-133": "sql-practice-001",
  "sql-practice-134": "sql-practice-001",
  "sql-practice-135": "sql-practice-001",
  "sql-practice-136": "sql-practice-001",
  "sql-practice-137": "sql-practice-001",
  "sql-practice-138": "sql-practice-001",
  "sql-practice-139": "sql-practice-001",
  "sql-practice-140": "sql-practice-001",
  "sql-practice-141": "sql-practice-001",
  "sql-practice-142": "sql-practice-001",
  "sql-practice-143": "sql-practice-001",
  "sql-practice-144": "sql-practice-001",
  "sql-practice-145": "sql-practice-001",
  "sql-practice-146": "sql-practice-001",
  "sql-practice-147": "sql-practice-001",
  "sql-practice-148": "sql-practice-001",
  "sql-practice-149": "sql-practice-001",
  "sql-practice-150": "sql-practice-001"
};
export const sqlTestCases = Object.fromEntries(Object.entries(fixtureIds).map(([id, fixture]) => [id, fixtures[fixture]]));
