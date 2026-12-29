# Data analyst interview practice bank

Use this as a study checklist. The questions are original practice prompts based on recurring interview topics and tool documentation. Frequency varies by employer, and no public source provides a complete list of every interview question.

Keep each question ID unchanged when editing or moving it. Add new IDs and matching answers in `src/data/analystAnswerBank.txt`.

## How to practice

For theory, answer aloud with a definition, an example and a limitation. For practical tasks, state the input grain, handle missing values, write the code or formula and check the result. For scenarios, explain your assumptions, validation and business recommendation. Consecutive rounds below build on the same case.

## Shared practice data

Create a retail dataset with these tables. Add duplicates, missing values and dates with no sales when a task calls for them.

| Table | Columns |
| --- | --- |
| Customers | customer_id, region, signup_date, segment |
| Orders | order_id, customer_id, order_date, status, channel |
| OrderItems | order_id, product_id, quantity, unit_price, unit_cost |
| Products | product_id, category, product_name |
| Targets | month, region, revenue_target |

Revenue means quantity times unit_price for completed orders unless a question specifies otherwise. State how returns, taxes and discounts are handled.

## SQL

### Theory

- [sql-theory-1] What is the grain of each table? How do primary and foreign keys support it?
- [sql-theory-2] How do WHERE and HAVING differ?
- [sql-theory-3] When does a LEFT JOIN turn into an effective inner join?
- [sql-theory-4] How do COUNT(*), COUNT(column) and COUNT(DISTINCT column) differ?
- [sql-theory-5] How do NULL and three valued logic affect comparisons?
- [sql-theory-6] When can NOT IN behave differently from NOT EXISTS?
- [sql-theory-7] How do UNION and UNION ALL handle duplicates?
- [sql-theory-8] How do CTEs, derived tables and correlated subqueries differ?
- [sql-theory-9] Compare ROW_NUMBER, RANK and DENSE_RANK with tied salaries.
- [sql-theory-10] How do partitioning and ordering affect a window function?
- [sql-theory-11] What is the difference between ROWS and RANGE frames?
- [sql-theory-12] How would you diagnose a slow query using an execution plan?

### Practical SQL

- [sql-practical-sql-1] Find customers who never placed an order.
- [sql-practical-sql-2] Find the second highest distinct salary in each department, including ties.
- [sql-practical-sql-3] Return the top three products by revenue in each region.
- [sql-practical-sql-4] Calculate monthly revenue and month over month growth, including zero denominators.
- [sql-practical-sql-5] Find customers who ordered on three consecutive calendar days.
- [sql-practical-sql-6] Find products sold in every month of a quarter.
- [sql-practical-sql-7] Deduplicate customer records while keeping the most recent record.
- [sql-practical-sql-8] Calculate a running revenue total and a seven day moving average.
- [sql-practical-sql-9] Find each customer's first and most recent completed order.
- [sql-practical-sql-10] Build a monthly signup cohort retention table.
- [sql-practical-sql-11] Calculate conversion from signup to first purchase within 30 days.
- [sql-practical-sql-12] Reconcile regional revenue against targets without multiplying rows.

### Scenario and consecutive followups

- [sql-scenario-and-consecutive-followups-1] Revenue doubled after a join. How would you identify the duplicated grain?
- [sql-scenario-and-consecutive-followups-2] Marketing wants inactive customers. How would you define inactivity and handle refunds?
- [sql-scenario-and-consecutive-followups-3] A report is slow only for large regions. What evidence would you collect?
- [sql-scenario-and-consecutive-followups-4] Round 1: Calculate weekly revenue by channel.
- [sql-scenario-and-consecutive-followups-5] Round 2: The interviewer adds cancelled orders and refunds. How does your query change?
- [sql-scenario-and-consecutive-followups-6] Round 3: They ask for the prior week's revenue and the percentage change. How do you handle a missing week?

## Python fundamentals

### Theory

- [python-fundamentals-theory-1] Compare lists, tuples, sets and dictionaries for analysis tasks.
- [python-fundamentals-theory-2] What is the difference between a mutable and immutable object?
- [python-fundamentals-theory-3] How do shallow and deep copies differ?
- [python-fundamentals-theory-4] When would you use a generator to read a large file?
- [python-fundamentals-theory-5] How do exceptions and context managers help a data import?
- [python-fundamentals-theory-6] What is the difference between an iterator and a reusable collection?
- [python-fundamentals-theory-7] When should a function return None or raise an exception?

