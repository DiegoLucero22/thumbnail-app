# thumbnail-app

[![CI](https://github.com/DiegoLucero22/thumbnail-app/actions/workflows/ci.yml/badge.svg)](https://github.com/DiegoLucero22/thumbnail-app/actions/workflows/ci.yml)

Minimal Electron app: pick an image and it saves a 200px-wide thumbnail next to the
original (`photo.jpg` → `photo.thumb.jpg`), keeping the aspect ratio.

Resizing lives in `src/thumbnail.js`, a pure function (buffer in, buffer out) that does
not depend on Electron. It uses [jimp](https://github.com/jimp-dev/jimp), pure JavaScript
with no native binaries. Supported formats: PNG, JPEG, BMP, GIF, TIFF.

Note: an existing `*.thumb.*` file is overwritten.

## Usage

```sh
pnpm install
pnpm start   # open the app
pnpm test    # run tests (node:test)
pnpm make    # build distributables into out/make (Electron Forge)
```

Requires Node.js 24 (see `.nvmrc`) and pnpm, pinned via `packageManager` in
`package.json` (`corepack enable pnpm`). `node-linker=hoisted` in `.npmrc` is required by
Electron Forge. Only the install scripts of `electron` (downloads the Electron binary) and
`electron-winstaller` (picks the 7-Zip binary for Squirrel) are allowed to run
(`onlyBuiltDependencies` in `pnpm-workspace.yaml`).

## CI

`.github/workflows/ci.yml` runs the tests on every push and pull request (Node version
from `.nvmrc`). If they pass, it builds the app on Linux x64 (`.deb`), macOS arm64
(`.zip`, Apple Silicon only) and Windows x64 (Squirrel `Setup.exe`, plus its `RELEASES`
and `.nupkg` update files) and uploads each as a downloadable artifact on the workflow
run page. Builds are unsigned. The macOS build is non-blocking (`continue-on-error`)
because hosted macOS arm64 runners are often unavailable; build locally with
`pnpm make` if its artifact is missing.

`electron-winstaller` is a direct devDependency on purpose: with pnpm 10, as an optional
dependency of the Squirrel maker it loses part of its dependency tree on Windows (`glob`,
`lodash`, `@electron/asar@3`) because pnpm skips the Linux-only deb installer that shares
those packages.
