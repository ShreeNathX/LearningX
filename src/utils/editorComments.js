// Older saved starter templates can contain a literal backslash followed by n.
// Restore line breaks in comment lines without changing strings in user code.
export function normalizeEditorComments(code) {
  return (code || '').replace(/^[ \t]*(?:--|#)[^\r\n]*/gm, (comment) =>
    comment.replace(/\\n/g, '\n')
  );
}