### Practical coding

- [python-fundamentals-practical-coding-1] Count the frequency of each product category in a list.
- [python-fundamentals-practical-coding-2] Merge two lists of customer IDs and retain IDs appearing in both.
- [python-fundamentals-practical-coding-3] Parse a CSV file and report malformed rows separately.
- [python-fundamentals-practical-coding-4] Flatten a matrix and calculate each row and column total.
- [python-fundamentals-practical-coding-5] Find the longest run of consecutive daily sales increases.
- [python-fundamentals-practical-coding-6] Write a function that validates required columns before processing a file.
- [python-fundamentals-practical-coding-7] Group order records by customer using a dictionary.

### Scenario and consecutive followups

- [python-fundamentals-scenario-and-consecutive-followups-1] A daily file contains unexpected date formats. How would you inspect and handle them?
- [python-fundamentals-scenario-and-consecutive-followups-2] A file no longer fits in memory. How would you process it in batches?
- [python-fundamentals-scenario-and-consecutive-followups-3] Round 1: Write a function to aggregate order revenue.
- [python-fundamentals-scenario-and-consecutive-followups-4] Round 2: Some amounts are missing or stored as text. How do you report rejected rows?
- [python-fundamentals-scenario-and-consecutive-followups-5] Round 3: The same file arrives twice. How do you make the process repeatable?

## Python libraries for analysis

### pandas and NumPy theory

- [python-libraries-for-analysis-pandas-and-numpy-theory-1] Compare a Series and a DataFrame.
- [python-libraries-for-analysis-pandas-and-numpy-theory-2] How do loc and iloc select data?
- [python-libraries-for-analysis-pandas-and-numpy-theory-3] What is the difference between merge, join and concat?
- [python-libraries-for-analysis-pandas-and-numpy-theory-4] How do groupby, agg and transform differ?
- [python-libraries-for-analysis-pandas-and-numpy-theory-5] What happens when merge keys are not unique?
- [python-libraries-for-analysis-pandas-and-numpy-theory-6] How do you choose between dropping and filling missing values?
- [python-libraries-for-analysis-pandas-and-numpy-theory-7] What are vectorization and broadcasting?
- [python-libraries-for-analysis-pandas-and-numpy-theory-8] How do nullable dtypes and datetime parsing affect calculations?
- [python-libraries-for-analysis-pandas-and-numpy-theory-9] When would you use pivot_table instead of pivot?
- [python-libraries-for-analysis-pandas-and-numpy-theory-10] Why can chained assignment produce unexpected results?
- [python-libraries-for-analysis-pandas-and-numpy-theory-11] Compare standard deviation, variance and quantiles.

### Practical coding

- [python-libraries-for-analysis-practical-coding-1] Read orders from CSV, parse dates and report rows with invalid dates.
- [python-libraries-for-analysis-practical-coding-2] Merge orders and customers while checking the expected join cardinality.
- [python-libraries-for-analysis-practical-coding-3] Calculate revenue by month and region with groupby.
- [python-libraries-for-analysis-practical-coding-4] Find the top two products per category, including ties.
- [python-libraries-for-analysis-practical-coding-5] Create a pivot table of monthly revenue by region.
- [python-libraries-for-analysis-practical-coding-6] Identify duplicate orders and retain the latest timestamp.
- [python-libraries-for-analysis-practical-coding-7] Fill missing values using a justified group level rule.
- [python-libraries-for-analysis-practical-coding-8] Use NumPy to calculate a standardized score and handle zero variance.
- [python-libraries-for-analysis-practical-coding-9] Calculate a rolling seven day metric after filling missing dates.
- [python-libraries-for-analysis-practical-coding-10] Build a Matplotlib or Seaborn chart showing monthly trends with readable labels.
- [python-libraries-for-analysis-practical-coding-11] Read selected columns from a Parquet file and compare memory usage with CSV.

### Scenario and consecutive followups

