/** Optional probe of the pinned PF1 methods with platform stubs; not a running Foundry test. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

const pf1Root = process.argv[2];
if (!pf1Root) throw new Error("Usage: node tools/verify_level_up_health_context.mjs /path/to/pf1-v11.11");
const root = new URL("../", import.meta.url);
const locks = JSON.parse(await readFile(new URL("docs/localization-audit/sources.json", root)));
assert.equal(execFileSync("git", ["-C", pf1Root, "rev-parse", "HEAD"], { encoding: "utf8" }).trim(), locks.pf1.commit);
execFileSync("git", ["-C", pf1Root, "diff", "--exit-code", "HEAD", "--", "module/applications/level-up.mjs",
  "module/applications/settings/health.mjs", "module/documents/actor/abstract/base-character.mjs",
  "public/templates/apps/level-up"], { stdio: "pipe" });
const bytes = await readFile(path.join(pf1Root, "lang/en.json"));
assert.equal(createHash("sha256").update(bytes).digest("hex"), locks.pf1.sha256);
const english = JSON.parse(bytes);
const russian = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
const get = (data, key) => key.split(".").reduce((value, part) => value?.[part], data) ?? key;
const plain = (value) => JSON.parse(JSON.stringify(value));
class Field { constructor(options) { this.options = options; } }
class SchemaField { constructor(fields) { this.fields = fields; } }
class FakeRoll {
  constructor(formula, total = formula.startsWith("1d") ? 4 : Number(formula)) {
    this.formula = formula; this.total = total; this.terms = [{ results: [{ result: total }] }];
  }
  toJSON() { return { formula: this.formula, total: this.total, terms: this.terms }; }
  toAnchor() { return { outerHTML: `<span>${this.total}</span>` }; }
}
const expandObject = (flat) => {
  const result = {};
  for (const [key, value] of Object.entries(flat)) {
    const parts = key.split(".");
    let target = result;
    for (const part of parts.slice(0, -1)) target = target[part] ??= {};
    target[parts.at(-1)] = value;
  }
  return result;
};
const mergeObject = (target, source) => {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === "object") mergeObject(target[key] ??= {}, value);
    else target[key] = value;
  }
  return target;
};
let world;
const context = {
  FormApplication: class {}, AbstractSettingsApplication: class {},
  foundry: { abstract: { DataModel: class {} }, data: { fields: {
    SchemaField, BooleanField: Field, NumberField: Field, StringField: Field
  } }, utils: { mergeObject, expandObject } },
  game: { user: { isGM: true }, settings: {
    get: (namespace, key) => { assert.deepEqual([namespace, key], ["pf1", "healthConfig"]); return world; },
    set: () => assert.fail("level-up localization must not save world settings")
  }, i18n: { localize: (key) => get(english, key) } },
  pf1: { config: { tierAbilityScores: {}, levelAbilityScores: {} }, const: { messageVisibility: {} } },
  Roll: { defaultImplementation: {
    safeRoll: async (formula) => new FakeRoll(formula),
    fromData: (data) => Object.assign(new FakeRoll(data.formula, data.total), data)
  } }
};
vm.createContext(context);
const modelSource = await readFile(path.join(pf1Root, "module/applications/settings/health.mjs"), "utf8");
vm.runInContext(modelSource.replace(/^import .*;\n/gm, "").replaceAll("export class ", "class ") +
  "\nglobalThis.Model = HealthConfigModel;", context);
const source = await readFile(path.join(pf1Root, "module/applications/level-up.mjs"), "utf8");
vm.runInContext(source.replace("export class ", "class ") + "\nglobalThis.Form = LevelUpForm;", context);
const actorSource = await readFile(path.join(pf1Root, "module/documents/actor/abstract/base-character.mjs"), "utf8");
const method = actorSource.slice(actorSource.indexOf("  _getCategorizedClasses(classes) {"),
  actorSource.indexOf("  /**\n   * Calculate maximum health"));
vm.runInContext(`globalThis.Categorizer = class { ${method} };`, context);
const template = await readFile(path.join(pf1Root, "public/templates/apps/level-up/health.hbs"), "utf8");
assert.deepEqual([...template.matchAll(/name="health.type" value="(\w+)"/g)].map((match) => match[1]),
  ["none", "static", "auto", "max", "roll", "manual"]);
assert.ok(template.indexOf("{{#if noHDGain}}") < template.indexOf("{{else if isMythic}}"));
assert.ok(template.includes('name="health.manual"') && template.includes('max="{{health.hitDie}}"'));
assert.ok(template.includes('"PF1.LevelUp.Health.Auto.Desc" rate=health.rate'));
function defaults(fields) {
  return Object.fromEntries(Object.entries(fields).map(([key, field]) =>
    [key, field.fields ? defaults(field.fields) : field.options.initial]));
}
const initial = defaults(context.Model.defineSchema());
function form({ auto = false, rounding = "down", continuous = true, oldHD = 1, newHD = 2,
  oldLevel = 1, maxLimit = 0, canMaximize = true, mythic = false, manual = null, previousClass = false } = {}) {
  world = Object.assign(new context.Model(), structuredClone(initial));
  Object.assign(world, { rounding, continuous, maximized: maxLimit });
  Object.assign(world.pc.classes.base, { auto, maximized: canMaximize });
  const actor = new context.Categorizer();
  Object.assign(actor, { type: "character", itemTypes: { class: [] }, getFeatCount: () => ({ max: 0 }) });
  const item = { id: "test-class", type: "class", actor, sort: 1, subType: mythic ? "mythic" : "base",
    hitDice: oldHD, system: { subType: mythic ? "mythic" : "base", hd: 8, hp: 17, level: oldLevel, fc: {} },
    toObject() { return { system: structuredClone(this.system) }; } };
  actor.itemTypes.class.push(item);
  if (previousClass) actor.itemTypes.class.push({ sort: 0, hitDice: 1, subType: "base", system: { subType: "base" } });
  const app = Object.create(context.Form.prototype);
  Object.assign(app, { actor, item, simulacra: { system: { attributes: { hpAbility: "con" }, abilities: { con: { mod: 2 } } } },
    config: { isMythic: mythic, health: { manual, raw: 0 },
      level: { old: oldLevel, new: oldLevel + 1, hd: { old: oldHD, new: newHD, delta: newHD - oldHD, total: newHD }, tier: { total: 1 } },
      fcb: { choice: "none" }, abilityScore: { available: 0, upgrades: {} }, skills: { delta: { adv: 0 } } } });
  app._determineMaximizedHealth(); app._prepareHealthData(); app._initHPChoices();
  return app;
}
async function cases() {
  const results = [];
  let app = form();
  assert.equal(app.config.health.manual, 5, "default manual amount uses ceil of the middle value for d8");
  assert.equal(app.config.health.type, "roll");
  assert.equal(app.config.health.ability.mod, 2);
  for (const continuous of [true, false]) {
    app = form({ auto: true, continuous });
    assert.equal(app.config.health.delta, continuous ? 5 : 4);
    assert.equal(app.config.health.type, "auto");
    const data = await app.getData();
    assert.equal(data.health.rate, 50);
  }
  for (const rounding of ["up", "nearest"]) {
    app = form({ auto: true, continuous: false, rounding });
    assert.equal(app.config.health.delta, 5);
  }
  for (const auto of [false, true]) {
    app = form({ oldLevel: 0, oldHD: 0, newHD: 1, maxLimit: 1, auto });
    assert.equal(app.config.health.type, "max");
    assert.equal(app.config.health.delta, 8);
    app = form({ oldLevel: 0, oldHD: 0, newHD: 1, maxLimit: 1, auto, canMaximize: false });
    assert.equal(app.config.health.type, auto ? "auto" : "roll");
    app = form({ oldLevel: 0, oldHD: 0, newHD: 1, maxLimit: 1, auto, previousClass: true });
    assert.equal(app.config.health.maximized.left, 0, "other classes may exhaust the shared maximum limit");
  }
  app = form({ oldHD: 1, newHD: 1 });
  assert.equal(app.config.health.type, "none");
  assert.equal((await app.getData()).noHDGain, true);
  assert.equal(await app._getHealthRoll("none", app._getHealthFormula("none")), null);
  app = form({ mythic: true, oldHD: 0, newHD: 0 });
  assert.equal(app.config.health.type, "static");
  assert.equal(app.config.health.delta, 8);
  assert.equal((await app.getData()).noHDGain, true, "record the existing template/internal-selection priority mismatch");
  app = form(); app.render = () => {};
  await app._updateObject({}, { "health.manual": 6 });
  assert.equal(app.config.health.type, "manual");
  assert.equal(app.config.health.manual, 6);
  assert.equal(app.config.health.delta, 6);
  for (const [type, amount] of [["roll", 4], ["manual", 6], ["max", 8], ["auto", 5], ["static", 8], ["none", null]]) {
    app = form(); Object.assign(app.config.health, { type, delta: type === "max" ? 8 : 5, manual: 6 });
    app._disableSheet = () => {}; app._updateAbilityScore = () => null; app.close = () => {};
    let payload, card;
    app.actor.updateEmbeddedDocuments = async (kind, data) => { assert.equal(kind, "Item"); payload = plain(data); return [app.item]; };
    app.createChatMessage = async (data) => { card = data; };
    const worldBefore = plain(world), itemBefore = plain(app.item.system);
    await app._onCommit({});
    const expected = { level: 2 }; if (amount !== null) expected.hp = 17 + amount;
    assert.deepEqual(payload, [{ system: expected, _id: "test-class" }]);
    assert.equal(card.hp.roll?.total ?? null, amount);
    if (type !== "none") assert.match(card.hp.label, /^PF1\.LevelUp\.Chat\.Health\./);
    assert.deepEqual(plain(world), worldBefore, "commit must not rewrite healthConfig");
    assert.deepEqual(plain(app.item.system), itemBefore, "stub documents remain isolated");
    results.push({ type, payload, formula: card.hp.roll?.formula ?? null });
  }
  return results;
}
const before = await cases();
context.game.i18n.localize = (key) => get(russian, key);
assert.equal(context.game.i18n.localize("PF1.LevelUp.Health.None.Desc"), "Кости здоровья не добавляются.");
assert.deepEqual(await cases(), before, "Russian labels cannot change formulas, option values or commit payloads");
console.log("PF1 11.11 level-up health probe passed: six technical option IDs, defaults, auto/manual, rounding, maximum quota, zero-HD/mythic priorities, formulas and six commit payloads before/after localization. Platform stubs only; no running Foundry.");
