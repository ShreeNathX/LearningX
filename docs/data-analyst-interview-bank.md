# Data analyst interview practice bank

Use this as a study checklist. The questions are original practice prompts based on recurring interview topics and tool documentation. Frequency varies by employer, and no public source provides a complete list of every interview question.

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

- What is the grain of each table? How do primary and foreign keys support it?
- How do WHERE and HAVING differ?
- When does a LEFT JOIN turn into an effective inner join?
- How do COUNT(*), COUNT(column) and COUNT(DISTINCT column) differ?
- How do NULL and three valued logic affect comparisons?
- When can NOT IN behave differently from NOT EXISTS?
- How do UNION and UNION ALL handle duplicates?
- How do CTEs, derived tables and correlated subqueries differ?
- Compare ROW_NUMBER, RANK and DENSE_RANK with tied salaries.
- How do partitioning and ordering affect a window function?
- What is the difference between ROWS and RANGE frames?
- How would you diagnose a slow query using an execution plan?

### Practical SQL

- Find customers who never placed an order.
- Find the second highest distinct salary in each department, including ties.
- Return the top three products by revenue in each region.
- Calculate monthly revenue and month over month growth, including zero denominators.
- Find customers who ordered on three consecutive calendar days.
- Find products sold in every month of a quarter.
- Deduplicate customer records while keeping the most recent record.
- Calculate a running revenue total and a seven day moving average.
- Find each customer's first and most recent completed order.
- Build a monthly signup cohort retention table.
- Calculate conversion from signup to first purchase within 30 days.
- Reconcile regional revenue against targets without multiplying rows.

### Scenario and consecutive followups

- Revenue doubled after a join. How would you identify the duplicated grain?
- Marketing wants inactive customers. How would you define inactivity and handle refunds?
- A report is slow only for large regions. What evidence would you collect?
- Round 1: Calculate weekly revenue by channel.
- Round 2: The interviewer adds cancelled orders and refunds. How does your query change?
- Round 3: They ask for the prior week's revenue and the percentage change. How do you handle a missing week?

## Python fundamentals

### Theory

- Compare lists, tuples, sets and dictionaries for analysis tasks.
- What is the difference between a mutable and immutable object?
- How do shallow and deep copies differ?
- When would you use a generator to read a large file?
- How do exceptions and context managers help a data import?
- What is the difference between an iterator and a reusable collection?
- When should a function return None or raise an exception?

### Practical coding

- Count the frequency of each product category in a list.
- Merge two lists of customer IDs and retain IDs appearing in both.
- Parse a CSV file and report malformed rows separately.
- Flatten a matrix and calculate each row and column total.
- Find the longest run of consecutive daily sales increases.
- Write a function that validates required columns before processing a file.
- Group order records by customer using a dictionary.

### Scenario and consecutive followups

- A daily file contains unexpected date formats. How would you inspect and handle them?
- A file no longer fits in memory. How would you process it in batches?
- Round 1: Write a function to aggregate order revenue.
- Round 2: Some amounts are missing or stored as text. How do you report rejected rows?
- Round 3: The same file arrives twice. How do you make the process repeatable?

## Python libraries for analysis

### pandas and NumPy theory

- Compare a Series and a DataFrame.
- How do loc and iloc select data?
- What is the difference between merge, join and concat?
- How do groupby, agg and transform differ?
- What happens when merge keys are not unique?
- How do you choose between dropping and filling missing values?
- What are vectorization and broadcasting?
- How do nullable dtypes and datetime parsing affect calculations?
- When would you use pivot_table instead of pivot?
- Why can chained assignment produce unexpected results?
- Compare standard deviation, variance and quantiles.

### Practical coding

- Read orders from CSV, parse dates and report rows with invalid dates.
- Merge orders and customers while checking the expected join cardinality.
- Calculate revenue by month and region with groupby.
- Find the top two products per category, including ties.
- Create a pivot table of monthly revenue by region.
- Identify duplicate orders and retain the latest timestamp.
- Fill missing values using a justified group level rule.
- Use NumPy to calculate a standardized score and handle zero variance.
- Calculate a rolling seven day metric after filling missing dates.
- Build a Matplotlib or Seaborn chart showing monthly trends with readable labels.
- Read selected columns from a Parquet file and compare memory usage with CSV.

### Scenario and consecutive followups

