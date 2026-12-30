const quoteIdentifier = (name) => '"' + name.replaceAll('"', '""') + '"';

// Build the same tables that the learner sees, for every test fixture.
export function createPracticeDatabase(SQL, schemaSql, displaySchema) {
  const source = new SQL.Database();
  let projected;
  try {
    if (schemaSql?.trim()) source.run(schemaSql);
    if (!Array.isArray(displaySchema)) return source;

    projected = new SQL.Database();
    for (const table of displaySchema) {
      const name = quoteIdentifier(table.table);
      const columns = table.columns.map((definition) => quoteIdentifier(definition.split(/\s+/)[0]));
      projected.run('CREATE TABLE ' + name + ' (' + table.columns.join(', ') + ');');
      const rows = source.exec('SELECT ' + columns.join(', ') + ' FROM ' + name)[0]?.values || [];
      const insert = projected.prepare('INSERT INTO ' + name + ' (' + columns.join(', ') +
        ') VALUES (' + columns.map(() => '?').join(', ') + ')');
      try {
        for (const row of rows) insert.run(row);
      } finally {
        insert.free();
      }
    }
    source.close();
    return projected;
  } catch (error) {
    source.close();
    projected?.close();
    throw error;
  }
}
