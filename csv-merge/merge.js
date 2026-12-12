'use strict';
function mergeCSV(texts) {
  if (texts.length < 2 || texts.length > 10) throw Error('file_count');
  const tables = texts.map(parseCSV), headers = [], seen = new Set();
  for (const table of tables) for (const h of table[0]) if (!seen.has(h)) { seen.add(h); headers.push(h); }
  if (headers.length > 100 || tables.reduce((n,t)=>n+t.length-1,0) > 20000) throw Error('too_large');
  const rows = [];
  for (const table of tables) { const pos = new Map(table[0].map((h,i)=>[h,i])); for (const row of table.slice(1)) rows.push(headers.map(h => pos.has(h) ? row[pos.get(h)] : '')); }
  return {headers, rows};
}
function exportCSV(result) {
  const cell = value => { let s=String(value); if (/^[\s\u0000-\u001f]*[=+@\-\t\r]/.test(s)) s="'"+s; return '"'+s.replace(/"/g,'""')+'"'; };
  return [result.headers,...result.rows].map(r=>r.map(cell).join(',')).join('\r\n')+'\r\n';
}
if (typeof module !== 'undefined') { const {parseCSV: p} = require('./csv-parser.js'); globalThis.parseCSV=p; module.exports={mergeCSV,exportCSV}; }
