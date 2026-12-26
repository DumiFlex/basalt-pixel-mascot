/* Opens a page in the browser. Where there is none, as over SSH, nothing happens. */
import { spawn } from 'node:child_process';

const WITH = {
  win32: ['rundll32', 'url.dll,FileProtocolHandler'],
  darwin: ['open'],
};
export function openPage(url) {
  const [program, ...more] = WITH[process.platform] || ['xdg-open'];
  try {
    spawn(program, [...more, url], { stdio: 'ignore', detached: true, windowsHide: true })
      .on('error', () => {})
      .unref();
  } catch {
    /* the address is said as well */
  }
}
