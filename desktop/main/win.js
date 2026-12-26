/* What Windows knows about windows and screens: where they are, which program they belong to, which lie on top. Titles and
   contents are never asked for, and nothing is hooked. Another window is only ever moved to shake it for a moment, and only
   when you want that (shaker.js). All in real screen pixels. */
import koffi from 'koffi';
import path from 'node:path';

const user = koffi.load('user32.dll'),
  dwm = koffi.load('dwmapi.dll'),
  kernel = koffi.load('kernel32.dll'),
  version = koffi.load('version.dll');
koffi.struct('RECT', { left: 'int32_t', top: 'int32_t', right: 'int32_t', bottom: 'int32_t' });
koffi.struct('POINT', { x: 'int32_t', y: 'int32_t' });
koffi.struct('MONITORINFO', { cbSize: 'uint32_t', rcMonitor: 'RECT', rcWork: 'RECT', dwFlags: 'uint32_t' });
koffi.struct('CURSORINFO', { cbSize: 'uint32_t', flags: 'uint32_t', cursor: 'intptr_t', at: 'POINT' });
koffi.struct('GUITHREADINFO', {
  cbSize: 'uint32_t',
  flags: 'uint32_t',
  active: 'intptr_t',
  focus: 'intptr_t',
  capture: 'intptr_t',
  menu: 'intptr_t',
  moving: 'intptr_t',
  caret: 'intptr_t',
  rect: 'RECT',
});
koffi.proto('int32_t __stdcall WindowProc(intptr_t hwnd, intptr_t more)');
koffi.proto('int32_t __stdcall MonitorProc(intptr_t monitor, intptr_t dc, void *rect, intptr_t more)');

const EnumWindows = user.func('int32_t __stdcall EnumWindows(WindowProc *fn, intptr_t more)'),
  EnumDisplayMonitors = user.func(
    'int32_t __stdcall EnumDisplayMonitors(intptr_t dc, void *clip, MonitorProc *fn, intptr_t more)',
  ),
  GetMonitorInfo = user.func('int32_t __stdcall GetMonitorInfoW(intptr_t monitor, _Inout_ MONITORINFO *info)'),
  IsWindowVisible = user.func('int32_t __stdcall IsWindowVisible(intptr_t hwnd)'),
  IsIconic = user.func('int32_t __stdcall IsIconic(intptr_t hwnd)'),
  IsZoomed = user.func('int32_t __stdcall IsZoomed(intptr_t hwnd)'),
  GetWindowLong = user.func('int32_t __stdcall GetWindowLongW(intptr_t hwnd, int32_t index)'),
  SetWindowLong = user.func('int32_t __stdcall SetWindowLongW(intptr_t hwnd, int32_t index, int32_t value)'),
  GetWindow = user.func('intptr_t __stdcall GetWindow(intptr_t hwnd, uint32_t which)'),
  GetForegroundWindow = user.func('intptr_t __stdcall GetForegroundWindow()'),
  GetClassName = user.func('int32_t __stdcall GetClassNameW(intptr_t hwnd, _Out_ uint16_t *text, int32_t most)'),
  GetWindowRect = user.func('int32_t __stdcall GetWindowRect(intptr_t hwnd, _Out_ RECT *rect)'),
  GetWindowThreadProcessId = user.func('uint32_t __stdcall GetWindowThreadProcessId(intptr_t hwnd, _Out_ uint32_t *pid)'),
  GetCursorPos = user.func('int32_t __stdcall GetCursorPos(_Out_ POINT *point)'),
  SetCursorPos = user.func('int32_t __stdcall SetCursorPos(int32_t x, int32_t y)'),
  GetCursorInfo = user.func('int32_t __stdcall GetCursorInfo(_Inout_ CURSORINFO *info)'),
  GetGUIThreadInfo = user.func('int32_t __stdcall GetGUIThreadInfo(uint32_t thread, _Inout_ GUITHREADINFO *info)'),
  GetDpiForWindow = user.func('uint32_t __stdcall GetDpiForWindow(intptr_t hwnd)'),
  SetWindowPos = user.func(
    'int32_t __stdcall SetWindowPos(intptr_t hwnd, intptr_t after, int32_t x, int32_t y, int32_t w, int32_t h, uint32_t flags)',
  ),
  SetProp = user.func('int32_t __stdcall SetPropW(intptr_t hwnd, const char16_t *name, intptr_t value)'),
  frameOf = dwm.func('__stdcall', 'DwmGetWindowAttribute', 'int32_t', ['intptr_t', 'uint32_t', koffi.out('RECT *'), 'uint32_t']),
  flagOf = dwm.func('__stdcall', 'DwmGetWindowAttribute', 'int32_t', [
    'intptr_t',
    'uint32_t',
    koffi.out('uint32_t *'),
    'uint32_t',
  ]),
  OpenProcess = kernel.func('intptr_t __stdcall OpenProcess(uint32_t access, int32_t inherit, uint32_t pid)'),
  CloseHandle = kernel.func('int32_t __stdcall CloseHandle(intptr_t handle)'),
  QueryFullProcessImageName = kernel.func(
    'int32_t __stdcall QueryFullProcessImageNameW(intptr_t process, uint32_t flags, _Out_ uint16_t *text, _Inout_ uint32_t *size)',
  ),
  GetFileVersionInfoSize = version.func('uint32_t __stdcall GetFileVersionInfoSizeW(const char16_t *file, _Out_ uint32_t *none)'),
  GetFileVersionInfo = version.func(
    'int32_t __stdcall GetFileVersionInfoW(const char16_t *file, uint32_t none, uint32_t size, _Out_ uint8_t *data)',
  ),
  VerQueryValue = version.func(
    'int32_t __stdcall VerQueryValueW(const uint8_t *data, const char16_t *what, _Out_ void **value, _Out_ uint32_t *size)',
  );

