import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve(import.meta.dirname, "../dist");
const required = [
  "index.html",
  "preview.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
  "favicon.svg",
  "robots.txt",
  "_redirects",
  "assets/images/chocolate-curtain-background.webp",
  "assets/images/ivory-lace-panel.webp",
  "assets/images/location-palace.webp",
  "assets/images/events-background.webp",
  "assets/images/events-feather.webp",
  "assets/images/seam-fabric.webp",
  "assets/fonts/cormorant-regular.woff2",
  "assets/fonts/cormorant-italic.woff2",
  "assets/fonts/great-vibes.woff2",
  "assets/fonts/manrope-regular.woff2"
];

for (const file of required) {
  assert(fs.statSync(path.join(dist, file)).size > 20, `Missing or empty: ${file}`);
}

const html = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const css = fs.readFileSync(path.join(dist, "styles.css"), "utf8");
const app = fs.readFileSync(path.join(dist, "app.js"), "utf8");
const preview = fs.readFileSync(path.join(dist, "preview.html"), "utf8");
assert.match(html, /Айнур/);
assert.match(html, /Карина/);
assert.match(html, /15.*01.*2027/s);
assert.match(html, /Свадебное приглашение/);
assert.match(html, /Дорогие родные/);
assert.match(html, /В нашей истории любви/);
assert.match(html, /Сохраните эту дату/);
assert.match(html, /calendar-grid/);
assert.match(html, /Место проведения/);
assert.match(html, /Программа дня/);
assert.match(html, /Наши пожелания/);
assert.match(html, /Анкета гостя/);
assert.match(html, /rsvp-form/);
assert.match(html, /language-switch/);
assert.match(html, /countdown-days/);
assert.match(html, /manifest\.webmanifest/);
assert.match(html, /og:title/);
assert.match(html, /location-palace\.webp/);
assert.match(preview, /class="hero"/);
assert.match(preview, /Бекзат/);
assert.match(preview, /Алина/);
assert.match(preview, /filter:\s*none\s*!important/);
assert.match(css, /100svh/);
assert.match(css, /chocolate-curtain-background\.webp/);
assert.match(css, /seam-fabric\.webp/);
assert.match(css, /calendar-card/);
assert.match(app, /renderCalendar/);
assert.match(app, /renderVenue/);
assert.match(app, /updateProgramFeather/);
assert.match(app, /renderWishes/);
assert.match(app, /SUPPORTED_LANGUAGES/);
assert.match(app, /\/rsvp/);

for (const source of [html, preview, css]) {
  const references = [
    ...source.matchAll(/(?:src|href)=["']([^"'#?]+)(?:\?[^"']*)?["']/g),
    ...source.matchAll(/url\(["']?([^"')?#]+)(?:\?[^"')]+)?["']?\)/g)
  ].map((match) => match[1]).filter((value) => !/^(?:https?:|data:|mailto:)/.test(value));
  for (const reference of references) {
    const local = reference.startsWith("/") ? reference.slice(1) : reference;
    if (!local || local === "preview") continue;
    assert(fs.existsSync(path.join(dist, local)), `Broken local reference: ${reference}`);
  }
}

assert.doesNotThrow(() => JSON.parse(fs.readFileSync(path.join(dist, "manifest.webmanifest"), "utf8")));
const vercel = JSON.parse(fs.readFileSync(path.resolve(dist, "../vercel.json"), "utf8"));
assert(vercel.rewrites?.some((rule) => rule.source === "/preview" && rule.destination === "/preview.html"), "Vercel preview rewrite is missing");
assert(vercel.rewrites?.some((rule) => rule.destination === "/index.html"), "Vercel invitation rewrite is missing");
const syntax = spawnSync(process.execPath, ["--check", path.join(dist, "app.js")], { encoding: "utf8" });
assert.equal(syntax.status, 0, syntax.stderr || syntax.stdout);
console.log("Passed: publication routes, preview, languages, RSVP, countdown and all assets are ready.");
