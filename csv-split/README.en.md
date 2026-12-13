# CSV Split

Extract the files together and open CSVSplit.html in desktop Chrome or Edge. Choose a UTF-8 comma-separated CSV and data rows per file, then select Split file. Each part shows its first three lines (header included) and downloads as `originalname-001.csv`. The fictional example splits three data rows into parts of two and one; the header repeats in each part.

Files remain on your device and the original is unchanged. Limits: 5 MiB, 10,000 data rows, 100 columns and 100 output files. Headers must be nonempty and unique; blank lines are skipped. XLSX, tab-separated data and other encodings are unsupported. Formula-leading spreadsheet cells receive an apostrophe; review the result before importing.
