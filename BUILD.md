# Building & Publishing

This document covers how to package Codesidian into a `.vsix` file and publish it to the VS Code Marketplace.

## Prerequisites

- [Node.js](https://nodejs.org/) (which includes `npm`)
- The `vsce` CLI. Either install it globally:
  ```sh
  npm install -g @vscode/vsce
  ```
  or run it on demand via `npx @vscode/vsce`.

## Package into a `.vsix`

```sh
npm run package
```

This produces `codesidian-<version>.vsix` (e.g. `codesidian-0.0.1.vsix`).
Files listed in `.vscodeignore` are excluded from the package.

## Running locally (Extension Development Host)

1. Open this folder in VS Code.
2. Press `F5` to launch an Extension Development Host window with the theme loaded.
3. Open the color theme picker via `Preferences: Color Theme` (`Cmd+K Cmd+T`
   on macOS, `Ctrl+K Ctrl+T` on Windows/Linux) and select **Codesidian**.

Edits to `themes/Codesidian-color-theme.json` are applied to the development
host automatically.

## Installing a `.vsix`

```sh
code --install-extension codesidian-<version>.vsix
```

Or, in VS Code: open the Extensions view, click the `...` menu, and choose
**Install from VSIX...**.

## Manual install

Copy this folder into `<user home>/.vscode/extensions` and restart VS Code.

## Publishing to the Marketplace

```sh
npm run publish
```

See the [publishing documentation](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)
for details on setting up a publisher and access token.
