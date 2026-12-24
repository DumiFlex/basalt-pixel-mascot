# Real windows to try the app with: two of them, moved about by lines in a file. Used by try.mjs.
param([string]$Dir)
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
Add-Type @"
using System; using System.Runtime.InteropServices;
public static class Win {
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] public static extern void mouse_event(uint f, uint x, uint y, uint d, IntPtr e);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
}
"@
[void][Win]::SetProcessDPIAware()
$script:clicks = 0
$forms = @{}
function New-Window($name, $x, $y, $w, $h, $colour) {
  $f = New-Object System.Windows.Forms.Form
  $f.Text = $name; $f.StartPosition = 'Manual'; $f.Location = "$x,$y"; $f.Size = "$w,$h"; $f.BackColor = $colour
  $f.Add_MouseDown({ $script:clicks++ })
  $forms[$name] = $f
  $f.Show()
}
New-Window 'one' 80 330 420 300 'LightSteelBlue'
New-Window 'two' 580 260 380 260 'Khaki'
$timer = New-Object System.Windows.Forms.Timer
$timer.Interval = 10
$script:steps = New-Object System.Collections.Queue
$timer.Add_Tick({
  if ($script:steps.Count) { $s = $script:steps.Dequeue(); $forms[$s[0]].Location = "$($s[1]),$($s[2])"; return }
  $file = Join-Path $Dir 'do.txt'
  if (!(Test-Path $file)) { return }
  try { $c = (Get-Content $file -Raw -ErrorAction Stop).Trim() -split ' ' } catch { return }
  if (!$c[0]) { return }
  Remove-Item $file
  $out = 'ok'
  try {
    switch ($c[0]) {
      'slide' { # name dx dy steps
        $f = $forms[$c[1]]; $n = [int]$c[4]
        for ($i = 1; $i -le $n; $i++) { $script:steps.Enqueue(@($c[1], [int]($f.Left + [int]$c[2] * $i / $n), [int]($f.Top + [int]$c[3] * $i / $n))) }
      }
      'min' { $forms[$c[1]].WindowState = 'Minimized' }
      'normal' { $f = $forms[$c[1]]; $f.FormBorderStyle = 'Sizable'; $f.WindowState = 'Normal' }
      'max' { $forms[$c[1]].WindowState = 'Maximized' }
      'full' { $f = $forms[$c[1]]; $f.WindowState = 'Normal'; $f.FormBorderStyle = 'None'; $f.WindowState = 'Maximized' }
      'front' { $forms[$c[1]].Activate(); [void][Win]::SetForegroundWindow($forms[$c[1]].Handle) }
      'new' { New-Window $c[1] $c[2] $c[3] 300 200 'LightPink' }
      'close' { $forms[$c[1]].Close(); $forms.Remove($c[1]) }
      'mouse' { [void][Win]::SetCursorPos([int]$c[1], [int]$c[2]) }
      'down' { [Win]::mouse_event(2, 0, 0, 0, [IntPtr]::Zero) }
      'up' { [Win]::mouse_event(4, 0, 0, 0, [IntPtr]::Zero) }
      'wheel' { [Win]::mouse_event(0x800, 0, 0, [BitConverter]::ToUInt32([BitConverter]::GetBytes([int]$c[1]), 0), [IntPtr]::Zero) }
      'keys' { [System.Windows.Forms.SendKeys]::SendWait($c[1]) }
      'shot' {
        $b = [System.Windows.Forms.SystemInformation]::VirtualScreen
        $i = New-Object System.Drawing.Bitmap $b.Width, $b.Height
        $g = [System.Drawing.Graphics]::FromImage($i)
        $g.CopyFromScreen($b.Location, [System.Drawing.Point]::Empty, $b.Size)
        $i.Save($c[1]); $g.Dispose(); $i.Dispose()
      }
      'ask' {
        $fg = [Win]::GetForegroundWindow().ToInt64()
        $out = @{ clicks = $script:clicks; front = $fg; forms = @($forms.Keys | ForEach-Object { @{ name = $_; id = $forms[$_].Handle.ToInt64(); x = $forms[$_].Left; y = $forms[$_].Top } }) } | ConvertTo-Json -Compress -Depth 4
      }
      'quit' { [System.Windows.Forms.Application]::Exit() }
    }
  } catch { $out = "failed: $_" }
  [IO.File]::WriteAllText((Join-Path $Dir 'done.tmp'), $out)
  Move-Item (Join-Path $Dir 'done.tmp') (Join-Path $Dir 'done.txt') -Force
})
$timer.Start()
[System.Windows.Forms.Application]::Run()
