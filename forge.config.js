'use strict';

module.exports = {
  packagerConfig: {
    asar: true,
    // Keep dev-only files out of the packaged app.
    ignore: [
      /^\/\.github(\/|$)/,
      /^\/test(\/|$)/,
      /^\/out(\/|$)/,
      /^\/(CLAUDE|README)\.md$/,
      /^\/(\.gitignore|\.npmrc|\.nvmrc|forge\.config\.js|pnpm-lock\.yaml|pnpm-workspace\.yaml)$/,
      // pnpm metadata (a copy of the lockfile), not needed at runtime
      /^\/node_modules\/(\.pnpm|\.modules\.yaml|\.pnpm-workspace-state)/,
    ],
  },
  makers: [
    // macOS: .zip with the .app inside
    { name: '@electron-forge/maker-zip', platforms: ['darwin'] },
    // Linux: .deb package
    {
      name: '@electron-forge/maker-deb',
      platforms: ['linux'],
      config: {
        options: {
          maintainer: 'DiegoLucero22 <DiegoLucero22@users.noreply.github.com>',
          homepage: 'https://github.com/DiegoLucero22/thumbnail-app',
        },
      },
    },
    // Windows: Squirrel installer (Setup.exe)
    { name: '@electron-forge/maker-squirrel', platforms: ['win32'] },
  ],
};
