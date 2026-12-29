export const referenceExamples = {
  'additional-interview-rounds-sql-depth-6': `WITH days AS (
  SELECT DISTINCT customer_id, order_date FROM Orders WHERE status = 'Completed'
), numbered AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date) AS rn FROM days
), islands AS (
  SELECT *, julianday(order_date) - rn AS island FROM numbered
), lengths AS (
  SELECT customer_id, island, COUNT(*) AS days FROM islands GROUP BY customer_id, island
)
SELECT customer_id, MAX(days) AS longest_streak FROM lengths GROUP BY customer_id;`,
  'additional-interview-rounds-sql-depth-7': `SELECT o.customer_id
FROM Orders o JOIN OrderItems i ON i.order_id = o.order_id
JOIN Products p ON p.product_id = i.product_id
WHERE o.status = 'Completed' AND p.category = 'Office'
GROUP BY o.customer_id
HAVING COUNT(DISTINCT p.product_id) = (
  SELECT COUNT(*) FROM Products WHERE category = 'Office'
);`,
  'additional-interview-rounds-sql-depth-8': `WITH daily AS (
  SELECT o.order_date AS day, SUM(i.quantity * i.unit_price) AS revenue
  FROM Orders o JOIN OrderItems i ON i.order_id = o.order_id
  WHERE o.status = 'Completed' GROUP BY o.order_date
)
SELECT a.day, a.revenue, b.revenue AS prior_week
FROM daily a LEFT JOIN daily b ON b.day = date(a.day, '-7 days')
ORDER BY a.day;`,
  'python-libraries-for-analysis-practical-coding-10': `import pandas as pd
import matplotlib.pyplot as plt

orders = pd.DataFrame(tables["Orders"])
orders["month"] = pd.to_datetime(orders["order_date"]).dt.to_period("M")
monthly = orders.groupby("month")["order_id"].count()
monthly.plot(title="Orders by month", xlabel="Month", ylabel="Orders")
plt.tight_layout()
plt.show()`,
  'python-libraries-for-analysis-practical-coding-11': `import pandas as pd

columns = ["order_id", "order_date"]
parquet = pd.read_parquet("orders.parquet", columns=columns)
csv = pd.read_csv("orders.csv", usecols=columns)
print(parquet.memory_usage(deep=True).sum())
print(csv.memory_usage(deep=True).sum())`,
  'additional-interview-rounds-python-libraries-depth-11': `import pandas as pd

orders = pd.DataFrame(tables["Orders"]).query("status == 'Completed'")
orders["week"] = pd.to_datetime(orders["order_date"]).dt.to_period("W-SUN").dt.start_time
activity = orders[["customer_id", "week"]].drop_duplicates()
activity["cohort"] = activity.groupby("customer_id")["week"].transform("min")
activity["age"] = ((activity["week"] - activity["cohort"]).dt.days // 7)
counts = activity.groupby(["cohort", "age"])["customer_id"].nunique()
sizes = counts.xs(0, level="age")
print(counts.div(sizes, level="cohort").unstack("age"))`,
  'additional-interview-rounds-python-libraries-depth-12': `import numpy as np

daily_totals = np.array([120, 150, 110])
print(daily_totals[:, None] - daily_totals[None, :])`,
  'additional-interview-rounds-python-libraries-depth-14': `from scipy import stats

east = [120, 150, 110, 135]
west = [90, 105, 100, 115]
print(stats.ttest_ind(east, west, equal_var=False))`,
  'power-bi-practical-dax-and-report-tasks-1': `Date = CALENDAR(MIN(Orders[order_date]), MAX(Orders[order_date]))`,
  'power-bi-practical-dax-and-report-tasks-2': `Revenue = SUMX(OrderItems, OrderItems[quantity] * OrderItems[unit_price])
Orders Count = DISTINCTCOUNT(Orders[order_id])
Average Order Value = DIVIDE([Revenue], [Orders Count])`,
  'power-bi-practical-dax-and-report-tasks-3': `Previous Month = CALCULATE([Revenue], DATEADD('Date'[Date], -1, MONTH))
MoM Growth = DIVIDE([Revenue] - [Previous Month], [Previous Month])`,
  'power-bi-practical-dax-and-report-tasks-4': `Revenue YTD = TOTALYTD([Revenue], 'Date'[Date])`,
  'power-bi-practical-dax-and-report-tasks-5': `Selected Region Share =
DIVIDE([Revenue], CALCULATE([Revenue], ALLSELECTED(Region[region])))`,
  'power-bi-practical-dax-and-report-tasks-6': `Shipping Revenue =
CALCULATE([Revenue], USERELATIONSHIP(Orders[ship_date], 'Date'[Date]))`,
  'power-bi-practical-dax-and-report-tasks-7': `Retention = DIVIDE([Active Cohort Customers], [Cohort Size])`,
  'additional-interview-rounds-power-bi-depth-5': `Revenue per Active Customer = DIVIDE([Revenue], [Active Customers])`,
  'additional-interview-rounds-power-bi-depth-6': `Prior Year = CALCULATE([Revenue], SAMEPERIODLASTYEAR('Date'[Date]))
YoY Growth = DIVIDE([Revenue] - [Prior Year], [Prior Year])`,
  'tableau-practical-dashboard-tasks-2': `IF SUM([Revenue]) != 0 THEN SUM([Profit]) / SUM([Revenue]) END`,
  'tableau-practical-dashboard-tasks-4': `{ FIXED [Customer ID] : MIN([Order Date]) }`,
  'tableau-practical-dashboard-tasks-6': `CASE [Metric Parameter]
WHEN "Revenue" THEN SUM([Revenue])
WHEN "Profit" THEN SUM([Profit])
END`,
  'additional-interview-rounds-tableau-depth-4': `WINDOW_AVG(SUM([Revenue]), -6, 0)`,
  'excel-practical-formulas-and-workbook-tasks-1': '=XLOOKUP([@product_id],Products[product_id],Products[category],"Not found")',
  'excel-practical-formulas-and-workbook-tasks-2': '=SUMIFS(Sales[Revenue],Sales[Region],H2,Sales[Date],">="&I2,Sales[Date],"<"&EDATE(I2,1))',
  'excel-practical-formulas-and-workbook-tasks-3': '=COUNTIFS(Orders[customer_id],A2,Orders[status],"Completed")',
  'excel-practical-formulas-and-workbook-tasks-5': '=INDEX(B2:E5,MATCH(H2,A2:A5,0),MATCH(H3,B1:E1,0))',
  'excel-practical-formulas-and-workbook-tasks-7': '=PROPER(TRIM(CLEAN(A2)))',
  'excel-practical-formulas-and-workbook-tasks-9': '=IF(B2=0,"",(B3-B2)/B2)',
  'excel-practical-formulas-and-workbook-tasks-10': '=SORT(UNIQUE(Orders[customer_id]))',
  'additional-interview-rounds-excel-depth-3': '=XLOOKUP(1,(A2:A100=H2)*(B2:B100=H3),C2:C100,"Not found")',
};