- A merge increased the row count unexpectedly. How do you test key uniqueness?
- An analysis gives different totals in pandas and SQL. What do you compare?
- Round 1: Calculate repeat purchase rate per region.
- Round 2: Exclude customers with only cancelled orders and handle missing regions.
- Round 3: Add cohort month and explain why the latest cohort may look weaker.

## Power BI

### Theory

- Explain fact and dimension tables in a star schema.
- How do one to many and many to many relationships differ?
- What is the difference between a measure and a calculated column?
- Explain row context, filter context and context transition.
- What does CALCULATE change in a measure?
- How do ALL, REMOVEFILTERS and ALLSELECTED affect a denominator?
- When would you use Import or DirectQuery?
- How do Power Query transformations differ from DAX calculations?
- What is query folding and why does it matter?
- How do active and inactive date relationships work?
- How would you implement row level security for regional reporting?
- What affects report refresh and visual performance?

### Practical DAX and report tasks

- Build a calendar table and relate it to Orders.
- Create measures for revenue, order count and average order value.
- Calculate prior month revenue and month over month growth.
- Calculate year to date revenue using a date table.
- Create a percentage of selected region total measure.
- Use USERELATIONSHIP to report by shipping date instead of order date.
- Build a customer retention measure for a signup cohort.
- Create a drillthrough page for an individual customer.
- Use Power Query to unpivot monthly target columns.
- Diagnose a slow visual with Performance Analyzer.

### Scenario and consecutive followups

- A card total differs from the sum of displayed rows. How do you explain filter context?
- A manager wants each region to see only its data. How would you test the role?
- Round 1: Build a revenue dashboard with region and date slicers.
- Round 2: Add targets stored at month and region grain. How should the model change?
- Round 3: The total target doubles. How do you diagnose and correct the model?

## Tableau

### Theory

- What is the difference between dimensions and measures?
- How do discrete and continuous fields affect a view?
- Compare live connections and extracts.
- How do relationships, joins and unions differ?
- What do FIXED, INCLUDE and EXCLUDE level of detail expressions do?
- In what order do context, dimension, measure and table calculation filters run?
- How do table calculation addressing and partitioning affect results?
- What is the difference between a parameter and a filter?
- When would you use a set or a group?
- How do dashboard actions support exploration?

### Practical dashboard tasks

- Build a monthly revenue trend with a region filter.
- Create a calculated field for profit margin with a zero denominator check.
- Show each category's percentage of total sales.
- Create a FIXED expression for first purchase date per customer.
- Build a running total and a year over year comparison.
- Create a parameter that switches between revenue and profit.
- Build a dashboard with a filter action and a detail sheet.
- Show the top five products within each selected region.
- Explain and reproduce a filter that changes a table calculation.

### Scenario and consecutive followups

- A FIXED calculation ignores a dimension filter. How would you investigate?
- A joined target table duplicates sales. How would you preserve each table's grain?
- Round 1: Build a regional sales dashboard.
- Round 2: Add a top N control that responds to the selected region.
- Round 3: Add a percent of total calculation and explain which filters affect it.

## Excel

### Theory

- When would you use XLOOKUP, VLOOKUP or INDEX with MATCH?
- What is the difference between relative, absolute and mixed references?
- How do SUMIFS and COUNTIFS apply multiple conditions?
- When would you use a PivotTable versus a formula?
- How do Excel tables and structured references work?
- What causes a lookup to return the wrong match?
- How do IFERROR and explicit error handling differ?
- What are Power Query steps and refreshable transformations?
- How do you identify dates stored as text?
- How do you prevent duplicate records from inflating a report?

### Practical formulas and workbook tasks

- Use XLOOKUP to bring product category into an order table.
- Calculate revenue by region and month with SUMIFS.
- Count completed orders for each customer with COUNTIFS.
- Build a PivotTable showing monthly revenue and add a slicer.
- Use INDEX and MATCH to retrieve a value from a two way table.
- Flag duplicate order IDs with conditional formatting.
- Clean extra spaces and inconsistent casing in customer names.
- Use Power Query to append monthly files and refresh the result.
- Calculate month over month growth while handling a zero prior value.
- Create a dynamic list of unique customers where supported.

### Scenario and consecutive followups

- A lookup returns an unexpected customer. How do you check duplicates and match mode?
- A PivotTable omits new rows after refresh. What would you inspect?
- Round 1: Build a monthly sales workbook from three CSV files.
- Round 2: Product codes have leading zeros. How do you preserve them?
- Round 3: A manager adds a new month. How do you make the workbook refresh reliably?

