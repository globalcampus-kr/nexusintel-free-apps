# NexusIntel Free Apps

## CSV Compare 1.0.0

Compare two CSV exports by a unique ID column and see which records were added, removed or changed. Runs offline in desktop Chrome or Edge. Files are not uploaded and the originals are not changed.

[Download the ZIP and verify its checksum](https://nexusintel-report.com/apps/en/csv-compare/download/) · [Korean guide](https://nexusintel-report.com/apps/csv-compare/)

1. Extract the ZIP and keep CSVCompare.html, csv-compare.js, ui.js and style.css together.
2. Open CSVCompare.html, choose the earlier and later UTF-8 CSV and type the exact ID column name.
3. Read the differences or download them as CSV.

Example with made-up data: A1 price changes from 5 to 6, A2 is removed and A3 is added.

Limits: up to 5 MiB, 10,000 data rows and 100 columns per file. Both files need the same column names and nonempty unique IDs. Added and removed records show the ID only. Exported cells that start like a spreadsheet formula get an apostrophe prefix. XLSX is not supported.

## PDF Merge & Split 1.0.1

Join several PDFs, keep only the pages you need, or split every N pages. Runs offline in desktop Chrome or Edge. Nothing is uploaded and the originals are not changed.

[Download the ZIP and verify its checksum](https://nexusintel-report.com/apps/en/pdf-merge-split/download/) · [Korean guide](https://nexusintel-report.com/apps/pdf-merge-split/)

Example with made-up files: pages 1,3 of a 3-page contract plus a 2-page appendix become one 4-page PDF.

Password-protected PDFs are not supported. Bookmarks and titles are dropped, fillable forms stop working as forms, and digital signatures stop being valid. PdfMergeSplit.html includes pdf-lib 1.17.1; see THIRD_PARTY_NOTICES.txt.

## Image Resizer 1.0.1

Resize a batch of photos and save them as JPEG, PNG or WebP without uploading them. [Download](https://nexusintel-report.com/apps/en/image-resizer/download/) · [Korean guide](https://nexusintel-report.com/apps/image-resizer/)

## Duplicate File Finder 1.0.1

List files with identical contents before a backup or cleanup, even when their names differ. Runs offline in desktop Chrome or Edge. Nothing is deleted or moved.

[Download the ZIP and verify its checksum](https://nexusintel-report.com/apps/en/duplicate-finder/download/) · [Korean guide](https://nexusintel-report.com/apps/duplicate-finder/)

1. Extract the ZIP and open DuplicateFinder.html.
2. Choose a folder and press Scan. Files with the same size are compared by SHA-256.
3. Read the groups or export a CSV. Check the originals before deleting anything.

Example with made-up files: `a.txt` and `sub/b.txt` that both contain `hello` appear in group 1. A different file of the same size does not.

Files over 64 MiB and read errors are listed as skipped. Empty folders and unreadable files may be missing. DuplicateFinder.html is the complete source (MIT).

## Folder Map 1.1.0

See which subfolders contain the most bytes before archiving a project. Folder Map totals file counts and sizes locally in desktop Edge or Chrome. No installation or account is required.

[Use in your browser](https://nexusintel-report.com/apps/folder-map/open/) · [Download the offline ZIP and verify its checksum](https://nexusintel-report.com/apps/en/folder-map/download/) · [Request a tool](https://nexusintel-report.com/apps/en/request/) · [Korean guide](https://nexusintel-report.com/apps/folder-map/)

1. Extract the release ZIP and open FolderMap.html in your browser.
2. Choose a folder. The largest subfolder appears first. Files directly inside the selected folder appear together.
3. Choose another folder to inspect its contents. Empty directories and unreadable files may be absent from the browser selection. Totals describe logical file lengths.

The HTML file contains all the source code and works offline. It reads file paths and sizes, does not read their contents, and makes no network requests. The ZIP also includes the MIT license.

### Previous Windows executable

Distribution of the 1.0.0 executable is paused. Bkav Pro and Elastic flagged the original ZIP. Leave any flagged executable unopened. [Original scan report](https://www.virustotal.com/gui/file/7080c0f866a432f7389c86641a06f697fbe4e650bb3ea462c1c4d27c3d9135dc/detection)
