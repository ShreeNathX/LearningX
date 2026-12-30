// Extra fields make projection practice possible even for small source tables.
const id = (name) => ({ name, type: 'INTEGER', value: 'rowid' });
const date = (name) => ({ name, type: 'TEXT', value: "date('2025-01-01', '+' || ((rowid - 1) % 90) || ' days')" });
const labels = (name, values) => ({
  name, type: 'TEXT',
  value: 'CASE ((rowid - 1) % ' + values.length + ') ' +
    values.map((value, index) => "WHEN " + index + " THEN '" + value.replaceAll("'", "''") + "'").join(' ') + ' END',
});
const regions = ['North', 'South', 'East', 'West'];
const names = ['Aarav', 'Aisha', 'Amara', 'Ben', 'Diana', 'Ethan'];
const statuses = ['Completed', 'Pending', 'Cancelled'];
const extras = {
  employee: [labels('name', names)],
  person: [labels('name', names)],
  customers: [labels('region', regions), date('signup_date')],
  orders: [date('order_date'), labels('status', statuses), labels('channel', ['Web', 'Store'])],
  department: [labels('location', ['Mumbai', 'Pune', 'Delhi'])],
  courses: [date('enrollment_date')],
  product: [labels('category', ['Home', 'Office', 'Electronics'])],
  products: [labels('product_name', ['Lamp', 'Shelf', 'Desk'])],
  project: [labels('project_name', ['Atlas', 'Beacon', 'Cedar'])],
  students: [labels('class_name', ['A', 'B', 'C'])],
  subjects: [id('subject_id'), labels('department', ['Science', 'Arts', 'Computing'])],
  examinations: [date('exam_date')],
  signups: [labels('platform', ['Web', 'Mobile'])],
  mynumbers: [id('number_id'), labels('source', ['Batch A', 'Batch B', 'Batch C'])],
  logs: [date('log_date')],
  scores: [labels('exam_name', ['Math', 'Physics', 'Computing'])],
  accounts: [labels('account_type', ['Savings', 'Checking'])],
  company: [labels('location', ['Mumbai', 'Pune', 'Delhi'])],
  tree: [labels('node_value', ['Root', 'Branch', 'Leaf'])],
  users: [labels('country', ['India', 'Canada', 'UK'])],
  followers: [date('followed_at')],
  activities: [labels('store', ['North', 'South', 'East'])],
  visits: [date('visit_date')],
  sales: [id('sale_id')],
  events: [id('event_id')],
  activity: [id('activity_id')],
  segments: [id('segment_id'), labels('description', ['Retail customers', 'Business customers', 'Other customers'])],
  categories: [labels('department', ['Home', 'Office', 'Retail'])],
  departments: [labels('location', ['Mumbai', 'Pune', 'Delhi'])],
  salesnorth: [date('sale_date')],
  salessouth: [date('sale_date')],
};

export function getExtraColumns(table) {
  const existing = new Set(table.columns.map((column) => column.split(/\s+/)[0].toLowerCase()));
  const needed = Math.max(0, 3 - existing.size);
  const columns = (extras[table.table.toLowerCase()] || []).filter((column) => !existing.has(column.name.toLowerCase())).slice(0, needed);
  if (columns.length !== needed) throw new Error('Add practice columns for ' + table.table);
  return columns;
}

export function extraColumnSql(table, columns) {
  const name = '"' + table.replaceAll('"', '""') + '"';
  return columns.map((column) => 'ALTER TABLE ' + name + ' ADD COLUMN "' + column.name + '" ' + column.type +
    ';\nUPDATE ' + name + ' SET "' + column.name + '" = ' + column.value + ';').join('\n');
}
