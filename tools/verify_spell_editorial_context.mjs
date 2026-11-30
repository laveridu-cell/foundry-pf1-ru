/** Optional source/template probe. Standalone Handlebars is supplied externally; no project dependency. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import vm from "node:vm";

const [pf1Root, phenomenRoot, compilerPath] = process.argv.slice(2);
if (!compilerPath) throw new Error("Usage: node tools/verify_spell_editorial_context.mjs /path/to/pf1-v11.11 /path/to/ru-ru /path/to/handlebars.cjs");
const root = new URL("../", import.meta.url);
const locks = JSON.parse(await readFile(new URL("docs/localization-audit/sources.json", root)));
assert.equal(execFileSync("git", ["-C", pf1Root, "rev-parse", "HEAD"], { encoding: "utf8" }).trim(), locks.pf1.commit);
execFileSync("git", ["-C", pf1Root, "diff", "--exit-code", "HEAD", "--", "module", "public/templates", "public/template.json"], { stdio: "pipe" });
async function pinnedJSON(file, digest) {
  const data = await readFile(file);
  assert.equal(createHash("sha256").update(data).digest("hex"), digest);
  return JSON.parse(data);
}
const english = await pinnedJSON(path.join(pf1Root, "lang/en.json"), locks.pf1.sha256);
const phenomen = await pinnedJSON(path.join(phenomenRoot, locks.phenomen.file), locks.phenomen.sha256);
function merge(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === "object") merge(target[key] ??= {}, value);
    else target[key] = value;
  }
  return target;
}
const own = {};
for (const file of ["lang/system/pf1.json", "lang/overrides/phenomen.json"]) merge(own, JSON.parse(await readFile(new URL(file, root))));
const russian = merge(structuredClone(phenomen), own);
assert.equal(own.PF1.CasterLevel, undefined);
assert.equal(russian.PF1.CasterLevel, "Уровень заклинателя");
const source = await readFile(path.join(pf1Root, "public/templates/items/spell.hbs"), "utf8");
assert.equal([...source.matchAll(/PF1\.LearnedAt/g)].length, 5);
assert.match(source, /data-for="system\.learnedAt\.class" data-fields="TYPES\.Item\.class;PF1\.Level"/);
assert.match(source, /<label>\{\{localize "PF1\.CasterLevel"\}\}<\/label>/);
assert.match(source, /\{\{#unless usesSpellpoints\}\}[\s\S]*?PF1\.SpellSlotCost[\s\S]*?name="system\.slotCost"/);
const spellSource = await readFile(path.join(pf1Root, "module/documents/item/item-spell.mjs"), "utf8");
const getter = spellSource.match(/  get slotCost\(\) \{[\s\S]*?\n  \}/)?.[0];
assert.ok(getter);
const CostProbe = vm.runInNewContext(`(class { ${getter} })`);
const templateData = JSON.parse(await readFile(path.join(pf1Root, "public/template.json")));
assert.equal(templateData.Item.spell.slotCost, 1);
for (const [system, expected] of [[{}, 1], [{ slotCost: 2 }, 2], [{ slotCost: 0 }, 0], [{ atWill: true, slotCost: 2 }, 0]]) {
  const probe = new CostProbe(); probe.system = structuredClone(system);
  assert.equal(probe.slotCost, expected);
  assert.deepEqual(probe.system, system);
}
const Handlebars = createRequire(import.meta.url)(path.resolve(compilerPath)).create();
assert.equal(typeof Handlebars.compile, "function");
const start = source.indexOf('    <ul class="property-list components tags">');
const end = source.indexOf('{{> "systems/pf1/templates/items/parts/item-sidebar-inputs.hbs"}}', start);
assert.ok(start >= 0 && end > start);
const render = Handlebars.compile(source.slice(start, end));
const sheetSource = await readFile(path.join(pf1Root, "module/applications/item/item-sheet.mjs"), "utf8");
const preparation = sheetSource.slice(sheetSource.indexOf("      // Reverse mapping of pf1.config.divineFocus"),
  sheetSource.indexOf("      // Material for spells to emulate"));
assert.ok(preparation.includes("context.components = c"));
const prepare = vm.runInNewContext(`(function (system, spellbook) { const context = {}; ${preparation} return context.components; })`);
const componentMethod = spellSource.slice(spellSource.indexOf("  getSpellComponents({ compact = false } = {}) {"),
  spellSource.indexOf("  /**\n   * @param {object} itemData - A spell item's data."));
assert.ok(componentMethod.includes("return components;"));
const componentSandbox = { pf1: { config: { re: { traitSeparator: /[,;]/ }, spellComponents: {} } } };
const ComponentProbe = vm.runInNewContext(`(class { ${componentMethod} })`, componentSandbox);
const get = (dictionary, key) => key.split(".").reduce((value, part) => value?.[part], dictionary) ?? key;
const cases = [
  { name: "off", material: false, focus: false, df: 0, expected: [0, 0] },
  { name: "empty", material: true, focus: true, df: 0, expected: [2, 2] },
  { name: "filled", material: true, focus: true, df: 0, filled: true, expected: [2, 2] },
  { name: "MDF-divine", material: false, focus: false, df: 2, kind: "divine", expected: [0, 0] },
  { name: "FDF-divine", material: false, focus: false, df: 3, kind: "divine", expected: [0, 1] }
];
const matrix = [];
for (const [locale, dictionary] of [["English", english], ["Phenomen", phenomen], ["module", russian]]) {
  Handlebars.registerHelper("localize", (key, options) => get(dictionary, key).replace(/\{(\w+)\}/g,
    (original, name) => options.hash[name] ?? original));
  const materialLabel = get(dictionary, "PF1.SpellComponents.Type.material.Label");
  const focusLabel = get(dictionary, "PF1.SpellComponents.Type.focus.Label");
  assert.notEqual(materialLabel, focusLabel, "the roles do not share one accidentally equal translated name");
  for (const example of cases) {
    const system = { components: { material: example.material, focus: example.focus, divineFocus: example.df },
      materials: { value: example.filled ? "test reagent" : "", focus: example.filled ? "test focus" : "", gpValue: example.filled ? 25 : 0 } };
    const spellbook = example.kind ? { kind: example.kind } : undefined;
    const components = prepare(system, spellbook);
    const before = structuredClone(system);
    const html = render({ system, components, config: { divineFocus: { 1: "DF", 2: "M/DF", 3: "F/DF" } } });
    const texts = [...html.matchAll(/<(?:li|label)\b[^>]*>([^<]*)<\/(?:li|label)>/g)].map((match) => match[1].trim());
    const counts = [texts.filter((text) => text === materialLabel).length, texts.filter((text) => text === focusLabel).length];
    assert.deepEqual(counts, example.expected);
    assert.deepEqual(system, before, "rendering must not alter component flags/descriptions/cost");
    if (example.filled) assert.ok(html.includes("test reagent") && html.includes("test focus") && html.includes("25"));
    matrix.push({ locale, case: example.name, materialLabels: counts[0], focusLabels: counts[1] });
  }
  componentSandbox.pf1.config.spellComponents = Object.fromEntries(["verbal", "somatic", "thought", "emotion", "material", "focus", "divineFocus"]
    .map((key) => [key, get(dictionary, `PF1.SpellComponents.Type.${key}.Abbr`)]));
  const probe = new ComponentProbe();
  probe.system = { components: { material: true, focus: true, divineFocus: 0 }, materials: {} };
  const entries = Array.from(probe.getSpellComponents());
  assert.deepEqual(entries, [componentSandbox.pf1.config.spellComponents.material, componentSandbox.pf1.config.spellComponents.focus]);
}
console.log(JSON.stringify({ result: "passed", handlebars: Handlebars.VERSION, context: "unmodified PF1 template fragment; no running Foundry/CSS", slotCost: "1 default, explicit values and at-will zero preserved", matrix }, null, 2));
