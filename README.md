# Lokua Themes

Lokua Light and Lokua Dark are color themes for Visual Studio Code.

## Install from source

Package and install the extension from the repository root.

```sh
npx @vscode/vsce package
code --install-extension vscode-theme-0.1.0.vsix
```

Open **Preferences: Color Theme** in the Command Palette and select **Lokua Light** or **Lokua Dark**. To follow your system appearance, add these keys to your VS Code user settings.

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredLightColorTheme": "Lokua Light",
  "workbench.preferredDarkColorTheme": "Lokua Dark"
}
```

## Edit the themes

Edit the files in [themes](themes). The `colors` section controls the workbench, and `tokenColors` controls TextMate syntax highlighting. Use **Developer: Inspect Editor Tokens and Scopes** on a token to see which rules match it.

## Credits

Lokua Light is based on [Nord Light](https://github.com/huytd/vscode-nord-light). Lokua Dark is based on [Nord](https://github.com/arcticicestudio/nord-visual-studio-code). See [LICENSE](LICENSE) for the upstream notices.
