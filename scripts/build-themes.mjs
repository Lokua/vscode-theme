import { readFileSync, writeFileSync } from "node:fs";
import { basename } from "node:path";

const root = new URL("../", import.meta.url);
const manifest = readJson("package.json");
const template = readJson("src/theme.json");
const themeTypes = {
  vs: "light",
  "vs-dark": "dark",
};
const outputs = manifest.contributes.themes.map(renderTheme);

if (process.argv.includes("--check")) {
  for (const { path, content } of outputs) {
    if (readFileSync(new URL(path, root), "utf8") !== content) {
      console.error(`${path} is out of date. Run npm run build.`);
      process.exitCode = 1;
    }
  }
} else {
  for (const { path, content } of outputs) {
    writeFileSync(new URL(path, root), content);
  }
}

function readJson(path) {
  return JSON.parse(readFileSync(new URL(path, root), "utf8"));
}

function renderTheme({ label, uiTheme, path }) {
  const type = themeTypes[uiTheme];
  if (!type) {
    throw new Error(`Unsupported base theme for ${label} (${uiTheme})`);
  }

  const baseName = `lokua-${type}`;
  const paletteName = basename(path, "-color-theme.json");
  const basePalette = readJson(`src/palettes/${baseName}.json`);
  const overrides = paletteName === baseName
    ? {}
    : readJson(`src/palettes/${paletteName}.json`);
  const palette = { ...basePalette, ...overrides };
  const usedRoles = new Set();

  const theme = {
    $schema: "vscode://schemas/color-theme",
    name: label,
    type,
    ...template,
  };
  const content = JSON.stringify(theme, resolveColor, 2) + "\n";
  for (const role of Object.keys(palette)) {
    if (!usedRoles.has(role)) {
      throw new Error(`Unknown palette role ${role} in ${label}`);
    }
  }
  return { path, content };

  function resolveColor(key, value) {
    if (typeof value !== "string" || !value.startsWith("$")) {
      return value;
    }

    const [name, opacity, ...extra] = value.slice(1).split("/");
    if (!Object.hasOwn(basePalette, name)) {
      throw new Error(`Missing palette role ${name} in ${baseName} (${key})`);
    }

    const color = palette[name];
    if (typeof color !== "string" || !/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(color)) {
      throw new Error(`Invalid hex color for ${name} in ${label} (${key})`);
    }
    usedRoles.add(name);
    if (opacity === undefined) {
      return color;
    }

    if (extra.length || !/^[\da-f]{2}$/i.test(opacity)) {
      throw new Error(`Invalid opacity in ${value} in ${label} (${key})`);
    }

    if (color.length !== 7) {
      throw new Error(`Opacity requires an RGB color in ${label} (${key})`);
    }

    return color + opacity;
  }
}