const FRAME = 9, // where a window seems to end, without its invisible border
  CLOAKED = 14, // on another virtual desktop, or a Store app that sleeps
  STYLE = -16,
  EXSTYLE = -20,
  CAPTION = 0xc00000,
  SIZING = 0x40000,
  TOOL = 0x80,
  THROUGH = 0x20,
  LAYERED = 0x80000,
  TOPMOST = 0x8,
  NOFOCUS = 0x8000000,
  OWNER = 4,
  BEFORE = 3, // the window in front of it
  LIMITED = 0x1000;
/* the desktop itself, the taskbar, the start menu and the like */
const SHELL = new Set([
  'Progman',
  'WorkerW',
  'Shell_TrayWnd',
  'Shell_SecondaryTrayWnd',
  'NotifyIconOverflowWindow',
  'TopLevelWindowForOverflowXamlIsland',
  'Windows.UI.Core.CoreWindow',
  'XamlExplorerHostIslandWindow',
  'MultitaskingViewFrame',
  'ForegroundStaging',
  '#32768',
  'tooltips_class32',
]);
const MENU = /^(DV2ControlHost|#32768|BaseBar|OpenShell\..*|Windows\.UI\.Core\.CoreWindow)$/; // the Start menu, old and new, and other menus
const text = (b, n) => b.toString('utf16le', 0, n * 2);
const box = r => ({ x0: r.left, y0: r.top, x1: r.right, y1: r.bottom });

export const handleOf = win => {
  const b = win.getNativeWindowHandle();
  return b.length === 8 ? Number(b.readBigInt64LE()) : b.readInt32LE();
};
export function rectOf(hwnd) {
  const r = {};
  if (!frameOf(hwnd, FRAME, r, 16) && r.right > r.left) return box(r);
  return GetWindowRect(hwnd, r) ? box(r) : null;
}
const classOf = hwnd => {
  const b = Buffer.alloc(256);
  return text(b, GetClassName(hwnd, b, 127));
};
const programs = new Map(); // pid: where its program lies
const programOf = hwnd => {
  const pid = [0];
  GetWindowThreadProcessId(hwnd, pid);
  if (programs.has(pid[0])) return programs.get(pid[0]);
  const h = OpenProcess(LIMITED, 0, pid[0]);
  let file = '';
  if (h) {
    const b = Buffer.alloc(2048),
      n = [1023];
    if (QueryFullProcessImageName(h, 0, b, n)) file = text(b, n[0]);
    CloseHandle(h);
  }
  if (programs.size > 400) programs.clear(); // numbers are given out again
  programs.set(pid[0], file);
  return file;
};
const known = new Map(); // what never changes about a window

/* every window somebody could stand on or behind, the top one first */
export function windows(own) {
  const out = [],
    seen = new Set(),
    front = GetForegroundWindow();
  EnumWindows(hwnd => {
    if (own.includes(hwnd) || !IsWindowVisible(hwnd) || IsIconic(hwnd)) return 1;
    seen.add(hwnd);
    let k = known.get(hwnd);
    if (!k) {
      const file = programOf(hwnd);
      known.set(hwnd, (k = { shell: SHELL.has(classOf(hwnd)), file, app: path.win32.basename(file).toLowerCase() }));
    }
    if (k.shell) return 1;
    const style = GetWindowLong(hwnd, STYLE),
      ex = GetWindowLong(hwnd, EXSTYLE),
      cloaked = [0];
    if (ex & (THROUGH | NOFOCUS) || (ex & TOOL && !(style & CAPTION))) return 1;
    if (!(style & (CAPTION | SIZING)) && GetWindow(hwnd, OWNER)) return 1; // a list or a menu that dropped down
    flagOf(hwnd, CLOAKED, cloaked, 4);
    if (cloaked[0]) return 1;
    const r = rectOf(hwnd);
    if (!r || r.x1 - r.x0 < 120 || r.y1 - r.y0 < 60) return 1;
    out.push({
      id: hwnd,
      app: k.app,
      file: k.file,
      ...r,
      maximised: !!IsZoomed(hwnd) && !!(style & CAPTION),
      /* a see-through sheet over everything, from a screen recorder for example */
      glass: !!(ex & LAYERED && ex & TOPMOST) && !(style & CAPTION) && hwnd !== front,
    });
    return 1;
  }, 0);
  for (const h of known.keys()) if (!seen.has(h)) known.delete(h);
  return out;
}
export const front = () => GetForegroundWindow();
export function screens() {
  const out = [];
  EnumDisplayMonitors(
    0,
    null,
    m => {
      const i = { cbSize: koffi.sizeof('MONITORINFO') };
      if (GetMonitorInfo(m, i)) {
        const r = box(i.rcMonitor);
        out.push({ id: `${r.x0},${r.y0},${r.x1 - r.x0}x${r.y1 - r.y0}`, ...r, work: box(i.rcWork), main: !!(i.dwFlags & 1) });
      }
      return 1;
    },
    0,
  );
  return out.sort((a, b) => a.x0 - b.x0 || a.y0 - b.y0);
}
export function cursor() {
  const p = {};
  return GetCursorPos(p) ? p : null;
}
/* only for Gus, and only when you let him (thief.js) */
export const point = (x, y) => !!SetCursorPos(Math.round(x), Math.round(y));
/* Is the pointer in use? Something is dragged or drawn (a window has it to itself), a menu is open, or a program hides it.
   Says what it is, or nothing */
export function pointerBusy() {
  const c = { cbSize: koffi.sizeof('CURSORINFO') };
  if (!GetCursorInfo(c)) return 'unknown';
  /* 0: a program hides it, 2: Windows does, because you use touch or a pen, or there is no mouse, as on a server */
  if (!(c.flags & 1) && !(c.flags & 2 && process.env.PIXEL_MASCOTS_NO_MOUSE)) return `hidden ${c.flags}`;
  const g = { cbSize: koffi.sizeof('GUITHREADINFO') };
  if (!GetGUIThreadInfo(0, g)) return ''; // nobody has the keyboard
  if (g.capture || g.moving) return 'held';
  return g.flags & (0x2 | 0x4 | 0x10) ? 'menu' : '';
}
export const scaleOf = hwnd => (GetDpiForWindow(hwnd) || 96) / 96;
/* A window you could move yourself: where it is, or nothing while it is maximised, minimised or gone */
export function loose(hwnd) {
  const r = {};
  if (!IsWindowVisible(hwnd) || IsIconic(hwnd) || IsZoomed(hwnd) || !GetWindowRect(hwnd, r)) return null;
  return { x: r.left, y: r.top };
}
/* size, order, focus and owner as they are, and without waiting for a program that hangs */
export const nudge = (hwnd, x, y) => !!SetWindowPos(hwnd, 0, x, y, 0, 0, 0x1 | 0x4 | 0x10 | 0x200 | 0x4000);
/* only ever our own window */
export function put(hwnd, { x0, y0, x1, y1 }) {
  const r = {};
  GetWindowRect(hwnd, r);
  if (r.left === x0 && r.top === y0 && r.right === x1 && r.bottom === y1) return false;
  SetWindowPos(hwnd, 0, x0, y0, x1 - x0, y1 - y0, 0x4 | 0x10 | 0x200 | 0x400); // order, focus and owner as they are
  return true;
}
/* You clicked on the taskbar, and it came to the front of everything that stays in front: it would lie over their feet. So
   they go right in front of it again, and behind whatever else is there, an open Start menu for one */
export function above(hwnd) {
  let to = 0;
  for (let q = GetWindow(hwnd, BEFORE), n = 0; q && n < 200; q = GetWindow(q, BEFORE), n++) {
    const cloaked = [0];
    flagOf(q, CLOAKED, cloaked, 4); // Windows keeps its shut menus around like that
    if (!IsWindowVisible(q) || cloaked[0]) continue;
    const c = classOf(q);
    if (MENU.test(c)) break;
    if (/^Shell_(Secondary)?TrayWnd$/.test(c)) to = q;
  }
  if (!to) return false;
  return !!SetWindowPos(hwnd, GetWindow(to, BEFORE) || -1, 0, 0, 0, 0, 0x1 | 0x2 | 0x10 | 0x200 | 0x400); // place, size and focus as they are
}
/* It covers whole screens, but it isn't a full-screen program: notifications and the taskbar stay as they are. And it is no
   window to choose: as a tool window that never takes the keyboard, screenshot programs and Alt+Tab pass it over. ShareX
   wants both of the two, so it only sees us while you type in the panel */
export function modest(hwnd) {
  SetProp(hwnd, 'NonRudeHWND', 1);
  SetWindowLong(hwnd, EXSTYLE, GetWindowLong(hwnd, EXSTYLE) | TOOL);
}

/* "Google Chrome" rather than chrome.exe */
const names = new Map();
export function nameOf(file) {
  if (names.has(file)) return names.get(file);
  let name = path.win32.basename(file).replace(/\.exe$/i, '');
  try {
    const size = GetFileVersionInfoSize(file, [0]);
    if (size) {
      const data = Buffer.alloc(size),
        at = [null],
        n = [0];
      if (GetFileVersionInfo(file, 0, size, data) && VerQueryValue(data, '\\VarFileInfo\\Translation', at, n) && n[0] >= 4) {
        const [lang, page] = koffi.decode(at[0], koffi.array('uint16_t', 2)),
          hex = v => v.toString(16).padStart(4, '0');
        if (VerQueryValue(data, `\\StringFileInfo\\${hex(lang)}${hex(page)}\\FileDescription`, at, n) && n[0] > 1)
          name = koffi.decode(at[0], 'char16_t', n[0] - 1).trim() || name;
      }
    }
  } catch {
    /* then it is called what its file is called */
  }
  names.set(file, name);
  return name;
}
