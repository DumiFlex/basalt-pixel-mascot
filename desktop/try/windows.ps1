# Real windows to try the app with: two of them, moved about by lines in a file. Used by try.mjs.
param([string]$Dir, [switch]$Quiet) # Quiet: no windows at first, and none of them takes the keyboard
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
Add-Type -ReferencedAssemblies System.Windows.Forms @"
using System; using System.Runtime.InteropServices;
public class Still : System.Windows.Forms.Form { protected override bool ShowWithoutActivation { get { return true; } } }
public static class Win {
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] public static extern void mouse_event(uint f, uint x, uint y, uint d, IntPtr e);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern IntPtr SetThreadDpiAwarenessContext(IntPtr c);
  [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int w, int t, uint f);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern IntPtr FindWindow(string c, string t);
  [DllImport("user32.dll")] public static extern int GetWindowLong(IntPtr h, int i);
  [DllImport("user32.dll")] public static extern bool IsWindowArranged(IntPtr h);
  [DllImport("user32.dll")] public static extern void keybd_event(byte key, byte scan, uint f, IntPtr e);
  [StructLayout(LayoutKind.Sequential)] public struct Last { public uint size; public uint time; }
  [DllImport("user32.dll")] static extern bool GetLastInputInfo(ref Last l);
  public static uint Idle() { var l = new Last { size = 8 }; GetLastInputInfo(ref l); return unchecked((uint)Environment.TickCount - l.time) / 1000; }
}
"@
[void][Win]::SetProcessDPIAware()
[void][Win]::SetThreadDpiAwarenessContext([IntPtr](-4)) # real pixels on every screen
$script:clicks = 0
$script:pulls = 0
$script:watched = $false
$script:tops = @()
$forms = @{}
function New-Window($name, $x, $y, $w, $h, $colour) {
  $f = New-Object System.Windows.Forms.Form
  $f.Text = $name; $f.StartPosition = 'Manual'; $f.Location = "$x,$y"; $f.Size = "$w,$h"; $f.BackColor = $colour
  $f.Add_MouseDown({ $script:clicks++ })
  $f.Add_LocationChanged({ if ($script:watched) { $script:tops += $this.Top } })
  $forms[$name] = $f
  $f.Show()
}
if (!$Quiet) {
New-Window 'one' 80 330 420 300 'LightSteelBlue'
New-Window 'two' 580 260 380 260 'Khaki'
}
$timer = New-Object System.Windows.Forms.Timer
$timer.Interval = 10
$script:steps = New-Object System.Collections.Queue
$timer.Add_Tick({
  if ($script:pulls -gt 0) { $script:pulls--; [Win]::mouse_event(1, $script:pull[0], $script:pull[1], 0, [IntPtr]::Zero) }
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
      'still' { # name x y w h colour frame: over everything, without taking the keyboard
        $f = New-Object Still
        $f.Text = $c[1]; $f.StartPosition = 'Manual'; $f.BackColor = $c[6]; $f.TopMost = $true; $f.ShowInTaskbar = $false
        if ($c[7] -ne 'frame') { $f.FormBorderStyle = 'None' }
        $forms[$c[1]] = $f
        $f.Show()
        [void][Win]::SetWindowPos($f.Handle, [IntPtr](-1), [int]$c[2], [int]$c[3], [int]$c[4], [int]$c[5], 0x10)
        $out = "$($f.Handle.ToInt64())"
      }
      'at' { [void][Win]::SetWindowPos($forms[$c[1]].Handle, [IntPtr]::Zero, [int]$c[2], [int]$c[3], 0, 0, 0x15) }
      'watch' { $script:watched = $true; $script:tops = @($forms[$c[1]].Top) }
      'watched' { $script:watched = $false; $m = $script:tops | Measure-Object -Minimum -Maximum; $out = "$($m.Maximum - $m.Minimum)" }
      'snap' { # Windows and the left arrow, and Escape for the choice it offers next
        [void][Win]::SetForegroundWindow($forms[$c[1]].Handle)
        foreach ($k in @(@(0x5B, 0), @(0x25, 1), @(0x25, 3), @(0x5B, 2), @(0x1B, 0), @(0x1B, 2))) { [Win]::keybd_event($k[0], 0, $k[1], [IntPtr]::Zero) }
      }
      'arranged' { $out = "$([Win]::IsWindowArranged($forms[$c[1]].Handle))" }
      'corner' { $b = [System.Windows.Forms.SystemInformation]::VirtualScreen; $out = "$($b.X) $($b.Y)" }
      'picked' { # would a screenshot program offer the app's window? They leave out tool windows that take no keyboard
        $h = [Win]::FindWindow('Chrome_WidgetWin_1', 'Pixel Mascots')
        if ($h -eq [IntPtr]::Zero) { throw 'no window of the app' }
        $out = if (([Win]::GetWindowLong($h, -20) -band 0x8000080) -eq 0x8000080) { 'no' } else { 'yes' }
      }
      'idle' { $out = "$([Win]::Idle())" }
      'crop' { # x y w h file
        $i = New-Object System.Drawing.Bitmap ([int]$c[3]), ([int]$c[4])
        $g = [System.Drawing.Graphics]::FromImage($i)
        $g.CopyFromScreen([int]$c[1], [int]$c[2], 0, 0, $i.Size)
        $i.Save($c[5..99] -join ' '); $g.Dispose(); $i.Dispose()
      }
      'close' { $forms[$c[1]].Close(); $forms.Remove($c[1]) }
      'mouse' { [void][Win]::SetCursorPos([int]$c[1], [int]$c[2]) }
      'pull' { # dx dy times: the way a hand moves the mouse, a bit at each tick
        $script:pull = @([BitConverter]::ToUInt32([BitConverter]::GetBytes([int]$c[1]), 0), [BitConverter]::ToUInt32([BitConverter]::GetBytes([int]$c[2]), 0)); $script:pulls = [int]$c[3]
      }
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
