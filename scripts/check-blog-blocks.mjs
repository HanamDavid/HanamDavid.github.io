import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const html = await readFile(
  "dist/es/blog/la-belleza-de-lo-que-permanece/index.html",
  "utf8",
);
for (const block of [
  "lede",
  "citation",
  "figure",
  "note",
  "illustration",
  "pause",
])
  assert.ok(
    html.includes(`data-blog-block="${block}"`),
    `El ejemplo debe renderizar ${block}`,
  );
assert.ok(
  html.includes("<cite>"),
  "Las citas deben conservar su fuente semántica",
);
assert.ok(
  html.includes("980a21"),
  "Debe conservarse la referencia de Aristóteles",
);
assert.ok(html.includes("figcaption"), "Las imágenes deben tener pie");
assert.ok(
  html.includes('alt="La luna'),
  "Las imágenes deben tener texto alternativo",
);
assert.ok(
  html.includes('role="img"'),
  "Las ilustraciones deben tener un nombre accesible",
);
for (const route of ["es/trabajo", "work"]) {
  const page = await readFile(`dist/${route}/index.html`, "utf8");
  assert.ok(
    page.includes("data-project-bento"),
    "Los proyectos deben tener una bento",
  );
  assert.equal(
    (page.match(/data-bento-card=/g) || []).length,
    4,
    "Deben conservarse los cuatro proyectos",
  );
}
const old = await readFile(
  "dist/es/blog/four-causes-of-software/index.html",
  "utf8",
);
assert.ok(
  old.includes("Las cuatro causas de un servicio"),
  "Los artículos Markdown anteriores siguen publicados",
);
const index = await readFile("dist/es/blog/index.html", "utf8");
assert.ok(
  index.includes("la-belleza-de-lo-que-permanece"),
  "El ejemplo debe aparecer en el cuaderno",
);
const rss = await readFile("dist/es/rss.xml", "utf8");
assert.ok(
  rss.includes("la-belleza-de-lo-que-permanece"),
  "El ejemplo debe aparecer en RSS",
);
console.log(
  "Bloques editoriales, citas, imágenes, ilustraciones, publicación del ejemplo y bento: OK",
);
