// Shared helpers for reading the token CSS files (primitive / semantic / themes).
// Plain text parsing only: no build step, no external dependencies.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");

export const TOKEN_FILES = {
  primitive: "src/tokens/primitive.css",
  semantic: "src/tokens/semantic.css",
  themes: "src/tokens/themes.css",
};

// Parse a CSS file into [{ selector, vars: { "--name": "value" } }].
// Handles one level of @media nesting by prefixing the selector.
export function parseTokenCss(relativePath) {
  const css = readFileSync(join(rootDir, relativePath), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const blocks = [];
  const walk = (text, prefix) => {
    let index = 0;
    while (index < text.length) {
      const open = text.indexOf("{", index);
      if (open === -1) break;
      const selector = text.slice(index, open).trim().replace(/\s+/g, " ");
      let depth = 1;
      let cursor = open + 1;
      while (cursor < text.length && depth > 0) {
        if (text[cursor] === "{") depth += 1;
        if (text[cursor] === "}") depth -= 1;
        cursor += 1;
      }
      const body = text.slice(open + 1, cursor - 1);
      if (selector.startsWith("@media")) {
        walk(body, `${selector} `);
      } else if (selector) {
        const vars = {};
        for (const match of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
          vars[match[1]] = match[2].trim();
        }
        if (Object.keys(vars).length > 0) {
          blocks.push({ selector: prefix + selector, vars });
        }
      }
      index = cursor;
    }
  };
  walk(css, "");
  return blocks;
}

export function loadTokenLayers() {
  return {
    primitive: parseTokenCss(TOKEN_FILES.primitive),
    semantic: parseTokenCss(TOKEN_FILES.semantic),
    themes: parseTokenCss(TOKEN_FILES.themes),
  };
}

// Merge blocks whose selector matches one of `selectors`, in order.
export function mergeBlocks(blocks, selectors) {
  const merged = {};
  for (const selector of selectors) {
    for (const block of blocks) {
      if (block.selector === selector) Object.assign(merged, block.vars);
    }
  }
  return merged;
}

// Resolve var(--x) chains against a merged variable map. Returns null when
// the value cannot be resolved to a plain string (e.g. color-mix, gradient).
export function resolveValue(value, vars, seen = new Set()) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  const varMatch = trimmed.match(/^var\((--[\w-]+)\)$/);
  if (!varMatch) return trimmed;
  const name = varMatch[1];
  if (seen.has(name) || !(name in vars)) return null;
  seen.add(name);
  return resolveValue(vars[name], vars, seen);
}
