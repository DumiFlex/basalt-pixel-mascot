/* The newest version of this app. The releases of the plugins are on the same page of GitHub, so its own are picked by their tag. */
const LIST = 'https://api.github.com/repos/DumiFlex/pixel-mascots/releases?per_page=50',
  TAG = /^desktop-v(\d+\.\d+\.\d+)$/;
const rank = v => v.split('.').reduce((n, x) => n * 1e4 + +x, 0);

/* list: what GitHub gives. installed: it came with the installer, so the next one does too; else it is the folder */
export function pick(list, installed) {
  const [[version, r] = []] = list
    .map(r => [TAG.exec(r.tag_name)?.[1], r])
    .filter(([v, r]) => v && !r.draft && !r.prerelease)
    .sort(([a], [b]) => rank(b) - rank(a));
  if (!version) return null;
  const file = r.assets?.find(
    a => a.name === (installed ? `Pixel-Mascots-Setup-${version}.exe` : `Pixel-Mascots-${version}-x64.zip`),
  );
  return { version, notes: r.html_url, file: file?.browser_download_url || r.html_url };
}
export async function newest(fetch, installed) {
  const a = await fetch(LIST, { headers: { accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(20000) });
  if (!a.ok) throw new Error(`GitHub says ${a.status}`);
  return pick(await a.json(), installed);
}