## Analytics, statistics and communication

### Theory

- Compare mean, median and weighted average.
- What do variance and standard deviation tell you?
- How do outliers affect a distribution and a business metric?
- What does a confidence interval mean?
- How does correlation differ from causation?
- Explain selection bias and missing data mechanisms.
- What is the difference between statistical and practical significance?
- How would you define a primary metric and guardrail for an experiment?
- What is Simpson's paradox?
- How do you distinguish a leading indicator from a lagging indicator?

### Senior scenarios and consecutive case rounds

- Revenue rose while profit fell. What breakdowns would you investigate?
- Conversion dropped after a release. How would you distinguish tracking issues from a real change?
- Two teams report different active user counts. How would you align definitions?
- A stakeholder requests a dashboard without a clear decision. What would you ask?
- Round 1: Define activation and retention for a subscription product.
- Round 2: Events arrive late and users have duplicate IDs. How would you validate the metrics?
- Round 3: A new cohort looks better but has only two days of data. What would you communicate?
- Round 4: Present a recommendation, uncertainty and next measurement to leadership.

## Additional interview rounds

### SQL depth

- How do you distinguish duplicate source rows from legitimate repeated purchases?
- How would you find gaps and islands in a customer's activity dates?
- How would you calculate median order value when the database lacks a median function?
- How do conditional aggregation and a pivot differ?
- How would you compare each order with the customer's previous order?
- Write a query to find the longest consecutive purchase streak per customer.
- Write a query to identify customers who bought every product in a category.
- Write a query to compare daily sales against the same weekday last week.
- Explain how a many to many join changes your aggregation.
- How would you validate a new query against a trusted report?

### Python libraries depth

- When would you choose NumPy arrays over Python lists?
- How do NumPy shapes and axes affect an aggregation?
- How does broadcasting work with a two dimensional array?
- How would you use pandas resample versus rolling?
- What does the validate argument to pandas merge check?
- How would you use categorical types to reduce memory usage?
- When should a chart use a histogram, box plot or scatter plot?
- How would you test whether an apparent outlier is a data error?
- What is the difference between a training set and a test set when building a predictive analysis?
- How could data leakage affect a scikit-learn model evaluation?
- Write a pandas pipeline that produces a weekly customer retention table.
- Use NumPy to compute pairwise differences between daily totals.
- Use Matplotlib to show revenue and order count in separate labeled plots.
- Use scipy.stats to compare two groups and explain the test assumptions.

### Power BI depth

- How do you decide between a calculated table and a Power Query table?
- What happens when a measure is evaluated inside an iterator?
- Compare SUM and SUMX using quantity and unit price.
- How would you handle a date table with an inactive relationship?
- Write a DAX measure for revenue per active customer.
- Write a DAX measure for year over year growth with DIVIDE.
- Build a report tooltip that explains a region's revenue decline.
- Investigate a report whose refresh succeeds locally but fails in the service.

### Tableau depth

- What is the difference between an aggregate calculation and a row level calculation?
- How would you choose between a table calculation and a FIXED expression?
- Build a cohort heatmap showing months since first purchase.
- Calculate a moving average and specify its addressing and partitioning.
- Build a dashboard action that passes selected region and date values to a detail view.
- Explain how a context filter can change a top N result.

### Excel depth

- When would you use FILTER, UNIQUE and SORT together?
- How would you audit a workbook containing hardcoded assumptions?
- Build a two criteria lookup and test what happens when no row matches.
- Use Power Query to unpivot a wide monthly sales file.
- Build a reconciliation sheet that flags missing and mismatched order IDs.
- Create a what if analysis for changes in price and demand.

### Senior cross tool case

- Round 1: A subscription business reports a fall in revenue. Define revenue, active subscribers and churn before calculating them.
- Round 2: Write SQL to produce a monthly customer level dataset. How will you handle customers with multiple subscriptions?
- Round 3: Use pandas to check missing months and duplicate customers. Which validation results would you share?
- Round 4: Build a Power BI or Tableau view showing the decline by cohort and region. Which filters should affect the denominator?
- Round 5: Finance supplies a different total in Excel. How would you reconcile timing, refunds and currency conversion?
- Round 6: Leadership asks whether a pricing change caused the decline. What evidence and experiment would you propose?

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
