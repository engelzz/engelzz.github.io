// Run with: node js/apps.test.mjs
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { apps } from "./apps.js";

const root = new URL("../", import.meta.url);
const used = new Set();

for (const app of apps) {
  assert.ok(app.name, "every app needs a name");
  const at = `${app.name}:`;
  assert.ok(["large", "small"].includes(app.size), `${at} size must be "large" or "small"`);
  assert.ok(app.text, `${at} text is missing`);
  assert.ok(app.link?.label, `${at} link label is missing`);
  assert.match(app.link.url, /^https:\/\//, `${at} link must start with https://`);
  for (const r of app.results ?? []) assert.ok(r.value && r.label, `${at} each result needs value and label`);
  for (const s of app.screens ?? []) {
    if (app.device !== "tablet") assert.ok(s.bar && s.ink, `${at} each phone screen needs bar and ink colours`);
    used.add(s.src);
  }
  if (app.size === "small" && app.screens) assert.ok(app.colour, `${at} small apps with screens need a background colour`);
  if (app.image) used.add(app.image);
}

for (const src of used) assert.ok(existsSync(new URL(src, root)), `image not found: ${src}`);
for (const file of readdirSync(new URL("images/apps/", root)))
  assert.ok(used.has(`images/apps/${file}`), `unused image: images/apps/${file}`);

console.log(`ok: ${apps.length} apps, ${used.size} images`);
