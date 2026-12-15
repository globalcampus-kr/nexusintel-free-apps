# CSV Column Picker 1.0.0

Open `CSVColumns.html` in desktop Chrome or Edge. Choose a UTF-8 CSV or load the fictional example, select the columns to keep, check the preview, and download a new CSV (`originalname-selected.csv`, or `selected-columns.csv` for the fictional example). The original file is unchanged. Use the language buttons in the top corner to switch between English and Korean.

Files must be comma-separated UTF-8 with unique, nonempty headers and consistent row widths. Limits: 5 MiB, 10,000 data rows and 100 columns. Completely blank lines are skipped. Output is comma-separated UTF-8 with BOM. To guard against spreadsheet formula execution, cells starting with formula characters (`=`, `+`, `-` or `@`, including negative numbers) receive a leading apostrophe; review those cells before using them as numbers. Spreadsheet software may also reformat leading-zero IDs unless imported as text. Your file never leaves the device.

Fictional example: keep `id` and `name` from `id,name,internal_note` to export a clean two-column CSV without `internal_note`. No example data comes from a customer. Source files and the MIT license are included.
