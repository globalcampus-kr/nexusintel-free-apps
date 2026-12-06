using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.IO;
using System.Security;
using System.Threading;
using System.Windows.Forms;
using System.Reflection;

[assembly: AssemblyTitle("NexusIntel Folder Map")]
[assembly: AssemblyVersion("1.0.0.0")]

public sealed class Entry
{
    public string Name;
    public long Bytes, Files, Skipped;
}

public static class FolderMap
{
    static bool Expected(Exception ex)
    {
        return ex is IOException || ex is UnauthorizedAccessException || ex is SecurityException;
    }

    static void Count(string first, Entry entry, CancellationToken cancel)
    {
        var pending = new Stack<string>();
        pending.Push(first);
        while (pending.Count > 0)
        {
            cancel.ThrowIfCancellationRequested();
            var path = pending.Pop();
            try
            {
                var flags = File.GetAttributes(path);
                if ((flags & FileAttributes.ReparsePoint) != 0) { entry.Skipped++; continue; }
                if ((flags & FileAttributes.Directory) == 0)
                {
                    entry.Bytes += new FileInfo(path).Length;
                    entry.Files++;
                    continue;
                }
                foreach (var child in Directory.EnumerateFileSystemEntries(path)) pending.Push(child);
            }
            catch (Exception ex) { if (!Expected(ex)) throw; entry.Skipped++; }
        }
    }

    public static List<Entry> Scan(string root, CancellationToken cancel)
    {
        if ((File.GetAttributes(root) & FileAttributes.ReparsePoint) != 0)
            throw new IOException("Choose a folder that is not a link.");
        var rows = new List<Entry>();
        var loose = new Entry {Name = "[Files in this folder]"};
        foreach (var path in Directory.EnumerateFileSystemEntries(root))
        {
            cancel.ThrowIfCancellationRequested();
            FileAttributes flags;
            try { flags = File.GetAttributes(path); }
            catch (Exception ex) { if (!Expected(ex)) throw; loose.Skipped++; continue; }
            var row = loose;
            if ((flags & FileAttributes.Directory) != 0)
            {
                row = new Entry {Name = Path.GetFileName(path)};
                rows.Add(row);
            }
            Count(path, row, cancel);
        }
        if (loose.Files + loose.Skipped > 0) rows.Add(loose);
        rows.Sort(delegate(Entry a, Entry b) {
            int size = b.Bytes.CompareTo(a.Bytes);
            return size != 0 ? size : StringComparer.Ordinal.Compare(a.Name, b.Name);
        });
        return rows;
    }

    [STAThread]
    public static int Main(string[] args)
    {
        if (args.Length > 0)
        {
            if (args.Length != 2 || args[0] != "--scan") return 2;
            try
            {
                using (var output = new StreamWriter(Console.OpenStandardOutput(), new System.Text.UTF8Encoding(false)))
                {
                    output.WriteLine("Bytes\tFiles\tSkipped\tName");
                    foreach (var row in Scan(args[1], CancellationToken.None))
                        output.WriteLine("{0}\t{1}\t{2}\t{3}", row.Bytes, row.Files, row.Skipped, row.Name);
                }
                return 0;
            }
            catch (Exception ex) { Console.Error.WriteLine(ex.Message); return 1; }
        }
        Application.EnableVisualStyles();
        Application.Run(new MapWindow());
        return 0;
    }
}

public sealed class MapWindow : Form
{
    readonly Button choose = new Button {Text = "Choose folder…", AutoSize = true};
    readonly Button stop = new Button {Text = "Cancel", Enabled = false, AutoSize = true};
    readonly Label status = new Label {Text = "Choose a local folder to measure its contents.", AutoSize = true};
    readonly ListView table = new ListView {View = View.Details, Dock = DockStyle.Fill, FullRowSelect = true};
    CancellationTokenSource current;

    public MapWindow()
    {
        Text = "Folder Map · NexusIntel"; Width = 780; Height = 470;
        var bar = new FlowLayoutPanel {Dock = DockStyle.Top, AutoSize = true, Padding = new Padding(8)};
        bar.Controls.AddRange(new Control[] {choose, stop, status});
        table.Columns.Add("Folder", 310); table.Columns.Add("Bytes", 150);
        table.Columns.Add("Files", 95); table.Columns.Add("Skipped", 95);
        Controls.Add(table); Controls.Add(bar);
        choose.Click += delegate { StartScan(); };
        stop.Click += delegate { if (current != null) current.Cancel(); };
        FormClosing += delegate { if (current != null) current.Cancel(); };
    }

    void StartScan()
    {
        using (var picker = new FolderBrowserDialog {ShowNewFolderButton = false,
            Description = "Choose a local folder. Folder Map reads sizes and skips links."})
        {
            if (picker.ShowDialog(this) != DialogResult.OK) return;
            var root = picker.SelectedPath;
            current = new CancellationTokenSource();
            var token = current.Token;
            table.Items.Clear(); choose.Enabled = false; stop.Enabled = true; status.Text = "Scanning…";
            var worker = new BackgroundWorker();
            worker.DoWork += delegate(object sender, DoWorkEventArgs e) {
                try { e.Result = FolderMap.Scan(root, token); }
                catch (OperationCanceledException) { e.Cancel = true; }
            };
            worker.RunWorkerCompleted += delegate(object sender, RunWorkerCompletedEventArgs e) {
                worker.Dispose(); current.Dispose(); current = null;
                if (IsDisposed || Disposing) return;
                choose.Enabled = true; stop.Enabled = false;
                if (e.Cancelled) { status.Text = "Scan cancelled."; return; }
                if (e.Error != null) { status.Text = e.Error.Message; return; }
                var rows = (List<Entry>) e.Result;
                table.BeginUpdate();
                foreach (var row in rows) table.Items.Add(new ListViewItem(new string[] {
                    row.Name, row.Bytes.ToString("N0"), row.Files.ToString("N0"), row.Skipped.ToString("N0")}));
                table.EndUpdate();
                status.Text = rows.Count == 0 ? "This folder is empty." : rows.Count + " groups · largest first";
            };
            worker.RunWorkerAsync();
        }
    }
}
