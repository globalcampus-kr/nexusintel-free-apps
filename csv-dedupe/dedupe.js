'use strict';
function dedupeCSV(text, columns) {
  const rows = parseCSV(text);
  if (rows.length < 2) throw Error('no_rows');
  if (!Array.isArray(columns) || !columns.length || new Set(columns).size !== columns.length || columns.some(i => !Number.isInteger(i) || i < 0 || i >= rows[0].length)) throw Error('invalid_columns');
  const seen = new Set(), kept = [], duplicates = [];
  for (const row of rows.slice(1)) {
    const key = JSON.stringify(columns.map(i => row[i]));
    if (seen.has(key)) duplicates.push(row); else { seen.add(key); kept.push(row); }
  }
  const cell = value => { let s = String(value); if (/^[\s\u0000-\u001f]*[=+@\-\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  const csv = data => '\uFEFF' + [rows[0], ...data].map(row => row.map(cell).join(',')).join('\r\n') + '\r\n';
  return {kept, duplicates, keptCSV: csv(kept), duplicatesCSV: csv(duplicates)};
}
if (typeof module !== 'undefined') { globalThis.parseCSV = require('./csv-parser.js').parseCSV; module.exports = {dedupeCSV}; }
