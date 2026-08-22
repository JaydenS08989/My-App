import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("all launch locales are configured", async () => {
  const source = await readFile("app/[locale]/layout.tsx", "utf8");
  for (const locale of ["en-GB", "fr-FR", "de-DE", "es-ES", "pt-BR"]) assert.match(source, new RegExp(locale));
});

test("authentication tokens are not persisted in local storage", async () => {
  const source = await readFile("components/Dashboard.tsx", "utf8");
  assert.equal(source.includes("localStorage"), false);
});
