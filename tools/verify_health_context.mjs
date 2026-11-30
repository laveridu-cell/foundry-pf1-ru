/** Optional source-backed probe; run against the pinned official PF1 checkout, outside the module ZIP.
 * Uses PF1's real methods with small platform stubs. It is not a running Foundry test.
 */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

const pf1Root = process.argv[2];
if (!pf1Root) throw new Error("Usage: node tools/verify_health_context.mjs /path/to/pf1-v11.11");
const root = new URL("../", import.meta.url);
const locks = JSON.parse(await readFile(new URL("docs/localization-audit/sources.json", root)));
assert.equal(execFileSync("git", ["-C", pf1Root, "rev-parse", "HEAD"], { encoding: "utf8" }).trim(), locks.pf1.commit);
execFileSync("git", ["-C", pf1Root, "diff", "--exit-code", "HEAD", "--", "module/applications/settings",
  "module/documents/actor", "public/templates/settings/health.hbs", "module/documents/settings.mjs"], { stdio: "pipe" });
const englishBytes = await readFile(path.join(pf1Root, "lang/en.json"));
assert.equal(createHash("sha256").update(englishBytes).digest("hex"), locks.pf1.sha256);
const system = JSON.parse(await readFile(path.join(pf1Root, "public/system.json")));
assert.equal(system.version, "11.11");
const english = JSON.parse(englishBytes);
const russian = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
const get = (data, key) => key.split(".").reduce((object, part) => object?.[part], data) ?? key;

class Field { constructor(options) { this.options = options; } }
class SchemaField { constructor(fields) { this.fields = fields; } }
const sandbox = {
  foundry: { abstract: { DataModel: class {} }, data: { fields: {
    SchemaField, BooleanField: Field, NumberField: Field, StringField: Field
  } } },
  AbstractSettingsApplication: class {},
  game: { i18n: { localize: (key) => get(english, key), format: (_key, { className }) => className },
    settings: { get: () => config } },
  pf1: { config: { favoredClassTypes: ["base", "prestige"] },
    components: { ItemChange: class { constructor(data) { Object.assign(this, data); } } } }
};
vm.createContext(sandbox);
const healthSource = await readFile(path.join(pf1Root, "module/applications/settings/health.mjs"), "utf8");
vm.runInContext(healthSource.replace(/^import .*;\n/gm, "").replaceAll("export class ", "class ") +
  "\nglobalThis.Model = HealthConfigModel;", sandbox);
const Model = sandbox.Model;
const schema = Model.defineSchema();
function defaults(fields) {
  return Object.fromEntries(Object.entries(fields).map(([key, field]) => [key,
    field.fields ? defaults(field.fields) : field.options.initial]));
}
const expectedDefaults = {
  pc: { classes: { base: { auto: false, rate: 0.5, maximized: true },
    racial: { auto: false, rate: 0.5, maximized: false }, npc: { auto: false, rate: 0.5, maximized: false } },
  rules: { useWoundsAndVigor: false, useWoundThresholds: 0 } },
  maximized: 1, rounding: "down", continuous: true
};
expectedDefaults.npc = structuredClone(expectedDefaults.pc);
assert.deepEqual(defaults(schema), expectedDefaults);
assert.deepEqual([schema.pc.fields.classes.fields.base.fields.rate.options.min,
  schema.pc.fields.classes.fields.base.fields.rate.options.max], [0.01, 1]);
const plain = (value) => JSON.parse(JSON.stringify(value));
const beforeChoices = plain({ rounding: Model.healthRoundingOptions, continuity: Model.healthContinuityOptions,
  wounds: Model.woundThresholdOptions });
assert.deepEqual(Object.keys(beforeChoices.rounding).sort(), ["down", "nearest", "up"]);
assert.deepEqual(Object.keys(beforeChoices.continuity).sort(), ["false", "true"]);
assert.deepEqual(Object.keys(beforeChoices.wounds), ["0", "1", "2"]);

// Extract complete class methods, with source boundaries rather than reimplementing HP calculations.
const actorSource = await readFile(path.join(pf1Root, "module/documents/actor/abstract/base-character.mjs"), "utf8");
const methods = actorSource.slice(actorSource.indexOf("  _getCategorizedClasses(classes) {"),
  actorSource.indexOf("  /** @inheritDoc */\n  getSourceDetails(path)"));
assert.ok(methods.includes("_calculateMaxHealth(allClasses, changes)"));
vm.runInContext(`class ProbeActor { ${methods} }\nglobalThis.ProbeActor = ProbeActor;`, sandbox);
const actor = new sandbox.ProbeActor();
actor.type = "character";
const documentSource = await readFile(path.join(pf1Root, "module/documents/actor/actor-pf.mjs"), "utf8");
const variantMethods = documentSource.slice(documentSource.indexOf("  getWoundThresholdMultiplier("),
  documentSource.indexOf("  /**\n   * All skill IDs relevant to this actor"));
vm.runInContext(`class VariantActor { ${variantMethods} }\nglobalThis.VariantActor = VariantActor;
  Math.clamp = (value, min, max) => Math.min(max, Math.max(min, value));`, sandbox);