- [python-libraries-for-analysis-scenario-and-consecutive-followups-1] A merge increased the row count unexpectedly. How do you test key uniqueness?
- [python-libraries-for-analysis-scenario-and-consecutive-followups-2] An analysis gives different totals in pandas and SQL. What do you compare?
- [python-libraries-for-analysis-scenario-and-consecutive-followups-3] Round 1: Calculate repeat purchase rate per region.
- [python-libraries-for-analysis-scenario-and-consecutive-followups-4] Round 2: Exclude customers with only cancelled orders and handle missing regions.
- [python-libraries-for-analysis-scenario-and-consecutive-followups-5] Round 3: Add cohort month and explain why the latest cohort may look weaker.

## Power BI

### Theory

- [power-bi-theory-1] Explain fact and dimension tables in a star schema.
- [power-bi-theory-2] How do one to many and many to many relationships differ?
- [power-bi-theory-3] What is the difference between a measure and a calculated column?
- [power-bi-theory-4] Explain row context, filter context and context transition.
- [power-bi-theory-5] What does CALCULATE change in a measure?
- [power-bi-theory-6] How do ALL, REMOVEFILTERS and ALLSELECTED affect a denominator?
- [power-bi-theory-7] When would you use Import or DirectQuery?
- [power-bi-theory-8] How do Power Query transformations differ from DAX calculations?
- [power-bi-theory-9] What is query folding and why does it matter?
- [power-bi-theory-10] How do active and inactive date relationships work?
- [power-bi-theory-11] How would you implement row level security for regional reporting?
- [power-bi-theory-12] What affects report refresh and visual performance?

### Practical DAX and report tasks

- [power-bi-practical-dax-and-report-tasks-1] Build a calendar table and relate it to Orders.
- [power-bi-practical-dax-and-report-tasks-2] Create measures for revenue, order count and average order value.
- [power-bi-practical-dax-and-report-tasks-3] Calculate prior month revenue and month over month growth.
- [power-bi-practical-dax-and-report-tasks-4] Calculate year to date revenue using a date table.
- [power-bi-practical-dax-and-report-tasks-5] Create a percentage of selected region total measure.
- [power-bi-practical-dax-and-report-tasks-6] Use USERELATIONSHIP to report by shipping date instead of order date.
- [power-bi-practical-dax-and-report-tasks-7] Build a customer retention measure for a signup cohort.
- [power-bi-practical-dax-and-report-tasks-8] Create a drillthrough page for an individual customer.
- [power-bi-practical-dax-and-report-tasks-9] Use Power Query to unpivot monthly target columns.
- [power-bi-practical-dax-and-report-tasks-10] Diagnose a slow visual with Performance Analyzer.

### Scenario and consecutive followups

- [power-bi-scenario-and-consecutive-followups-1] A card total differs from the sum of displayed rows. How do you explain filter context?
- [power-bi-scenario-and-consecutive-followups-2] A manager wants each region to see only its data. How would you test the role?
- [power-bi-scenario-and-consecutive-followups-3] Round 1: Build a revenue dashboard with region and date slicers.
- [power-bi-scenario-and-consecutive-followups-4] Round 2: Add targets stored at month and region grain. How should the model change?
- [power-bi-scenario-and-consecutive-followups-5] Round 3: The total target doubles. How do you diagnose and correct the model?

## Tableau

### Theory

- [tableau-theory-1] What is the difference between dimensions and measures?
- [tableau-theory-2] How do discrete and continuous fields affect a view?
- [tableau-theory-3] Compare live connections and extracts.
- [tableau-theory-4] How do relationships, joins and unions differ?
- [tableau-theory-5] What do FIXED, INCLUDE and EXCLUDE level of detail expressions do?
- [tableau-theory-6] In what order do context, dimension, measure and table calculation filters run?
- [tableau-theory-7] How do table calculation addressing and partitioning affect results?
- [tableau-theory-8] What is the difference between a parameter and a filter?
- [tableau-theory-9] When would you use a set or a group?
- [tableau-theory-10] How do dashboard actions support exploration?

### Practical dashboard tasks

