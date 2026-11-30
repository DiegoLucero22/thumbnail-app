# thumbnail-app

[![Test](https://github.com/DiegoLucero22/thumbnail-app/actions/workflows/test.yml/badge.svg)](https://github.com/DiegoLucero22/thumbnail-app/actions/workflows/test.yml)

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
```

Requires Node.js 20+ and [pnpm](https://pnpm.io) 10+. Only Electron's install script is
allowed to run (`onlyBuiltDependencies` in `pnpm-workspace.yaml`); it downloads the
Electron binary.
