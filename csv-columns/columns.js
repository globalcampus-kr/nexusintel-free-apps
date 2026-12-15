'use strict';
const parse = typeof module !== 'undefined' ? require('./csv-parser').parseCSV : parseCSV;
function selectColumns(text, indices) {
  const rows = parse(text);
  if (rows.length < 2) throw Error('no_data');
  if (!indices.length || new Set(indices).size !== indices.length || indices.some(i => !Number.isInteger(i) || i < 0 || i >= rows[0].length)) throw Error('invalid_selection');
  const cell = value => {
    if (/^[\t\r\n ]*[=+@\-]/.test(value)) value = "'" + value;
    return '"' + value.replace(/"/g, '""') + '"';
  };
  return rows.map(row => indices.map(i => cell(row[i])).join(',')).join('\r\n') + '\r\n';
}
if (typeof module !== 'undefined') module.exports = {selectColumns};
