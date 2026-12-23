export const sqlExamples = {
  "sql-01": {
    "input": "Table: Employee\n| id | salary |\n| 1 | 100 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| SecondHighestSalary |\n| NULL |"
  },
  "sql-02": {
    "input": "Table: Person\n| id | email |\n| 1 | a@b.com |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-03": {
    "input": "Table: Employee\n| id | name | salary | managerId |\n| 1 | Joe | 70000 | 3 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-04": {
    "input": "Table: Customers\n| id | name |\n| 1 | Joe |\n\nTable: Orders\n| id | customerId |\n| 1 | 3 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| Customers |\n| Joe |"
  },
  "sql-05": {
    "input": "Table: Employee\n| id | name | salary | departmentId |\n| 1 | Joe | 70000 | 1 |\n\nTable: Department\n| id | name |\n| 1 | IT |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| Department | Employee | Salary |\n| IT | Joe | 70000 |"
  },
  "sql-06": {
    "input": "Table: Person\n| id | email |\n| 1 | john@example.com |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| id | email |\n| 1 | john@example.com |"
  },
  "sql-07": {
    "input": "Table: Weather\n| id | recordDate | temperature |\n| 1 | 2015-01-01 | 10 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-08": {
    "input": "Table: World\n| name | continent | area | population | gdp |\n| Afghanistan | Asia | 652230 | 25500100 | 20343000 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| name | population | area |\n| Afghanistan | 25500100 | 652230 |"
  },
  "sql-09": {
    "input": "Table: Courses\n| student | class |\n| A | Math |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-10": {
    "input": "Table: Cinema\n| id | movie | description | rating |\n| 1 | War | great 3D | 8.9 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| id | movie | description | rating |\n| 1 | War | great 3D | 8.9 |"
  },
  "sql-11": {
    "input": "Table: Salary\n| id | name | sex | salary |\n| 1 | A | m | 2500 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| id | name | sex | salary |\n| 1 | A | f | 2500 |"
  },
  "sql-12": {
    "input": "Table: Sales\n| sale_id | product_id | year | quantity | price |\n| 1 | 100 | 2008 | 10 | 5000 |\n\nTable: Product\n| product_id | product_name |\n| 100 | Nokia |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| product_name | year | price |\n| Nokia | 2008 | 5000 |"
  },
  "sql-13": {
    "input": "Table: Prices\n| product_id | start_date | end_date | price |\n| 1 | 2019-02-17 | 2019-02-28 | 5 |\n\nTable: UnitsSold\n| product_id | purchase_date | units |\n| 1 | 2019-02-25 | 100 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| product_id | average_price |\n| 1 | 5 |"
  },
  "sql-14": {
    "input": "Table: Project\n| project_id | employee_id |\n| 1 | 1 |\n\nTable: Employee\n| employee_id | name | experience_years |\n| 1 | Khaled | 3 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| project_id | average_years |\n| 1 | 3 |"
  },
  "sql-15": {
    "input": "Table: Students\n| student_id | student_name |\n| 1 | Alice |\n\nTable: Subjects\n| subject_name |\n| Math |\n\nTable: Examinations\n| student_id | subject_name |\n| 1 | Math |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| student_id | student_name | subject_name | attended_exams |\n| 1 | Alice | Math | 1 |"
  },
  "sql-16": {
    "input": "Table: Employee\n| id | name | department | managerId |\n| 101 | John | A | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-17": {
    "input": "Table: Signups\n| user_id | time_stamp |\n| 3 | 2020-03-21 10:16:13 |\n\nTable: Confirmations\n| user_id | time_stamp | action |\n| 3 | 2021-01-06 03:30:46 | timeout |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| user_id | confirmation_rate |\n| 3 | 0 |"
  },
  "sql-18": {
    "input": "Table: Triangle\n| x | y | z |\n| 13 | 15 | 30 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| x | y | z | triangle |\n| 13 | 15 | 30 | No |"
  },
  "sql-19": {
    "input": "Table: MyNumbers\n| num |\n| 8 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| num |\n| 8 |"
  },
  "sql-20": {
    "input": "Table: Logs\n| id | num |\n| 1 | 1 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-21": {
    "input": "Table: Scores\n| id | score |\n| 1 | 3.5 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| score | rank |\n| 3.5 | 1 |"
  },
  "sql-22": {
    "input": "Table: Accounts\n| account_id | income |\n| 3 | 108939 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| category | accounts_count |\n| Low Salary | 0 |\n| Average Salary | 0 |\n| High Salary | 1 |"
  },
  "sql-23": {
    "input": "Table: Activity\n| user_id | session_id | activity_date | activity_type |\n| 1 | 1 | 2019-07-20 | open_session |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| day | active_users |\n| 2019-07-20 | 1 |"
  },
  "sql-24": {
    "input": "Table: Employees\n| emp_id | event_day | in_time | out_time |\n| 1 | 2020-11-28 | 4 | 32 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| day | emp_id | total_time |\n| 2020-11-28 | 1 | 28 |"
  },
  "sql-25": {
    "input": "Table: Products\n| product_id | low_fats | recyclable |\n| 0 | Y | N |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-26": {
    "input": "Table: Orders\n| order_number | customer_number |\n| 1 | 1 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_number |\n| 1 |"
  },
  "sql-27": {
    "input": "Table: Activity\n| player_id | device_id | event_date | games_played |\n| 1 | 2 | 2016-03-01 | 5 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| player_id | first_login |\n| 1 | 2016-03-01 |"
  },
  "sql-28": {
    "input": "Table: Activity\n| player_id | device_id | event_date | games_played |\n| 1 | 2 | 2016-03-01 | 5 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| fraction |\n| 0 |"
  },
  "sql-29": {
    "input": "Table: SalesPerson\n| sales_id | name | salary |\n| 1 | John | 100000 |\n\nTable: Orders\n| order_id | com_id | sales_id | amount |\n| 1 | 1 | 1 | 10000 |\n\nTable: Company\n| com_id | name |\n| 1 | RED |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-30": {
    "input": "Table: Products\n| product_id | new_price | change_date |\n| 1 | 20 | 2019-08-14 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| product_id | price |\n| 1 | 20 |"
  },
  "sql-31": {
    "input": "Table: Tree\n| id | p_id |\n| 1 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| id | type |\n| 1 | Root |"
  },
  "sql-32": {
    "input": "Table: Insurance\n| pid | tiv_2015 | tiv_2016 | lat | lon |\n| 1 | 10 | 5 | 10 | 10 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| tiv_2016 |\n| NULL |"
  },
  "sql-33": {
    "input": "Table: Employee\n| id | name | salary | departmentId |\n| 1 | Joe | 85000 | 1 |\n\nTable: Department\n| id | name |\n| 1 | IT |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| Department | Employee | Salary |\n| IT | Joe | 85000 |"
  },
  "sql-34": {
    "input": "Table: Employee\n| id | month | salary |\n| 1 | 1 | 20 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-35": {
    "input": "Table: Transactions\n| id | country | state | amount | trans_date |\n| 121 | US | approved | 1000 | 2018-12-18 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| month | country | trans_count | approved_count | trans_total_amount | approved_total_amount |\n| 2018-12 | US | 1 | 1 | 1000 | 1000 |"
  },
  "sql-36": {
    "input": "Table: Delivery\n| delivery_id | customer_id | order_date | customer_pref_delivery_date |\n| 1 | 1 | 2019-08-01 | 2019-08-02 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| immediate_percentage |\n| 0 |"
  },
  "sql-37": {
    "input": "Table: Queue\n| person_id | person_name | weight | turn |\n| 5 | Alice | 250 | 1 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| person_name |\n| Alice |"
  },
  "sql-38": {
    "input": "Table: Users\n| user_id | join_date | favorite_brand |\n| 1 | 2018-01-01 | Lenovo |\n\nTable: Orders\n| order_id | order_date | item_id | buyer_id | seller_id |\n| 1 | 2019-08-01 | 4 | 1 | 2 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| buyer_id | join_date | orders_in_2019 |\n| 1 | 2018-01-01 | 1 |"
  },
  "sql-39": {
    "input": "Table: Users\n| user_id | name |\n| 1 | aLice |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| user_id | name |\n| 1 | Alice |"
  },
  "sql-40": {
    "input": "Table: Patients\n| patient_id | patient_name | conditions |\n| 1 | Daniel | YFEV COUGH |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-41": {
    "input": "Table: Users\n| id | name |\n| 1 | Alice |\n\nTable: Rides\n| id | user_id | distance |\n| 1 | 1 | 120 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| name | travelled_distance |\n| Alice | 120 |"
  },
  "sql-42": {
    "input": "Table: Users\n| account | name |\n| 900001 | Alice |\n\nTable: Transactions\n| trans_id | account | amount | trans_date |\n| 1 | 900001 | 7000 | 2020-08-01 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-43": {
    "input": "Table: Product\n| product_id | product_name |\n| 1 | S8 |\n\nTable: Sales\n| seller_id | product_id | buyer_id | sale_date | quantity | price |\n| 1 | 1 | 1 | 2019-01-21 | 2 | 2000 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| product_id | product_name |\n| 1 | S8 |"
  },
  "sql-44": {
    "input": "Table: Followers\n| user_id | follower_id |\n| 0 | 1 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| user_id | followers_count |\n| 0 | 1 |"
  },
  "sql-45": {
    "input": "Table: DailySales\n| date_id | make_name | lead_id | partner_id |\n| 2020-12-8 | toyota | 0 | 1 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| date_id | make_name | unique_leads | unique_partners |\n| 2020-12-8 | toyota | 1 | 1 |"
  },
  "sql-46": {
    "input": "Table: Users\n| user_id | name | mail |\n| 1 | Winston | winston@learningx.com |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| user_id | name | mail |\n| 1 | Winston | winston@learningx.com |"
  },
  "sql-47": {
    "input": "Table: ActorDirector\n| actor_id | director_id | timestamp |\n| 1 | 1 | 0 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-48": {
    "input": "Table: Employee\n| employee_id | department_id | primary_flag |\n| 1 | 1 | N |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_id | department_id |\n| 1 | 1 |"
  },
  "sql-49": {
    "input": "Table: Employees\n| employee_id | name | reports_to | age |\n| 9 | Hercy | NULL | 43 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-50": {
    "input": "Table: Sides\n| id | x | y | z |\n| 1 | 3 | 4 | 5 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| id | status |\n| 1 | Valid |"
  },
  "sql-51": {
    "input": "Table: Activities\n| sell_date | product |\n| 2020-05-30 | Headphone |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| sell_date | num_sold | products |\n| 2020-05-30 | 1 | Headphone |"
  },
  "sql-52": {
    "input": "Table: Department\n| id | revenue | month |\n| 1 | 8000 | Jan |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| id | Jan_Revenue | Feb_Revenue | Mar_Revenue |\n| 1 | 8000 | NULL | NULL |"
  },
  "sql-53": {
    "input": "Table: Views\n| article_id | author_id | viewer_id | view_date |\n| 1 | 3 | 5 | 2019-08-01 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-54": {
    "input": "Table: Visits\n| visit_id | customer_id |\n| 1 | 23 |\n\nTable: Transactions\n| transaction_id | visit_id | amount |\n| 2 | 5 | 310 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id | count_no_trans |\n| 23 | 1 |"
  },
  "sql-55": {
    "input": "Table: Customer\n| customer_id | name | visited_on | amount |\n| 1 | Jhon | 2019-01-01 | 100 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "da-sql-01": {
    "input": "Table: Orders\n| order_id | region | order_date | amount |\n| 1 | West | 2025-01-03 | 120 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| month | region | revenue |\n| 2025-01 | West | 120 |"
  },
  "da-sql-02": {
    "input": "Table: Sales\n| sale_date | revenue |\n| 2025-01-02 | 100 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| month | revenue | change_pct |\n| 2025-01 | 100 | NULL |"
  },
  "da-sql-03": {
    "input": "Table: Products\n| product_id | product | category |\n| 1 | Tea | Grocery |\n\nTable: OrderItems\n| product_id | quantity | unit_price |\n| 1 | 10 | 3 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| category | product | revenue | sales_rank |\n| Grocery | Tea | 30 | 1 |"
  },
  "da-sql-04": {
    "input": "Table: Orders\n| order_id | customer_id |\n| 1 | 10 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| repeat_purchase_pct |\n| 0 |"
  },
  "da-sql-05": {
    "input": "Table: OrderItems\n| order_id | customer_id | quantity | unit_price |\n| 101 | 1 | 2 | 10 |\n\nTable: Customers\n| customer_id | segment |\n| 1 | Consumer |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| segment | average_order_value |\n| Consumer | 20 |"
  },
  "da-sql-06": {
    "input": "Table: Events\n| user_id | event_name |\n| 1 | visit |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| stage | users | conversion_pct |\n| visit | 1 | 100 |\n| signup | 0 | 0 |\n| purchase | 0 | NULL |"
  },
  "da-sql-07": {
    "input": "Table: Activity\n| user_id | activity_date |\n| 1 | 2025-01-02 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| month | active_users |\n| 2025-01 | 1 |"
  },
  "da-sql-08": {
    "input": "Table: Transactions\n| transaction_id | reference | amount |\n| 1 | A-100 | 25 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "da-sql-09": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount |\n| 1 | 10 | 2025-01-01 | 30 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| order_type | order_count | revenue |\n| First | 1 | 30 |"
  },
  "da-sql-10": {
    "input": "Table: Segments\n| segment |\n| Consumer |\n\nTable: Customers\n| customer_id | segment |\n| 1 | Consumer |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| segment | customer_count |\n| Consumer | 1 |"
  },
  "da-sql-11": {
    "input": "Table: Orders\n| order_id | region | amount | status |\n| 1 | North | 100 | complete |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| region | order_count | revenue |\n| North | 1 | 100 |"
  },
  "da-sql-12": {
    "input": "Table: Events\n| user_id | channel | event_name |\n| 1 | Search | visit |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| channel | visitors | purchasers | conversion_pct |\n| Search | 1 | 0 | 0 |"
  },
  "da-sql-13": {
    "input": "Table: Products\n| product_id | category |\n| 1 | Hardware |\n\nTable: Sales\n| product_id | quantity | unit_price | unit_cost |\n| 1 | 2 | 50 | 30 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| category | revenue | cost | margin_pct |\n| Hardware | 100 | 60 | 40 |"
  },
  "da-sql-14": {
    "input": "Table: Orders\n| customer_id | order_date |\n| 1 | 2025-01-02 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| cohort_month | activity_month | cohort_size | active_customers | retention_pct |\n| 2025-01 | 2025-01 | 1 | 1 | 100 |"
  },
  "da-sql-15": {
    "input": "Table: Events\n| user_id | event_time |\n| 1 | 2025-01-01 09:00:00 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| user_id | session_number | session_start | session_end | event_count |\n| 1 | 1 | 2025-01-01 09:00:00 | 2025-01-01 09:00:00 | 1 |"
  },
  "da-sql-16": {
    "input": "Table: Sales\n| sale_date | revenue |\n| 2025-01-01 | 100 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-001": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |"
  },
  "sql-practice-002": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | salary |\n| Aarav | 72000 |"
  },
  "sql-practice-003": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_id | employee_name | salary |\n| 1 | Aarav | 72000 |"
  },
  "sql-practice-004": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name |\n| Aarav |"
  },
  "sql-practice-005": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | salary |\n| Aarav | 72000 |"
  },
  "sql-practice-006": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-007": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name |\n| Aarav |"
  },
  "sql-practice-008": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-009": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-010": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-011": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-012": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-013": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name |\n| Aarav |"
  },
  "sql-practice-014": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-015": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-016": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_count |\n| 1 |"
  },
  "sql-practice-017": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| average_salary |\n| 72000 |"
  },
  "sql-practice-018": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| maximum_salary |\n| 72000 |"
  },
  "sql-practice-019": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| minimum_salary |\n| 72000 |"
  },
  "sql-practice-020": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| total_payroll |\n| 72000 |"
  },
  "sql-practice-021": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_count |\n| 1 |"
  },
  "sql-practice-022": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| average_salary |\n| 72000 |"
  },
  "sql-practice-023": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| salary_range |\n| 0 |"
  },
  "sql-practice-024": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| department_count |\n| 1 |"
  },
  "sql-practice-025": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| completed_revenue |\n| 100 |"
  },
  "sql-practice-026": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| pct_over_50000 |\n| 100 |"
  },
  "sql-practice-027": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| salary_ratio |\n| 1 |"
  },
  "sql-practice-028": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id | average_order_value |\n| 1 | 100 |"
  },
  "sql-practice-029": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| null_salary_pct |\n| 0 |"
  },
  "sql-practice-030": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id | revenue_pct |\n| 1 | 100 |"
  },
  "sql-practice-031": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| department_id | employee_count |\n| 101 | 1 |"
  },
  "sql-practice-032": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| department_id | average_salary |\n| 101 | 72000 |"
  },
  "sql-practice-033": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| department_id | maximum_salary |\n| 101 | 72000 |"
  },
  "sql-practice-034": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| department_id | payroll |\n| 101 | 72000 |"
  },
  "sql-practice-035": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| status | order_count |\n| completed | 1 |"
  },
  "sql-practice-036": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-037": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| department_id | average_salary |\n| 101 | 72000 |"
  },
  "sql-practice-038": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-039": {
    "input": "Table: Categories\n| category_id | category_name |\n| 1 | Electronics |\n\nTable: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| category_name | revenue |\n| Electronics | 1200 |"
  },
  "sql-practice-040": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-041": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-042": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-043": {
    "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-044": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| department_id |\n| 101 |"
  },
  "sql-practice-045": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-046": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nTable: Departments\n| department_id | department_name |\n| 101 | Engineering |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | department_name |\n| Aarav | Engineering |"
  },
  "sql-practice-047": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nTable: Departments\n| department_id | department_name |\n| 101 | Engineering |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | department_name |\n| Aarav | Engineering |"
  },
  "sql-practice-048": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nTable: Departments\n| department_id | department_name |\n| 101 | Engineering |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| department_name | employee_name |\n| Engineering | Aarav |"
  },
  "sql-practice-049": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_name | order_id |\n| Asha | 201 |"
  },
  "sql-practice-050": {
    "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| product_name | price | quantity_sold |\n| Laptop | 1200 | 1 |"
  },
  "sql-practice-051": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nTable: Departments\n| department_id | department_name |\n| 101 | Engineering |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-052": {
    "input": "Table: Departments\n| department_id | department_name |\n| 101 | Engineering |\n\nTable: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-053": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-054": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee | manager |\n| Aarav | NULL |"
  },
  "sql-practice-055": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id | customer_name | total_amount |\n| 1 | Asha | 100 |"
  },
  "sql-practice-056": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nTable: Departments\n| department_id | department_name |\n| 101 | Engineering |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| department_name | employee_name | salary |\n| Engineering | Aarav | 72000 |"
  },
  "sql-practice-057": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-058": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n\nTable: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-059": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-060": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n\nTable: Categories\n| category_id | category_name |\n| 1 | Electronics |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id |\n| 1 |"
  },
  "sql-practice-061": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-062": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | salary |\n| Aarav | 72000 |"
  },
  "sql-practice-063": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nTable: Departments\n| department_id | department_name |\n| 101 | Engineering |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name |\n| Aarav |"
  },
  "sql-practice-064": {
    "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-065": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id | customer_name |\n| 1 | Asha |"
  },
  "sql-practice-066": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-067": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| second_highest_salary |\n| NULL |"
  },
  "sql-practice-068": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-069": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-070": {
    "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n\nTable: Categories\n| category_id | category_name |\n| 1 | Electronics |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-071": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | department_id | salary |\n| Aarav | 101 | 72000 |"
  },
  "sql-practice-072": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id | customer_name | city | total_spending |\n| 1 | Asha | Pune | 100 |"
  },
  "sql-practice-073": {
    "input": "Table: Departments\n| department_id | department_name |\n| 101 | Engineering |\n\nTable: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| department_id |\n| 101 |"
  },
  "sql-practice-074": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n\nTable: Categories\n| category_id | category_name |\n| 1 | Electronics |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id |\n| 1 |"
  },
  "sql-practice-075": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-076": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | salary_band |\n| Aarav | High |"
  },
  "sql-practice-077": {
    "input": "Table: Students\n| student_id | student_name | marks |\n| 1 | Neha | 82 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| student_name | result |\n| Neha | Pass |"
  },
  "sql-practice-078": {
    "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| product_name | price_label |\n| Laptop | Expensive |"
  },
  "sql-practice-079": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| order_id | status_label |\n| 201 | Completed |"
  },
  "sql-practice-080": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: CustomerArchive\n| customer_id | customer_name | city |\n| 101 | Ravi | Pune |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| city |\n| Pune |"
  },
  "sql-practice-081": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| high_count | medium_count | low_count |\n| 1 | 0 | 0 |"
  },
  "sql-practice-082": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| department_id | high_count | medium_count | low_count |\n| 101 | 1 | 0 | 0 |"
  },
  "sql-practice-083": {
    "input": "Table: SalesNorth\n| order_id | amount |\n| 900 | 100 |\n\nTable: SalesSouth\n| order_id | amount |\n| 900 | 100 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| order_id | amount |\n| 900 | 100 |\n| 900 | 100 |"
  },
  "sql-practice-084": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | salary |\n| Aarav | 72000 |"
  },
  "sql-practice-085": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: CustomerArchive\n| customer_id | customer_name | city |\n| 101 | Ravi | Pune |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-086": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| department_id | salary_band | average_salary | employee_count |\n| 101 | High | 72000 | 1 |"
  },
  "sql-practice-087": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n\nTable: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n\nTable: Categories\n| category_id | category_name |\n| 1 | Electronics |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-088": {
    "input": "Table: EmployeeSnapshots\n| employee_id | snapshot_year | department_id |\n| 1 | 2024 | 101 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-089": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id | order_count | spend | segment |\n| 1 | 1 | 100 | New |"
  },
  "sql-practice-090": {
    "input": "Table: SalesNorth\n| order_id | amount |\n| 900 | 100 |\n\nTable: SalesSouth\n| order_id | amount |\n| 900 | 100 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| total_revenue |\n| 200 |"
  },
  "sql-practice-091": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_id | employee_name | salary |\n| 1 | Aarav | 72000 |"
  },
  "sql-practice-092": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| average_salary |\n| 72000 |"
  },
  "sql-practice-093": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name |\n| Aarav |"
  },
  "sql-practice-094": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| order_id | customer_id | amount |\n| 201 | 1 | 100 |"
  },
  "sql-practice-095": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| department_id | employee_count |\n| 101 | 1 |"
  },
  "sql-practice-096": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-097": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nTable: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id | total_spending |\n| 1 | 100 |"
  },
  "sql-practice-098": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-099": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-100": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-101": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id | customer_name | city | revenue | city_rank |\n| 1 | Asha | Pune | 100 | 1 |"
  },
  "sql-practice-102": {
    "input": "No source tables: this query generates its own rows.\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| n |\n| 1 |\n| 2 |\n| 3 |\n| 4 |\n| 5 |\n| 6 |\n| 7 |\n| 8 |\n| 9 |\n| 10 |\n| 11 |\n| 12 |\n| 13 |\n| 14 |\n| 15 |\n| 16 |\n| 17 |\n| 18 |\n| 19 |\n| 20 |\n| 21 |\n| 22 |\n| 23 |\n| 24 |\n| 25 |\n| 26 |\n| 27 |\n| 28 |\n| 29 |\n| 30 |\n| 31 |\n| 32 |\n| 33 |\n| 34 |\n| 35 |\n| 36 |\n| 37 |\n| 38 |\n| 39 |\n| 40 |\n| 41 |\n| 42 |\n| 43 |\n| 44 |\n| 45 |\n| 46 |\n| 47 |\n| 48 |\n| 49 |\n| 50 |\n| 51 |\n| 52 |\n| 53 |\n| 54 |\n| 55 |\n| 56 |\n| 57 |\n| 58 |\n| 59 |\n| 60 |\n| 61 |\n| 62 |\n| 63 |\n| 64 |\n| 65 |\n| 66 |\n| 67 |\n| 68 |\n| 69 |\n| 70 |\n| 71 |\n| 72 |\n| 73 |\n| 74 |\n| 75 |\n| 76 |\n| 77 |\n| 78 |\n| 79 |\n| 80 |\n| 81 |\n| 82 |\n| 83 |\n| 84 |\n| 85 |\n| 86 |\n| 87 |\n| 88 |\n| 89 |\n| 90 |\n| 91 |\n| 92 |\n| 93 |\n| 94 |\n| 95 |\n| 96 |\n| 97 |\n| 98 |\n| 99 |\n| 100 |"
  },
  "sql-practice-103": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_id | employee_name | manager_id | level |\n| 1 | Aarav | NULL | 0 |"
  },
  "sql-practice-104": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-105": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| month | revenue | previous_revenue | growth_pct |\n| 2026-10 | 100 | NULL | NULL |"
  },
  "sql-practice-106": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_id | employee_name | salary | row_num |\n| 1 | Aarav | 72000 | 1 |"
  },
  "sql-practice-107": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | salary | salary_rank |\n| Aarav | 72000 | 1 |"
  },
  "sql-practice-108": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | salary | salary_rank |\n| Aarav | 72000 | 1 |"
  },
  "sql-practice-109": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | salary | company_average |\n| Aarav | 72000 | 72000 |"
  },
  "sql-practice-110": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | department_id | salary | department_average |\n| Aarav | 101 | 72000 | 72000 |"
  },
  "sql-practice-111": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_id | employee_name | department_id | salary |\n| 1 | Aarav | 101 | 72000 |"
  },
  "sql-practice-112": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-113": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_id | salary | running_salary |\n| 1 | 72000 | 72000 |"
  },
  "sql-practice-114": {
    "input": "Table: SalaryHistory\n| employee_id | effective_date | salary |\n| 1 | 2023-01-01 | 65000 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_id | effective_date | salary | previous_salary |\n| 1 | 2023-01-01 | 65000 | NULL |"
  },
  "sql-practice-115": {
    "input": "Table: SalaryHistory\n| employee_id | effective_date | salary |\n| 1 | 2023-01-01 | 65000 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_id | effective_date | salary | salary_change |\n| 1 | 2023-01-01 | 65000 | NULL |"
  },
  "sql-practice-116": {
    "input": "Table: SalaryHistory\n| employee_id | effective_date | salary |\n| 1 | 2023-01-01 | 65000 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-117": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| month | revenue | growth_pct |\n| 2026-10 | 100 | NULL |"
  },
  "sql-practice-118": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id | customer_name | city | total_spending | spending_rank |\n| 1 | Asha | Pune | 100 | 1 |"
  },
  "sql-practice-119": {
    "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| product_id | product_name | category_id | revenue | category_pct |\n| 1 | Laptop | 1 | 1200 | 100 |"
  },
  "sql-practice-120": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-121": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name_upper |\n| AARAV |"
  },
  "sql-practice-122": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | name_length |\n| Aarav | 5 |"
  },
  "sql-practice-123": {
    "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| record_id | clean_name |\n| 1 | Asha |"
  },
  "sql-practice-124": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | hire_year |\n| Aarav | 2018 |"
  },
  "sql-practice-125": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-126": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | name_prefix |\n| Aarav | Aar |"
  },
  "sql-practice-127": {
    "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| record_id | customer_name |\n| 1 |  Asha  |"
  },
  "sql-practice-128": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_name | days_employed |\n| Aarav | 3269 |"
  },
  "sql-practice-129": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-130": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| month | revenue |\n| 2026-10 | 100 |"
  },
  "sql-practice-131": {
    "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| record_id | standardized_name |\n| 1 | ASHA |"
  },
  "sql-practice-132": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nTable: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id | customer_name | first_order_date |\n| 1 | Asha | 2026-10-04 |"
  },
  "sql-practice-133": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| order_id | order_date | amount |\n| 201 | 2026-10-04 | 100 |"
  },
  "sql-practice-134": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-135": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| customer_id | order_id | order_date | days_since_previous |\n| 1 | 201 | 2026-10-04 | NULL |"
  },
  "sql-practice-136": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-137": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-138": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-139": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-140": {
    "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-141": {
    "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |"
  },
  "sql-practice-142": {
    "input": "Table: Employees\n| employee_id | employee_name | salary | department_id | hire_date | manager_id |\n| 1 | Aarav | 72000 | 101 | 2018-01-10 | NULL |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| employee_id | salary |\n| 1 | 72000 |"
  },
  "sql-practice-143": {
    "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| record_id | standardized_name |\n| 1 | Asha |"
  },
  "sql-practice-144": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-145": {
    "input": "Table: Customers\n| customer_id | customer_name | city | registered_at |\n| 1 | Asha | Pune | 2026-10-04 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-146": {
    "input": "Table: CustomerRecords\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| record_id | customer_id | customer_name | city | updated_at |\n| 1 | 1 |  Asha  | Pune | 2024-01-01 |"
  },
  "sql-practice-147": {
    "input": "Table: Transactions\n| transaction_id | customer_id | reference | amount | transaction_date |\n| 1 | 1 | TX-A | 120 | 2025-01-01 |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-148": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-149": {
    "input": "Table: Products\n| product_id | product_name | category_id | price |\n| 1 | Laptop | 1 | 1200 |\n\nTable: OrderItems\n| item_id | order_id | product_id | quantity | unit_price |\n| 1 | 201 | 1 | 1 | 1200 |\n\nTable: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n|  |\n(no rows)"
  },
  "sql-practice-150": {
    "input": "Table: Orders\n| order_id | customer_id | order_date | amount | status |\n| 201 | 1 | 2026-10-04 | 100 | completed |\n\nVisible example: one row from each referenced input table.",
    "output": "Expected output\n| month | total_revenue | unique_customers | average_order_value | growth_pct |\n| 2026-10 | 100 | 1 | 100 | NULL |"
  }
};
