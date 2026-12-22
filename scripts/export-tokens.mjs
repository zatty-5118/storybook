// Export design tokens to tokens.json at the repo root, structured by layer
// (primitive / semantic / themes) and selector, name -> raw value.
// Raw values keep var() references so Figma Variables / other tools can
// rebuild the same layering. Run: npm run export:tokens
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { TOKEN_FILES, loadTokenLayers } from "./tokenCss.mjs";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const layers = loadTokenLayers();

const output = {
  $description:
    "zatty Design System tokens. Layers: primitive (raw values, do not use in components), semantic (roles, components reference only this layer), themes (semantic remapping per site). Values are raw and may reference other tokens with var().",
  $sources: TOKEN_FILES,
};

for (const [layerName, blocks] of Object.entries(layers)) {
  output[layerName] = {};
  for (const block of blocks) {
    output[layerName][block.selector] = {
      ...(output[layerName][block.selector] ?? {}),
      ...block.vars,
    };
  }
}

const target = join(rootDir, "tokens.json");
writeFileSync(target, `${JSON.stringify(output, null, 2)}\n`);

const count = Object.values(layers)
  .flat()
  .reduce((sum, block) => sum + Object.keys(block.vars).length, 0);
console.log(`Wrote tokens.json (${count} token declarations across primitive/semantic/themes).`);
