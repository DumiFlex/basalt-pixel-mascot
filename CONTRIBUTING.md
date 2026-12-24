# Working on Pixel Mascots

| Branch | What it is                                                                                                                              |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `dev`  | Where work goes, by pull request                                                                                                        |
| `main` | What is out: the [website](https://dumiflex.github.io/pixel-mascots/) is served from it, and a new version in it is published by itself |

Nobody pushes to either of them, and neither is ever deleted.

## A change

1. Branch off `dev`: `feat/…`, `fix/…`, `docs/…`, `refactor/…`, `test/…` or `chore/…`.
2. Change the sources, then `npm run build` and commit the built files too (`dist/`, `plugin/client.js`, those in `opencode/` and the others it writes).
3. If people who use the plugin will notice it, say so in their words under `## Next` at the top of [plugin/CHANGELOG.md](plugin/CHANGELOG.md). Add that heading if it isn't there.
4. `npm run lint && npm test`, then a pull request into `dev`. Its title is a [Conventional Commit](https://www.conventionalcommits.org) (`feat: …`, `fix: …`), because it becomes the commit.
5. When `check` and `pr-title` are green, squash-merge it.

If `dev` moved on and the pull request has conflicts, run `npm run sync`. It merges `dev`, builds the built files again and leaves only real conflicts to you.

Leave the version in `plugin/package.json` and the `?v=` numbers in the pages alone, the release raises them. To see the pages, serve the folder (`python -m http.server`). `dev` has no website of its own.

## A release

The version in `main` decides: when it has no tag yet, [npm.yml](.github/workflows/npm.yml) publishes it.

1. Try the plugin from `dev` in a real DeepSeek Harness.
2. On a branch `chore/release` off `dev`, run `npm run release`. It picks the next version from the commits, gives `## Next` in the changelog its number and raises `?v=`, so browsers fetch the new files. `npm run release -- 1.3.0` takes a version of your own.
3. Pull request into `dev`, titled `chore: release X.Y.Z`.
4. Pull request from `dev` into `main`, merged with a merge commit (not squashed).
5. GitHub tests it, stages it on npm, and makes the tag and the GitHub release with the changelog part. The website is updated at the same time.
6. A maintainer approves it on npmjs.com, under Staged Packages. Only then do people get it.

To update only the website, use `npm run release -- --site` in step 2. The version stays as it is, so nothing is published. The pages then have changes that the published plugin doesn't have yet.

`npm.yml` must keep its file name: npm accepts packages from that file only.
