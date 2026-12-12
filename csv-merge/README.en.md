# CSV Merge

Combine two to ten UTF-8 comma-separated CSV files on your device. Download and extract the archive, keep its files together, and open CSVMerge.html in a current desktop Chrome or Edge. Select files and choose Merge files, or try the fictional example. Download the combined CSV.

Fictional example: `id,name` with `1,A`, plus `name,id` with `B,2`, produces `id,name` with `1,A` and `2,B`. Headers are matched exactly and missing columns are empty. Rows are kept in selected file order. No files are uploaded.

Limits: 5 MiB, 10,000 data rows and 100 columns per file; 20,000 total rows and 100 distinct columns. Only the first 50 result rows are displayed. Empty or duplicate headers, malformed quoting and inconsistent row widths are rejected. Empty lines are skipped. XLSX, other encodings and delimiters, joins and deduplication are unsupported. Spreadsheet-formula-like values receive a leading apostrophe in the downloaded CSV, which changes those values; check before import. Free, no subscription or account.