sandbox.pf1.config.woundThresholdChangeTargets = [];
sandbox.pf1.config.woundThresholdConditions = { 1: "test", 2: "test", 3: "test" };
let config;
const cls = (name, subType = "base", hd = 8, level = 2, hp = 17) => ({
  name, subType, hitDice: level, system: { subType, hd, level, hp }
});
const calculate = (settings, classes) => {
  config = Object.assign(new Model(), structuredClone(settings));
  const before = structuredClone(classes);
  const changes = [];
  actor._calculateMaxHealth(classes, changes);
  assert.deepEqual(classes, before, "calculation probe must not mutate saved class fields");
  assert.deepEqual(changes.filter(({ target }) => target === "mhp").map(({ formula }) => formula),
    changes.filter(({ target }) => target === "vigor").map(({ formula }) => formula));
  return changes.filter(({ target }) => target === "mhp").map(({ formula, flavor }) => [flavor, formula]);
};
function runCases() {
  let settings = structuredClone(expectedDefaults);
  assert.deepEqual(calculate(settings, [cls("manual")]), [["manual", 17]]);
  settings.pc.classes.base.auto = true;
  settings.maximized = 0;
  settings.continuous = false;
  assert.deepEqual(calculate(settings, [cls("d8")]), [["d8", 8]]);
  settings.continuous = true;
  assert.deepEqual(calculate(settings, [cls("d8")]), [["d8", 9]]);
  assert.deepEqual(calculate(settings, [cls("A", "base", 8, 1), cls("B", "prestige", 8, 1)]), [["A", 4], ["B", 4]]);
  settings.continuous = false;
  for (const rounding of ["up", "nearest"]) {
    settings.rounding = rounding;
    assert.deepEqual(calculate(settings, [cls("d8")]), [["d8", 10]]);
  }
  settings = structuredClone(expectedDefaults);
  settings.continuous = false;
  for (const group of Object.values(settings.pc.classes)) Object.assign(group, { auto: true, maximized: true });
  assert.deepEqual(calculate(settings, [cls("npc", "npc", 8, 1), cls("base", "base", 8, 1), cls("racial", "racial", 8, 1)]),
    [["racial", 8], ["base", 4], ["npc", 4]]);
  assert.deepEqual(calculate(settings, [cls("mythic", "mythic", 5, 3)]), [["mythic", 15]]);
  assert.equal(config.getClassHD(cls("prestige", "prestige")), config.pc.classes.base);
  assert.equal(config.getClassHD(cls("racial", "racial")), config.pc.classes.racial);
  assert.equal(config.getClassHD(cls("npc", "npc")), config.pc.classes.npc);
  assert.equal(config.getClassHD(cls("npc", "npc"), "npc"), config.npc.classes.npc);
  assert.equal(config.getActorConfig("character"), config.pc);
  assert.equal(config.getActorConfig("npc"), config.npc);
  actor.type = "npc";
  assert.deepEqual(calculate(settings, [cls("npc manual", "npc")]), [["npc manual", 17]]);
  actor.type = "character";
  // Exercise actual threshold branches; target penalties use stubs rather than real documents.
  const variantActor = new sandbox.VariantActor();
  variantActor.type = "character";
  variantActor.changes = new Map();
  variantActor.system = { attributes: { hp: { value: 4, max: 16, temp: 0 }, woundThresholds: {} } };
  const hpBefore = structuredClone(variantActor.system.attributes.hp);
  for (const multiplier of [0, 1, 2]) {
    config.pc.rules.useWoundThresholds = multiplier;
    variantActor.updateWoundThreshold();
    assert.equal(variantActor.system.attributes.woundThresholds.penalty, 3 * multiplier);
    assert.equal(variantActor.getWoundThresholdData().multiplier, multiplier);
  }
  config.pc.rules.useWoundThresholds = 1;
  variantActor.system.attributes.hp.temp = 4;
  variantActor.updateWoundThreshold();
  assert.equal(variantActor.system.attributes.woundThresholds.level, 2);
  variantActor.system.attributes.hp.temp = 0;
  config.pc.rules.useWoundsAndVigor = true;
  variantActor.updateWoundThreshold();
  assert.equal(variantActor.system.attributes.woundThresholds.penalty, 0);
  assert.deepEqual(variantActor.system.attributes.hp, hpBefore);
}
runCases();
sandbox.game.i18n.localize = (key) => get(russian, key);
const afterChoices = plain({ rounding: Model.healthRoundingOptions, continuity: Model.healthContinuityOptions,
  wounds: Model.woundThresholdOptions });
assert.deepEqual(afterChoices.rounding, beforeChoices.rounding);
assert.deepEqual(afterChoices.continuity, beforeChoices.continuity);
assert.deepEqual(Object.keys(afterChoices.wounds), Object.keys(beforeChoices.wounds));
assert.equal(afterChoices.wounds[2], "Удвоенные штрафы");
assert.notEqual(beforeChoices.wounds[2], afterChoices.wounds[2]);
assert.deepEqual(defaults(Model.defineSchema()), expectedDefaults);
runCases();
console.log("PF1 11.11 health source probe passed: defaults, choice IDs, class routing, manual/auto, per-source rounding, shared maximum limit, mythic, PC/NPC isolation, threshold multipliers and variant conflict. No running Foundry involved.");
