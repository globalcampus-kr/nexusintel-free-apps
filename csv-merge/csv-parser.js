'use strict';
// Offline CSV comparison. Every input is treated as text, never as a formula.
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
function compareCSV(a, b, key) {
  const left = parseCSV(a), right = parseCSV(b), ah = left[0], bh = right[0];
  if (ah.length !== bh.length || ah.some(x => !bh.includes(x))) throw Error('header_mismatch');
  if (!ah.includes(key)) throw Error('missing_key');
  function index(rows) { const h = rows[0], k = h.indexOf(key), m = new Map(); for (const r of rows.slice(1)) { if (!r[k] || m.has(r[k])) throw Error('duplicate_key'); m.set(r[k], r); } return m; }
  const l = index(left), r = index(right), out = [];
  for (const [id, row] of l) {
    if (!r.has(id)) out.push({type:'removed', key:id, column:'', before:'', after:''});
    else for (const col of ah) { const before = row[ah.indexOf(col)], after = r.get(id)[bh.indexOf(col)]; if (before !== after) out.push({type:'changed', key:id, column:col, before, after}); }
  }
  for (const id of r.keys()) if (!l.has(id)) out.push({type:'added', key:id, column:'', before:'', after:''});
  return out;
}
function reportCSV(rows) {
  // Prefix dangerous spreadsheet cells to prevent formula execution on import.
  const cell = x => { x = String(x); if (/^[\s\u0000-\u001f]*[=+@\-\t\r]/.test(x)) x = "'" + x; return '"' + x.replace(/"/g, '""') + '"'; };
  return [['type','key','column','before','after'], ...rows.map(x => [x.type,x.key,x.column,x.before,x.after])].map(r => r.map(cell).join(',')).join('\r\n');
}
if (typeof module !== 'undefined') module.exports = {parseCSV, compareCSV, reportCSV};