- [tableau-practical-dashboard-tasks-1] Build a monthly revenue trend with a region filter.
- [tableau-practical-dashboard-tasks-2] Create a calculated field for profit margin with a zero denominator check.
- [tableau-practical-dashboard-tasks-3] Show each category's percentage of total sales.
- [tableau-practical-dashboard-tasks-4] Create a FIXED expression for first purchase date per customer.
- [tableau-practical-dashboard-tasks-5] Build a running total and a year over year comparison.
- [tableau-practical-dashboard-tasks-6] Create a parameter that switches between revenue and profit.
- [tableau-practical-dashboard-tasks-7] Build a dashboard with a filter action and a detail sheet.
- [tableau-practical-dashboard-tasks-8] Show the top five products within each selected region.
- [tableau-practical-dashboard-tasks-9] Explain and reproduce a filter that changes a table calculation.

### Scenario and consecutive followups

- [tableau-scenario-and-consecutive-followups-1] A FIXED calculation ignores a dimension filter. How would you investigate?
- [tableau-scenario-and-consecutive-followups-2] A joined target table duplicates sales. How would you preserve each table's grain?
- [tableau-scenario-and-consecutive-followups-3] Round 1: Build a regional sales dashboard.
- [tableau-scenario-and-consecutive-followups-4] Round 2: Add a top N control that responds to the selected region.
- [tableau-scenario-and-consecutive-followups-5] Round 3: Add a percent of total calculation and explain which filters affect it.

## Excel

### Theory

- [excel-theory-1] When would you use XLOOKUP, VLOOKUP or INDEX with MATCH?
- [excel-theory-2] What is the difference between relative, absolute and mixed references?
- [excel-theory-3] How do SUMIFS and COUNTIFS apply multiple conditions?
- [excel-theory-4] When would you use a PivotTable versus a formula?
- [excel-theory-5] How do Excel tables and structured references work?
- [excel-theory-6] What causes a lookup to return the wrong match?
- [excel-theory-7] How do IFERROR and explicit error handling differ?
- [excel-theory-8] What are Power Query steps and refreshable transformations?
- [excel-theory-9] How do you identify dates stored as text?
- [excel-theory-10] How do you prevent duplicate records from inflating a report?

### Practical formulas and workbook tasks

- [excel-practical-formulas-and-workbook-tasks-1] Use XLOOKUP to bring product category into an order table.
- [excel-practical-formulas-and-workbook-tasks-2] Calculate revenue by region and month with SUMIFS.
- [excel-practical-formulas-and-workbook-tasks-3] Count completed orders for each customer with COUNTIFS.
- [excel-practical-formulas-and-workbook-tasks-4] Build a PivotTable showing monthly revenue and add a slicer.
- [excel-practical-formulas-and-workbook-tasks-5] Use INDEX and MATCH to retrieve a value from a two way table.
- [excel-practical-formulas-and-workbook-tasks-6] Flag duplicate order IDs with conditional formatting.
- [excel-practical-formulas-and-workbook-tasks-7] Clean extra spaces and inconsistent casing in customer names.
- [excel-practical-formulas-and-workbook-tasks-8] Use Power Query to append monthly files and refresh the result.
- [excel-practical-formulas-and-workbook-tasks-9] Calculate month over month growth while handling a zero prior value.
- [excel-practical-formulas-and-workbook-tasks-10] Create a dynamic list of unique customers where supported.

### Scenario and consecutive followups

- [excel-scenario-and-consecutive-followups-1] A lookup returns an unexpected customer. How do you check duplicates and match mode?
- [excel-scenario-and-consecutive-followups-2] A PivotTable omits new rows after refresh. What would you inspect?
- [excel-scenario-and-consecutive-followups-3] Round 1: Build a monthly sales workbook from three CSV files.
- [excel-scenario-and-consecutive-followups-4] Round 2: Product codes have leading zeros. How do you preserve them?
- [excel-scenario-and-consecutive-followups-5] Round 3: A manager adds a new month. How do you make the workbook refresh reliably?

## Analytics, statistics and communication

### Theory

