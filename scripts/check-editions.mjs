import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
const read = (route) =>
  readFile(`dist/${route ? route + "/" : ""}index.html`, "utf8");
const home = await read("");
assert.match(home, /<html lang="en"/);
assert.match(home, /ENGINEERING WITH SOUL/);
assert.match(home, /class="lang-switch" href="\/es\/"/);
const homeEs = await read("es");
assert.match(homeEs, /<html lang="es"/);
assert.match(homeEs, /INGENIERÍA CON ALMA/);
assert.match(homeEs, /class="lang-switch" href="\/"/);
assert.ok(
  !/<meta[^>]+noindex|class="edition-dock"/.test(home),
  "Official home must be indexable and have no proposal selector",
);
assert.match(home, /Improvisation/);
assert.match(home, /exposure-mono/);
assert.match(home, /exposure-teal/);
assert.match(home, /1103a32/);
for (const route of ["", "es", "blog", "es/blog", "work", "es/trabajo"]) {
  const html = await read(route);
  assert.match(html, /nocturne/);
  assert.match(html, /id="moon-audio"/);
  assert.match(html, /loop/);
  assert.match(html, /water-surface/);
  assert.match(html, /rel="canonical"/);
}
for (const slug of [
  "tint",
  "soter-katholikos",
  "aim",
]) {
  const html = await read("es/trabajo/" + slug);
  for (const section of ["architecture", "analysis", "post-mortem", "outcomes"])
    assert.ok(html.includes(`id="${section}"`), `${slug}: ${section}`);
  assert.match(html, /data-architecture/);
}
for (const html of [home, homeEs]) {
  assert.match(html, /Sinapsis/);
  for (const slug of ["tint", "soter-katholikos", "aim"])
    assert.ok(html.includes(`/${slug}/"`), `Home: ${slug}`);
}
for (const slug of ["afda", "microservices-platform"])
  await assert.rejects(access(`dist/work/${slug}`), `${slug} was retired`);
await access("dist/audio/clair-de-lune.mp3");
await access("temp/original/src/views/Home.astro");
console.log(
  "Diseño oficial, tres secciones, experiencia, tres estudios, citas, collage, diagramas y audio: OK",
);
