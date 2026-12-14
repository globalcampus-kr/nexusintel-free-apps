# CSV Duplicate Review

Open `CSVDedupe.html` in desktop Chrome or Edge. Choose a CSV or the fictional example, select matching columns, review the counts and download the kept and duplicate rows separately. The original file is not modified.

Input must be comma-separated UTF-8 CSV with a header: at most 5 MiB, 10,000 data rows and 100 columns. Matching is exact, including case and spaces. The first match is kept; later matches are separated. XLSX, fuzzy matching and preservation of original quote formatting are not supported. Formula-like values are prefixed with an apostrophe. Blank lines are skipped. Review both files before importing.

Fictional example: `A,Apple`, `B,Pear`, `A,Apple` yields two kept rows and one duplicate.