- [analytics-statistics-and-communication-theory-1] Compare mean, median and weighted average.
- [analytics-statistics-and-communication-theory-2] What do variance and standard deviation tell you?
- [analytics-statistics-and-communication-theory-3] How do outliers affect a distribution and a business metric?
- [analytics-statistics-and-communication-theory-4] What does a confidence interval mean?
- [analytics-statistics-and-communication-theory-5] How does correlation differ from causation?
- [analytics-statistics-and-communication-theory-6] Explain selection bias and missing data mechanisms.
- [analytics-statistics-and-communication-theory-7] What is the difference between statistical and practical significance?
- [analytics-statistics-and-communication-theory-8] How would you define a primary metric and guardrail for an experiment?
- [analytics-statistics-and-communication-theory-9] What is Simpson's paradox?
- [analytics-statistics-and-communication-theory-10] How do you distinguish a leading indicator from a lagging indicator?

### Senior scenarios and consecutive case rounds

- [analytics-statistics-and-communication-senior-scenarios-and-consecutive-case-rounds-1] Revenue rose while profit fell. What breakdowns would you investigate?
- [analytics-statistics-and-communication-senior-scenarios-and-consecutive-case-rounds-2] Conversion dropped after a release. How would you distinguish tracking issues from a real change?
- [analytics-statistics-and-communication-senior-scenarios-and-consecutive-case-rounds-3] Two teams report different active user counts. How would you align definitions?
- [analytics-statistics-and-communication-senior-scenarios-and-consecutive-case-rounds-4] A stakeholder requests a dashboard without a clear decision. What would you ask?
- [analytics-statistics-and-communication-senior-scenarios-and-consecutive-case-rounds-5] Round 1: Define activation and retention for a subscription product.
- [analytics-statistics-and-communication-senior-scenarios-and-consecutive-case-rounds-6] Round 2: Events arrive late and users have duplicate IDs. How would you validate the metrics?
- [analytics-statistics-and-communication-senior-scenarios-and-consecutive-case-rounds-7] Round 3: A new cohort looks better but has only two days of data. What would you communicate?
- [analytics-statistics-and-communication-senior-scenarios-and-consecutive-case-rounds-8] Round 4: Present a recommendation, uncertainty and next measurement to leadership.

## Additional interview rounds

### SQL depth

- [additional-interview-rounds-sql-depth-1] How do you distinguish duplicate source rows from legitimate repeated purchases?
- [additional-interview-rounds-sql-depth-2] How would you find gaps and islands in a customer's activity dates?
- [additional-interview-rounds-sql-depth-3] How would you calculate median order value when the database lacks a median function?
- [additional-interview-rounds-sql-depth-4] How do conditional aggregation and a pivot differ?
- [additional-interview-rounds-sql-depth-5] How would you compare each order with the customer's previous order?
- [additional-interview-rounds-sql-depth-6] Write a query to find the longest consecutive purchase streak per customer.
- [additional-interview-rounds-sql-depth-7] Write a query to identify customers who bought every product in a category.
- [additional-interview-rounds-sql-depth-8] Write a query to compare daily sales against the same weekday last week.
- [additional-interview-rounds-sql-depth-9] Explain how a many to many join changes your aggregation.
- [additional-interview-rounds-sql-depth-10] How would you validate a new query against a trusted report?

### Python libraries depth

- [additional-interview-rounds-python-libraries-depth-1] When would you choose NumPy arrays over Python lists?
- [additional-interview-rounds-python-libraries-depth-2] How do NumPy shapes and axes affect an aggregation?
- [additional-interview-rounds-python-libraries-depth-3] How does broadcasting work with a two dimensional array?
- [additional-interview-rounds-python-libraries-depth-4] How would you use pandas resample versus rolling?
- [additional-interview-rounds-python-libraries-depth-5] What does the validate argument to pandas merge check?
- [additional-interview-rounds-python-libraries-depth-6] How would you use categorical types to reduce memory usage?
- [additional-interview-rounds-python-libraries-depth-7] When should a chart use a histogram, box plot or scatter plot?
- [additional-interview-rounds-python-libraries-depth-8] How would you test whether an apparent outlier is a data error?
- [additional-interview-rounds-python-libraries-depth-9] What is the difference between a training set and a test set when building a predictive analysis?
- [additional-interview-rounds-python-libraries-depth-10] How could data leakage affect a scikit-learn model evaluation?
- [additional-interview-rounds-python-libraries-depth-11] Write a pandas pipeline that produces a weekly customer retention table.
- [additional-interview-rounds-python-libraries-depth-12] Use NumPy to compute pairwise differences between daily totals.
- [additional-interview-rounds-python-libraries-depth-13] Use Matplotlib to show revenue and order count in separate labeled plots.
- [additional-interview-rounds-python-libraries-depth-14] Use scipy.stats to compare two groups and explain the test assumptions.

