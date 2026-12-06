# NexusIntel Free Apps

## Folder Map 1.0.0

Folder Map shows which subfolders take up the most space before you archive a project. It runs locally on Windows, reads file lengths and displays groups from largest to smallest. It has no cleanup or delete command.

[Download and verify Folder Map](https://nexusintel-report.com/apps/en/folder-map/download/) · [Request a tool](https://nexusintel-report.com/apps/en/request/) · [한국어 사용 안내](https://nexusintel-report.com/apps/folder-map/)

1. Extract the release ZIP and run FolderMap.exe.
2. Choose a local folder. The table shows total bytes, file counts and skipped entries for each immediate subfolder.
3. Select a large subfolder to see what it contains. Use Cancel to stop a long scan.

Files at the top level appear in a separate group. Links and unreadable entries are skipped. Hard-linked files count once per path. Totals describe logical file lengths. They can differ from space allocated on disk.

The ZIP contains the executable, the C# source and the MIT license. The unsigned executable can trigger a Windows publisher warning. Compare the ZIP's SHA-256 with the value on the download page.

### Build from source

On Windows with the .NET Framework 4.x compiler, run this command in PowerShell from the source directory.

```powershell
& "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /optimize+ /codepage:65001 /reference:System.Windows.Forms.dll /reference:System.Drawing.dll /out:FolderMap.exe FolderMap.cs
```

For a tab-separated scan in a pipeline, use `FolderMap.exe --scan <folder>`. File sizes are bytes.
