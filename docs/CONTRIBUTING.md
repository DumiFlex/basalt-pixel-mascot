# Working on Pixel Mascots

| Branch | What it is                                                                                                                            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `dev`  | Where work goes, by pull request                                                                                                      |
| `main` | What is out: the [website](https://dumiflex.github.io/pixel-mascots/) is made from it, and a new version in it is published by itself |

Nobody pushes to either of them, and neither is ever deleted.

## A change

1. Branch off `dev`: `feat/…`, `fix/…`, `docs/…`, `refactor/…`, `test/…` or `chore/…`.
2. Change the sources, then `npm run build` and commit the built files too (`dist/`, `plugin/client.js`, those in `opencode/` and `claude/hooks/` and the others it writes).
3. If people who use the plugin will notice it, say so in their words under `## Unreleased` at the top of [plugin/CHANGELOG.md](../plugin/CHANGELOG.md).
4. `npm run lint && npm test`, then a pull request into `dev`. Its title is a [Conventional Commit](https://www.conventionalcommits.org) (`feat: …`, `fix: …`), because it becomes the commit.
5. When `check` and `pr-title` are green, squash-merge it.

If `dev` moved on and the pull request has conflicts, run `npm run sync`. It merges `dev`, builds the built files again and leaves only real conflicts to you.

A new mascot, or a new animation for an old one, follows [the standard for our mascots](MASCOTS.md).

The panel is the same in every place the mascots live. [panel.md](panel.md) says what is where.

Leave the version in `plugin/package.json` and the `?v=` numbers in the pages alone, they are raised for a release. To see the pages, run `npm start`. They are in `site/pages/`, and their addresses have no folder: `site/pages/rollo.html` is `/rollo.html`. `dev` has no website of its own. The five setup guides on the website are built from `docs/guides/*.md` by `npm run build`, so change the guide.

## Languages

The DeepSeek Harness plugin speaks every language DSH offers: `en`, `zh`, `ja`, `es`, `fr`, `de`, `ru` and `pt` (Brazilian). English is written in the code, the others belong in the same pull request. `test/languages.test.mjs` fails when something is missing, left over or lost a placeholder.

| What                                             | Where                                                                                                                                 |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Words of the panel and the settings              | English in `plugin/src/words.js`, the others under `words` in `plugin/src/lang/<language>.json`, with the same keys in the same order |
| Names, hints and speech bubbles of the mascots   | English in the mascots and the player, the others under `texts` in the same file, by their English text. `#` stands for a number      |
| Name, description and text on DSH's Plugins page | `plugin/locale/<language>.json`, `plugin/docs/DETAIL.md` and `plugin/docs/<language>/DETAIL.md`                                       |
| READMEs and guides                               | `docs/<language>/README.md`, `docs/<language>/guides/` and `plugin/docs/<language>/README.md`                                         |

A mascot says something with `say()`, which looks it up. Mascots people add keep their own words. The names of the eight, words drawn into a picture, messages for people who make a mascot file, the changelog and this page stay English, and so do the website, the desktop app and OpenCode for now.

## A release

[RELEASING.md](RELEASING.md) describes branches, versions, notes and releases. It is the same in all DumiFlex repositories. Only when the maintainer says so:

1. Try the plugin from `dev` in a real DeepSeek Harness.
2. If the website changed, run `npm run stamp` on a branch `chore/stamp` off `dev`. It raises `?v=`, so browsers fetch the new files. Pull request into `dev`, titled `chore: stamp the website`. The check on the next pull request fails when this is missing.
3. Pull request from `dev` into `main`, merged with a merge commit. [site.yml](../.github/workflows/site.yml) puts the website online.
4. [npm.yml](../.github/workflows/npm.yml) does the rest: version, tag, GitHub release, and the package on npm, where a maintainer approves it.

The Windows app has its own version in `desktop/package.json`. When `main` holds a new one, [desktop-release.yml](../.github/workflows/desktop-release.yml) puts it on GitHub ([its README](../desktop/README.md)). The OpenCode plugin has its own in `opencode/package.json`, and the same one in `opencode/gui/plugin.toml`. When `main` gets a new one, [opencode-release.yml](../.github/workflows/opencode-release.yml) stages the package on npm, where a maintainer approves it. The Claude Code plugin has no version: whatever is in `claude/` on `main` is what people get ([its README](../claude/README.md)).

The website can't go out alone while `dev` has a `feat` or `fix` for the plugin: its new version then waits for notes, or is released too. Leave a release pull request open to hold the plugin back.

`npm.yml` and `opencode-release.yml` must keep their file names: npm accepts each package from its own file only.
