'use strict';
const $ = id => document.getElementById(id);
const words = {
  en: {
    navLabel: 'Language',
    title: 'CSV Column Picker',
    intro: 'Choose the columns to keep, check the preview, and save a new CSV. Your file stays on this device.',
    limits: 'UTF-8 comma-separated CSV with unique, nonempty headers. Up to 5 MiB, 10,000 data rows and 100 columns. Formula-like cells (starting with =, +, - or @) receive a leading apostrophe.',
    filelabel: 'Choose CSV',
    nofile: 'No file chosen',
    example: 'Load fictional example',
    sampleName: 'Fictional example',
    legend: 'Columns to keep',
    all: 'Select all',
    none: 'Clear all',
    download: 'Download CSV',
    empty: 'Select at least one column to export.',
    loaded: (r, c) => `${r} data ${r === 1 ? 'row' : 'rows'}, ${c} ${c === 1 ? 'column' : 'columns'} loaded.`,
    sample: 'Fictional example loaded (2 data rows, 3 columns).',
    invalid: 'Could not read this CSV. Check UTF-8 encoding, unique headers, consistent row widths and the 5 MiB / 10,000-row / 100-column limits.',
    count: (k, total) => `Keeping ${k} of ${total} ${total === 1 ? 'column' : 'columns'}`,
    preview: 'Preview (header + up to 4 data rows):'
  },
  ko: {
    navLabel: '언어 전환',
    title: 'CSV 열 선택',
    intro: '남길 열만 골라 미리 본 뒤 새 CSV로 저장합니다. 파일은 이 기기 안에서만 처리됩니다.',
    limits: '열 제목이 비어 있지 않고 중복되지 않은 UTF-8 쉼표 구분 CSV만 지원합니다. 최대 5 MiB, 데이터 1만 행, 100열입니다. 수식으로 시작하는 셀(=, +, -, @) 앞에는 작은따옴표를 붙입니다.',
    filelabel: 'CSV 선택',
    nofile: '선택된 파일 없음',
    example: '가상 예시 불러오기',
    sampleName: '가상 예시',
    legend: '남길 열 선택',
    all: '전체 선택',
    none: '전체 해제',
    download: 'CSV 저장',
    empty: '내보낼 열을 하나 이상 선택하세요.',
    loaded: (r, c) => `데이터 ${r}행, ${c}열을 불러왔습니다.`,
    sample: '가상 예시를 불러왔습니다 (데이터 2행, 3열).',
    invalid: 'CSV를 읽지 못했습니다. UTF-8 인코딩, 열 제목 중복·누락, 행별 열 수 일치, 크기 한도(5 MiB·데이터 1만 행·100열)를 확인하세요.',
    count: (k, total) => `전체 ${total}열 중 ${k}열 선택`,
    preview: '미리보기 (머리글 + 데이터 앞 4행):'
  }
};

let lang = /^ko\b/i.test(navigator.language || '') ? 'ko' : 'en';
let source = '', rows = null, sample = false, hasError = false, pickedName = '', seq = 0;

function outputName() {
  if (sample || !pickedName) return 'selected-columns.csv';
  const stem = pickedName.replace(/\.csv$/i, '').replace(/[<>:"/\\|?*\x00-\x1f]+/g, '_').replace(/[. ]+$/g, '');
  return (stem || 'selected') + '-selected.csv';
}

function redraw() {
  const t = words[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  $('lang').setAttribute('aria-label', t.navLabel);
  $('en').setAttribute('aria-pressed', String(lang === 'en'));
  $('ko').setAttribute('aria-pressed', String(lang === 'ko'));
  for (const id of ['title', 'intro', 'limits', 'filelabel', 'example', 'legend', 'all', 'none', 'download']) {
    $(id).textContent = t[id];
  }
  $('filename').textContent = sample ? t.sampleName : (pickedName || t.nofile);
  if (hasError) {
    $('status').dataset.error = 'true';
    $('status').textContent = t.invalid;
    $('summary').textContent = '';
    $('download').disabled = true;
    $('preview').hidden = true;
    $('preview').textContent = '';
    return;
  }
  if (!rows) {
    $('status').dataset.error = 'false';
    $('status').textContent = '';
    $('summary').textContent = '';
    $('download').disabled = true;
    $('preview').hidden = true;
    $('preview').textContent = '';
    return;
  }
  const selected = [...document.querySelectorAll('#list input:checked')].map(e => Number(e.value));
  $('status').dataset.error = String(selected.length === 0);
  $('status').textContent = selected.length ? (sample ? t.sample : t.loaded(rows.length - 1, rows[0].length)) : t.empty;
  $('summary').textContent = t.count(selected.length, rows[0].length);
  $('download').disabled = !selected.length;
  if (selected.length) {
    $('preview').hidden = false;
    $('preview').textContent = t.preview + '\n' + selectColumns(source, selected).split('\r\n').filter(Boolean).slice(0, 5).join('\n');
  } else {
    $('preview').hidden = true;
    $('preview').textContent = '';
  }
}

function fail(fileName) {
  source = '';
  rows = null;
  sample = false;
  hasError = true;
  pickedName = fileName || '';
  $('columns').hidden = true;
  $('list').replaceChildren();
  redraw();
}

function load(text, isSample, fileName) {
  try {
    const parsed = parseCSV(text);
    if (parsed.length < 2) throw new Error('no_data');
    source = text;
    rows = parsed;
    sample = isSample;
    hasError = false;
    pickedName = fileName || '';
    $('list').replaceChildren();
    rows[0].forEach((name, i) => {
      const label = document.createElement('label');
      label.className = 'column';
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.value = String(i);
      check.checked = isSample ? i < 2 : true;
      check.addEventListener('change', redraw);
      label.append(check, document.createTextNode(name));
      $('list').append(label);
    });
    $('columns').hidden = false;
    redraw();
  } catch (e) {
    fail(fileName);
  }
}

$('file').addEventListener('change', async e => {
  const turn = ++seq;
  const f = e.target.files[0];
  if (!f) return;
  if (f.size > 5 * 1024 * 1024) {
    fail(f.name);
    return;
  }
  try {
    const buf = await f.arrayBuffer();
    if (turn !== seq) return;
    const text = new TextDecoder('utf-8', { fatal: true }).decode(buf);
    load(text, false, f.name);
  } catch (err) {
    if (turn === seq) fail(f.name);
  }
});

$('example').addEventListener('click', () => {
  ++seq;
  $('file').value = '';
  load('id,name,internal_note\n101,Paper,Example only\n102,"Pen, blue",=1+1\n', true, '');
});

$('all').addEventListener('click', () => {
  document.querySelectorAll('#list input').forEach(el => { el.checked = true; });
  redraw();
});

$('none').addEventListener('click', () => {
  document.querySelectorAll('#list input').forEach(el => { el.checked = false; });
  redraw();
});

for (const l of ['en', 'ko']) {
  $(l).addEventListener('click', () => {
    lang = l;
    redraw();
  });
}

$('download').addEventListener('click', () => {
  if (!rows) return;
  const indices = [...document.querySelectorAll('#list input:checked')].map(e => Number(e.value));
  if (!indices.length) return;
  const url = URL.createObjectURL(new Blob(['\uFEFF', selectColumns(source, indices)], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = outputName();
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

redraw();
