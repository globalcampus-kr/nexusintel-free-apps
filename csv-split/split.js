'use strict';
function splitCSV(text, size) {
  if (!Number.isInteger(size) || size < 1 || size > 10000) throw Error('invalid_size');
  const rows = parseCSV(text), data = rows.slice(1);
  if (!data.length) throw Error('no_rows');
  if (Math.ceil(data.length / size) > 100) throw Error('too_many_parts');
  const cell = value => { let s = String(value); if (/^[\s\u0000-\u001f]*[=+@\-\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  const parts = [];
  for (let i = 0; i < data.length; i += size) {
    const part = [rows[0], ...data.slice(i, i + size)];
    parts.push({count: part.length - 1, csv: part.map(r => r.map(cell).join(',')).join('\r\n') + '\r\n'});
  }
  return parts;
}
if (typeof module !== 'undefined') { globalThis.parseCSV = require('./csv-parser.js').parseCSV; module.exports = {splitCSV}; }
