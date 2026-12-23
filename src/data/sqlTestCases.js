export const sqlTestCases = {
  "sql-01": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"salary\") VALUES (1, 100);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-02": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Person\" (\"id\", \"email\") VALUES (1, 'a@b.com');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-03": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"salary\", \"managerId\") VALUES (1, 'Joe', 70000, 3);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-04": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"id\", \"name\") VALUES (1, 'Joe');\n\nINSERT INTO \"Orders\" (\"id\", \"customerId\") VALUES (1, 3);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-05": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"salary\", \"departmentId\") VALUES (1, 'Joe', 70000, 1);\n\nINSERT INTO \"Department\" (\"id\", \"name\") VALUES (1, 'IT');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-06": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Person\" (\"id\", \"email\") VALUES (1, 'john@example.com');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-07": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Weather\" (\"id\", \"recordDate\", \"temperature\") VALUES (1, '2015-01-01', 10);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-08": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"World\" (\"name\", \"continent\", \"area\", \"population\", \"gdp\") VALUES ('Afghanistan', 'Asia', 652230, 25500100, 20343000);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-09": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Courses\" (\"student\", \"class\") VALUES ('A', 'Math');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-10": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Cinema\" (\"id\", \"movie\", \"description\", \"rating\") VALUES (1, 'War', 'great 3D', 8.9);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-11": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Salary\" (\"id\", \"name\", \"sex\", \"salary\") VALUES (1, 'A', 'm', 2500);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-12": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Sales\" (\"sale_id\", \"product_id\", \"year\", \"quantity\", \"price\") VALUES (1, 100, 2008, 10, 5000);\n\nINSERT INTO \"Product\" (\"product_id\", \"product_name\") VALUES (100, 'Nokia');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-13": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Prices\" (\"product_id\", \"start_date\", \"end_date\", \"price\") VALUES (1, '2019-02-17', '2019-02-28', 5);\n\nINSERT INTO \"UnitsSold\" (\"product_id\", \"purchase_date\", \"units\") VALUES (1, '2019-02-25', 100);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-14": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Project\" (\"project_id\", \"employee_id\") VALUES (1, 1);\n\nINSERT INTO \"Employee\" (\"employee_id\", \"name\", \"experience_years\") VALUES (1, 'Khaled', 3);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-15": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Students\" (\"student_id\", \"student_name\") VALUES (1, 'Alice');\n\nINSERT INTO \"Subjects\" (\"subject_name\") VALUES ('Math');\n\nINSERT INTO \"Examinations\" (\"student_id\", \"subject_name\") VALUES (1, 'Math');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-16": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"department\", \"managerId\") VALUES (101, 'John', 'A', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-17": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Signups\" (\"user_id\", \"time_stamp\") VALUES (3, '2020-03-21 10:16:13');\n\nINSERT INTO \"Confirmations\" (\"user_id\", \"time_stamp\", \"action\") VALUES (3, '2021-01-06 03:30:46', 'timeout');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-18": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Triangle\" (\"x\", \"y\", \"z\") VALUES (13, 15, 30);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-19": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"MyNumbers\" (\"num\") VALUES (8);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-20": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Logs\" (\"id\", \"num\") VALUES (1, 1);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-21": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Scores\" (\"id\", \"score\") VALUES (1, 3.5);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-22": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Accounts\" (\"account_id\", \"income\") VALUES (3, 108939);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-23": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Activity\" (\"user_id\", \"session_id\", \"activity_date\", \"activity_type\") VALUES (1, 1, '2019-07-20', 'open_session');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-24": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"emp_id\", \"event_day\", \"in_time\", \"out_time\") VALUES (1, '2020-11-28', 4, 32);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-25": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"low_fats\", \"recyclable\") VALUES (0, 'Y', 'N');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-26": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_number\", \"customer_number\") VALUES (1, 1);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-27": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Activity\" (\"player_id\", \"device_id\", \"event_date\", \"games_played\") VALUES (1, 2, '2016-03-01', 5);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-28": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Activity\" (\"player_id\", \"device_id\", \"event_date\", \"games_played\") VALUES (1, 2, '2016-03-01', 5);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-29": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"SalesPerson\" (\"sales_id\", \"name\", \"salary\") VALUES (1, 'John', 100000);\n\nINSERT INTO \"Orders\" (\"order_id\", \"com_id\", \"sales_id\", \"amount\") VALUES (1, 1, 1, 10000);\n\nINSERT INTO \"Company\" (\"com_id\", \"name\") VALUES (1, 'RED');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-30": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"new_price\", \"change_date\") VALUES (1, 20, '2019-08-14');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-31": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Tree\" (\"id\", \"p_id\") VALUES (1, NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-32": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Insurance\" (\"pid\", \"tiv_2015\", \"tiv_2016\", \"lat\", \"lon\") VALUES (1, 10, 5, 10, 10);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-33": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"name\", \"salary\", \"departmentId\") VALUES (1, 'Joe', 85000, 1);\n\nINSERT INTO \"Department\" (\"id\", \"name\") VALUES (1, 'IT');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-34": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employee\" (\"id\", \"month\", \"salary\") VALUES (1, 1, 20);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-35": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Transactions\" (\"id\", \"country\", \"state\", \"amount\", \"trans_date\") VALUES (121, 'US', 'approved', 1000, '2018-12-18');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-36": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Delivery\" (\"delivery_id\", \"customer_id\", \"order_date\", \"customer_pref_delivery_date\") VALUES (1, 1, '2019-08-01', '2019-08-02');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-37": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Queue\" (\"person_id\", \"person_name\", \"weight\", \"turn\") VALUES (5, 'Alice', 250, 1);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-38": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Users\" (\"user_id\", \"join_date\", \"favorite_brand\") VALUES (1, '2018-01-01', 'Lenovo');\n\nINSERT INTO \"Orders\" (\"order_id\", \"order_date\", \"item_id\", \"buyer_id\", \"seller_id\") VALUES (1, '2019-08-01', 4, 1, 2);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-39": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Users\" (\"user_id\", \"name\") VALUES (1, 'aLice');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-40": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Patients\" (\"patient_id\", \"patient_name\", \"conditions\") VALUES (1, 'Daniel', 'YFEV COUGH');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-41": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Users\" (\"id\", \"name\") VALUES (1, 'Alice');\n\nINSERT INTO \"Rides\" (\"id\", \"user_id\", \"distance\") VALUES (1, 1, 120);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-42": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Users\" (\"account\", \"name\") VALUES (900001, 'Alice');\n\nINSERT INTO \"Transactions\" (\"trans_id\", \"account\", \"amount\", \"trans_date\") VALUES (1, 900001, 7000, '2020-08-01');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-43": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Product\" (\"product_id\", \"product_name\") VALUES (1, 'S8');\n\nINSERT INTO \"Sales\" (\"seller_id\", \"product_id\", \"buyer_id\", \"sale_date\", \"quantity\", \"price\") VALUES (1, 1, 1, '2019-01-21', 2, 2000);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-44": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Followers\" (\"user_id\", \"follower_id\") VALUES (0, 1);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-45": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"DailySales\" (\"date_id\", \"make_name\", \"lead_id\", \"partner_id\") VALUES ('2020-12-8', 'toyota', 0, 1);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-46": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Users\" (\"user_id\", \"name\", \"mail\") VALUES (1, 'Winston', 'winston@learningx.com');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-47": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"ActorDirector\" (\"actor_id\", \"director_id\", \"timestamp\") VALUES (1, 1, 0);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-48": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employee\" (\"employee_id\", \"department_id\", \"primary_flag\") VALUES (1, 1, 'N');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-49": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"name\", \"reports_to\", \"age\") VALUES (9, 'Hercy', NULL, 43);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-50": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Sides\" (\"id\", \"x\", \"y\", \"z\") VALUES (1, 3, 4, 5);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-51": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Activities\" (\"sell_date\", \"product\") VALUES ('2020-05-30', 'Headphone');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-52": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Department\" (\"id\", \"revenue\", \"month\") VALUES (1, 8000, 'Jan');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-53": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Views\" (\"article_id\", \"author_id\", \"viewer_id\", \"view_date\") VALUES (1, 3, 5, '2019-08-01');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-54": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Visits\" (\"visit_id\", \"customer_id\") VALUES (1, 23);\n\nINSERT INTO \"Transactions\" (\"transaction_id\", \"visit_id\", \"amount\") VALUES (2, 5, 310);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-55": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customer\" (\"customer_id\", \"name\", \"visited_on\", \"amount\") VALUES (1, 'Jhon', '2019-01-01', 100);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-01": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"region\", \"order_date\", \"amount\") VALUES (1, 'West', '2025-01-03', 120);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-02": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Sales\" (\"sale_date\", \"revenue\") VALUES ('2025-01-02', 100);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-03": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"product\", \"category\") VALUES (1, 'Tea', 'Grocery');\n\nINSERT INTO \"OrderItems\" (\"product_id\", \"quantity\", \"unit_price\") VALUES (1, 10, 3);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-04": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\") VALUES (1, 10);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-05": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"OrderItems\" (\"order_id\", \"customer_id\", \"quantity\", \"unit_price\") VALUES (101, 1, 2, 10);\n\nINSERT INTO \"Customers\" (\"customer_id\", \"segment\") VALUES (1, 'Consumer');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-06": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Events\" (\"user_id\", \"event_name\") VALUES (1, 'visit');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-07": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Activity\" (\"user_id\", \"activity_date\") VALUES (1, '2025-01-02');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-08": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Transactions\" (\"transaction_id\", \"reference\", \"amount\") VALUES (1, 'A-100', 25);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-09": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\") VALUES (1, 10, '2025-01-01', 30);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-10": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Segments\" (\"segment\") VALUES ('Consumer');\n\nINSERT INTO \"Customers\" (\"customer_id\", \"segment\") VALUES (1, 'Consumer');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-11": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"region\", \"amount\", \"status\") VALUES (1, 'North', 100, 'complete');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-12": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Events\" (\"user_id\", \"channel\", \"event_name\") VALUES (1, 'Search', 'visit');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-13": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"category\") VALUES (1, 'Hardware');\n\nINSERT INTO \"Sales\" (\"product_id\", \"quantity\", \"unit_price\", \"unit_cost\") VALUES (1, 2, 50, 30);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-14": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"customer_id\", \"order_date\") VALUES (1, '2025-01-02');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-15": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Events\" (\"user_id\", \"event_time\") VALUES (1, '2025-01-01 09:00:00');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "da-sql-16": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Sales\" (\"sale_date\", \"revenue\") VALUES ('2025-01-01', 100);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-001": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-002": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-003": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-004": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-005": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-006": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-007": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-008": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-009": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-010": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-011": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-012": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-013": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-014": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-015": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-016": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-017": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-018": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-019": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-020": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-021": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-022": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-023": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-024": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-025": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-026": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-027": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-028": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-029": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-030": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-031": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-032": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-033": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-034": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-035": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-036": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-037": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-038": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-039": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Categories\" (\"category_id\", \"category_name\") VALUES (1, 'Electronics');\n\nINSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200);\n\nINSERT INTO \"OrderItems\" (\"item_id\", \"order_id\", \"product_id\", \"quantity\", \"unit_price\") VALUES (1, 201, 1, 1, 1200);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-040": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-041": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-042": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-043": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200);\n\nINSERT INTO \"OrderItems\" (\"item_id\", \"order_id\", \"product_id\", \"quantity\", \"unit_price\") VALUES (1, 201, 1, 1, 1200);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-044": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-045": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-046": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);\n\nINSERT INTO \"Departments\" (\"department_id\", \"department_name\") VALUES (101, 'Engineering');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-047": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);\n\nINSERT INTO \"Departments\" (\"department_id\", \"department_name\") VALUES (101, 'Engineering');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-048": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);\n\nINSERT INTO \"Departments\" (\"department_id\", \"department_name\") VALUES (101, 'Engineering');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-049": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-050": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200);\n\nINSERT INTO \"OrderItems\" (\"item_id\", \"order_id\", \"product_id\", \"quantity\", \"unit_price\") VALUES (1, 201, 1, 1, 1200);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-051": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);\n\nINSERT INTO \"Departments\" (\"department_id\", \"department_name\") VALUES (101, 'Engineering');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-052": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Departments\" (\"department_id\", \"department_name\") VALUES (101, 'Engineering');\n\nINSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-053": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-054": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-055": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-056": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);\n\nINSERT INTO \"Departments\" (\"department_id\", \"department_name\") VALUES (101, 'Engineering');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-057": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-058": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');\n\nINSERT INTO \"OrderItems\" (\"item_id\", \"order_id\", \"product_id\", \"quantity\", \"unit_price\") VALUES (1, 201, 1, 1, 1200);\n\nINSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-059": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-060": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200);\n\nINSERT INTO \"Categories\" (\"category_id\", \"category_name\") VALUES (1, 'Electronics');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');\n\nINSERT INTO \"OrderItems\" (\"item_id\", \"order_id\", \"product_id\", \"quantity\", \"unit_price\") VALUES (1, 201, 1, 1, 1200);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-061": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-062": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-063": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);\n\nINSERT INTO \"Departments\" (\"department_id\", \"department_name\") VALUES (101, 'Engineering');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-064": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-065": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-066": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-067": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-068": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-069": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-070": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200);\n\nINSERT INTO \"Categories\" (\"category_id\", \"category_name\") VALUES (1, 'Electronics');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-071": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-072": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-073": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Departments\" (\"department_id\", \"department_name\") VALUES (101, 'Engineering');\n\nINSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-074": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200);\n\nINSERT INTO \"Categories\" (\"category_id\", \"category_name\") VALUES (1, 'Electronics');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');\n\nINSERT INTO \"OrderItems\" (\"item_id\", \"order_id\", \"product_id\", \"quantity\", \"unit_price\") VALUES (1, 201, 1, 1, 1200);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-075": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-076": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-077": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Students\" (\"student_id\", \"student_name\", \"marks\") VALUES (1, 'Neha', 82);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-078": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-079": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-080": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"CustomerArchive\" (\"customer_id\", \"customer_name\", \"city\") VALUES (101, 'Ravi', 'Pune');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-081": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-082": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-083": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"SalesNorth\" (\"order_id\", \"amount\") VALUES (900, 100);\n\nINSERT INTO \"SalesSouth\" (\"order_id\", \"amount\") VALUES (900, 100);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-084": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-085": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"CustomerArchive\" (\"customer_id\", \"customer_name\", \"city\") VALUES (101, 'Ravi', 'Pune');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-086": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-087": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');\n\nINSERT INTO \"OrderItems\" (\"item_id\", \"order_id\", \"product_id\", \"quantity\", \"unit_price\") VALUES (1, 201, 1, 1, 1200);\n\nINSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200);\n\nINSERT INTO \"Categories\" (\"category_id\", \"category_name\") VALUES (1, 'Electronics');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-088": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"EmployeeSnapshots\" (\"employee_id\", \"snapshot_year\", \"department_id\") VALUES (1, 2024, 101);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-089": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-090": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"SalesNorth\" (\"order_id\", \"amount\") VALUES (900, 100);\n\nINSERT INTO \"SalesSouth\" (\"order_id\", \"amount\") VALUES (900, 100);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-091": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-092": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-093": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-094": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-095": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-096": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-097": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');\n\nINSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-098": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-099": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-100": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-101": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-102": [
    {
      "kind": "single-row",
      "insertSql": "",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-103": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-104": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-105": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-106": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-107": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-108": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-109": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-110": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-111": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-112": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-113": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-114": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"SalaryHistory\" (\"employee_id\", \"effective_date\", \"salary\") VALUES (1, '2023-01-01', 65000);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-115": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"SalaryHistory\" (\"employee_id\", \"effective_date\", \"salary\") VALUES (1, '2023-01-01', 65000);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-116": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"SalaryHistory\" (\"employee_id\", \"effective_date\", \"salary\") VALUES (1, '2023-01-01', 65000);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-117": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-118": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-119": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200);\n\nINSERT INTO \"OrderItems\" (\"item_id\", \"order_id\", \"product_id\", \"quantity\", \"unit_price\") VALUES (1, 201, 1, 1, 1200);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-120": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-121": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-122": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-123": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"CustomerRecords\" (\"record_id\", \"customer_id\", \"customer_name\", \"city\", \"updated_at\") VALUES (1, 1, ' Asha ', 'Pune', '2024-01-01');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-124": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-125": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-126": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-127": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"CustomerRecords\" (\"record_id\", \"customer_id\", \"customer_name\", \"city\", \"updated_at\") VALUES (1, 1, ' Asha ', 'Pune', '2024-01-01');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-128": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-129": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-130": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-131": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"CustomerRecords\" (\"record_id\", \"customer_id\", \"customer_name\", \"city\", \"updated_at\") VALUES (1, 1, ' Asha ', 'Pune', '2024-01-01');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-132": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');\n\nINSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-133": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-134": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-135": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-136": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-137": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-138": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-139": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-140": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-141": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"CustomerRecords\" (\"record_id\", \"customer_id\", \"customer_name\", \"city\", \"updated_at\") VALUES (1, 1, ' Asha ', 'Pune', '2024-01-01');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-142": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Employees\" (\"employee_id\", \"employee_name\", \"salary\", \"department_id\", \"hire_date\", \"manager_id\") VALUES (1, 'Aarav', 72000, 101, '2018-01-10', NULL);",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-143": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"CustomerRecords\" (\"record_id\", \"customer_id\", \"customer_name\", \"city\", \"updated_at\") VALUES (1, 1, ' Asha ', 'Pune', '2024-01-01');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-144": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-145": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Customers\" (\"customer_id\", \"customer_name\", \"city\", \"registered_at\") VALUES (1, 'Asha', 'Pune', '2026-10-04');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-146": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"CustomerRecords\" (\"record_id\", \"customer_id\", \"customer_name\", \"city\", \"updated_at\") VALUES (1, 1, ' Asha ', 'Pune', '2024-01-01');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-147": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Transactions\" (\"transaction_id\", \"customer_id\", \"reference\", \"amount\", \"transaction_date\") VALUES (1, 1, 'TX-A', 120, '2025-01-01');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-148": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-149": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Products\" (\"product_id\", \"product_name\", \"category_id\", \"price\") VALUES (1, 'Laptop', 1, 1200);\n\nINSERT INTO \"OrderItems\" (\"item_id\", \"order_id\", \"product_id\", \"quantity\", \"unit_price\") VALUES (1, 201, 1, 1, 1200);\n\nINSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ],
  "sql-practice-150": [
    {
      "kind": "single-row",
      "insertSql": "INSERT INTO \"Orders\" (\"order_id\", \"customer_id\", \"order_date\", \"amount\", \"status\") VALUES (201, 1, '2026-10-04', 100, 'completed');",
      "hidden": false
    },
    {
      "kind": "full",
      "hidden": true
    },
    {
      "kind": "empty",
      "hidden": true
    }
  ]
};