### Power BI depth

- [additional-interview-rounds-power-bi-depth-1] How do you decide between a calculated table and a Power Query table?
- [additional-interview-rounds-power-bi-depth-2] What happens when a measure is evaluated inside an iterator?
- [additional-interview-rounds-power-bi-depth-3] Compare SUM and SUMX using quantity and unit price.
- [additional-interview-rounds-power-bi-depth-4] How would you handle a date table with an inactive relationship?
- [additional-interview-rounds-power-bi-depth-5] Write a DAX measure for revenue per active customer.
- [additional-interview-rounds-power-bi-depth-6] Write a DAX measure for year over year growth with DIVIDE.
- [additional-interview-rounds-power-bi-depth-7] Build a report tooltip that explains a region's revenue decline.
- [additional-interview-rounds-power-bi-depth-8] Investigate a report whose refresh succeeds locally but fails in the service.

### Tableau depth

- [additional-interview-rounds-tableau-depth-1] What is the difference between an aggregate calculation and a row level calculation?
- [additional-interview-rounds-tableau-depth-2] How would you choose between a table calculation and a FIXED expression?
- [additional-interview-rounds-tableau-depth-3] Build a cohort heatmap showing months since first purchase.
- [additional-interview-rounds-tableau-depth-4] Calculate a moving average and specify its addressing and partitioning.
- [additional-interview-rounds-tableau-depth-5] Build a dashboard action that passes selected region and date values to a detail view.
- [additional-interview-rounds-tableau-depth-6] Explain how a context filter can change a top N result.

### Excel depth

- [additional-interview-rounds-excel-depth-1] When would you use FILTER, UNIQUE and SORT together?
- [additional-interview-rounds-excel-depth-2] How would you audit a workbook containing hardcoded assumptions?
- [additional-interview-rounds-excel-depth-3] Build a two criteria lookup and test what happens when no row matches.
- [additional-interview-rounds-excel-depth-4] Use Power Query to unpivot a wide monthly sales file.
- [additional-interview-rounds-excel-depth-5] Build a reconciliation sheet that flags missing and mismatched order IDs.
- [additional-interview-rounds-excel-depth-6] Create a what if analysis for changes in price and demand.

### Senior cross tool case

- [additional-interview-rounds-senior-cross-tool-case-1] Round 1: A subscription business reports a fall in revenue. Define revenue, active subscribers and churn before calculating them.
- [additional-interview-rounds-senior-cross-tool-case-2] Round 2: Write SQL to produce a monthly customer level dataset. How will you handle customers with multiple subscriptions?
- [additional-interview-rounds-senior-cross-tool-case-3] Round 3: Use pandas to check missing months and duplicate customers. Which validation results would you share?
- [additional-interview-rounds-senior-cross-tool-case-4] Round 4: Build a Power BI or Tableau view showing the decline by cohort and region. Which filters should affect the denominator?
- [additional-interview-rounds-senior-cross-tool-case-5] Round 5: Finance supplies a different total in Excel. How would you reconcile timing, refunds and currency conversion?
- [additional-interview-rounds-senior-cross-tool-case-6] Round 6: Leadership asks whether a pricing change caused the decline. What evidence and experiment would you propose?

## Sources and further practice

These resources informed the topic selection. The prompts above are original practice questions.

- [Dataquest analyst interview preparation](https://www.dataquest.io/blog/data-analyst-interview-questions-and-answers/)
- [SQLBolt interactive SQL lessons](https://sqlbolt.com/)
- [Python tutorial](https://docs.python.org/3/tutorial/)
- [pandas user guide](https://pandas.pydata.org/docs/user_guide/)
- [Microsoft Power BI analyst study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300)
- [Tableau order of operations](https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm)
- [Tableau filters and LOD expressions](https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_lod_filters.htm)
- [Excel XLOOKUP](https://support.microsoft.com/en-gb/excel/functions/xlookup-function)
