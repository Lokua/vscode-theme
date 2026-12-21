# Lokua Themes

Lokua Light and Lokua Dark are color themes for Visual Studio Code.

## Install from source

Package and install the extension from the repository root.

```sh
npx @vscode/vsce package
code --install-extension vscode-theme-0.1.0.vsix
```

Open **Preferences: Color Theme** in the Command Palette and select **Lokua
Light** or **Lokua Dark**. To follow your system appearance, add these keys to
your VS Code user settings.

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredLightColorTheme": "Lokua Light",
  "workbench.preferredDarkColorTheme": "Lokua Dark"
}
```

## Edit the themes

Edit the colors in [src/palettes](src/palettes). Both base palettes define the
same roles, such as `editorBackground`, `syntaxKeyword`, and `markdownLink`. The
[shared theme template](src/theme.json) maps those roles to workbench settings,
TextMate scopes, and semantic tokens. A rule can use a role like `$markdownLink`
or add a hex alpha channel like `$diffAdded/26`.

Run `npm run build` after editing and `npm run check` to verify the generated
files are current. VS Code loads the generated files in [themes](themes), which
are read-only in this workspace. Reload the window if your extension is
symlinked into VS Code. Open [Theme preview](examples/preview.md) in the editor
and use **Developer: Inspect Editor Tokens and Scopes** to see which rules
match.

To add a variation, register another theme in `package.json` with a new label
and output path. For an output named `lokua-muted-color-theme.json`, add
`src/palettes/lokua-muted.json` with the roles you want to override. The
contribution's `uiTheme` selects the base palette.

## Credits

Earlier versions of Lokua Light and Lokua Dark were based on
[Nord Light](https://github.com/huytd/vscode-nord-light) and
[Nord](https://github.com/arcticicestudio/nord-visual-studio-code). See
[LICENSE](LICENSE) for the upstream notices.
