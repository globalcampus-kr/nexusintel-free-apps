'use strict';
// Offline CSV reader for CSV Split. Every cell is kept as text; nothing is evaluated.
function parseCSV(text) {
  text = text.replace(/^\uFEFF/, '');
  const rows = []; let row = [], field = '', quoted = false, closed = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"') { if (text[i+1] === '"') { field += '"'; i++; } else { quoted = false; closed = true; } } else field += c; continue; }
    if (closed && c !== ',' && c !== '\n' && c !== '\r') throw Error('invalid_csv');
    if (c === '"') { if (field || closed) throw Error('invalid_csv'); quoted = true; }
    else if (c === ',') { row.push(field); field = ''; closed = false; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i+1] === '\n') i++; if (field || row.length || closed) { row.push(field); rows.push(row); } row = []; field = ''; closed = false; } // fully blank lines are skipped
    else field += c;
  }
  if (quoted) throw Error('invalid_csv');
  if (field || row.length || closed) { row.push(field); rows.push(row); }
  if (!rows.length || rows[0].some(x => !x) || new Set(rows[0]).size !== rows[0].length) throw Error('invalid_header');
  if (rows.length > 10001 || rows[0].length > 100) throw Error('too_large');
  if (rows.some(r => r.length !== rows[0].length)) throw Error('row_width');
  return rows;
}
if (typeof module !== 'undefined') module.exports = {parseCSV};
