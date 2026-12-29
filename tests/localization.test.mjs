import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { applyTranslations, installLocalization, MODULE_ID, registerCompendiums } from "../scripts/localization.mjs";

const manifest = JSON.parse(await readFile(new URL("../module.json", import.meta.url)));
const root = new URL("../", import.meta.url);

function environment({ lang = "ru", system = "pf1", babeleActive = true } = {}) {
  const game = {
    system: { id: system },
    modules: new Map([
      [MODULE_ID, { languages: structuredClone(manifest.languages) }],
      ["ru-ru", { active: true }],
      ["babele", { active: babeleActive }],
      ["koboldworks-pf1-little-helper", { active: true }],
      ["pf1-automate-damage", { active: true }]
    ]),
    i18n: { lang, translations: { CORE: { Keep: "Базовый перевод" }, PF1: { ArmorClass: "Класс Брони", Untouched: "Сохранено" } } }
  };
  const requested = [];
  // Small model of Foundry's documented deep merge, not a running Foundry implementation.
  const mergeObject = (target, source, options) => {
    assert.equal(options.overwrite, true);
    assert.equal(options.performDeletions, false);
    for (const [key, value] of Object.entries(source)) {
      if (typeof value === "object") mergeObject(target[key] ??= {}, value, options);
      else target[key] = value;
    }
    return target;
  };
  const utils = { getRoute: (path) => `/foundry/${path}`, mergeObject };
  const fetcher = async (url) => {
    const prefix = `/foundry/modules/${MODULE_ID}/`;
    assert.ok(url.startsWith(prefix), "URLs must respect the Foundry route prefix");
    const path = url.slice(prefix.length);
    requested.push(path);
    return { ok: true, json: async () => JSON.parse(await readFile(new URL(path, root))) };
  };
  return { game, utils, fetcher, requested };
}

test("override replaces an existing key, preserves the base and real format placeholders", async () => {
  const env = environment();
  const original = env.game.i18n.translations;
  const applied = await applyTranslations(env);
  assert.equal(env.game.i18n.translations, original, "dictionary identity stays stable");
  assert.equal(original.PF1.ArmorClass, "Класс брони");
  assert.equal(original.PF1.AbilityCon, "Выносливость");
  assert.equal(original.PF1.Untouched, "Сохранено");
  assert.equal(original.CORE.Keep, "Базовый перевод");
  assert.equal(original.BABELE.CompendiumTranslations, "Переводы библиотек");
  assert.equal(original.PF1.SavingThrowRoll.replace("{save}", "Воля"), "Испытание (Воля)");
  assert.deepEqual(applied, manifest.languages.map(({ path }) => path));
});

test("post-release catfolk and identify DC captions use their assigned layers and keep adjacent keys", async () => {
  const env = environment();
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const overrides = JSON.parse(await readFile(new URL("lang/overrides/phenomen.json", root)));
  Object.assign(env.game.i18n.translations.PF1, {
    IdentifyDC: "Определить КБ", IdentifyCurseDC: "Identify Curse DC",
    WeaponSubtypeLight: "Light", WeaponSubtypeOneHanded: "One-handed", WeaponSubtypeTwoHanded: "Two-handed"
  });
  await applyTranslations(env);
  const { PF1 } = env.game.i18n.translations;
  assert.equal(PF1.CreatureSubTypes.catfolk, "Котолюд");
  assert.equal(PF1.Language.catfolk, "Котолюдский");
  assert.equal(PF1.IdentifyDC, "СЛ опознания");
  assert.equal(overrides.PF1.IdentifyDC, PF1.IdentifyDC);
  assert.equal(system.PF1.IdentifyDC, undefined);
  assert.equal(PF1.IdentifyCurseDC, "СЛ обнаружения проклятия");
  assert.equal(overrides.PF1.IdentifyCurseDC, PF1.IdentifyCurseDC);
  assert.equal(system.PF1.IdentifyCurseDC, undefined);
  assert.deepEqual([PF1.WeaponSubtypeLight, PF1.WeaponSubtypeOneHanded, PF1.WeaponSubtypeTwoHanded],
    ["Одноручное", "Полуторное", "Двуручное"]);
  assert.equal(PF1.WeaponHoldTypeOneHanded, "Одной рукой");
});

test("Save means saving form changes while SavingThrow keeps the base terminology", async () => {
  const env = environment();
  Object.assign(env.game.i18n.translations.PF1, {
    Save: "Испытание",
    SavingThrow: "Испытание",
    SavingThrowPlural: "Испытания",
    SavingThrowFort: "Стойкость"
  });
  await applyTranslations(env);
  assert.equal(env.game.i18n.translations.PF1.Save, "Сохранить");
  assert.equal(env.game.i18n.translations.PF1.SavingThrow, "Испытание");
  assert.equal(env.game.i18n.translations.PF1.SavingThrowPlural, "Испытания");
  assert.equal(env.game.i18n.translations.PF1.SavingThrowFort, "Стойкость");
});

test("sheet batch overlays ten English labels and keeps third-party sheet entries", async () => {
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const sheets = Object.entries(fixtures.pf1.keys).filter(([key]) => key.startsWith("PF1.Sheet."));
  assert.equal(sheets.length, 10);
  const env = environment();
  env.game.i18n.translations.PF1.Sheet = Object.fromEntries(sheets.map(([key, value]) => [key.slice(10), value]));
  const original = env.game.i18n.translations.PF1.Sheet;
  original.ThirdPartySheet = "Чужой лист";
  await applyTranslations(env);
  assert.equal(env.game.i18n.translations.PF1.Sheet, original);
  for (const [key, english] of sheets) {
    const russian = original[key.slice(10)];
    assert.notEqual(russian, english, key);
    assert.match(russian, /[А-Яа-яЁё]/u, key);
  }
  assert.equal(original.ThirdPartySheet, "Чужой лист");
});

test("the PF1 language overlay covers the 68 source IDs and preserves third-party entries", async () => {
  const { pf1 } = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const prefix = "PF1.Language.";
  const english = Object.fromEntries(Object.entries(pf1.keys)
    .filter(([key]) => key.startsWith(prefix))
    .map(([key, label]) => [key.slice(prefix.length), label]));
  assert.equal(Object.keys(english).length, 68);

  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const approved = Object.fromEntries(glossary.terms
    .filter(({ key }) => key?.startsWith(prefix))
    .map(({ key, ru, status }) => {
      assert.equal(status, "approved", key);
      return [key.slice(prefix.length), ru];
    }));
  assert.deepEqual(Object.keys(approved).sort(), Object.keys(english).sort());

  const env = environment();
  const extra = { customSignals: "Сигналы экипажа", yithian: "Yithian" };
  env.game.i18n.translations.PF1.Language = { ...english, ...extra };
  await applyTranslations(env);
  assert.deepEqual(env.game.i18n.translations.PF1.Language, { ...approved, ...extra });
  assert.equal(new Set(Object.values(approved)).size, 68);
});

test("the creature subtype overlay covers 85 case-sensitive IDs and two captions, preserving extra entries", async () => {
  const { pf1 } = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const prefix = "PF1.CreatureSubTypes.";
  const english = Object.fromEntries(Object.entries(pf1.keys)
    .filter(([key]) => key.startsWith(prefix))
    .map(([key, label]) => [key.slice(prefix.length), label]));
  const { Single, Plural, ...registry } = english;
  assert.equal(Single, "Creature Subtype");
  assert.equal(Plural, "Creature Subtypes");
  assert.equal(Object.keys(registry).length, 85);

  const { terms } = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const subtypeTerms = terms.filter(({ key }) => key?.startsWith(prefix));
  assert.equal(subtypeTerms.length, 87);
  const approved = Object.fromEntries(subtypeTerms.map(({ key, en, ru, status }) => {
    const id = key.slice(prefix.length);
    assert.equal(en, english[id], key);
    assert.equal(status, "approved", key);
    return [id, ru];
  }));
  assert.deepEqual(Object.keys(approved).sort(), Object.keys(english).sort());
  assert.equal(new Set(Object.values(approved)).size, 87);
  assert.deepEqual(
    [approved.qlippoth, approved.agathion, approved.swarm, approved.water, approved.spawnOfRovagug],
    ["Клипот", "Агатион", "Стая", "Водяной", "Отродье Ровагуга"]
  );
  assert.deepEqual([approved.Single, approved.Plural], ["Подтип существа", "Подтипы существ"]);
  assert.equal(approved.incorporeal, "Бестелесный");

  const env = environment();
  const extra = { tengu: "Tengu", darkfolk: "Custom Dark Folk", thirdPartySubtype: "Сторонний подтип" };
  const existing = { ...english, ...extra };
  env.game.i18n.translations.PF1.CreatureSubTypes = existing;
  await applyTranslations(env);
  assert.equal(env.game.i18n.translations.PF1.CreatureSubTypes, existing);
  assert.deepEqual(existing, { ...approved, ...extra });
});

test("actor creation types use TYPES.Actor independently of sheet labels and preserve IDs and third-party items", async () => {
  const env = environment();
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const labels = Object.fromEntries(Object.entries(fixtures.pf1.keys)
    .filter(([key]) => key.startsWith("TYPES.Actor."))
    .map(([key, value]) => [key.slice("TYPES.Actor.".length), value]));
  env.game.i18n.translations.TYPES = {
    Actor: { ...labels, basic: "Basic (for modules)", thirdParty: "Third-party actor" },
    Item: { thirdParty: "Third-party item" }
  };
  const dictionary = env.game.i18n.translations.TYPES;
  const beforeIDs = Object.keys(dictionary.Actor);
  const beforeItems = structuredClone(dictionary.Item);
  await applyTranslations(env);
  assert.equal(env.game.i18n.translations.TYPES, dictionary);
  assert.deepEqual(Object.keys(dictionary.Actor), beforeIDs);
  for (const [key, value] of Object.entries(beforeItems)) assert.equal(dictionary.Item[key], value);
  assert.equal(dictionary.Actor.basic, "Basic (for modules)");
  assert.equal(dictionary.Actor.thirdParty, "Third-party actor");
  assert.deepEqual(Object.fromEntries(Object.keys(labels).map((id) => [id, dictionary.Actor[id]])), {
    character: "Персонаж игрока", npc: "Персонаж ведущего", haunt: "Видение",
    trap: "Ловушка", vehicle: "Транспортное средство"
  });
  for (const [id, sheet] of Object.entries({ character: "PC", npc: "NPC", haunt: "Haunt", trap: "Trap", vehicle: "Vehicle" })) {
    assert.equal(dictionary.Actor[id], env.game.i18n.translations.PF1.Sheet[sheet]);
  }
});

test("item and action overlays replace English labels without replacing unrelated Phenomen namespaces", async () => {
  const env = environment();
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const originals = (prefix) => Object.fromEntries(Object.entries(fixtures.pf1.keys)
    .filter(([key]) => key.startsWith(prefix)).map(([key, value]) => [key.slice(prefix.length), value]));
  const items = originals("TYPES.Item.");
  const actions = originals("PF1.ActionTypes.");
  assert.equal(Object.keys(items).length, 12);
  assert.equal(Object.keys(actions).length, 11);
  env.game.i18n.translations.TYPES = { Item: { ...items, thirdParty: "Другой модуль" } };
  Object.assign(env.game.i18n.translations.PF1, {
    ActionTypes: { ...actions, thirdParty: "Другое действие" },
    Subtypes: { Item: { feat: { feat: { Single: "Feat", Plural: "Feats" }, extra: { Single: "Свой подтип" } } } },
    SavingThrow: "Испытание",
    LimitedUses: { Periods: { single: "Single Use", thirdParty: "Период другого модуля" } }
  });
  const dictionary = env.game.i18n.translations;
  const sheets = originals("PF1.Sheet.");
  await applyTranslations(env);
  for (const [entries, target] of [[items, dictionary.TYPES.Item], [actions, dictionary.PF1.ActionTypes]]) {
    for (const [key, english] of Object.entries(entries)) {
      assert.notEqual(target[key], english, key);
      assert.match(target[key], /[А-Яа-яЁё]/u, key);
    }
    assert.deepEqual(Object.keys(target).sort(), [...Object.keys(entries), "thirdParty"].sort());
  }
  assert.equal(dictionary.TYPES.Item.thirdParty, "Другой модуль");
  assert.equal(dictionary.PF1.ActionTypes.thirdParty, "Другое действие");
  const { buff, feat } = dictionary.PF1.Subtypes.Item;
  assert.ok(buff, "the approved buff categories are a separate subtree");
  assert.deepEqual(feat.feat, { Single: "Черта", Plural: "Черты" });
  assert.equal(feat.extra.Single, "Свой подтип");
  assert.equal(dictionary.PF1.LimitedUses.Periods.thirdParty, "Период другого модуля");
  assert.equal(dictionary.PF1.LimitedUses.Periods.single, "Однократно");
  assert.deepEqual(Object.fromEntries(["race", "buff", "consumable", "implant"].map((id) => [id, dictionary.TYPES.Item[id]])), {
    race: "Народ", buff: "Эффект", consumable: "Расходуемый предмет", implant: "Имплантат"
  });
  assert.equal(dictionary.TYPES.Item.feat, "Особенность", "Feature is broader than the feat subtype");
  assert.equal(dictionary.TYPES.Item.equipment, "Экипировка");
  assert.equal(dictionary.PF1.Subtypes.Item.loot.gear.Single, "Снаряжение");
  assert.equal(dictionary.TYPES.Item.container, dictionary.PF1.Sheet.Container);
  assert.equal(Object.keys(sheets).length, 10);
  assert.equal(dictionary.PF1.ActionTypes.save, "Испытание");
  assert.equal(dictionary.PF1.ActionTypes.spellSave, "Испытание (заклинание)");
  assert.equal(dictionary.PF1.Save, "Сохранить");
  assert.equal(dictionary.PF1.SavingThrow, "Испытание");
});

test("equipment slots are translated before PF1 caches them and keep slotless/body/clothing option values", async () => {
  const env = environment();
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const source = Object.fromEntries(Object.entries(fixtures.pf1.keys)
    .filter(([key]) => key.startsWith("PF1.EquipSlots."))
    .map(([key, value]) => [key.slice("PF1.EquipSlots.".length), value]));
  assert.equal(Object.keys(source).length, 16);
  env.game.i18n.translations.PF1.EquipSlots = { ...source, thirdParty: "Слот другого модуля" };
  env.game.i18n.translations.PF1.Other = "Другой";
  const dictionary = env.game.i18n.translations.PF1.EquipSlots;
  // PF1 11.11 module/config.mjs:1179. Slotless uses localization suffix none, not option value none.
  const config = {
    armor: { armor: "PF1.EquipSlots.armor" },
    shield: { shield: "PF1.EquipSlots.shield" },
    wondrous: Object.fromEntries(["slotless", "head", "headband", "eyes", "shoulders", "neck", "chest",
      "body", "belt", "wrists", "hands", "ring", "feet"]
      .map((id) => [id, `PF1.EquipSlots.${id === "slotless" ? "none" : id}`])),
    clothing: { clothing: "PF1.EquipSlots.clothing" },
    other: { other: "PF1.Other" }
  };
  const before = structuredClone(config);
  let wrapped;
  installLocalization({ ...env, wrapper: { register: (_id, _target, fn) => { wrapped = fn; } } });
  await wrapped(async () => { await Promise.resolve(); });
  const localize = (key) => key.split(".").reduce((value, part) => value?.[part], env.game.i18n.translations) ?? key;
  // Model the nested i18nInit cache and selectOptions/compendium filter; no running Foundry here.
  const cached = Object.fromEntries(Object.entries(config).map(([type, slots]) => [type,
    Object.fromEntries(Object.entries(slots).map(([id, key]) => [id, localize(key)]))]));
  assert.equal(env.game.i18n.translations.PF1.EquipSlots, dictionary);
  for (const [suffix, english] of Object.entries(source)) {
    assert.notEqual(dictionary[suffix], english, suffix);
    assert.match(dictionary[suffix], /[А-Яа-яЁё]/u, suffix);
  }
  for (const type of Object.keys(config)) assert.deepEqual(Object.keys(cached[type]), Object.keys(config[type]));
  assert.deepEqual(config, before, "technical source mapping is unchanged");
  assert.equal(cached.wondrous.slotless, "Без слота");
  assert.ok(!Object.hasOwn(cached.wondrous, "none"));
  assert.equal(cached.wondrous.headband, "Лоб");
  assert.equal(cached.wondrous.chest, "Торс");
  assert.equal(cached.wondrous.wrists, "Предплечья");
  assert.equal(cached.wondrous.body, "Одежда");
  assert.equal(cached.clothing.clothing, "Одежда");
  // PF1's compendium Collection and checkbox names use technical keys, not translated labels.
  const choices = new Map(Object.values(cached).flatMap((slots) => Object.entries(slots)
    .map(([key, label]) => [key, { key, label }])));
  assert.equal(choices.size, 17, "all slot/filter IDs survive equal captions");
  assert.deepEqual([...choices.values()].filter(({ label }) => label === "Одежда")
    .map(({ key }) => key).sort(), ["body", "clothing"]);
  assert.notEqual(choices.get("body"), choices.get("clothing"));
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const clothingTerms = glossary.terms.filter(({ key }) =>
    ["PF1.EquipSlots.body", "PF1.EquipSlots.clothing"].includes(key));
  assert.equal(clothingTerms.length, 2, "two meanings keep separate glossary entries");
  assert.deepEqual(clothingTerms.map(({ en, ru }) => [en, ru]), [["Body", "Одежда"], ["Clothing", "Одежда"]]);
  assert.equal(cached.other.other, "Прочее");
  assert.equal(dictionary.thirdParty, "Слот другого модуля");
  const options = Object.entries(cached.wondrous).map(([value, label]) => ({ value, label }));
  for (const id of ["slotless", "body", "ring", "headband"]) {
    const selected = options.find((option) => option.value === id);
    const stored = JSON.parse(JSON.stringify({ system: { slot: selected.value } }));
    assert.equal(stored.system.slot, id);
    assert.equal(cached.wondrous[stored.system.slot], selected.label);
  }
});

test("spell components localize full names, abbreviations and combined labels while technical IDs stay unchanged", async () => {
  const env = environment();
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const prefix = "PF1.SpellComponents.Type.";
  const source = Object.entries(fixtures.pf1.keys).filter(([key]) => key.startsWith(prefix));
  assert.equal(source.length, 16, "seven labels, two material field captions and seven abbreviations");
  const types = {};
  for (const [key, value] of source) {
    const [id, field] = key.slice(prefix.length).split(".");
    (types[id] ??= {})[field] = value;
  }
  const originalAbbreviations = Object.fromEntries(Object.entries(types).map(([id, fields]) => [id, fields.Abbr]));
  const divineFocus = Object.freeze({ 0: "", 1: "DF", 2: "MDF", 3: "FDF" });
  env.game.i18n.translations.PF1.SpellComponents = {
    Label: "Spell Components", Misc: "Misc Components", Type: types,
    DFVariants: { DF: "DF", MDF: "M/DF", FDF: "F/DF" }, thirdParty: "Чужая строка"
  };
  const originalTypes = env.game.i18n.translations.PF1.SpellComponents.Type;
  let wrapped;
  installLocalization({ ...env, wrapper: { register: (_id, _target, fn) => { wrapped = fn; } } });
  await wrapped(async () => { await Promise.resolve(); });
  const result = env.game.i18n.translations.PF1.SpellComponents;
  assert.equal(result.Type, originalTypes);
  assert.deepEqual(Object.keys(result.Type).sort(), Object.keys(originalAbbreviations).sort());
  for (const [key, english] of source.filter(([key]) => !key.endsWith(".Abbr"))) {
    const [id, field] = key.slice(prefix.length).split(".");
    assert.notEqual(result.Type[id][field], english, key);
    assert.match(result.Type[id][field], /[А-Яа-яЁё]/u, key);
  }
  // PF1 config.spellComponents caches .Abbr for descriptions/chat, separately from full .Label.
  const cached = Object.fromEntries(Object.entries(result.Type).map(([id, fields]) => [id, fields.Abbr]));
  assert.deepEqual(Object.keys(cached), Object.keys(originalAbbreviations));
  assert.deepEqual(cached, { verbal: "С", somatic: "Ж", thought: "М", emotion: "Э", material: "Р", focus: "Ф", divineFocus: "СФ" });
  assert.deepEqual(result.DFVariants, { DF: "СФ", MDF: "Р/СФ", FDF: "Ф/СФ" });
  const cachedVariants = Object.fromEntries(Object.entries(divineFocus)
    .map(([id, key]) => [id, key ? result.DFVariants[key] : ""]));
  assert.deepEqual(cachedVariants, { 0: "", 1: "СФ", 2: "Р/СФ", 3: "Ф/СФ" });
  assert.deepEqual(divineFocus, { 0: "", 1: "DF", 2: "MDF", 3: "FDF" });
  assert.equal(`${cached.material}/${cached.divineFocus}`, cachedVariants[2]);
  assert.equal(`${cached.focus}/${cached.divineFocus}`, cachedVariants[3]);
  assert.equal(result.Label, "Компоненты заклинаний");
  assert.equal(result.Misc, "Прочие компоненты");
  assert.equal(result.thirdParty, "Чужая строка");
  assert.equal(result.Type.material.Label, "Реагент");
  assert.equal(result.Type.focus.Label, "Фокусирующий предмет");
  assert.equal(result.Type.divineFocus.Label, "Сакральный фокусирующий предмет");
  assert.equal(result.Type.thought.Label, "Мысленный");
  assert.equal(result.Type.emotion.Label, "Эмоциональный");
  const overlay = JSON.parse(await readFile(new URL("lang/system/pf1.json", root))).PF1.SpellComponents;
  assert.deepEqual(Object.keys(overlay), ["Type", "DFVariants", "Label", "Misc"]);
  assert.ok(Object.values(overlay.Type).every((fields) => Object.hasOwn(fields, "Abbr")));
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const terms = glossary.terms.filter(({ key = "" }) => key.startsWith("PF1.SpellComponents."));
  assert.equal(terms.length, 21, "nine full captions, seven abbreviations, three dropdown labels and two section labels");
  assert.ok(terms.every(({ approvedBy, status }) => approvedBy === "user" && status === "approved"));
});

test("awaited loading supplies item choices and PF1's action cache while option values remain technical", async () => {
  const env = environment();
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const typeLabels = Object.freeze(Object.fromEntries(Object.keys(fixtures.pf1.keys)
    .filter((key) => key.startsWith("TYPES.Item.")).map((key) => [key.slice(11), key])));
  // PF1 11.11 module/config.mjs:1112. In particular, value spellsave differs from key spellSave.
  const actionLabels = Object.freeze({
    mwak: "PF1.ActionTypes.mwak", rwak: "PF1.ActionTypes.rwak", twak: "PF1.ActionTypes.twak",
    msak: "PF1.ActionTypes.msak", rsak: "PF1.ActionTypes.rsak", mcman: "PF1.ActionTypes.mcman",
    rcman: "PF1.ActionTypes.rcman", spellsave: "PF1.ActionTypes.spellSave",
    save: "PF1.ActionTypes.save", heal: "PF1.ActionTypes.heal", other: "PF1.ActionTypes.other"
  });
  const localize = (key) => key.split(".").reduce((value, part) => value?.[part], env.game.i18n.translations) ?? key;
  let wrappedMethod;
  installLocalization({ ...env, wrapper: { register: (_id, _target, fn) => { wrappedMethod = fn; } } });
  await wrappedMethod(async () => {
    // Native dictionaries, including Phenomen's unchanged English entries, load first.
    for (const [key, value] of Object.entries(fixtures.pf1.keys)) {
      const parts = key.split(".");
      const leaf = parts.pop();
      const parent = parts.reduce((data, part) => data[part] ??= {}, env.game.i18n.translations);
      parent[leaf] = value;
    }
  }, "ru");
  // Contract model of consumers AFTER awaited setLanguage; not an execution of Foundry or PF1.
  const itemChoices = Object.fromEntries(Object.entries(typeLabels).map(([id, key]) => [id, localize(key)]));
  const actionCache = Object.fromEntries(Object.entries(actionLabels).map(([id, key]) => [id, localize(key)]));
  assert.deepEqual(Object.keys(itemChoices), Object.keys(typeLabels));
  assert.deepEqual(Object.keys(actionCache), Object.keys(actionLabels));
  for (const label of Object.values(itemChoices)) assert.match(label, /[А-Яа-яЁё]/u);
  for (const label of Object.values(actionCache)) assert.match(label, /[А-Яа-яЁё]/u);
  assert.equal(actionCache.spellsave, "Испытание (заклинание)");
  assert.equal(actionCache.spellSave, undefined, "a localization key must not become an action ID");
  assert.equal(typeLabels.weapon, "TYPES.Item.weapon");
  assert.equal(actionLabels.save, "PF1.ActionTypes.save");
  assert.equal(localize("TYPES.Actor.character"), "Персонаж игрока");
  assert.equal(localize("PF1.Sheet.PC"), "Персонаж игрока");
});

test("awaited language loading exposes actor type labels before an i18nInit consumer reads them", async () => {
  const env = environment();
  let wrappedMethod;
  installLocalization({ ...env, wrapper: { register: (_id, _target, fn) => { wrappedMethod = fn; } } });
  const typeLabels = Object.freeze({
    base: "TYPES.Base", character: "TYPES.Actor.character", npc: "TYPES.Actor.npc",
    vehicle: "TYPES.Actor.vehicle", haunt: "TYPES.Actor.haunt", trap: "TYPES.Actor.trap"
  });
  const systemTypes = Object.freeze(["character", "npc", "vehicle", "haunt", "trap"]);
  const localize = (key) => key.split(".").reduce((data, part) => data?.[part], env.game.i18n.translations) ?? key;
  // Contract model: the consumer reads configuration label keys after awaited setLanguage.
  // This does not execute Foundry's private initialization or infer its cache timing.
  await wrappedMethod(async () => {
    await Promise.resolve();
    env.game.i18n.translations.TYPES = { Base: "Base", Actor: {
      character: "Player Character (PC)", npc: "Nonplayer Character (NPC)",
      haunt: "Haunt", trap: "Trap", vehicle: "Vehicle"
    } };
  }, "ru");
  const choices = Object.fromEntries(systemTypes.map((id) => [id, localize(typeLabels[id])]));
  assert.deepEqual(choices, {
    character: "Персонаж игрока", npc: "Персонаж ведущего", haunt: "Видение",
    trap: "Ловушка", vehicle: "Транспортное средство"
  });
  assert.equal(typeLabels.character, "TYPES.Actor.character");
  assert.equal(typeLabels.base, "TYPES.Base");
  assert.equal(env.game.i18n.translations.TYPES.Base, "Base");
  assert.equal(env.game.modules.get(MODULE_ID).api.localizationStatus().error, null);
});

test("approved skill points and R-01 override Phenomen while R-02 stays untouched", async () => {
  const env = environment();
  env.game.i18n.translations.PF1.AbilityScoreLinks = "Расчета параметров";
  env.game.i18n.translations.PF1.AutomaticSpellSlots = "Автоматические ячейки заклинаний";
  env.game.i18n.translations.PF1.SkillRankPlural = "Пункты навыка";
  env.game.i18n.translations.PF1.BGSkillRanks = "Ранги фоновых навыков";
  await applyTranslations(env);
  assert.equal(env.game.i18n.translations.PF1.SkillRankPlural, "Пункты навыков");
  assert.equal(env.game.i18n.translations.PF1.BGSkillRanks, "Пункты фоновых навыков");
  assert.equal(env.game.i18n.translations.PF1.AbilityScoreLinks, "Привязка характеристик");
  assert.equal(env.game.i18n.translations.PF1.AutomaticSpellSlots, "Автоматические ячейки заклинаний");
});

test("Foundry package paths never repeat the module directory", async () => {
  for (const leadingSlash of ["", "/"]) {
    const env = environment();
    env.game.modules.get(MODULE_ID).languages = manifest.languages.map((entry) => ({
      ...entry, path: `${leadingSlash}modules/${MODULE_ID}/${entry.path}`
    }));
    const requests = [];
    const fetchFile = env.fetcher;
    env.fetcher = async (url) => {
      assert.ok(!url.includes(`modules/${MODULE_ID}/modules/${MODULE_ID}/`), "module directory must occur only once");
      requests.push(url);
      return fetchFile(url);
    };
    await applyTranslations(env);
    assert.deepEqual(requests, manifest.languages.map(({ path }) => `/foundry/modules/${MODULE_ID}/${path}`));
    assert.equal(env.game.i18n.translations.BABELE.CompendiumTranslations, "Переводы библиотек");
  }
});

test("JSON URLs stay rooted with routePrefix regardless of the browser or ES-module base", async () => {
  for (const routePrefix of ["", "foundry", "games/pf1"]) {
    for (const routeSlash of ["", "/"]) {
      const env = environment();
      const prefix = [routePrefix, "modules", MODULE_ID].filter(Boolean).join("/");
      env.utils.getRoute = (path) => `${routeSlash}${[routePrefix, path].filter(Boolean).join("/")}`;
      const requests = [];
      env.fetcher = async (url) => {
        requests.push(url);
        assert.ok(url.startsWith("/") && !url.startsWith("//"), "fetch must receive a site-rooted path");
        const path = url.slice(`/${prefix}/`.length);
        for (const base of ["game", `modules/${MODULE_ID}/`, `modules/${MODULE_ID}/scripts/localization.mjs`]) {
          const resolved = new URL(url, `https://foundry.example/${routePrefix ? `${routePrefix}/` : ""}${base}`);
          assert.equal(resolved.origin, "https://foundry.example");
          assert.equal(resolved.pathname, `/${prefix}/${path}`);
          assert.equal(resolved.pathname.split(`/modules/${MODULE_ID}/`).length - 1, 1);
        }
        return { ok: true, json: async () => JSON.parse(await readFile(new URL(path, root))) };
      };
      await applyTranslations(env);
      assert.deepEqual(requests, manifest.languages.map(({ path }) => `/${prefix}/${path}`));
    }
  }
});

test("corrections win over earlier layers even if HTTP requests finish in reverse order", async () => {
  const env = environment();
  env.game.modules.get(MODULE_ID).languages = manifest.languages.filter(({ system }) => system === "pf1");
  const resolvers = [];
  env.fetcher = () => new Promise((resolve) => resolvers.push(resolve));
  const pending = applyTranslations(env);
  resolvers[1]({ ok: true, json: async () => ({ PF1: { ArmorClass: "Последний слой" } }) });
  resolvers[0]({ ok: true, json: async () => ({ PF1: { ArmorClass: "Первый слой" } }) });
  await pending;
  assert.equal(env.game.i18n.translations.PF1.ArmorClass, "Последний слой");
});

test("awaited setLanguage wrapper finishes before the simulated PF1 i18nInit cache", async () => {
  const env = environment();
  let wrappedMethod;
  installLocalization({ ...env, wrapper: { register(id, target, fn, type) {
    assert.deepEqual([id, target, type], [MODULE_ID, "game.i18n.setLanguage", "WRAPPER"]);
    wrappedMethod = fn;
  } } });
  const originalMethod = async (...args) => {
    assert.deepEqual(args, ["ru"]);
    await Promise.resolve();
    // Simulates core, system and Phenomen loading in any module order.
    env.game.i18n.translations.PF1.ArmorClass = "Класс Брони";
    return "original-result";
  };
  assert.equal(await wrappedMethod(originalMethod, "ru"), "original-result");
  const simulatedPF1Cache = env.game.i18n.translations.PF1.ArmorClass;
  assert.equal(simulatedPF1Cache, "Класс брони");
  assert.equal(env.game.modules.get(MODULE_ID).api.localizationStatus().error, null);
  // A fresh language load also receives the overlays.
  await wrappedMethod(originalMethod, "ru");
  assert.equal(env.game.i18n.translations.PF1.ArmorClass, "Класс брони");
});

test("health settings overlay all 33 labels before use without writing settings or touching other level-up sections", async () => {
  const env = environment();
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const source = Object.entries(fixtures.pf1.keys).filter(([key]) => key.startsWith("PF1.Application.Settings.Health."));
  assert.equal(source.length, 33);
  for (const [key, english] of source) {
    const parts = key.split(".");
    let target = env.game.i18n.translations;
    for (const part of parts.slice(0, -1)) target = target[part] ??= {};
    target[parts.at(-1)] = english;
  }
  const dictionary = env.game.i18n.translations.PF1.Application.Settings.Health;
  dictionary.ThirdParty = "Настройка другого модуля";
  env.game.i18n.translations.PF1.LevelUp = { Summary: { ThirdParty: "Дополнение к итогам" } };
  env.game.settings = new Proxy({}, { get: () => assert.fail("localization must not read/write world settings") });
  let wrapped;
  installLocalization({ ...env, wrapper: { register: (_id, _target, fn) => { wrapped = fn; } } });
  await wrapped(async () => {});
  assert.equal(env.game.i18n.translations.PF1.Application.Settings.Health, dictionary);
  for (const [key, english] of source) {
    const value = key.split(".").reduce((object, part) => object[part], env.game.i18n.translations);
    assert.notEqual(value, english, key);
    assert.match(value, /[А-Яа-яЁё]/u, key);
  }
  assert.equal(dictionary.CanMaximize, "Максимум");
  assert.equal(dictionary.MaximizedLimit, "Число максимальных КЗ");
  assert.equal(dictionary.Class.base, "КЗ класса");
  assert.equal(dictionary.Class.npc, "КЗ класса NPC");
  assert.equal(dictionary.Class.racial, "КЗ народа");
  assert.equal(dictionary.WoundsAndVigor.Label, "Раны и энергия");
  assert.equal(dictionary.WoundThresholds.Label, "Пороги ранений");
  assert.equal(dictionary.WoundThresholds.Gritty, "Удвоенные штрафы");
  assert.match(dictionary.Instructions, /Pathfinder Society/);
  assert.match(dictionary.Hint, /ПЗ/);
  assert.equal(dictionary.ThirdParty, "Настройка другого модуля");
  assert.equal(env.game.i18n.translations.PF1.LevelUp.Summary.ThirdParty, "Дополнение к итогам");
  assert.equal(env.game.i18n.translations.PF1.EquipSlots.body, "Одежда");
  assert.equal(env.game.i18n.translations.PF1.SpellComponents.Type.material.Abbr, "Р");
  assert.equal(env.game.i18n.translations.PF1.Save, "Сохранить");
});

test("health settings keep eight explicit decisions after the five editorial replacements", async () => {
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const healthTerms = glossary.terms.filter(({ key }) => key?.startsWith("PF1.Application.Settings.Health."));
  assert.deepEqual(healthTerms.map(({ key }) => key.split("Health.")[1]).sort(),
    ["CanMaximize", "Class.base", "Class.npc", "Class.racial", "MaximizedLimit", "WoundThresholds.Gritty", "WoundThresholds.Label", "WoundsAndVigor.Label"]);
  assert.ok(healthTerms.every(({ approvedBy, status }) => approvedBy === "user" && status === "approved"));
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  assert.deepEqual(Object.keys(system.PF1.Application.Settings).sort(), ["Experience", "Health", "Integration", "Performance"]);
});

test("editorial overrides fix full labels while CasterLevel and unrelated health terminology stay contextual", async () => {
  const env = environment();
  Object.assign(env.game.i18n.translations.PF1, {
    LearnedAt: "Обучен", SpellSlotCost: "Стоимость ячеек заклинаний", HitPoints: "Очки здоровья",
    CasterLevel: "Уровень заклинателя",
    HPShort: "ПЗ", HitDie: "Прежняя подпись КЗ", PCs: "PCs", NPCs: "NPCs"
  });
  env.game.settings = new Proxy({}, { get: () => assert.fail("text overlay must not access settings") });
  env.game.actors = new Proxy({}, { get: () => assert.fail("text overlay must not access actors") });
  env.game.items = new Proxy({}, { get: () => assert.fail("text overlay must not access items") });
  await applyTranslations(env);
  const result = env.game.i18n.translations.PF1;
  assert.equal(result.LearnedAt, "Классы и особенности");
  assert.equal(result.SpellSlotCost, "Количество расходуемых ячеек");
  assert.equal(result.HitPoints, "Пункты здоровья");
  assert.equal(result.CasterLevel, "Уровень заклинателя", "never rename caster level globally to Classes");
  assert.equal(result.HPShort, "ПЗ");
  assert.equal(result.HitDie, "Прежняя подпись КЗ");
  assert.equal(result.PCs, "Персонажи игроков");
  assert.equal(result.NPCs, "Персонажи ведущего");
  assert.equal(result.Application.Settings.Health.CanMaximizeHint,
    "Учитывать кости здоровья этого типа в лимите костей с максимальным результатом.");
  assert.equal(result.SpellComponents.Type.material.Label, "Реагент");
  assert.equal(result.SpellComponents.Type.focus.Label, "Фокусирующий предмет");
  assert.equal(result.SpellComponents.DFVariants.MDF, "Р/СФ");
  assert.equal(result.SpellComponents.DFVariants.FDF, "Ф/СФ");
  assert.equal(result.LevelUp.Health.None.Desc, "Кости здоровья не добавляются.");
  assert.equal(result.Save, "Сохранить");
});

test("editorial terminology replaces old captions without revoking HP abbreviation or implementing the pending class-row label", async () => {
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const own = JSON.parse(await readFile(new URL("lang/overrides/phenomen.json", root)));
  const hp = glossary.terms.filter(({ en, key }) => en === "Hit Points" && key !== "PF1.FavouredClass.Bonuses.hp");
  assert.equal(hp.length, 2, "creature health and item durability have independent terms");
  const health = hp.find(({ key }) => key === "PF1.HitPoints");
  const durability = hp.find(({ ru }) => ru === "Пункты прочности");
  assert.equal(health.ru, "Пункты здоровья");
  assert.equal(health.abbreviationRu, "ПЗ");
  assert.equal(durability.abbreviationRu, "ПП");
  const changed = glossary.terms.filter(({ key }) => ["Class.base", "Class.npc", "Class.racial", "CanMaximize", "MaximizedLimit"]
    .some((suffix) => key === `PF1.Application.Settings.Health.${suffix}`));
  assert.equal(changed.length, 5);
  for (const term of changed) {
    assert.equal(term.status, "approved");
    const racial = term.key.endsWith(".racial");
    assert.equal(term.history.length, racial ? 2 : 1);
    if (racial) assert.deepEqual(term.history.map(t => t.ru), ["Видовые кости здоровья", "КЗ вида"]);
    for (const [index, previous] of term.history.entries()) {
      assert.equal(previous.status, "superseded");
      assert.equal(previous.replacedBy, term.history[index + 1]?.ru ?? term.ru);
      assert.notEqual(previous.ru, term.ru);
    }
  }
  const pending = glossary.contextReview.find(({ id }) => id === "UI-16-CL");
  assert.equal(pending.approvedLabelRu, "Классы");
  assert.equal(pending.status, "label-approved-implementation-pending");
  assert.equal(own.PF1.CasterLevel, undefined);
});

test("level-up health restores the missing None description and localizes all twelve labels before use", async () => {
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const source = Object.entries(fixtures.pf1.keys).filter(([key]) => key.startsWith("PF1.LevelUp.Health."));
  assert.equal(source.length, 12);
  assert.equal(fixtures.pf1.keys["PF1.LevelUp.Health.None.Desc"], "No hit dice gained.");
  const inventory = JSON.parse(await readFile(new URL("docs/localization-audit/inventory.json", root)));
  const missing = inventory.entries.find(({ key }) => key === "PF1.LevelUp.Health.None.Desc");
  assert.equal(missing.phenomen.present, false, "the pinned audit records an absent key, not an English value");
  assert.equal(missing.effective_coverage, "translated");
  const env = environment();
  for (const [key, english] of source) {
    if (key === "PF1.LevelUp.Health.None.Desc") continue; // Absent from the pinned Phenomen dictionary.
    let target = env.game.i18n.translations;
    const parts = key.split(".");
    for (const part of parts.slice(0, -1)) target = target[part] ??= {};
    target[parts.at(-1)] = english;
  }
  const levelUp = env.game.i18n.translations.PF1.LevelUp;
  const dictionary = levelUp.Health;
  assert.equal(dictionary.None, undefined, "restore the namespace absent from Phenomen");
  levelUp.Summary = { Extra: "Дополнение" };
  levelUp.Chat = { Health: { Extra: "Чужой перевод чата" } };
  levelUp.FC = { HP: { Extra: "Дополнительная подпись бонуса" } };
  env.game.settings = new Proxy({}, { get: () => assert.fail("overlay must not access world settings") });
  let wrapped;
  installLocalization({ ...env, wrapper: { register: (_id, _target, fn) => { wrapped = fn; } } });
  await wrapped(async () => {});
  assert.equal(levelUp.Health, dictionary);
  for (const [key, english] of source) {
    const value = key.split(".").reduce((object, part) => object[part], env.game.i18n.translations);
    assert.notEqual(value, english, key);
    assert.match(value, /[А-Яа-яЁё]/u, key);
  }
  assert.equal(dictionary.None.Desc, "Кости здоровья не добавляются.");
  assert.equal(dictionary.Auto.Desc.replace("{rate}", "50"), "ПЗ рассчитываются автоматически с заданным коэффициентом (50%).");
  assert.equal(levelUp.Summary.Extra, "Дополнение");
  assert.equal(levelUp.Chat.Health.Extra, "Чужой перевод чата");
  assert.equal(levelUp.FC.HP.Extra, "Дополнительная подпись бонуса");
  assert.equal(levelUp.FC.Skill.Label, "Пункт навыка");
  const settings = env.game.i18n.translations.PF1.Application.Settings.Health;
  const own = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  assert.deepEqual(settings, own.PF1.Application.Settings.Health, "all 33 settings captions survive the new batch");
  assert.equal(dictionary.Auto.Label, settings.ComputeAuto);
  assert.equal(dictionary.Manual.Label, settings.ComputeManual);
  assert.equal(env.game.i18n.translations.PF1.EquipSlots.body, "Одежда");
  assert.equal(env.game.i18n.translations.PF1.SpellComponents.Type.material.Abbr, "Р");
  assert.equal(env.game.i18n.translations.PF1.Save, "Сохранить");
});

test("level-up health keeps localization suffixes distinct from option values and adds no user-approved terminology", async () => {
  const own = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const health = own.PF1.LevelUp.Health;
  assert.deepEqual(Object.keys(health), ["Label", "None", "Auto", "Static", "Maximized", "Roll", "Manual"]);
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  assert.equal(glossary.terms.filter(({ key }) => key?.startsWith("PF1.LevelUp.Health.")).length, 0);
  assert.equal(health.max, undefined, "technical value max must not replace localization suffix Maximized");
  assert.equal(health.Maximized.Label, "Максимум");
  assert.equal(health.Static.Label, "Фиксированные ПЗ");
});

// User-approved attack-dialog batch #19. IDs and formula examples come from PF1 11.11.
const attackDialogBatch = {
  "PF1.Rolls.Check.Override": "Замена d20",
  "PF1.Rolls.Check.OverrideHint": "напр. 2d20kl",
  "PF1.Rolls.Bonus": "Модификатор броска",
  "PF1.Rolls.BonusHint": "напр. 1d6[Inspiration] + 2[Aid] + 1",
  "PF1.Flanking": "Взятие в тиски",
  "PF1.Charge": "Атака с разбега",
  "PF1.HighGround": "На возвышении",
  "PF1.Conditionals": "Ситуационные модификаторы",
  "PF1.HeldMult": "Авто (×{mult})",
  "PF1.WeaponHoldTypeOneHanded": "Одной рукой",
  "PF1.WeaponHoldTypeTwoHanded": "Двумя руками",
  "PF1.WeaponHoldTypeOffhand": "Неведущей рукой",
  "PF1.ModifierAbbr": "Мод.",
  "PF1.AmmunitionAbbr": "Боеприпас",
  "PF1.NotSelected": "Не выбрано",
  "PF1.ApplyToAll": "Применить ко всем",
  "PF1.MeasureTemplate": "Шаблон области",
  "PF1.ExtraAttacks.Formula.LabelDefault": "Атака №{0}",
  "PF1.ExtraAttacks.FlurryAttack": "Град ударов №{0}",
  "PF1.FullAttack": "Полная атака"
};
const attackDialogCorrections = {
  "PF1.Conditionals": "Модификаторы состояний",
  "PF1.WeaponHoldTypeTwoHanded": "Двуручное",
  "PF1.WeaponHoldTypeOffhand": "Неведущая рука",
  "PF1.MeasureTemplate": "Размер шаблона",
  "PF1.FullAttack": "Полная Атака"
};
const atPath = (object, key) => key.split(".").reduce((value, part) => value?.[part], object);
const setPath = (object, key, value) => {
  const parts = key.split(".");
  const leaf = parts.pop();
  parts.reduce((data, part) => data[part] ??= {}, object)[leaf] = value;
};

test("the action editor uses approved captions with intact placeholders and formula syntax", async () => {
  const { pf1 } = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const expected = {
    "PF1.KeyAbility": "Ключевая характеристика",
    "PF1.KeyAbilityRef": "Ключевая характеристика ({ability})",
    "PF1.DefaultRef": "По умолчанию ({value})",
    "PF1.MaxShort": "Макс.",
    "PF1.Undefined": "Не определено",
    "PF1.Materials.NormalOverride": "Замена материала",
    "PF1.Materials.AddonOverride": "Замена дополнительных материалов",
    "PF1.AttackAlignmentOverride": "Замена свойств мировоззрения",
    "PF1.StackDetails.Base": "Базовое значение: {value}",
    "PF1.DamageFormulaHint": `напр. ${pf1.keys["PF1.DamageFormulaHint"].replace(/^e\.g\. /, "")}`,
    "PF1.Currency.Weightless": "Монеты без веса",
    "PF1.Missing": "Отсутствует"
  };
  const preserved = {
    "PF1.Default": "По умолчанию",
    "PF1.SpellEffectExample": "напр. один шарик кислоты",
    "PF1.DCDescriptionExample": "напр. Реакция 1/2"
  };
  const env = environment();
  const dictionary = env.game.i18n.translations;
  for (const [key, value] of Object.entries(preserved)) setPath(dictionary, key, value);
  for (const key of Object.keys(expected)) setPath(dictionary, key, pf1.keys[key]);
  await applyTranslations(env);
  for (const [key, value] of Object.entries({ ...expected, ...preserved })) {
    assert.equal(atPath(dictionary, key), value, key);
  }
  assert.equal(dictionary.PF1.ContentSource.Missing, "Нет сведений об источнике");
  for (const path of ["lang/system/pf1.json", "lang/overrides/phenomen.json"]) {
    const layer = JSON.parse(await readFile(new URL(path, root)));
    for (const key of Object.keys(preserved)) assert.equal(atPath(layer, key), undefined, key);
  }
});

test("the two optional action editor layers load only for their own active modules", async () => {
  const layers = {
    "koboldworks-pf1-little-helper": {
      path: "lang/modules/little-helper.json",
      expected: {
        "LittleHelper.Missing.Actions": "Нет действий",
        "LittleHelper.Warning.NoActions": "Нет действий",
        "LittleHelper.QuickSkills.Title": "Избранные навыки"
      },
      neighbor: "LittleHelper.Missing.Range"
    },
    "pf1-automate-damage": {
      path: "lang/modules/pf1-automate-damage.json",
      expected: {
        "PF1.AutomateDamage.Buttons.GlobalSettings": "Общие настройки урона",
        "PF1.AutomateDamage.Buttons.ActionSettings": "Применение урона (действие)",
        "PF1.AutomateDamage.GlobalSettings.Title": "Применение урона (предмет)",
        "PF1.AutomateDamage.ActionSettings.Title": "Применение урона (действие)"
      },
      neighbor: "PF1.AutomateDamage.Settings.BypassHardness"
    }
  };
  const moduleIds = Object.keys(layers);
  for (const activeModules of [moduleIds, ...moduleIds.map(id => [id]), []]) {
    for (const missing of [false, true]) {
      const env = environment();
      const dictionary = env.game.i18n.translations;
      for (const id of moduleIds) {
        if (activeModules.includes(id)) setPath(dictionary, layers[id].neighbor, "Штатное значение");
        else if (missing) env.game.modules.delete(id);
        else env.game.modules.get(id).active = false;
      }
      const applied = await applyTranslations(env);
      assert.equal(dictionary.PF1.KeyAbility, "Ключевая характеристика");
      for (const [id, { path, expected, neighbor }] of Object.entries(layers)) {
        const active = activeModules.includes(id);
        assert.equal(applied.includes(path), active, id);
        assert.equal(atPath(dictionary, neighbor), active ? "Штатное значение" : undefined);
        for (const [key, value] of Object.entries(expected)) {
          assert.equal(atPath(dictionary, key), active ? value : undefined, key);
        }
      }
    }
  }
});

test("item and inventory overlays preserve health, values, identification and the meaning of common keys", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const retained = {
    "PF1.HPShort": "ПП",
    "PF1.Value": "Стоимость",
    "PF1.Critical": "Критический",
    "PF1.Use": "Использовать",
    "PF1.Proficient": "Владение",
    "PF1.Broken": "Сломан"
  };
  for (const [key, value] of Object.entries(retained)) setPath(dictionary, key, value);
  const concealed = { identified: false, description: { value: "Свойство, известное ведущему", unidentified: "Описание игрока" },
    hp: { value: 2, base: 2 }, hardness: 6, flags: { dictionary: { Value: "Стоимость" } } };
  const actor = { traits: { hp: { value: 17 } } };
  const snapshot = structuredClone({ concealed, actor });
  env.game.actors = new Map([["actor", actor]]);
  env.game.items = new Map([["item", { system: concealed }]]);

  await applyTranslations(env);
  for (const [key, value] of Object.entries(retained)) assert.equal(atPath(dictionary, key), value, key);
  const { PF1, LittleHelper, Koboldworks } = dictionary;
  assert.equal(PF1.HitPoints, "Пункты здоровья");
  assert.equal(PF1.ActiveFeedback.Deltas.Health, "{value} ПЗ");
  assert.equal(PF1.Hardness, "Твёрдость");
  assert.equal(PF1.UnidentifiedDescription, "Описание");
  assert.equal(PF1.IdentifiedDescription, "Опознанные свойства");
  assert.equal(PF1.Aura.Single, "Аура");
  assert.deepEqual(PF1.Aura.Strength, {
    faint: "Слабая", moderate: "Умеренная", strong: "Сильная", overwhelming: "Подавляющая"
  });
  assert.equal(dictionary.PF1RU.DictionaryFlags.Value, "Значение");
  assert.deepEqual(PF1.Sense.darkvision, "Ночное зрение");
  assert.deepEqual(PF1.ChangeFlags.SeeInDarkness, "Темновидение");
  const format = (text, values) => text.replace(/\{([^}]+)\}/g, (_match, field) => values[field]);
  assert.equal(format(LittleHelper.Info.HP, { current: 2, max: 2 }), "ПП: 2/2");
  assert.equal(format(LittleHelper.Info.Hardness, { hardness: 6 }), "Твёрдость: 6");
  assert.equal(format(LittleHelper.Info.Value, { gp: 13.25 }), "Стоимость: 13.25 зм.");
  assert.equal(format(LittleHelper.Info.Currency, { gp: 2.5 }), "2.5 зм.");
  assert.equal(format(LittleHelper.Info.Critical, { range: "19–20", mult: 2 }), "19–20/×2 Крит. удар");
  assert.equal(Koboldworks.Missing.PF1.Qualities, "Свойства");
  assert.equal(LittleHelper.Warning.NoAEs, "Нет активных эффектов");
  assert.equal(LittleHelper.Details.NoActiveEffects, "Нет активных эффектов");
  assert.deepEqual({ concealed: env.game.items.get("item").system, actor: env.game.actors.get("actor") }, snapshot);

  env.game.modules.get("koboldworks-pf1-little-helper").active = false;
  env.game.i18n.translations = { PF1: {} };
  await applyTranslations(env);
  assert.equal(env.game.i18n.translations.PF1RU.LittleHelper, undefined);
  assert.equal(env.game.i18n.translations.LittleHelper, undefined);
});

test("script calls preserve event IDs, unrelated explanations and user script data", async () => {
  const events = [
    ["use", "Use", "Использование"],
    ["postUse", "PostUse", "После использования"],
    ["equip", "Equip", "Экипировка"],
    ["changeQuantity", "ChangeQuantity", "Изменение количества"],
    ["changeLevel", "ChangeLevel", "Изменение уровня"],
    ["implant", "Implant", "Имплантация"],
    ["toggle", "Toggle", "Переключение"]
  ];
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const registry = Object.freeze(events.map(([id, suffix]) => Object.freeze({
    id, name: `PF1.ScriptCalls.${suffix}.Name`, info: `PF1.ScriptCalls.${suffix}.Info`
  })));
  const fixture = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  for (const { id, name, info } of registry) {
    assert.ok(fixture.pf1.keys[name], name);
    setPath(dictionary, info, `Example event: ${id}`);
  }
  const scripts = Object.freeze(registry.map(({ id }) => Object.freeze({ category: id, value: "return shared.value;" })));
  env.game.items = new Map([["item", { scriptCalls: scripts }]]);
  await applyTranslations(env);

  assert.equal(dictionary.PF1.ScriptCalls.Name, "Вызовы скриптов");
  for (const [id, , translation] of events) {
    const { name, info } = registry.find((entry) => entry.id === id);
    assert.equal(atPath(dictionary, name), translation, id);
    if (["equip", "changeQuantity", "implant"].includes(id)) {
      assert.equal(atPath(dictionary, info), `Example event: ${id}`, id);
    }
  }
  assert.equal(env.game.items.get("item").scriptCalls, scripts);
  assert.deepEqual(scripts.map(({ category }) => category), events.map(([id]) => id));
});

test("action editor and actor captions use their assigned layers and preserve inherited values and adjacent keys", async () => {
  const expected = {
    "PF1.BABOverride": "Перезапись БМА",
    "PF1.ExtraAttacks.Label": "Дополнительные атаки",
    "PF1.ExtraAttacks.Standard": "Последовательные атаки",
    "PF1.PerAttack": "За каждую атаку",
    "PF1.EnhancementBonusOverride": "Перезапись бонуса усиления",
    "PF1.InheritAs": "Наследуется ({inherited})",
    "PF1.OnCritBonusFormula": "Формула дополнительного урона при критическом ударе",
    "PF1.AddOnCritInstance": "Добавить компонент урона при критическом ударе",
    "PF1.NonMultBonusFormula": "Формула неумножаемого урона",
    "PF1.AddNonMultInstance": "Добавить компонент неумножаемого урона",
    "PF1.Subtypes.Item.class.base.Single": "Базовый класс",
    "PF1.LevelUp.Action": "Повысить уровень"
  };
  const corrections = {
    "PF1.CasterLevelOffset": "Поправка к уровню заклинателя",
    "PF1.SpellLevelOffset": "Поправка к кругу заклинания",
    "PF1.IdentifyCurseDC": "СЛ обнаружения проклятия"
  };
  const retained = {
    "PF1.ExtraAttacks.Advanced": "Iteratives + Custom",
    "PF1.Iterative": "Повторяющийся",
    "PF1.LevelUp.External": "Level up {class}",
    "LittleHelper.QuickSkills.ActorTitle": "Quick Skills for {name} [{id}]"
  };
  const env = environment();
  const dictionary = env.game.i18n.translations;
  for (const [key, value] of Object.entries(retained)) setPath(dictionary, key, value);
  setPath(dictionary, "PF1.Default", "По умолчанию");
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const overrides = JSON.parse(await readFile(new URL("lang/overrides/phenomen.json", root)));
  await applyTranslations(env);
  for (const [key, value] of Object.entries(expected)) {
    assert.equal(atPath(dictionary, key), value, key);
    assert.equal(atPath(system, key), value, key);
    assert.equal(atPath(overrides, key), undefined, key);
  }
  for (const [key, value] of Object.entries(corrections)) {
    assert.equal(atPath(dictionary, key), value, key);
    assert.equal(atPath(overrides, key), value, key);
    assert.equal(atPath(system, key), undefined, key);
  }
  for (const [key, value] of Object.entries(retained)) assert.equal(atPath(dictionary, key), value, key);
  const { PF1 } = dictionary;
  assert.equal(PF1.InheritAs.replace("{inherited}", PF1.WeaponHoldTypeOneHanded), "Наследуется (Одной рукой)");
  assert.equal(PF1.InheritAs.replace("{inherited}", "Стрелы"), "Наследуется (Стрелы)");
  assert.equal(PF1.DefaultRef.replace("{value}", "4"), "По умолчанию (4)");
  assert.equal(PF1.Default, "По умолчанию");
  assert.equal(PF1.Offsets, "Поправки");
});

test("attack dialog overlays all twenty approved captions while preserving Phenomen and excluded contexts", async () => {
  const env = environment();
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  for (const key of Object.keys(attackDialogBatch)) {
    assert.equal(typeof fixtures.pf1.keys[key], "string", `confirmed original: ${key}`);
    setPath(env.game.i18n.translations, key, attackDialogCorrections[key] ?? fixtures.pf1.keys[key]);
  }
  const preserved = {
    Haste: "Ускорение", PowerAttack: "Сокрушительный удар", DeadlyAim: "Убийственная меткость",
    Manyshot: "Залп", RapidShot: "Быстрый выстрел", PointBlankShot: "Стрельба вблизи",
    PrimaryAttack: "Основная атака", SingleAttack: "Одиночная атака", Held: "Хват",
    Misc: "Разное", Attack: "Атака", Bonus: "Bonus",
    RollMode: "Режим бросков", Use: "Использовать",
    Iterative: "Повторяющийся", CasterLevel: "Уровень заклинателя", SavingThrow: "Испытание",
    AutomaticSpellSlots: "Ability Score Bonus Slots",
    WeaponTypeSplash: "Жидкостное"
  };
  Object.assign(env.game.i18n.translations.PF1, structuredClone(preserved));
  env.game.i18n.translations.PF1.SituationalBonus = "Ситуативный бонус";
  env.game.i18n.translations.PF1.ExtraAttacks.FlurryFlavor = "Flurry";
  env.game.i18n.translations.CHAT = { RollPublic: "Публичный бросок", RollSelf: "Бросок для себя" };
  const chat = structuredClone(env.game.i18n.translations.CHAT);
  env.game.settings = new Proxy({}, { get: () => assert.fail("translation must not access settings") });
  env.game.items = new Proxy({}, { get: () => assert.fail("translation must not access item data") });
  env.game.actors = new Proxy({}, { get: () => assert.fail("translation must not access actor data") });
  const dictionary = env.game.i18n.translations;
  await applyTranslations(env);
  assert.equal(env.game.i18n.translations, dictionary);
  for (const [key, expected] of Object.entries(attackDialogBatch)) assert.equal(atPath(dictionary, key), expected, key);
  for (const [suffix, value] of Object.entries(preserved)) assert.deepEqual(dictionary.PF1[suffix], value, suffix);
  assert.equal(dictionary.PF1.SituationalBonus, "Ситуационный модификатор");
  assert.equal(dictionary.PF1.ExtraAttacks.FlurryFlavor, "Flurry");
  assert.deepEqual(dictionary.CHAT, chat);
  assert.equal(dictionary.PF1.Save, "Сохранить");
  assert.equal(dictionary.PF1.EquipSlots.body, "Одежда");
  assert.equal(dictionary.PF1.EquipSlots.clothing, "Одежда");
  assert.equal(dictionary.PF1.LevelUp.Health.None.Desc, "Кости здоровья не добавляются.");
  assert.equal(dictionary.PF1.Application.Settings.Health.Class.npc, "КЗ класса NPC");
  assert.equal(dictionary.PF1.SpellComponents.DFVariants.MDF, "Р/СФ");
  assert.equal(dictionary.PF1.SkillRankPlural, "Пункты навыков");
});

test("attack labels reach cached hold choices and shared consumers without altering IDs, formulas or documents", async () => {
  const env = environment();
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  let wrappedMethod;
  installLocalization({ ...env, wrapper: { register: (_id, _target, fn) => { wrappedMethod = fn; } } });
  const holdKeys = Object.freeze({
    "1h": "PF1.WeaponHoldTypeOneHanded", "2h": "PF1.WeaponHoldTypeTwoHanded", oh: "PF1.WeaponHoldTypeOffhand"
  });
  const inputs = {
    heldMultipliers: { oh: 0.5, "1h": 1, "2h": 1.5 }, multipliers: [0.5, 1, 1.5, 2, 2.5],
    actor: { _id: "actor-id", system: { attributes: { bab: { total: 6 }, hp: { value: 20 } } } },
    action: { _id: "action-id", actionType: "mwak", held: "2h", ability: { damageMult: null },
      attackName: "Custom attack", conditionals: [{ _id: "conditional-id", name: "Custom condition", default: true,
        modifiers: [{ formula: "@conditionals.customCondition.0 + 2", target: "attack", subTarget: "allAttack" }] }],
      extraAttacks: { type: "advanced", manual: [{ name: "Custom extra attack", formula: "-5" }] } },
    form: { d20: "2d20kl", "attack-bonus": "1d6[Inspiration] + 2[Aid] + 1", "damage-bonus": "1d4[Fire] + 2",
      held: "2h", fullAttack: true, "power-attack": true, "rapid-shot": false, "haste-attack": false },
    ammo: [{ _id: "ammo-id", name: "Custom ammo", system: { quantity: 20 } }],
    rollModes: { publicroll: "CHAT.RollPublic", gmroll: "CHAT.RollPrivate", blindroll: "CHAT.RollBlind", selfroll: "CHAT.RollSelf" }
  };
  const before = structuredClone(inputs);
  env.game.actors = new Map([["actor-id", inputs.actor]]);
  env.game.items = new Map([["action-id", inputs.action], ["ammo-id", inputs.ammo[0]]]);
  await wrappedMethod(async () => {
    for (const key of Object.keys(attackDialogBatch)) setPath(env.game.i18n.translations, key,
      attackDialogCorrections[key] ?? fixtures.pf1.keys[key]);
  }, "ru");
  // Contract model after awaited setLanguage, matching PF1's i18nInit consumer; not a live Foundry render.
  const localize = (key) => atPath(env.game.i18n.translations, key);
  const choices = Object.fromEntries(Object.entries(holdKeys).map(([id, key]) => [id, localize(key)]));
  assert.deepEqual(choices, { "1h": "Одной рукой", "2h": "Двумя руками", oh: "Неведущей рукой" });
  const inherited = Object.entries(inputs.heldMultipliers).map(([held, mult]) => ({
    value: "", label: localize("PF1.HeldMult").replace("{mult}", mult), inheritedFrom: held
  }));
  assert.deepEqual(inherited.map(({ label }) => label), ["Авто (×0.5)", "Авто (×1)", "Авто (×1.5)"]);
  assert.ok(inherited.every(({ value }) => value === ""), "inherited option keeps the empty value");
  assert.equal(localize("PF1.ExtraAttacks.Formula.LabelDefault").replace("{0}", 2), "Атака №2");
  assert.equal(localize("PF1.ExtraAttacks.FlurryAttack").replace("{0}", 1), "Град ударов №1");
  for (const suffix of ["Check.OverrideHint", "BonusHint"]) {
    const key = `PF1.Rolls.${suffix}`;
    assert.equal(localize(key), fixtures.pf1.keys[key].replace(/^e\.g\. /u, "напр. "));
  }
  const sharedKeys = ["PF1.Rolls.Check.Override", "PF1.Rolls.Check.OverrideHint", "PF1.Rolls.BonusHint"];
  assert.deepEqual(sharedKeys.map(localize), sharedKeys.map((key) => attackDialogBatch[key]),
    "a shared d20 consumer receives the same captions, without UI handlers");
  assert.deepEqual(inputs, before, "the overlay cannot rewrite the roll configuration or saved documents");
});

test("attack batch has unique layers, approved contextual terms and intact format placeholders", async () => {
  const own = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const corrections = JSON.parse(await readFile(new URL("lang/overrides/phenomen.json", root)));
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const policy = JSON.parse(await readFile(new URL("docs/localization-audit/policy.json", root)));
  assert.equal(Object.keys(attackDialogBatch).length, 20);
  let systemCount = 0, correctionCount = 0;
  for (const [key, expected] of Object.entries(attackDialogBatch)) {
    const isCorrection = Object.hasOwn(attackDialogCorrections, key);
    assert.equal(atPath(isCorrection ? corrections : own, key), expected, key);
    assert.equal(atPath(isCorrection ? own : corrections, key), undefined, `no duplicated layer: ${key}`);
    if (isCorrection) correctionCount++; else systemCount++;
    const terms = glossary.terms.filter((term) => term.key === key);
    assert.equal(terms.length, 1, key);
    assert.equal(terms[0].ru, expected);
    assert.equal(terms[0].en, fixtures.pf1.keys[key]);
    assert.equal(terms[0].source, "AGENTS.md");
    assert.equal(terms[0].status, "approved");
    assert.equal(terms[0].approvedBy, "user");
    assert.equal(policy.approved_terms[key], expected, `audit approval: ${key}`);
    assert.deepEqual(expected.match(/\{[^}]+\}/gu), fixtures.pf1.keys[key].match(/\{[^}]+\}/gu), key);
  }
  assert.equal(systemCount, 15); assert.equal(correctionCount, 5);
  for (let number = 1; number <= 5; number++) {
    assert.equal(policy.resolved_reviews.find(({ id }) => id === `A-18-0${number}`)?.status, "approved");
  }
  for (const key of ["PF1.Iterative", "PF1.ExtraAttacks.FlurryFlavor", "PF1.Held",
    "PF1.Haste", "PF1.PrimaryAttack", "PF1.Bonus", "PF1.WeaponTypeSplash",
    "PF1.CasterLevel"]) {
    assert.equal(atPath(own, key), undefined, key);
    assert.equal(atPath(corrections, key), undefined, key);
  }
});

const damageHealingBatch = {
  "PF1.DamageBonus": "Модификатор урона",
  "PF1.DamageBonusHint": "напр. 1d4[Fire] + 2",
  "PF1.DamageAbility": "Множитель характеристики",
  "PF1.HealBonus": "Модификатор лечения",
  "PF1.HealBonusHint": "напр. 1d6 + 6[Incredible Healer]",
  "PF1.Application.Damage.Instances": "Составляющие урона",
  "PF1.Application.Damage.ReduceBy": "Уменьшить на",
  "PF1.Application.Damage.DualHeal": "Лечение ПЗ и нелетального урона",
  "PF1.Application.Damage.DualHealHint": "Восстанавливает обычные ПЗ и уменьшает нелетальный урон.",
  "PF1.Application.Damage.AsWounds": "Применить к ранам",
  "PF1.Application.Damage.ApplyDamage": "Урон применён. Число целей: {targets}.",
  "PF1.Application.Damage.ApplyHeal": "Лечение применено. Число целей: {targets}.",
  "PF1.Warning.NoActorSelected": "Для действия не выбран ни один актёр.",
  "PF1.Error.NoActorPermissionAlt": "У вас нет прав на управление актёром «{name}».",
  "PF1.Error.CommandParse": "Не удалось разобрать команду чата.",
  "PF1.EnRes": "Устойчивость к энергии",
  "PF1.DamImm": "Иммунитет к урону",
  "PF1.DamageTypes.untyped.Label": "Без типа",
  "PF1.DamageTypes.slashing.Label": "Режущий",
  "PF1.DamageTypes.slashing.Abbr": "Р",
  "PF1.DamageTypes.piercing.Label": "Колющий",
  "PF1.DamageTypes.piercing.Abbr": "К",
  "PF1.DamageTypes.bludgeoning.Label": "Дробящий",
  "PF1.DamageTypes.bludgeoning.Abbr": "Д",
  "PF1.DamageTypes.fire.Label": "Огонь",
  "PF1.DamageTypes.cold.Label": "Холод",
  "PF1.DamageTypes.electricity.Label": "Электричество",
  "PF1.DamageTypes.acid.Label": "Кислота",
  "PF1.DamageTypes.sonic.Label": "Звук",
  "PF1.DamageTypes.force.Label": "Сила",
  "PF1.DamageTypes.positive.Label": "Позитивная энергия",
  "PF1.DamageTypes.negative.Label": "Негативная энергия",
  "PF1.DamageTypeCategory.physical": "Физический",
  "PF1.DamageTypeCategory.energy": "Энергетический",
  "PF1.DamageTypeCategory.misc": "Прочие",
  "PF1.DamageModifiers": "Модификаторы урона",
  "PF1.Precision": "Точный урон",
  "PF1.DamageTypes.areaOfEffect.Label": "Урон по области",
  "PF1.Splash": "Урон брызгами",
  "PF1.Multiplier": "Множитель",
  "PF1.CriticalMultiplier": "Множитель крит. удара"
};

const damageHealingCorrections = {
  "PF1.DamageBonus": "Бонус урона",
  "PF1.DamageAbility": "Характеристика урона",
  "PF1.EnRes": "Невоспр. к энергии",
  "PF1.DamImm": "Невоспр. к урону",
  "PF1.Multiplier": "Модификатор",
  "PF1.CriticalMultiplier": "Модификатор крит. удара"
};

test("damage and healing changes all 41 approved captions in their assigned layers", async () => {
  const read = async (path) => JSON.parse(await readFile(new URL(path, root)));
  const [system, overrides, fixtures, glossary, policy] = await Promise.all([
    read("lang/system/pf1.json"), read("lang/overrides/phenomen.json"),
    read("tests/fixtures/upstream-keys.json"), read("terminology/glossary.json"),
    read("docs/localization-audit/policy.json")
  ]);
  const preservedSyntax = /\{[^}]+\}|\b\d*d\d+\b|\[[^\]]+\]/gu;
  assert.equal(Object.keys(damageHealingBatch).length, 41);
  assert.equal(Object.keys(damageHealingCorrections).length, 6);
  for (const [key, expected] of Object.entries(damageHealingBatch)) {
    const original = fixtures.pf1.keys[key];
    assert.equal(typeof original, "string", key);
    const correction = Object.hasOwn(damageHealingCorrections, key);
    assert.equal(atPath(correction ? overrides : system, key), expected, key);
    assert.equal(atPath(correction ? system : overrides, key), undefined, `no duplicated layer: ${key}`);
    assert.deepEqual(expected.match(preservedSyntax), original.match(preservedSyntax), key);
    const terms = glossary.terms.filter((term) => term.key === key);
    assert.equal(terms.length, 1, key);
    assert.equal(terms[0].en, original, key);
    assert.equal(terms[0].ru, expected, key);
    assert.equal(terms[0].status, "approved", key);
    assert.equal(terms[0].approvedBy, "user", key);
    assert.equal(policy.approved_terms[key], expected, key);
  }
  for (const key of ["PF1.Apply", "PF1.ApplyDamage", "PF1.ApplyHealing", "PF1.ApplyHalf", "PF1.None",
    "PF1.DamRed", "PF1.DamVuln", "PF1.Nonlethal", "PF1.Bonus", "PF1.WeaponTypeSplash"]) {
    assert.equal(atPath(system, key), undefined, key);
    assert.equal(atPath(overrides, key), undefined, key);
  }
});

test("damage and healing overlays base captions without changing formulas, types, or unrelated labels", async () => {
  const env = environment();
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const dictionary = env.game.i18n.translations;
  for (const key of Object.keys(damageHealingBatch)) {
    setPath(dictionary, key, damageHealingCorrections[key] ?? fixtures.pf1.keys[key]);
  }
  const preserved = {
    Apply: "Применить", ApplyDamage: "Применить урон", ApplyHealing: "Применить лечение",
    ApplyHalf: "Применить половину", None: "Нет", DamRed: "Снижение урона", DamVuln: "Уязвимость к урону",
    Nonlethal: "Нелетальный", Bonus: "Bonus",
    WeaponTypeSplash: "Жидкостное"
  };
  Object.assign(dictionary.PF1, preserved);
  dictionary.PF1.ModifierType = { untyped: "Untyped" };
  dictionary.PF1.DamageTypes.custom = { Label: "Тип, заданный миром" };

  // Model PF1's distinction between a registry ID and its translated display name.
  const damageTypes = new Map([
    ["slashing", "PF1.DamageTypes.slashing.Label"],
    ["electric", "PF1.DamageTypes.electricity.Label"],
    ["force", "PF1.DamageTypes.force.Label"],
    ["positive", "PF1.DamageTypes.positive.Label"],
    ["negative", "PF1.DamageTypes.negative.Label"],
    ["precision", "PF1.Precision"],
    ["areaOfEffect", "PF1.DamageTypes.areaOfEffect.Label"]
  ]);
  const action = {
    actionType: "heal", splash: false, critMult: 2, abilityDamageMultiplier: 1.5,
    damage: [{ formula: "1d4[Fire] + 2", types: ["electric", "precision"] }]
  };
  const originalTypes = structuredClone(damageTypes);
  const originalAction = structuredClone(action);
  env.game.actors = new Map([["actor-id", { system: { attributes: { hp: { value: 10, max: 20 } } } }]]);
  env.game.items = new Map([["action-id", action]]);
  const originalActors = structuredClone(env.game.actors);

  await applyTranslations(env);
  for (const [key, expected] of Object.entries(damageHealingBatch)) {
    assert.equal(atPath(dictionary, key), expected, key);
  }
  for (const [key, value] of Object.entries(preserved)) assert.equal(dictionary.PF1[key], value, key);
  assert.equal(dictionary.PF1.ModifierType.untyped, "Без типа");
  assert.equal(dictionary.PF1.DamageTypes.custom.Label, "Тип, заданный миром");
  assert.equal(dictionary.PF1.AbilityStr, "Сила");
  assert.equal(dictionary.PF1.AmmunitionAbbr, "Боеприпас");
  assert.equal(dictionary.PF1.ModifierAbbr, "Мод.");
  assert.equal(dictionary.PF1.DamageBonusHint, "напр. 1d4[Fire] + 2");
  assert.equal(dictionary.PF1.HealBonusHint, "напр. 1d6 + 6[Incredible Healer]");
  assert.equal(dictionary.PF1.Application.Damage.ApplyHeal.replace("{targets}", "2"), "Лечение применено. Число целей: 2.");
  assert.equal(dictionary.PF1.Error.NoActorPermissionAlt.replace("{name}", "Ада"), "У вас нет прав на управление актёром «Ада».");
  assert.deepEqual([...damageTypes.values()].map((key) => atPath(dictionary, key)), [
    "Режущий", "Электричество", "Сила", "Позитивная энергия", "Негативная энергия", "Точный урон", "Урон по области"
  ]);
  assert.deepEqual(damageTypes, originalTypes);
  assert.deepEqual(env.game.items.get("action-id"), originalAction);
  assert.deepEqual(env.game.actors, originalActors);
});

test("Fast Healing corrects Phenomen while preserving ordinary healing and condition data", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const previous = {
    FastHealing: "Быстрое Лечение",
    Healing: "Лечение"
  };
  Object.assign(dictionary.PF1, previous);
  const traits = { fastHealing: "5", cres: "custom", ci: { value: ["fear"] } };
  env.game.actors = new Map([["actor-id", { system: { traits } }]]);
  const originalTraits = structuredClone(traits);

  await applyTranslations(env);

  const expected = { ...previous, FastHealing: "Быстрое исцеление" };
  for (const [key, value] of Object.entries(expected)) assert.equal(dictionary.PF1[key], value, key);
  assert.equal(dictionary.PF1.ActionTypes.heal, "Лечение");
  assert.deepEqual(env.game.actors.get("actor-id").system.traits, originalTraits);
});

const savingThrowsBatch = {
  "PF1.SituationalBonus": "Ситуационный модификатор",
  "PF1.Dialog.VehicleSave.Title": "Выбор типа испытания",
  "PF1.Dialog.VehicleSave.Message": "Выберите тип испытания.",
  "PF1.Check": "Проверка ({type})",
  "PF1.Roll": "Бросок",
  "PF1.TakeX": "Взять {number}",
  "PF1.ModifierType.untyped": "Без типа",
  "PF1.ModifierType.untypedPerm": "Без типа (постоянный)",
  "PF1.ModifierType.base": "Базовый",
  "PF1.ModifierType.enhancement": "Усиление",
  "PF1.ModifierType.dodge": "Уклонение",
  "PF1.ModifierType.haste": "Ускорение",
  "PF1.ModifierType.inherent": "Врождённый",
  "PF1.ModifierType.deflection": "Отражение",
  "PF1.ModifierType.morale": "Боевой дух",
  "PF1.ModifierType.luck": "Удача",
  "PF1.ModifierType.sacred": "Сакральный",
  "PF1.ModifierType.insight": "Интуитивный",
  "PF1.ModifierType.resistance": "Сопротивляемость",
  "PF1.ModifierType.profane": "Нечестивый",
  "PF1.ModifierType.trait": "Штрих",
  "PF1.ModifierType.racial": "Народ",
  "PF1.ModifierType.size": "Размер",
  "PF1.ModifierType.competence": "Мастерство",
  "PF1.ModifierType.circumstance": "Обстоятельства",
  "PF1.ModifierType.alchemical": "Алхимический",
  "PF1.DifficultyClass": "СЛ",
  "PF1.DCThreshold": "СЛ {threshold}",
  "PF1.DCFormula": "Формула СЛ",
  "PF1.DCOffsetFormula": "Формула поправки к СЛ",
  "PF1.SavingThrowButtonLabel": "{type} (СЛ {dc})",
  "PF1.SavingThrowButtonLabelGMSensitive": "Испытание ({save})",
  "PF1.Unknown": "Неизвестно",
  "PF1.Success": "Успех",
  "PF1.Failure": "Провал",
  "PF1.SETTINGS.Chat.ObscureSaveDCs": "Скрывать СЛ",
  "PF1.SETTINGS.Chat.ObscureSaveDCsHint": "Скрывает числовую СЛ на карточках чата от игроков.",
  "PF1.Error.NoSave": "Не удалось выполнить испытание. Возможно, актёр не поддерживает его.",
  "PF1.EnrichedText.Errors.NoActors": "Не найдено подходящих актёров.",
  "PF1.ConRes": "Устойчивость к состояниям",
  "PF1.ConImm": "Иммунитет к состояниям"
};

const savingThrowsCorrections = {
  "PF1.SituationalBonus": "Ситуативный бонус",
  "PF1.ConRes": "Устойчив. к состояниям",
  "PF1.ConImm": "Невоспр. к состояниям"
};

test("saving throw batch keeps approved labels in their own layers with the original placeholders", async () => {
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const overrides = JSON.parse(await readFile(new URL("lang/overrides/phenomen.json", root)));
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const policy = JSON.parse(await readFile(new URL("docs/localization-audit/policy.json", root)));
  const batchKeys = Object.keys(savingThrowsBatch);
  assert.equal(batchKeys.length, 41);
  assert.equal(Object.keys(savingThrowsCorrections).length, 3);

  const modifierKeys = batchKeys.filter((key) => key.startsWith("PF1.ModifierType."));
  assert.equal(modifierKeys.length, 20);
  assert.deepEqual(Object.keys(system.PF1.ModifierType).sort(), modifierKeys.map((key) => key.split(".").at(-1)).sort());
  for (const [key, expected] of Object.entries(savingThrowsBatch)) {
    const correction = Object.hasOwn(savingThrowsCorrections, key);
    assert.equal(atPath(correction ? overrides : system, key), expected, key);
    assert.equal(atPath(correction ? system : overrides, key), undefined, key);
    const terms = glossary.terms.filter((term) => term.key === key);
    assert.equal(terms.length, 1, key);
    const [term] = terms;
    assert.equal(term.en, fixtures.pf1.keys[key], key);
    assert.equal(term.ru, expected, key);
    assert.equal(term.approvedBy, "user", key);
    assert.equal(term.status, "approved", key);
    assert.equal(policy.approved_terms[key], expected, key);
    const placeholders = /\{[^}]+\}/gu;
    assert.deepEqual(expected.match(placeholders), fixtures.pf1.keys[key].match(placeholders), key);
  }
  for (const id of ["ST-01", "ST-02", "ST-03", "ST-04", "ST-05"]) {
    assert.equal(policy.resolved_reviews.find((review) => review.id === id)?.status, "approved");
    assert.ok(!policy.reviews.some((review) => review.id === id));
  }
  assert.deepEqual(policy.reviews.find((review) => review.id === "ST-06")?.keys, ["PF1.Bonus"]);
  assert.equal(atPath(system, "PF1.Bonus"), undefined);
  assert.equal(atPath(overrides, "PF1.Bonus"), undefined);
});

test("saving throw captions merge with base terms and format open and hidden DC labels separately", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  for (const key of Object.keys(savingThrowsBatch)) {
    setPath(dictionary, key, savingThrowsCorrections[key] ?? fixtures.pf1.keys[key]);
  }

  const preserved = {
    SavingThrow: "Испытание", SavingThrowPlural: "Испытания", SavingThrowFort: "Стойкость",
    SavingThrowRef: "Реакция", SavingThrowWill: "Воля", DC: "СЛ", Normal: "Обычный",
    Initiative: "Инициатива", ConcentrationCheck: "Проверка концентрации",
    CasterLevelCheck: "Проверка уровня заклинателя", RollMode: "Режим бросков",
    Healing: "Лечение", Bonus: "Bonus"
  };
  Object.assign(dictionary.PF1, preserved);
  dictionary.PF1.SETTINGS.Chat.Other = "Базовая настройка";
  const config = {
    saves: ["fort", "ref", "will"],
    rollMode: "blindroll",
    stackingBonusTypes: ["untyped", "untypedPerm", "dodge", "racial", "circumstance"],
    action: { save: { type: "ref", dc: "10 + @abilities.int.mod" } }
  };
  const originalConfig = structuredClone(config);
  env.game.pf1 = { config };

  await applyTranslations(env);

  for (const [key, expected] of Object.entries(savingThrowsBatch)) {
    assert.equal(atPath(dictionary, key), expected, key);
  }
  for (const [key, expected] of Object.entries(preserved)) assert.equal(dictionary.PF1[key], expected, key);
  assert.equal(dictionary.PF1.SETTINGS.Chat.Other, "Базовая настройка");
  assert.equal(dictionary.PF1.Save, "Сохранить");
  assert.equal(dictionary.PF1.DamageTypes.untyped.Label, "Без типа");
  assert.equal(dictionary.PF1.Rolls.Check.OverrideHint, "напр. 2d20kl");
  assert.equal(dictionary.PF1.Rolls.BonusHint, "напр. 1d6[Inspiration] + 2[Aid] + 1");

  const format = (key, data) => dictionary.PF1[key].replace(/\{([^}]+)\}/gu, (_, name) => data[name]);
  assert.equal(format("Check", { type: "Инициатива" }), "Проверка (Инициатива)");
  assert.equal(format("TakeX", { number: 10 }), "Взять 10");
  assert.equal(format("TakeX", { number: 20 }), "Взять 20");
  assert.equal(format("DCThreshold", { threshold: 15 }), "СЛ 15");
  assert.equal(format("SavingThrowButtonLabel", { type: "Реакция", dc: 15 }), "Реакция (СЛ 15)");
  assert.equal(format("SavingThrowButtonLabelGMSensitive", { save: "Реакция", dc: 15 }), "Испытание (Реакция)");
  assert.deepEqual(env.game.pf1.config, originalConfig);
});

const skillAbilityBatch = {
  "PF1.AbilityPlural": "Характеристики",
  "PF1.ModifierOnly": "Только модификатор",
  "PF1.CheckOnly": "Только для проверок",
  "PF1.AbilityPenalty": "Штраф к характеристике",
  "PF1.AbilityStrPen": "Штраф к Силе",
  "PF1.AbilityDexPen": "Штраф к Ловкости",
  "PF1.AbilityConPen": "Штраф к Выносливости",
  "PF1.AbilityIntPen": "Штраф к Интеллекту",
  "PF1.AbilityWisPen": "Штраф к Мудрости",
  "PF1.AbilityChaPen": "Штраф к Харизме",
  "PF1.SkillArt": "Творчество",
  "PF1.Skill": "Навык",
  "PF1.AddSkill": "Добавить навык",
  "PF1.EditSkill": "Редактировать навык",
  "PF1.DeleteSkill": "Удалить навык",
  "PF1.Tag": "Тег",
  "PF1.SkillJournalHint": "Перетащите сюда журнал или его страницу, чтобы связать их с навыком.",
  "PF1.Error.EmptySkillTag": "Тег навыка не может быть пустым",
  "PF1.Error.SkillTagAlreadyExists": "Тег навыка «{tag}» уже существует",
  "PF1.SkillBonusRankFormula": "Формула дополнительных пунктов",
  "PF1.SkillsPerLevel": "Пункты навыков за уровень",
  "PF1.SourceInfoSkillRank_ClassBase": "{className} (Без бонуса)",
  "PF1.SourceInfoSkillRank_ClassFC": "{className} (Бонус избранного класса)",
  "PF1.LevelUp.FC.Skill.Label": "Пункт навыка",
  "PF1.Transferred": "Перенесено",
  "PF1.SETTINGS.VariantRules.BackgroundSkills": "Использовать фоновые навыки",
  "PF1.SETTINGS.VariantRules.BackgroundSkillsHint": "Включает альтернативные правила фоновых навыков",
  "PF1.BGUsed": "Использовано",
  "PF1.RollSkill": "Проверка навыка",
  "PF1.BuffTarAllAbilityChecks": "Все проверки характеристик",
  "PF1.BuffTarUntrainedSkills": "Неизученные навыки",
  "PF1.ToggleSkillLock": "Заблокировать или разблокировать редактирование дополнительных полей навыков",
  "PF1.RT": "Об",
  "PF1.RTTooltip": "Требуется обучение",
  "PF1.SavingThrowRoll": "Испытание ({save})",
  "PF1.Rolls.Check.Label": "Проверка"
};

const skillAbilityCorrections = {
  "PF1.SkillArt": "Артистизм",
  "PF1.Tag": "Тэг",
  "PF1.SkillBonusRankFormula": "Бонусные пункты",
  "PF1.SkillsPerLevel": "Навыки за уровень",
  "PF1.BGUsed": "Фоновые использованы",
  "PF1.BuffTarAllAbilityChecks": "Все проверки характеристики",
  "PF1.RT": "Из",
  "PF1.RTTooltip": "Требуется изучение"
};

const preservedSkillAbilityLabels = {
  AbilityDamage: "Урон характеристике",
  AbilityDrain: "Потеря характеристики",
  AbilityScore: "Значение характеристики",
  AbilityShortStr: "Сил",
  AbilityShortDex: "Лвк",
  AbilityShortCon: "Вын",
  AbilityShortInt: "Инт",
  AbilityShortWis: "Мдр",
  AbilityShortCha: "Хар",
  AbilityConMod: "Модификатор выносливости",
  Damage: "Урон",
  Drain: "Потеря",
  Penalty: "Штраф",
  SkillLor: "Предания",
  SkillPrf: "Исполнение",
  SkillKHi: "Знание (История)",
  CS: "К",
  CSTooltip: "Классовый навык",
  ACPLong: "Штраф за доспехи",
  ACPTooltip: "Штраф за доспехи",
  MaxDexShort: "Макс. Лвк",
  MaxDexterityModifier: "Макс. Лвк",
  BuffTarBonusSkillRanks: "Дополнительные пункты навыков",
  Used: "Использовано",
  QuickActions: "Быстрые действия",
  Base: "Базовый",
  Bonus: "Bonus"
};

test("skill and ability captions match all 36 approved decisions in their assigned layers", async () => {
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const policy = JSON.parse(await readFile(new URL("docs/localization-audit/policy.json", root)));
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const overrides = JSON.parse(await readFile(new URL("lang/overrides/phenomen.json", root)));

  assert.equal(Object.keys(skillAbilityBatch).length, 36);
  assert.equal(Object.keys(skillAbilityCorrections).length, 8);
  for (const [key, expected] of Object.entries(skillAbilityBatch)) {
    const correction = Object.hasOwn(skillAbilityCorrections, key);
    assert.equal(atPath(correction ? overrides : system, key), expected, key);
    assert.equal(atPath(correction ? system : overrides, key), undefined, key);
    const terms = glossary.terms.filter((term) => term.key === key);
    assert.equal(terms.length, 1, key);
    const [term] = terms;
    assert.equal(term.en, fixtures.pf1.keys[key], key);
    assert.equal(term.ru, expected, key);
    assert.equal(term.approvedBy, "user", key);
    assert.equal(term.status, "approved", key);
    assert.equal(policy.approved_terms[key], expected, key);
    const placeholders = /\{[^}]+\}/gu;
    assert.deepEqual(expected.match(placeholders), fixtures.pf1.keys[key].match(placeholders), key);
  }
  for (const key of [...Object.keys(preservedSkillAbilityLabels), "QuickSkills"]) {
    assert.equal(system.PF1[key], undefined, key);
    assert.equal(overrides.PF1[key], undefined, key);
  }
  for (const id of ["R-02", "R-03", "ST-06"]) {
    assert.ok(policy.reviews.some((review) => review.id === id), id);
  }
});

test("skill and ability overlays format names and keep the shared roll dialog, Phenomen labels and module namespace", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  for (const key of Object.keys(skillAbilityBatch)) {
    setPath(dictionary, key, skillAbilityCorrections[key] ?? fixtures.pf1.keys[key]);
  }
  Object.assign(dictionary.PF1, preservedSkillAbilityLabels);
  dictionary.PF1.Subtypes = { Item: { class: { prestige: { Single: "Prestige Class" } } } };
  dictionary.LittleHelper = { QuickSkills: { DefaultTitle: "Default Quick Skills" } };

  await applyTranslations(env);

  for (const [key, value] of Object.entries(skillAbilityBatch)) {
    assert.equal(atPath(dictionary, key), value, key);
  }
  for (const [key, value] of Object.entries(preservedSkillAbilityLabels)) {
    assert.equal(dictionary.PF1[key], value, key);
  }
  assert.equal(dictionary.PF1.ACP, "Штраф");

  const format = (key, substitutions) => atPath(dictionary, key)
    .replace(/\{([^}]+)\}/gu, (_, name) => substitutions[name]);
  for (const save of ["Стойкость", "Реакция", "Воля"]) {
    assert.equal(format("PF1.SavingThrowRoll", { save }), `Испытание (${save})`);
  }
  assert.equal(format("PF1.SavingThrowButtonLabel", { type: "Воля", dc: 15 }), "Воля (СЛ 15)");
  assert.equal(format("PF1.SavingThrowButtonLabelGMSensitive", { save: "Воля" }), "Испытание (Воля)");
  assert.equal(format("PF1.SourceInfoSkillRank_ClassBase", { className: "Воин (Fighter)" }), "Воин (Fighter) (Без бонуса)");
  assert.equal(format("PF1.SourceInfoSkillRank_ClassFC", { className: "Воин (Fighter)" }), "Воин (Fighter) (Бонус избранного класса)");
  assert.equal(format("PF1.Error.SkillTagAlreadyExists", { tag: "custom-skill" }), "Тег навыка «custom-skill» уже существует");
  assert.equal(dictionary.PF1.Rolls.Check.Label, "Проверка");
  assert.equal(dictionary.PF1.Check, "Проверка ({type})");
  assert.equal(dictionary.PF1.Roll, "Бросок");
  assert.equal(dictionary.PF1.Rolls.Check.OverrideHint, "напр. 2d20kl");
  assert.equal(dictionary.PF1.Rolls.BonusHint, "напр. 1d6[Inspiration] + 2[Aid] + 1");
  assert.equal(dictionary.PF1.Subtypes.Item.class.prestige.Single, "Престиж-класс");
  assert.equal(dictionary.LittleHelper.QuickSkills.DefaultTitle, "Default Quick Skills");
});

const chatCardsBatch = {
  "PF1.FromSources": "Источники",
  "PF1.SourceInfoSkillRank_ClassBase": "{className} (Без бонуса)",
  "PF1.SourceInfoSkillRank_ClassFC": "{className} (Бонус избранного класса)",
  "PF1.SkillTypeAdventure": "Основные",
  "PF1.SpellResistanceNote": "Устойчивость к магии: {value}",
  "PF1.Footnotes": "Примечания к действию",
  "PF1.EffectNotes": "Примечания к эффектам",
  "PF1.RangeNote": "Дистанция: {distance} {units}",
  "PF1.MaxRangeNote": "Макс. дистанция: {distance} {units}",
  "PF1.Distance.close": "Близкая",
  "PF1.Distance.touch": "Касание",
  "PF1.TouchAttackShort": "Атака касанием",
  "PF1.Harmless": "Безвредно",
  "PF1.Activation.standard.Single": "Стандартное действие",
  "PF1.Time.Period.round.Label": "Раунд(ов)",
  "PF1.EnhancementInline": "Усиление +{bonus}",
  "PF1.HalfBAB": "½ БМА",
  "PF1.CriticalConfirmation": "Подтверждение критического удара",
  "PF1.InfoShort": "Сведения",
  "PF1.AmmoRemaining": "Боеприпасов осталось: {quantity}",
  "PF1.CombatInfo_Round": "Раунд {round}",
  "PF1.CLSchoolNotes": "Примечания к УЗ ({school})",
  "PF1.DCSchoolNotes": "Примечания к СЛ ({school})",
  "PF1.DefenseDC": "СЛ защиты",
  "PF1.CLNotes": "Примечания к УЗ"
};

const chatCardCorrections = {
  "PF1.SkillTypeAdventure": "Приключенческие",
  "PF1.EffectNotes": "Прим. Эффектов",
  "PF1.CriticalConfirmation": "Подтверждение",
  "PF1.InfoShort": "Инфо",
  "PF1.CLNotes": "Прим. Уровня заклинателя "
};

test("chat card captions match all 25 approved values, layers and placeholders", async () => {
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const policy = JSON.parse(await readFile(new URL("docs/localization-audit/policy.json", root)));
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const overrides = JSON.parse(await readFile(new URL("lang/overrides/phenomen.json", root)));

  assert.equal(Object.keys(chatCardsBatch).length, 25);
  for (const [key, expected] of Object.entries(chatCardsBatch)) {
    const correction = Object.hasOwn(chatCardCorrections, key);
    assert.equal(atPath(correction ? overrides : system, key), expected, key);
    assert.equal(atPath(correction ? system : overrides, key), undefined, key);
    const terms = glossary.terms.filter((term) => term.key === key);
    assert.equal(terms.length, 1, key);
    const [term] = terms;
    const upstream = fixtures.pf1.keys[key];
    assert.equal(term.en, upstream, key);
    assert.equal(term.ru, expected, key);
    assert.equal(term.approvedBy, "user", key);
    assert.equal(term.status, "approved", key);
    assert.equal(policy.approved_terms[key], expected, key);
    const placeholders = /\{[^}]+\}/gu;
    assert.deepEqual(expected.match(placeholders), upstream.match(placeholders), key);
  }
});

test("chat card captions format numbers and keep neighboring labels and deferred translations", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  for (const key of Object.keys(chatCardsBatch)) {
    setPath(dictionary, key, chatCardCorrections[key] ?? fixtures.pf1.keys[key]);
  }
  const preserved = {
    "PF1.SkillTypeBackground": "Фоновые",
    "PF1.Activation.standard.Plural": "Standard Actions",
    "PF1.CasterLevel": "Уровень заклинателя",
    "LittleHelper.QuickSkills.DefaultTitle": "Default Quick Skills",
    "EFFECT.StatusFlying": "Полёт"
  };
  for (const [key, value] of Object.entries(preserved)) setPath(dictionary, key, value);

  await applyTranslations(env);

  for (const [key, expected] of Object.entries({ ...chatCardsBatch, ...preserved })) {
    assert.equal(atPath(dictionary, key), expected, key);
  }
  assert.equal(dictionary.PF1.Time.Period.minute.Label, "Минут(а)");
  assert.equal(dictionary.PF1.Distance.medium, "Средняя");
  const format = (key, substitutions) => atPath(dictionary, key)
    .replace(/\{([^}]+)\}/gu, (_, name) => substitutions[name]);
  assert.equal(format("PF1.SpellResistanceNote", { value: 14 }), "Устойчивость к магии: 14");
  assert.equal(format("PF1.RangeNote", { distance: 25, units: "фт." }), "Дистанция: 25 фт.");
  assert.equal(format("PF1.MaxRangeNote", { distance: 120, units: "фт." }), "Макс. дистанция: 120 фт.");
  assert.equal(format("PF1.EnhancementInline", { bonus: 2 }), "Усиление +2");
  assert.equal(format("PF1.AmmoRemaining", { quantity: 0 }), "Боеприпасов осталось: 0");
  assert.equal(format("PF1.CombatInfo_Round", { round: 5 }), "Раунд 5");
  assert.equal(format("PF1.CLSchoolNotes", { school: "Преграждение" }), "Примечания к УЗ (Преграждение)");
  assert.equal(format("PF1.DCSchoolNotes", { school: "Преграждение" }), "Примечания к СЛ (Преграждение)");
});

const conditionLabels = {
  "bleed": "Кровотечение",
  "blind": "Слепота",
  "confused": "Замешательство",
  "cowering": "Оцепенение",
  "dazed": "Ступор",
  "dazzled": "Растерянность",
  "dead": "Смерть",
  "deaf": "Глухота",
  "disabled": "Едва жив",
  "dying": "При смерти",
  "entangled": "Опутывание",
  "exhausted": "Бессилие",
  "fatigued": "Утомление",
  "flatFooted": "Застигнут врасплох",
  "frightened": "Испуг",
  "grappled": "Захват",
  "helpless": "Беспомощность",
  "incorporeal": "Бестелесность",
  "invisible": "Невидимость",
  "nauseated": "Тошнота",
  "panicked": "Паника",
  "paralyzed": "Паралич",
  "petrified": "Окаменение",
  "pinned": "Обездвиживание",
  "prone": "Распластан",
  "shaken": "Потрясение",
  "sickened": "Дезориентация",
  "sleep": "Сон",
  "squeezing": "Протискивание",
  "stable": "Стабилизирован",
  "staggered": "Ошеломление",
  "stunned": "Шок",
  "unconscious": "Без сознания",
  "curse": "Проклятия",
  "deathEffects": "Смертельные эффекты",
  "disease": "Болезни",
  "energyDrain": "Вытягивание жизни",
  "fear": "Ужас",
  "mindAffecting": "Воздействие на разум",
  "moraleEffects": "Эффекты боевого духа",
  "poison": "Яды",
  "polymorph": "Эффекты полиморфизма"
};

const buffCategoryLabels = {
  temp: "Временные",
  spell: "Заклинания",
  item: "Предметы",
  feat: "Особенности",
  perm: "Постоянные",
  misc: "Прочие"
};

const movementLabels = {
  StatusHover: "Парение",
  StatusBurrow: "Рытьё"
};

test("condition and immunity labels match all 42 approvals without changing technical IDs", async () => {
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const policy = JSON.parse(await readFile(new URL("docs/localization-audit/policy.json", root)));
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const overrides = JSON.parse(await readFile(new URL("lang/overrides/phenomen.json", root)));

  assert.deepEqual(system.PF1.Condition, conditionLabels);
  assert.equal(overrides.PF1.Condition, undefined);
  const immunityOnly = ["curse", "deathEffects", "disease", "energyDrain", "fear",
    "mindAffecting", "moraleEffects", "poison", "polymorph"];
  const immunityAliases = {
    confused: "confuse",
    dazed: "daze",
    dazzled: "dazzle",
    fatigued: "fatigue",
    paralyzed: "paralyze",
    petrified: "petrify",
    sickened: "sicken",
    stunned: "stun"
  };
  const sharedImmunityIds = ["bleed", "blind", "deaf", "exhausted", "sleep"];
  for (const [id, label] of Object.entries(conditionLabels)) {
    const key = `PF1.Condition.${id}`;
    const terms = glossary.terms.filter((term) => term.key === key);
    assert.equal(terms.length, 1, key);
    const [term] = terms;
    assert.equal(term.en, fixtures.pf1.keys[key], key);
    assert.equal(term.ru, label, key);
    assert.equal(term.approvedBy, "user", key);
    assert.equal(term.conditionId, immunityOnly.includes(id) ? undefined : id, key);
    const expectedImmunityId = immunityOnly.includes(id) || sharedImmunityIds.includes(id) ? id : immunityAliases[id];
    assert.equal(term.immunityId, expectedImmunityId, key);
    assert.ok(term.grammaticalForms.length > 0 && term.reference.includes("PDF"), key);
    assert.equal(policy.approved_terms[key], label, key);
  }
  assert.equal(Object.keys(conditionLabels).length - immunityOnly.length, 33);
});

test("buff category choices and reviewed captions localize while related labels stay separate", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const preserved = {
    "PF1.Temporary": "Временный",
    "PF1.Permanent": "Постоянный",
    "PF1.ACFlatFooted": "Врасплох",
    "PF1.Materials.Types.abysium": "Abysium",
    "PF1.SkillSwm": "Плавание"
  };
  for (const [key, value] of Object.entries(preserved)) setPath(dictionary, key, value);
  await applyTranslations(env);

  const expected = Object.fromEntries(Object.entries(buffCategoryLabels).map(([id, label]) => [id, {
    Single: label,
    Plural: label
  }]));
  assert.deepEqual(dictionary.PF1.Subtypes.Item.buff, expected);
  assert.equal(dictionary.PF1.Time.Period.round.Label, "Раунд(ов)");
  assert.equal(dictionary.PF1.Time.Period.round.Short, "Раунд(ов)");
  assert.equal(dictionary.PF1.Movement.Mode.burrow, "Рытьё");
  assert.equal(dictionary.PF1.Movement.Mode.fly, "Полёт");
  assert.equal(dictionary.PF1.Movement.Mode.swim, "Плавание");
  assert.equal(dictionary.PF1.ContextNotes, "Ситуативные примечания");
  assert.equal(dictionary.PF1.Condition.flatFooted, "Застигнут врасплох");
  assert.equal(dictionary.PF1.Condition.fear, "Ужас");
  assert.equal(dictionary.PF1.ConRes, "Устойчивость к состояниям");
  assert.equal(dictionary.PF1.ConImm, "Иммунитет к состояниям");
  assert.equal(dictionary.PF1.EnRes, "Устойчивость к энергии");
  assert.equal(dictionary.PF1.DamImm, "Иммунитет к урону");
  for (const [key, value] of Object.entries(preserved)) {
    assert.equal(atPath(dictionary, key), value, key);
  }
});

test("shared status captions reach the PF1 name cache only in Russian and keep neighboring EFFECT keys", async () => {
  const systemPath = "lang/system/pf1.json";
  const overridePath = "lang/overrides/phenomen.json";
  const system = JSON.parse(await readFile(new URL(systemPath, root)));
  const overrides = JSON.parse(await readFile(new URL(overridePath, root)));
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  assert.deepEqual(system.EFFECT, { StatusSwim: "Плавание" });
  assert.deepEqual(overrides.EFFECT, movementLabels);
  for (const path of [systemPath, overridePath]) {
    const entry = manifest.languages.find((layer) => layer.path === path);
    assert.equal(entry.lang, "ru");
    assert.equal(entry.system, "pf1");
  }

  const registry = [
    { id: "hover", name: "EFFECT.StatusHover", track: "movement", img: "icons/svg/wingfoot.svg" },
    { id: "burrow", name: "EFFECT.StatusBurrow", track: "movement", img: "icons/svg/mole.svg" },
    { id: "fly", name: "EFFECT.StatusFlying", track: "movement", img: "icons/svg/wing.svg" },
    { id: "swim", name: "EFFECT.StatusSwim", track: "movement", img: "systems/pf1/icons/actions/swim.svg" }
  ];
  assert.equal(fixtures.pf1.keys["EFFECT.StatusSwim"], "Swimming");
  const expectedCore = { StatusHover: "Hovering", StatusBurrow: "Burrowing", StatusFlying: "Flying" };
  for (const [name, value] of Object.entries(expectedCore)) {
    assert.equal(fixtures.foundry.keys[`EFFECT.${name}`], value);
  }

  for (const options of [{ lang: "ru", system: "pf1" }, { lang: "en", system: "pf1" }, { lang: "ru", system: "pf2e" }]) {
    const env = environment(options);
    const baseline = options.lang === "en" ? expectedCore : {
      StatusHover: "Наведение", StatusBurrow: "Зарывание", StatusFlying: "Полёт"
    };
    const effect = { ...baseline, StatusSwim: "Swimming", StatusBlind: "Соседняя подпись" };
    let wrapped;
    installLocalization({ ...env, wrapper: { register: (_id, _target, fn) => { wrapped = fn; } } });
    await wrapped(async () => { env.game.i18n.translations.EFFECT = structuredClone(effect); });
    const dictionary = env.game.i18n.translations;
    const scoped = options.lang === "ru" && options.system === "pf1";
    assert.deepEqual(dictionary.EFFECT, scoped ? { ...effect, ...movementLabels, StatusSwim: "Плавание" } : effect);
    assert.deepEqual(env.requested, scoped ? manifest.languages.map(({ path }) => path) : []);

    // Model the registry localizing before the sheet reads its cache, and the HUD reading name keys.
    const resolve = (key) => atPath(dictionary, key) ?? key;
    const cached = registry.map((entry) => ({ ...entry, name: resolve(entry.name) }));
    const hudLabels = registry.map(({ name }) => resolve(name));
    const expectedNames = scoped
      ? ["Парение", "Рытьё", "Полёт", "Плавание"]
      : [baseline.StatusHover, baseline.StatusBurrow, baseline.StatusFlying, effect.StatusSwim];
    assert.deepEqual(hudLabels, expectedNames);
    assert.deepEqual(cached, registry.map((entry, index) => ({ ...entry, name: expectedNames[index] })));
  }
});

const effectEditorLabels = {
  "PF1.Application.ChangeEditor.Label": "Редактор изменений",
  "PF1.Application.ChangeEditor.Invalid": "Недопустимо",
  "PF1.Application.ChangeEditor.Operator.Add": "Добавить",
  "PF1.Application.ChangeEditor.Operator.AddVerb": "Добавить",
  "PF1.Application.ChangeEditor.Operator.AddHint": "Добавить к значению цели результат вычисления формулы",
  "PF1.Application.ChangeEditor.Operator.Set": "Заменить",
  "PF1.Application.ChangeEditor.Operator.SetVerb": "Заменить",
  "PF1.Application.ChangeEditor.Operator.SetHint": "Заменить значение цели результатом вычисления формулы",
  "PF1.Application.ChangeEditor.Operator.InvalidHint": "Неизвестный оператор.",
  "PF1.Application.ChangeEditor.Help.Link": "Сведения об изменениях",
  "PF1.Application.ChangeEditor.Help.Value": "Значение",
  "PF1.Application.ChangeEditor.Help.ValueHint": "Допустима формула без бросков костей и других случайных элементов.",
  "PF1.Application.ChangeEditor.Help.Roll": "Бросок",
  "PF1.Application.ChangeEditor.Help.RollHint": "Допустимы случайные элементы, например броски костей.",
  "PF1.Application.ChangeEditor.Help.Simple": "Простая",
  "PF1.Application.ChangeEditor.Help.SimpleHint": "Допустимы только числовые выражения без переменных и бросков костей.",
  "PF1.Application.ChangeEditor.AsType": "Тип:",
  "PF1.ChangePriority.Early": "Высокий",
  "PF1.ChangePriority.Normal": "Обычный",
  "PF1.ChangePriority.Late": "Низкий",
  "PF1.Application.ChangeTargetSelector.Title": "Выбор цели изменения",
  "PF1.Application.ChangeTargetSelector.InvalidChoice": "Вариант недоступен для текущего актёра.",
  "PF1.Application.ContextNoteTargetSelector.Title": "Выбор цели ситуативного примечания",
  "PF1.Warning.FormulaMustBeSimple": "Формула должна быть простой, без переменных, бросков костей и других нечисловых элементов.",
  "PF1.Warning.FormulaMustBeDeterministic": "Формула не должна содержать бросков костей или других случайных элементов.",
  "PF1.LimitedUses.Label": "Ограничение использования",
  "PF1.DurationEndTiming": "Окончание эффекта",
  "PF1.Time.Turn.Start": "Начало хода",
  "PF1.Time.Turn.End": "Конец хода",
  "PF1.Properties": "Свойства",
  "PF1.Proficiency.Granted": "Ношение брони и обращение с оружием",
  "PF1.Proficiency.Weapon.LabelPlural": "Обращение с оружием",
  "PF1.Proficiency.Armor.LabelPlural": "Ношение брони",
  "PF1.CreatureTypes.Plural": "Типы существ",
  "PF1.Quickbar": "Панель быстрого доступа",
  "PF1.QuickbarHint": "Показывать в HUD токена и в быстрых действиях на сводке.",
  "PF1.LimitedUses.Periods.single": "Однократно",
  "PF1.LimitedUses.Periods.round": "В раунд",
  "PF1.LimitedUses.Periods.minute": "В минуту",
  "PF1.LimitedUses.Periods.hour": "В час",
  "PF1.LimitedUses.Periods.day": "В день",
  "PF1.LimitedUses.Periods.week": "В неделю",
  "PF1.LimitedUses.Periods.charges": "Заряды",
  "PF1.SearchFilterPlaceholder": "Поиск…",
  "PF1.Application.TraitSelector.NoCustomEntries": "Нет пользовательских записей.",
  "PF1.Application.TraitSelector.CustomPlaceholder": "Добавить свою запись",
  "PF1.Application.TraitSelector.CustomHint": "Добавляйте записи клавишей Enter или точкой с запятой (;). Двойное нажатие Backspace в пустом поле удаляет последнюю запись."
};

test("effect editor and shared forms use all 47 approved captions in the system layer", async () => {
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const policy = JSON.parse(await readFile(new URL("docs/localization-audit/policy.json", root)));
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const overrides = JSON.parse(await readFile(new URL("lang/overrides/phenomen.json", root)));
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const entries = Object.entries(effectEditorLabels);

  assert.equal(entries.length, 47);
  for (const [key] of entries) {
    const original = fixtures.pf1.keys[key];
    assert.ok(original, key);
    setPath(dictionary, key, original);
  }
  await applyTranslations(env);

  for (const [key, expected] of entries) {
    assert.equal(atPath(system, key), expected, key);
    assert.equal(atPath(overrides, key), undefined, key);
    assert.equal(atPath(dictionary, key), expected, key);
    const terms = glossary.terms.filter((term) => term.key === key);
    assert.equal(terms.length, 1, key);
    assert.equal(terms[0].en, fixtures.pf1.keys[key], key);
    assert.equal(terms[0].ru, expected, key);
    assert.equal(terms[0].approvedBy, "user", key);
    assert.equal(terms[0].status, "approved", key);
    assert.equal(policy.approved_terms[key], expected, key);
  }
});

test("effect editor captions preserve shared labels and match the operator and period IDs", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const preserved = {
    "PF1.Value": "Стоимость",
    "PF1.Unlimited": "Неограниченная",
    "PF1.Add": "Добавить",
    "PF1.Time.Format": "{value} {unit}"
  };
  for (const [key, label] of Object.entries(preserved)) setPath(dictionary, key, label);

  const editorKeys = {
    add: ["PF1.Application.ChangeEditor.Operator.Add", "PF1.Application.ChangeEditor.Operator.AddVerb"],
    set: ["PF1.Application.ChangeEditor.Operator.Set", "PF1.Application.ChangeEditor.Operator.SetVerb"]
  };
  const periodIds = ["", "single", "round", "minute", "hour", "day", "week", "charges"];
  await applyTranslations(env);

  assert.equal(dictionary.PF1.Application.ChangeEditor.Help.Value, "Значение");
  const operators = Object.entries(editorKeys).map(([id, keys]) => [id, ...keys.map((key) => atPath(dictionary, key))]);
  assert.deepEqual(operators, [["add", "Добавить", "Добавить"], ["set", "Заменить", "Заменить"]]);
  assert.deepEqual(dictionary.PF1.ChangePriority, { Early: "Высокий", Normal: "Обычный", Late: "Низкий" });
  assert.equal(`${dictionary.PF1.Application.ChangeEditor.AsType} ${dictionary.PF1.ModifierType.enhancement}`, "Тип: Усиление");
  assert.equal(dictionary.PF1.Infinite, "Бессрочно");
  const options = Object.fromEntries(periodIds.map((id) => [
    id, id ? dictionary.PF1.LimitedUses.Periods[id] : dictionary.PF1RU.LimitedUses.Unlimited
  ]));
  assert.deepEqual(options, {
    "": "Неограниченно",
    single: "Однократно",
    round: "В раунд",
    minute: "В минуту",
    hour: "В час",
    day: "В день",
    week: "В неделю",
    charges: "Заряды"
  });
  for (const [key, label] of Object.entries(preserved)) assert.equal(atPath(dictionary, key), label, key);
});

test("post-release captions use the existing PF1 keys and leave related full labels and other modules alone", async () => {
  const env = environment();
  env.game.modules.get("koboldworks-pf1-little-helper").active = false;
  const dictionary = env.game.i18n.translations;
  const preserved = {
    "PF1.Unlimited": "Неограниченная",
    "PF1.Skills": "Навыки",
    "PF1.ACPLong": "Штраф за доспехи",
    "PF1.ACPTooltip": "Штраф за доспехи",
    "LittleHelper.Missing.Actions": "No Actions"
  };
  for (const [key, label] of Object.entries(preserved)) setPath(dictionary, key, label);

  await applyTranslations(env);

  const expected = {
    "PF1.AddEntry": "Добавить запись",
    "PF1.CasterLevelAbbr": "УЗ",
    "PF1.ContentSource.Missing": "Нет сведений об источнике",
    "PF1.Time.Period.turn.Label": "Ход(ов)",
    "PF1.Time.Period.turn.Short": "Ход(ов)",
    "PF1.Time.Period.round.Short": "Раунд(ов)",
    "PF1.Time.Period.minute.Short": "Минут(а)",
    "PF1.Time.Period.hour.Short": "Час(ов)",
    "PF1.Movement.Speed": "Скорость",
    "PF1.ACP": "Штраф",
    "PF1.Sense.darkvision": "Ночное зрение",
    "PF1RU.ChangeTargets.SkillGroup": "Группа навыков",
    "PF1RU.LimitedUses.Unlimited": "Неограниченно"
  };
  for (const [key, label] of Object.entries({ ...preserved, ...expected })) {
    assert.equal(atPath(dictionary, key), label, key);
  }
  assert.deepEqual(dictionary.PF1.Movement.Mode, {
    land: "Наземная", climb: "Лазание", swim: "Плавание", burrow: "Рытьё", fly: "Полёт"
  });
});

const changeTargetLabels = {
  "system": {
    "PF1.BuffTarWeaponAttack": "Броски атак оружием",
    "PF1.BuffTarSpellAttack": "Броски атак заклинаниями",
    "PF1.BuffTarNaturalAttack": "Броски естественных атак",
    "PF1.BuffTarThrownAttack": "Броски атак метательным оружием",
    "PF1.BuffTarReach": "Природная зона досягаемости",
    "PF1.BuffTarSpellEffect": "Эффект заклинания",
    "PF1.CriticalHitPlural": "Критические удары",
    "PF1.MeleeWeaponDamage": "Урон оружием ближнего боя",
    "PF1.RangedWeaponDamage": "Урон дистанционным оружием",
    "PF1.ThrownWeaponDamage": "Урон метательным оружием",
    "PF1.AllRangedDamage": "Весь дистанционный урон",
    "PF1.AllMeleeDamage": "Весь урон в ближнем бою",
    "PF1.NaturalAttackDamage": "Урон естественными атаками",
    "PF1.Defense": "Защита",
    "PF1.SpellDC": "СЛ заклинаний",
    "PF1.EnabledCheckFlags": "Активные флаги",
    "PF1.ChangeFlags.ImmuneToMoraleEffects": "Иммунитет к эффектам боевого духа",
    "PF1.ChangeFlags.LoseDexToAC": "Потеря бонуса Ловкости к КБ",
    "PF1.ChangeFlags.NoMediumEncumbrance": "Полная скорость при средней нагрузке",
    "PF1.ChangeFlags.NoHeavyEncumbrance": "Полная скорость при тяжёлой нагрузке",
    "PF1.ChangeFlags.MediumArmorFullSpeed": "Полная скорость в средней броне",
    "PF1.ChangeFlags.HeavyArmorFullSpeed": "Полная скорость в тяжёлой броне",
    "PF1.ChangeFlags.LowLightVision": "Сумеречное зрение",
    "PF1.ChangeFlags.SeeInvisibility": "Видение невидимого",
    "PF1.ChangeFlags.SeeInDarkness": "Темновидение"
  },
  "overrides": {
    "PF1.BuffTarAllAttackRolls": "Все броски атаки",
    "PF1.BuffTarAllDamageRolls": "Все броски урона",
    "PF1.BuffTarMeleeAttack": "Броски атак в ближнем бою",
    "PF1.BuffTarRangedAttack": "Броски дистанционных атак",
    "PF1.BuffTarSpecificSkill": "Навык",
    "PF1.BuffTarAllSpeeds": "Все скорости",
    "PF1.AttackRollPlural": "Броски атаки",
    "PF1.WeaponDamage": "Урон оружием",
    "PF1.SpellDamage": "Урон заклинаниями",
    "PF1.CheckFlags": "Флаги",
    "PF1.MeleeSpell": "Атака заклинанием в ближнем бою",
    "PF1.RangedWeapon": "Дистанционное оружие",
    "PF1.RangedSpell": "Дистанционная атака заклинанием"
  },
  "preserved": {
    "PF1.BuffTarACGeneric": "Общий",
    "PF1.BuffTarACArmor": "Броня",
    "PF1.BuffTarACShield": "Щит",
    "PF1.BuffTarACNatural": "Естественная броня",
    "PF1.BuffTarACTouch": "Касание",
    "PF1.BuffTarACFlatFooted": "Врасплох",
    "PF1.Melee": "Ближний бой",
    "PF1.MeleeWeapon": "Оружие ближнего боя",
    "PF1.Ranged": "Дистанционный бой"
  }
};

test("change target and flag captions match all 38 approvals in their assigned layers", async () => {
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const policy = JSON.parse(await readFile(new URL("docs/localization-audit/policy.json", root)));
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const overrides = JSON.parse(await readFile(new URL("lang/overrides/phenomen.json", root)));

  for (const [layer, otherLayer, expected, count] of [
    [system, overrides, changeTargetLabels.system, 25],
    [overrides, system, changeTargetLabels.overrides, 13]
  ]) {
    assert.equal(Object.keys(expected).length, count);
    for (const [key, label] of Object.entries(expected)) {
      assert.equal(atPath(layer, key), label, key);
      assert.equal(atPath(otherLayer, key), undefined, key);
      const terms = glossary.terms.filter((term) => term.key === key);
      assert.equal(terms.length, 1, key);
      assert.equal(terms[0].en, fixtures.pf1.keys[key], key);
      assert.equal(terms[0].ru, label, key);
      assert.equal(terms[0].approvedBy, "user", key);
      assert.equal(terms[0].status, "approved", key);
      assert.equal(policy.approved_terms[key], label, key);
    }
  }

  for (const [key, label] of Object.entries(changeTargetLabels.preserved)) {
    assert.equal(atPath(system, key), undefined, key);
    assert.equal(atPath(overrides, key), undefined, key);
    assert.equal(policy.approved_terms[key], label, key);
  }
  for (const [en, ru] of [
    ["Low-light Vision", "Сумеречное зрение"],
    ["Darkvision", "Ночное зрение"],
    ["See in Darkness", "Темновидение"]
  ]) {
    const term = glossary.terms.find((row) => row.en === en);
    assert.equal(term?.ru, ru);
    assert.equal(term?.approvedBy, "user");
  }
});

test("shared attack notes and flags resolve by their existing PF1 IDs without changing adjacent contexts", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const preserved = {
    ...changeTargetLabels.preserved,
    "PF1.SavingThrowPlural": "Испытания",
    "PF1.Damage": "Урон",
    "PF1.BuffTarAllSkills": "Все навыки"
  };
  for (const [key, label] of Object.entries(preserved)) setPath(dictionary, key, label);
  setPath(dictionary, "PF1.Sense.lowlight", "Low-light");
  setPath(dictionary, "PF1.AttackRollPlural", "Проверки атаки");
  setPath(dictionary, "PF1.CheckFlags", "Метки");
  setPath(dictionary, "PF1.MeleeSpell", "Заклинание ближнего боя");
  setPath(dictionary, "PF1.RangedSpell", "Заклинание дистанционного боя");

  await applyTranslations(env);

  for (const [key, label] of Object.entries(preserved)) assert.equal(atPath(dictionary, key), label, key);
  assert.equal(dictionary.PF1.Sense.lowlight, "Сумеречное зрение");
  assert.equal(dictionary.PF1.Sense.darkvision, "Ночное зрение");
  assert.equal(dictionary.PF1.Reach, "Зона досягаемости");
  for (const [key, label] of Object.entries({ ...changeTargetLabels.system, ...changeTargetLabels.overrides })) {
    assert.equal(atPath(dictionary, key), label, key);
  }
  const lookup = (entries) => entries.map(([id, key]) => [id, atPath(dictionary, `PF1.${key}`)]);
  // IDs from the PF1 11.11 configuration. Resolve captions without remapping keys or conflating scopes.
  assert.deepEqual(lookup([
    ["attack", "BuffTarAllAttackRolls"], ["wattack", "BuffTarWeaponAttack"],
    ["sattack", "BuffTarSpellAttack"], ["rdamage", "AllRangedDamage"], ["rwdamage", "RangedWeaponDamage"],
    ["reach", "BuffTarReach"], ["meleeSpell", "MeleeSpell"], ["rangedSpell", "RangedSpell"],
    ["spellEffect", "BuffTarSpellEffect"]
  ]), [
    ["attack", "Все броски атаки"], ["wattack", "Броски атак оружием"],
    ["sattack", "Броски атак заклинаниями"], ["rdamage", "Весь дистанционный урон"], ["rwdamage", "Урон дистанционным оружием"],
    ["reach", "Природная зона досягаемости"], ["meleeSpell", "Атака заклинанием в ближнем бою"],
    ["rangedSpell", "Дистанционная атака заклинанием"], ["spellEffect", "Эффект заклинания"]
  ]);
  assert.deepEqual(lookup([
    ["noMediumEncumbrance", "ChangeFlags.NoMediumEncumbrance"],
    ["mediumArmorFullSpeed", "ChangeFlags.MediumArmorFullSpeed"],
    ["lowLightVision", "ChangeFlags.LowLightVision"], ["seeInDarkness", "ChangeFlags.SeeInDarkness"]
  ]), [
    ["noMediumEncumbrance", "Полная скорость при средней нагрузке"],
    ["mediumArmorFullSpeed", "Полная скорость в средней броне"],
    ["lowLightVision", "Сумеречное зрение"], ["seeInDarkness", "Темновидение"]
  ]);
  assert.equal(dictionary.PF1.BuffTarAllAbilityChecks, "Все проверки характеристик");
  assert.equal(dictionary.PF1.BuffTarUntrainedSkills, "Неизученные навыки");
  assert.equal(dictionary.PF1.ContextNotes, "Ситуативные примечания");
  assert.equal(dictionary.PF1.Application.ChangeEditor.Operator.Set, "Заменить");
});

test("reference labels keep the PF1 IDs for senses, flight, size, age, reach and spell schools", async () => {
  const env = environment();
  env.game.i18n.translations.PF1.DC = "СЛ";
  await applyTranslations(env);
  const dictionary = env.game.i18n.translations.PF1;
  assert.deepEqual(dictionary.Sense, {
    lowlight: "Сумеречное зрение",
    darkvision: "Ночное зрение",
    tremorsense: "Виброчувствительность",
    blindsense: "Слепое чутьё",
    blindsight: "Слепозрение",
    lifesense: "Чутьё на жизнь",
    scent: "Нюх",
    trueseeing: "Истинное зрение",
    seeInvis: "Видение невидимого",
    seeInDark: "Темновидение"
  });
  assert.deepEqual(dictionary.Movement.FlyManeuverability, {
    Label: "Манёвренность",
    Abbr: "Манёвренность",
    Quality: { clumsy: "Скверная", poor: "Плохая", average: "Средняя", good: "Хорошая", perfect: "Безупречная" }
  });
  assert.deepEqual(dictionary.ActorSize, {
    fine: "Крошечный", dim: "Миниатюрный", tiny: "Маленький", sm: "Небольшой", med: "Средний",
    lg: "Крупный", huge: "Огромный", grg: "Гигантский", col: "Колоссальный"
  });
  assert.deepEqual(dictionary.AgeCategory, {
    Base: "Возрастная категория", Physical: "Физическая возрастная категория", Mental: "Ментальная возрастная категория"
  });
  assert.deepEqual(dictionary.AgeCategories, {
    young: "Юность", adult: "Совершеннолетие", middleAge: "Зрелость", old: "Пожилой возраст", venerable: "Старость"
  });
  assert.equal(dictionary.CarryStrength, "Сила для расчёта нагрузки");
  assert.equal(dictionary.CarryMultiplier, "Множитель грузоподъёмности");
  assert.equal(dictionary.Reach, "Зона досягаемости");
  assert.equal(dictionary.BuffTarReach, "Природная зона досягаемости");
  assert.equal(dictionary.ChangeFlags.LowLightVision, "Сумеречное зрение");
  assert.equal(dictionary.ChangeFlags.SeeInvisibility, "Видение невидимого");
  assert.equal(dictionary.ChangeFlags.SeeInDarkness, "Темновидение");

  // The school registry in PF1 11.11 uses "trs" for the "tra" localization key.
  const schools = { abj: "abj", con: "con", div: "div", enc: "enc", evo: "evo", ill: "ill", nec: "nec", trs: "tra", uni: "uni" };
  const displayed = Object.fromEntries(Object.entries(schools).map(([id, key]) => [id, dictionary.SpellSchools[key]]));
  assert.deepEqual(displayed, {
    abj: "Преграждение", con: "Воплощение", div: "Прорицание", enc: "Очарование", evo: "Разрушение",
    ill: "Иллюзия", nec: "Некромантия", trs: "Превращение", uni: "Универсализм"
  });
  assert.equal(dictionary.SpellSchools.trs, undefined);
  assert.equal(`${dictionary.CasterLevelAbbr} (${displayed.trs})`, "УЗ (Превращение)");
  assert.equal(`${dictionary.DC} (${displayed.trs})`, "СЛ (Превращение)");
});

test("full and short periods agree without replacing casting time, and the senses editor uses existing keys", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const baseline = {
    "PF1.Time.Format": "{value} {unit}",
    "PF1.Unlimited": "Неограниченная"
  };
  for (const [k,v] of Object.entries(baseline)) setPath(dictionary,k,v);
  await applyTranslations(env);
  const expected = { turn:"Ход(ов)", round:"Раунд(ов)", minute:"Минут(а)", hour:"Час(ов)" };
  for (const [id,label] of Object.entries(expected)) {
    assert.deepEqual(dictionary.PF1.Time.Period[id], { Label:label, Short:label }, id);
  }
  for (const [k,v] of Object.entries(baseline)) assert.equal(atPath(dictionary,k),v,k);
  assert.equal(dictionary.PF1.Activation.round.Single, "Раунд");
  assert.equal(dictionary.PF1.Infinite, "Бессрочно");
  assert.equal(dictionary.PF1RU.LimitedUses.Unlimited, "Неограниченно");
  assert.equal(dictionary.TOKEN.VisionLowLightMultiplier, "Множитель сумеречного зрения");
  assert.equal(dictionary.PF1.Info.NotFunctioning, "В настоящее время система не использует эту возможность");
  assert.equal(dictionary.PF1.Sense.seeInvis, "Видение невидимого");
  assert.equal(dictionary.PF1.Sense.seeInDark, "Темновидение");
});

test("character alignment names and picker captions are separate from damage bypass nouns and descriptors", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations.PF1;
  const descriptors = { lawful: "lawful", chaotic: "chaotic", good: "good", evil: "evil", fear: "fear" };
  dictionary.SpellDescriptors = { ...descriptors };
  await applyTranslations(env);

  const expected = {
    lg: ["Принципиальный добрый", "ПД"], ng: ["Нейтральный добрый", "НД"], cg: ["Хаотичный добрый", "ХД"],
    ln: ["Принципиальный нейтральный", "ПН"], tn: ["Нейтральный", "Н"], cn: ["Хаотичный нейтральный", "ХН"],
    le: ["Принципиальный злой", "ПЗ"], ne: ["Нейтральный злой", "НЗ"], ce: ["Хаотичный злой", "ХЗ"]
  };
  const picker = Object.entries(dictionary.Alignments.Short).map(([value, label]) => ({ value, label }));
  assert.deepEqual(picker, Object.entries(expected).map(([value, [, label]]) => ({ value, label })));
  for (const [id, [label]] of Object.entries(expected)) assert.equal(dictionary.Alignments[id], label, id);

  const bypass = { lawful: "l", chaotic: "c", good: "g", evil: "e" };
  assert.deepEqual(Object.entries(bypass).map(([value, key]) => [value, dictionary.Alignments[key]]), [
    ["lawful", "Принципиальность"], ["chaotic", "Хаос"], ["good", "Добро"], ["evil", "Зло"]
  ]);
  assert.deepEqual(Object.fromEntries(Object.keys(descriptors).map(key => [key, dictionary.SpellDescriptors[key]])), {
    lawful: "Принципиальность", chaotic: "Хаос", good: "Добро", evil: "Зло", fear: "Ужас"
  });
});

test("damage resistance selectors keep the operator labels and both formatted conditions", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const originals = "PF1.Application.DamageResistanceSelector";
  const expected = {
    DRTitle: "Настройка снижения урона",
    ERTitle: "Настройка устойчивости к энергии",
    DamageAmount: "Величина",
    Bypassed: "Преодолевается",
    Resisted: "Против",
    CombinationType: "Оператор",
    CombinationOr: "или",
    CombinationAnd: "и",
    CombinationFormattedOr: "{type1} или {type2}",
    CombinationFormattedAnd: "{type1} и {type2}"
  };
  for (const key of Object.keys(expected)) setPath(dictionary, `${originals}.${key}`, fixtures.pf1.keys[`${originals}.${key}`]);
  dictionary.PF1.Materials = { Types: { silver: "Silver", magic: "Magic", adamantine: "Adamantine" } };
  await applyTranslations(env);

  assert.deepEqual(atPath(system, originals), expected);
  const labels = atPath(dictionary, originals);
  assert.deepEqual(labels, expected);
  for (const key of Object.keys(expected)) {
    assert.deepEqual(labels[key].match(/\{\w+\}/g), fixtures.pf1.keys[`${originals}.${key}`].match(/\{\w+\}/g), key);
  }
  // The selector uses boolean keys, and PF1's formatter receives registry labels as arguments.
  const options = { true: labels.CombinationOr, false: labels.CombinationAnd };
  assert.deepEqual(options, { true: "или", false: "и" });
  const forms = { true: labels.CombinationFormattedOr, false: labels.CombinationFormattedAnd };
  const condition = (operator) => forms[operator].replace("{type1}", dictionary.PF1.Materials.Types.silver)
    .replace("{type2}", dictionary.PF1.Materials.Types.magic);
  assert.equal(condition(true), "Серебро или Магия");
  assert.equal(condition(false), "Серебро и Магия");
  assert.equal(dictionary.PF1.Materials.Types.adamantine, "Адамантин");
  assert.equal(dictionary.PF1.DamageTypes.fire.Label, "Огонь");
});

test("damage reduction uses short material labels with the same material IDs and boolean operators", async () => {
  const env = environment();
  await applyTranslations(env);
  const dictionary = env.game.i18n.translations.PF1;
  const materials = dictionary.Materials.Types;
  const { adamantine, silver, alchemicalSilver, coldIron, epic, magic } = materials;
  assert.deepEqual({ adamantine, silver, alchemicalSilver, coldIron, epic, magic }, {
    adamantine: "Адамантин", silver: "Серебро", alchemicalSilver: "Алхимическое серебро",
    coldIron: "Холодное железо", epic: "Эпическое оружие", magic: "Магия"
  });
  const options = {
    alchemicalSilver: materials.silver, adamantine: materials.adamantine, magic: materials.magic,
    good: dictionary.Alignments.g, evil: dictionary.Alignments.e
  };
  const selector = dictionary.Application.DamageResistanceSelector;
  const format = (amount, id, secondId, operator) => {
    const type1 = options[id];
    if (!secondId) return `${amount}/${type1}`;
    const caption = operator ? selector.CombinationFormattedOr : selector.CombinationFormattedAnd;
    return `${amount}/${caption.replace("{type1}", type1).replace("{type2}", options[secondId])}`;
  };
  assert.deepEqual([
    format(5, "alchemicalSilver"), format(10, "adamantine"), format(10, "magic"), format(10, "good"),
    format(10, "evil"), format(10, "alchemicalSilver", "magic", true), format(10, "alchemicalSilver", "magic", false)
  ], [
    "5/Серебро", "10/Адамантин", "10/Магия", "10/Добро", "10/Зло", "10/Серебро или Магия", "10/Серебро и Магия"
  ]);
  assert.equal(options.silver, undefined);
});

test("scrolling feedback keeps signed amounts and names of abilities in the supplied form", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const originals = "PF1.ActiveFeedback.Deltas";
  const expected = {
    Health: "{value} ПЗ",
    Nonlethal: "{value} нелетального урона",
    TempHP: "{value} врем. ПЗ",
    Wounds: "{value} пунктов ран",
    Vigor: "{value} энергии",
    TempVigor: "{value} врем. энергии",
    AbilityDrain: "{value} ({ability}, потеря)",
    AbilityDamage: "{value} ({ability}, урон)",
    AbilityPenalty: "{value} ({ability}, штраф)",
    NegativeLevel: "{value} (отрицательные уровни)"
  };
  for (const key of Object.keys(expected)) setPath(dictionary, `${originals}.${key}`, fixtures.pf1.keys[`${originals}.${key}`]);
  Object.assign(dictionary.PF1, { Wounds: "Wounds", Vigor: "Vigor" });
  await applyTranslations(env);

  assert.deepEqual(atPath(system, originals), expected);
  const labels = atPath(dictionary, originals);
  assert.deepEqual(labels, expected);
  for (const key of Object.keys(expected)) {
    assert.deepEqual(labels[key].match(/\{\w+\}/g), fixtures.pf1.keys[`${originals}.${key}`].match(/\{\w+\}/g), key);
  }
  const formatDelta = new Intl.NumberFormat("ru", { signDisplay: "always" }).format;
  const render = (key, delta) => labels[key].replace("{value}", formatDelta(delta))
    .replace("{ability}", dictionary.PF1.AbilityCon);
  assert.equal(render("Health", -2), "-2 ПЗ");
  assert.equal(render("Nonlethal", 2), "+2 нелетального урона");
  assert.equal(render("AbilityDamage", 2), "+2 (Выносливость, урон)");
  assert.equal(render("AbilityDrain", -1), "-1 (Выносливость, потеря)");
  assert.equal(render("AbilityPenalty", 1), "+1 (Выносливость, штраф)");
  assert.equal(render("NegativeLevel", -1), "-1 (отрицательные уровни)");
  assert.deepEqual([1, 2, 5].map((delta) => render("Wounds", delta)), [
    "+1 пунктов ран", "+2 пунктов ран", "+5 пунктов ран"
  ]);
  assert.equal(dictionary.PF1.Wounds, "Wounds");
  assert.equal(dictionary.PF1.Vigor, "Пункты энергии");
});

test("English and other systems receive no overlay requests", async () => {
  for (const options of [{ lang: "en" }, { system: "pf2e" }]) {
    const env = environment(options);
    const before = structuredClone(env.game.i18n.translations);
    assert.deepEqual(await applyTranslations(env), []);
    assert.deepEqual(env.game.i18n.translations, before);
    assert.deepEqual(env.requested, []);
  }
});

test("translations of inactive optional modules are skipped", async () => {
  const env = environment({ babeleActive: false });
  await applyTranslations(env);
  assert.ok(!env.requested.includes("lang/modules/babele.json"));
  assert.equal(env.game.i18n.translations.BABELE, undefined);
  assert.equal(env.game.i18n.translations.PF1.AbilityStr, "Сила");
});

test("failed overlay fetch preserves all base keys and reports the failure without stopping startup", async () => {
  const env = environment();
  const before = structuredClone(env.game.i18n.translations);
  const actualFetch = env.fetcher;
  env.fetcher = async (url) => url.endsWith("phenomen.json")
    ? { ok: false, status: 404 }
    : actualFetch(url);
  let wrappedMethod;
  const errors = [];
  installLocalization({ ...env,
    wrapper: { register: (_id, _target, fn) => { wrappedMethod = fn; } },
    logger: { error: (...args) => errors.push(args) }
  });
  await wrappedMethod(async () => {});
  assert.deepEqual(env.game.i18n.translations, before);
  assert.equal(errors.length, 1);
  const report = env.game.modules.get(MODULE_ID).api.localizationStatus();
  assert.match(report.error, /phenomen.json: HTTP 404/);
  assert.deepEqual(report.applied, []);
});

test("Babele receives an explicit ru directory, with no settings or document writes", () => {
  const calls = [];
  registerCompendiums(environment().game, { register: (source) => calls.push(source) });
  assert.deepEqual(calls, [{ module: MODULE_ID, lang: "ru", dir: "compendium/ru" }]);
  registerCompendiums(environment({ system: "pf2e" }).game, { register: () => assert.fail("wrong system") });
});

test("entrypoint registers Babele before nested init events can fire", async (t) => {
  const callbacks = new Map();
  t.mock.method(globalThis, "fetch", async () => assert.fail("no startup fetch expected"));
  const previous = Object.fromEntries(["Hooks", "game", "foundry", "libWrapper"].map((key) => [key, globalThis[key]]));
  t.after(() => { for (const [key, value] of Object.entries(previous)) {
    if (value === undefined) delete globalThis[key]; else globalThis[key] = value;
  } });
  const env = environment();
  let installed = false;
  globalThis.Hooks = {
    once: (name, fn) => callbacks.set(name, fn),
    on: (name, fn) => callbacks.set(name, fn)
  };
  globalThis.game = env.game;
  globalThis.foundry = { utils: env.utils };
  globalThis.libWrapper = { register: (_id, target) => {
    if (target === "game.i18n.setLanguage") installed = true;
  } };
  await import("../scripts/module.mjs");
  const registrations = [];
  callbacks.get("babele.init")({ register: (data) => registrations.push(data) });
  callbacks.get("init")();
  assert.equal(installed, true);
  assert.deepEqual(registrations, [{ module: MODULE_ID, lang: "ru", dir: "compendium/ru" }]);
});

test("spellbook terminology keeps the numeric circle IDs, shared levels, and independent casting times", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  Object.assign(dictionary.PF1, {
    Level: "Уровень", SpellLevel: "Круг заклинания", HasCantrips: "Есть фокусы/молитвы",
    SpellsKnown: "Заклинаний известно", Prepared: "Подготовлено", Unprepared: "Не подготовлено",
    SpellPrepAtWill: "Неограниченно", Unlimited: "Неограниченная", SeeText: "См. текст",
    Activation: { immediate: { Single: "Immediate" }, passive: { Plural: "Passive" } }
  });
  const spells = Object.freeze({ spell0: Infinity, spell1: 3 });
  await applyTranslations(env);
  assert.deepEqual(Object.entries(dictionary.PF1.SpellLevels), Array.from({ length: 10 },
    (_, index) => [String(index), `${index}-й круг`]));
  assert.equal(spells.spell0, Infinity);
  assert.equal(dictionary.PF1.Level, "Уровень");
  assert.equal(dictionary.PF1RU.Spell.Level, "Круг");
  assert.equal(dictionary.PF1.ByLevel, "По уровню");
  assert.equal(dictionary.PF1.Distance.medium, "Средняя");
  assert.equal(dictionary.PF1.ActorSize.med, "Средний");
  assert.equal(dictionary.PF1.Special, "Особое");
  assert.equal(dictionary.PF1.CastsLeft, "Осталось применений");
  assert.equal(dictionary.PF1.LeftToPrepare, "Можно подготовить заклинаний");
  assert.equal(dictionary.PF1.InitiallyPrepared, "Подготовлено на день");
  assert.equal(dictionary.PF1.SpellsTotalEachDay, "Заклинаний в день");
  assert.equal(dictionary.PF1.SpellPoints, "Пункты заклинаний");
  assert.equal(dictionary.PF1.Activation.immediate.Single, "Прерывающее действие");
  assert.equal(dictionary.PF1.Activation.passive.Plural, "Passive");
  assert.equal(dictionary.PF1.Activation.fullRound.Single, "Действие полного хода");
  assert.deepEqual(dictionary.PF1.Activation.round, { Single: "Раунд", Plural: "Раунд(ов)" });
  assert.deepEqual(dictionary.PF1.Activation.minute, { Single: "Минута", Plural: "Минут(а)" });
  assert.deepEqual(dictionary.PF1.Activation.hour, { Single: "Час", Plural: "Час(ов)" });
  assert.deepEqual(dictionary.PF1.Time.Period.minute, { Short: "Минут(а)", Label: "Минут(а)" });
  assert.equal(dictionary.PF1.SpellPrepAtWill, "Неограниченно");
  assert.equal(dictionary.PF1.Infinite, "Бессрочно");
});

test("every pinned spell descriptor and subschool has its approved label and the original ID", async () => {
  const env = environment();
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const dictionary = env.game.i18n.translations;
  await applyTranslations(env);

  const descriptors = {
    acid: "Кислота", air: "Воздух", chaotic: "Хаос", cold: "Холод", curse: "Проклятие",
    darkness: "Тьма", death: "Смерть", disease: "Болезнь", draconic: "Дракон", earth: "Земля",
    electricity: "Электричество", emotion: "Эмоции", evil: "Зло", fear: "Ужас", fire: "Огонь",
    force: "Сила", good: "Добро", languageDependent: "Язык", lawful: "Принципиальность", light: "Свет",
    meditative: "Медитация", mindAffecting: "Воздействие на разум", pain: "Боль", poison: "Яд",
    ruse: "Уловка", shadow: "Тень", sonic: "Звук", water: "Вода"
  };
  const schoolChoices = {
    abj: {}, con: { calling: "Воззвание", creation: "Созидание", healing: "Исцеление",
      summoning: "Призывание", teleportation: "Телепортация" },
    div: { scrying: "Тайновидение" }, enc: { charm: "Обольщение", compulsion: "Принуждение" },
    evo: {}, ill: { figment: "Фикция", glamer: "Морок", pattern: "Узор", phantasm: "Фантазм", shadow: "Тень" },
    nec: { haunted: "Видения" }, trs: { polymorph: "Полиморфизм" }, uni: {}
  };
  assert.deepEqual(dictionary.PF1.SpellDescriptors, descriptors);
  assert.deepEqual(dictionary.PF1.SpellSubschools, Object.assign({}, ...Object.values(schoolChoices)));
  for (const [family, expected] of [["SpellDescriptors", descriptors], ["SpellSubschools", dictionary.PF1.SpellSubschools]]) {
    const originalIds = Object.keys(fixtures.pf1.keys).filter(key => key.startsWith(`PF1.${family}.`))
      .map(key => key.split(".").at(-1)).sort();
    assert.deepEqual(Object.keys(expected).sort(), originalIds);
  }
  assert.equal(dictionary.PF1.SpellSchools.tra, "Превращение");
  assert.equal(dictionary.PF1.SpellSchools.trs, undefined);
});

test("spell editor uses approved ASF, slot, spell-point and dismissible-duration captions", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  Object.assign(dictionary.PF1, {
    AutomaticSpellSlots: "Автоматические ячейки заклинаний",
    Prepared: "Подготовлено", AutoCalculateSpellSlots: "Авторасчёт ячеек заклинаний", Bloodline: "Наследие"
  });
  await applyTranslations(env);
  for (const [key, value] of Object.entries({
    LearnedAt: "Классы и особенности", Bloodline: "Наследие",
    ArcaneSpellFailure: "Вероятность провала мистического заклинания", ArcaneSpellFailureAbbr: "ПМЗ",
    Preparation: "Подготовка", Prepared: "Подготовлено", SpellPrepPrepared: "Подготовка",
    SpellPrepSpontaneous: "Спонтанное сотворение",
    SpellSlotCost: "Количество расходуемых ячеек", AutoCalculateSpellSlots: "Авторасчёт ячеек заклинаний",
    AutomaticSpellSlots: "Автоматические ячейки заклинаний", SpellSlotAbilityBonus: "Бонус характеристики к ячейкам заклинаний",
    DomainSlotValue: "Ячейки сферы/школы",
    DomainSlotValueDesc: "Количество дополнительных ячеек заклинаний сферы или школы для каждого круга заклинаний",
    SpellPoints: "Пункты заклинаний", UseSpellPoints: "Использовать пункты заклинаний",
    SpellPointsMax: "Максимум пунктов заклинаний", SpellPointsCost: "Стоимость в пунктах заклинаний",
    RestoredOnRest: "Восстанавливается при отдыхе", RestoreDailyUses: "Восстановить суточные применения",
    Dismissable: "Прекращаемое", DismissableMark: "(П)"
  })) assert.equal(dictionary.PF1[key], value, key);
});

test("spellbook options distinguish the spellcasting kind from the separate Psychic flag", async () => {
  const env = environment();
  const { PF1: pf1 } = env.game.i18n.translations;
  Object.assign(pf1, { Psychic: "Psychic", RedMantisAssassin: "Ассасин Красного Богомола" });
  await applyTranslations(env);

  assert.equal(pf1.Psychic, "Психическое сотворение");
  assert.equal(pf1.RedMantisAssassin, "Ассасин Красного Богомола");
  assert.equal(pf1.BonusFormula, "Формула модификатора");
  assert.equal(pf1.SpellbookName, "Название книги заклинаний");
  assert.equal(pf1.NoCastingAbilityLimit, "Игнорировать ограничение по характеристике");
  assert.equal(pf1.RequiresAutoSlots, "Требуется включить авторасчёт ячеек заклинаний.");
  assert.equal(pf1.AutoSlotIncompatible, "Требуется выключить авторасчёт ячеек заклинаний.");
  assert.deepEqual(pf1.Spellcasting.Type, {
    Label: "Вид магии", Arcane: "Мистическая", Divine: "Сакральная", Psychic: "Психическая", Alchemy: "Алхимическая"
  });
  assert.deepEqual(pf1.Spellcasting.Progression, {
    Label: "Прогрессия заклинаний",
    Hint: "Высокая — до 9-го круга.<br>Средняя — до 6-го круга.<br>Низкая — до 4-го круга."
  });
  assert.deepEqual(pf1.AutoSpellClassLevelOffset, {
    Formula: "Поправка к уровню класса",
    InfoBox: "Если престиж-класс изменяет уровень класса для расчёта заклинаний, укажите поправку здесь. Например, @classes.mysticTheurge.level"
  });
});

test("distance, duration, weight and currency use approved labels and preserve numeric placeholders", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const base = {
    "PF1.CarryLabel": "Carrying {lbs} lbs",
    "PF1.CarryLabelKg": "Carrying {kg} kg",
    "PF1.TotalItemValue": "Total Item Value: {gp} gp, {sp} sp, {cp} cp",
    "PF1.SETTINGS.Houserules.CoinDivisorHint": "How many coins weigh 1 lbs. Set to zero (0) to disable coin weight. Default is 50.",
    "PF1.Distance.close": "Близкая",
    "PF1.Distance.m": "Meters",
    "PF1.Distance.km": "Kilometers",
    "PF1.Time.Format": "{value} {unit}",
    "PF1.Lbs": "Фунты",
    "PF1.Kgs": "Кг"
  };
  for (const [key, value] of Object.entries(base)) setPath(dictionary, key, value);
  await applyTranslations(env);

  const pf1 = dictionary.PF1;
  assert.deepEqual(pf1.Distance, {
    close: "Близкая", m: "Meters", km: "Kilometers", touch: "Касание", personal: "На себя", medium: "Средняя", long: "Дальняя",
    melee: "Ближний бой", reach: "Зона досягаемости", ft: "Футы", mi: "Мили",
    ftShort: "фт.", miShort: "ми.", mShort: "м", kmShort: "км"
  });
  assert.deepEqual([pf1.Lbs, pf1.Kgs], ["фнт.", "кг"]);
  for (const [id, label] of Object.entries({
    inst: "Мгновенная", day: "Дн(ей)", month: "Месяц(ев)", year: "Год(лет)", perm: "Постоянная"
  })) assert.deepEqual(pf1.Time.Period[id], { Label: label });
  for (const key of ["PF1.SETTINGS.Houserules.CoinDivisorHint", "PF1.Time.Format"]) {
    assert.equal(atPath(dictionary, key), base[key]);
  }
  assert.equal(pf1.CarryLabel.replace("{lbs}", "13.5"), "Нагрузка: 13.5 фнт.");
  assert.equal(pf1.CarryLabelKg.replace("{kg}", "6.12"), "Нагрузка: 6.12 кг");
  assert.deepEqual(pf1.Currency.Abbr, { pp: "пм.", gp: "зм.", sp: "см.", cp: "мм." });
  assert.equal(pf1.TotalItemValue.replace("{gp}", "1250").replace("{sp}", "2").replace("{cp}", "3"),
    "Общая стоимость предметов: 1250 зм., 2 см., 3 мм.");
  assert.equal(pf1.Time.Format.replace("{value}", "2").replace("{unit}", pf1.Time.Period.day.Label), "2 Дн(ей)");
});

test("action and item editors use the approved shared captions without relabeling adjacent fields", async () => {
  const env = environment();
  const { PF1: pf1 } = env.game.i18n.translations;
  pf1.QuickCombatHint = "Existing hint";
  await applyTranslations(env);
  for (const [key, value] of Object.entries({
    Ammunition: "Боеприпасы", AmmunitionType: "Тип боеприпасов", AbilityBonus: "Модификатор характеристики",
    BaseFormula: "Базовая формула", AddBaseInstance: "Добавить компонент базового урона", Offsets: "Поправки",
    QuickCombat: "Вкладка Бой", CastsPerDayUsedFormula: "Формула расхода суточных применений",
    SpellSlotCost: "Количество расходуемых ячеек", SpellPointsCost: "Стоимость в пунктах заклинаний",
    QuickCombatHint: "Также показывать этот предмет на вкладке «Бой»."
  })) assert.equal(pf1[key], value, key);
});

test("weapon categories, attack types and hold modes keep independent PF1 identifiers", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  Object.assign(dictionary.PF1, {
    WeaponSubtypeRanged: "Дистанционное", WeaponTypeSplash: "Жидкостное", Other: "Другой",
    Type: "Тип", Category: "Категория", Subtypes: { Item: { weapon: { custom: { Single: "Homebrew" } } } }
  });
  await applyTranslations(env);
  const { PF1 } = dictionary;
  const categories = PF1.Subtypes.Item.weapon;
  assert.deepEqual(Object.fromEntries(Object.entries(categories).map(([id, value]) => [id, value.Single])), {
    simple: "Простое", martial: "Особое", exotic: "Экзотическое", firearm: "Огнестрельное",
    siege: "Осадное", heavy: "Тяжёлое", misc: "Разное", custom: "Homebrew"
  });
  // PF1 11.11 config.weaponTypes, including the two entries outside WeaponSubtype*.
  const types = {
    light: PF1.WeaponSubtypeLight, "1h": PF1.WeaponSubtypeOneHanded, "2h": PF1.WeaponSubtypeTwoHanded,
    ranged: PF1.WeaponSubtypeRanged, assault: PF1.WeaponSubtypeAssault, direct: PF1.WeaponSubtypeDirect,
    indirect: PF1.WeaponSubtypeIndirect, splash: PF1.WeaponTypeSplash, other: PF1.Other
  };
  assert.deepEqual(types, {
    light: "Одноручное", "1h": "Полуторное", "2h": "Двуручное", ranged: "Дистанционное",
    assault: "Штурмовое", direct: "Прямой наводки", indirect: "Навесного огня",
    splash: "Жидкостное", other: "Прочее"
  });
  assert.equal(PF1.Splash, "Урон брызгами");
  assert.deepEqual([PF1.WeaponHoldTypeOneHanded, PF1.WeaponHoldTypeTwoHanded, PF1.WeaponHoldTypeOffhand],
    ["Одной рукой", "Двумя руками", "Неведущей рукой"]);
  assert.deepEqual([PF1.WeaponType, PF1.WeaponSubtype, PF1.EquipmentType, PF1.EquipmentSubtype, PF1.Subtype],
    ["Категория оружия", "Тип оружия", "Тип экипировки", "Категория экипировки", "Подтип"]);
});

test("armor and shield choices match the proficiency labels and preserve custom grants", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  dictionary.PF1.Proficiency = { Weapon: { custom: "Player weapon" }, Armor: { custom: "Player armor" } };
  await applyTranslations(env);
  const { Subtypes, Proficiency } = dictionary.PF1;
  const { armor, shield, clothing, wondrous } = Subtypes.Item.equipment;
  assert.deepEqual([armor.Single, armor.Plural, shield.Single, shield.Plural, clothing.Single, clothing.Plural,
    wondrous.Single], ["Доспех", "Доспехи", "Щит", undefined, "Одежда", "Одежда", "Волшебная вещица"]);
  assert.deepEqual(armor.Types, { light: "Лёгкая броня", medium: "Средняя броня", heavy: "Тяжёлая броня" });
  assert.deepEqual(shield.Types, {
    light: "Лёгкий щит", heavy: "Тяжёлый щит", tower: "Башенный щит", misc: "Прочий щит"
  });
  assert.deepEqual(Proficiency.Armor, {
    LabelPlural: "Ношение брони", ...armor.Types, shield: "Щиты", tower: "Башенные щиты", custom: "Player armor"
  });
  assert.deepEqual(Proficiency.Weapon, {
    LabelPlural: "Обращение с оружием", simple: "Простое оружие", martial: "Особое оружие",
    firearm: "Огнестрельное оружие", siege: "Осадное оружие", heavy: "Тяжёлое оружие", custom: "Player weapon"
  });
  assert.equal(Proficiency.Penalty, "Штраф за отсутствие владения");
});

test("all eight ammunition IDs, inherited choices and recovery tokens survive localization", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const ammoTypes = { arrow: "Arrow", dragoonBullet: "Bullet (Dragoon Firearm)", thirdParty: "Custom ammo" };
  Object.assign(dictionary.PF1, { AmmoType: ammoTypes, SelectSpecific: "Select {specifier}", None: "Нет" });
  env.game.items = new Proxy({}, { get: () => assert.fail("localization must not read or change ammunition") });
  await applyTranslations(env);
  const { PF1 } = dictionary;
  assert.equal(PF1.AmmoType, ammoTypes);
  assert.deepEqual(ammoTypes, {
    arrow: "Стрела", bolt: "Болт", repeatingBolt: "Болт для многозарядного арбалета",
    slingBullet: "Пращное ядро", gunBullet: "Пуля для огнестрельного оружия",
    dragoonBullet: "Драгунский патрон", dart: "Дротик", siege: "Осадный снаряд", thirdParty: "Custom ammo"
  });
  assert.equal(PF1.InheritAs.replace("{inherited}", ammoTypes.dragoonBullet), "Наследуется (Драгунский патрон)");
  assert.equal(PF1.AmmoRemaining.replace("{quantity}", 0), "Боеприпасов осталось: 0");
  assert.equal(PF1.RecoveredAmmo.replace("{count}", 3), "Возвращено боеприпасов: 3");
  assert.equal(PF1.SelectSpecific.replace("{specifier}", PF1.Ammunition), "Выбор: Боеприпасы");
  assert.deepEqual([PF1.AmmunitionPerAttack, PF1.PerAttack, PF1.DefaultAmmo, PF1.InvalidAmmoType],
    ["Расход боеприпасов за атаку", "За каждую атаку", "Боеприпасы по умолчанию", "Неверный тип боеприпасов"]);
  assert.deepEqual([PF1.Misfire, PF1.Capacity, PF1.Radius, PF1.Abundant, PF1.AbundantDesc],
    ["Осечка", "Вместимость", "Радиус", "Неисчерпаемые", "Эти боеприпасы не расходуются при использовании."]);
  assert.deepEqual([PF1.RecoverChancePercentage, PF1.RecoverAmmunition, PF1.ForceRecover],
    ["Шанс возврата, %", "Вернуть боеприпасы", "Вернуть принудительно"]);
});

test("item classification keeps the ten approved Phenomen captions", async () => {
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const overrides = JSON.parse(await readFile(new URL("lang/overrides/phenomen.json", root)));
  const base = {
    WeaponSubtypeRanged: "Дистанционное", WeaponTypeSplash: "Жидкостное", Category: "Категория", Type: "Тип",
    InventoryWeapons: "Оружие", Proficient: "Умение обращаться", Held: "Хват", None: "Нет",
    AmmoDepleted: "Нет боеприпасов!", Misc: "Разное"
  };
  const env = environment();
  const { terms } = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const retained = new Map(terms.filter(term => term.baseKey).map(term => [term.baseKey, term.ru]));
  for (const [suffix, value] of Object.entries(base)) {
    assert.equal(retained.get(`PF1.${suffix}`), value);
  }
  Object.assign(env.game.i18n.translations.PF1, base);
  await applyTranslations(env);
  for (const [suffix, value] of Object.entries(base)) {
    assert.equal(system.PF1[suffix], undefined, suffix);
    assert.equal(overrides.PF1[suffix], undefined, suffix);
    assert.equal(env.game.i18n.translations.PF1[suffix], value, suffix);
  }
});

test("weapon property and group headings come from the correct layers", async () => {
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root))).PF1;
  const overrides = JSON.parse(await readFile(new URL("lang/overrides/phenomen.json", root))).PF1;
  assert.equal(overrides.WeaponProperties, "Свойства оружия");
  assert.equal(system.WeaponProperties, undefined);
  assert.equal(system.WeaponGroups, "Группы оружия");
  assert.equal(overrides.WeaponGroups, undefined);
  assert.equal(overrides.WeaponProperty, undefined);
  assert.equal(overrides.WeaponGroup, undefined);
  assert.equal(system.Properties, "Свойства");
});

test("weapon labels preserve added choices and leave the underlying documents alone", async () => {
  for (const active of [false, true]) {
    const env = environment();
    env.game.modules.get("koboldworks-pf1-little-helper").active = active;
    const { PF1 } = env.game.i18n.translations;
    const groups = { bladesLight: "Blades, Light", custom: "My group (Своя группа)" };
    const properties = { Double: "Double", extra: "Extra property" };
    Object.assign(PF1, { WeaponGroup: groups, WeaponProperty: properties, WeaponProperties: "Свойство оружия" });
    Object.defineProperty(env.game, "items", { get: () => assert.fail("localization must not access items") });
    await applyTranslations(env);
    assert.equal(PF1.WeaponGroup, groups);
    assert.equal(PF1.WeaponProperty, properties);
    assert.equal(groups.custom, "My group (Своя группа)");
    assert.equal(properties.extra, "Extra property");
    assert.equal(groups.bladesLight, "Лёгкие клинки");
    assert.equal(properties.Double, "Двустороннее");
    assert.equal(PF1.WeaponProperties, "Свойства оружия");
    assert.equal(PF1.WeaponGroups, "Группы оружия");
  }
});

test("all weapon properties and groups load without relabeling nonlethal damage", async () => {
  const env = environment();
  const { PF1 } = env.game.i18n.translations;
  PF1.Nonlethal = "Нелетальный";
  await applyTranslations(env);
  assert.equal(Object.keys(PF1.WeaponProperty).length, 22);
  assert.equal(Object.keys(PF1.WeaponGroup).length, 17);
  assert.equal(PF1.WeaponProperty.Finesse, "Фехтовальное");
  assert.equal(PF1.WeaponProperty.NonLethal, "Несмертельное");
  assert.equal(PF1.WeaponProperty.SlowFiring, "Низкая скорострельность");
  assert.equal(PF1.WeaponProperty.Sunder, "Разрушающее");
  assert.equal(PF1.WeaponProperty.Special, "Особое");
  assert.equal(PF1.WeaponGroup.tribal, "Племенное оружие");
  assert.equal(PF1.Nonlethal, "Нелетальный");
  assert.equal(PF1.ActiveFeedback.Deltas.Nonlethal, "{value} нелетального урона");
});

test("all active material names, the silver short name and the six fields match the glossary", async () => {
  const { PF1, PF1RU } = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const { terms } = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const labels = new Map(terms.map(term => [term.key, term.ru]));
  const { Types, ...fields } = PF1.Materials;
  assert.equal(Object.keys(Types).length, 56);
  assert.deepEqual(fields, {
    Label: "Материалы", Base: "Базовый материал", Normal: "Материал", Addon: "Дополнительные материалы",
    NormalOverride: "Замена материала", AddonOverride: "Замена дополнительных материалов"
  });
  for (const [id, value] of Object.entries(Types)) {
    assert.equal(value, labels.get(`PF1.Materials.Types.${id}`), id);
  }
  for (const [id, value] of Object.entries(fields)) {
    assert.equal(value, labels.get(`PF1.Materials.${id}`), id);
  }
  assert.equal(PF1RU.Materials.Custom, labels.get("PF1RU.Materials.Custom"));
  assert.equal(Types.mithral, "Мифрал");
  assert.equal(Types.silversheen, "Блеск серебра");
  assert.equal(terms.filter(t => t.en === "Silversheen" && t.ru === "Блеск серебра").length, 2);
  for (const [en, ru] of Object.entries({
    Adamantine: "Адамантин", Siccatite: "Сиккатит", Horacalcum: "Хоракалк", Noqual: "Нокваль",
    Abysium: "Демониум", Djezet: "Джезет", Inubrix: "Инубрикс", Heatstone: "Жарокамень", Cryptstone: "Могильный камень"
  })) assert.ok(terms.some(t => t.en === en && t.ru === ru && t.approvedBy === "user"), en);
});

test("material localization preserves inactive, external and transport choices and global Custom", async () => {
  const env = environment();
  const { PF1 } = env.game.i18n.translations;
  const retained = {
    abysium: "Abysium", buletteArmor: "Bulette Armor", irespanbasalt: "Irespan Basalt",
    thirdParty: "Мой сплав", coldIronCustom: "Original"
  };
  const types = { ...retained, mithral: "Mithral", coldIron: "Cold Iron" };
  Object.assign(PF1, { Materials: { Types: types }, Vehicles: { Metal: "Metal" }, Custom: "Пользовательские" });
  await applyTranslations(env);
  assert.equal(PF1.Materials.Types, types);
  assert.equal(types.mithral, "Мифрал");
  assert.equal(types.coldIron, "Холодное железо");
  for (const [id, value] of Object.entries(retained)) assert.equal(types[id], value, id);
  for (const id of ["irespanBasalt", "djezet", "heatstone", "coldiron"]) assert.equal(types[id], undefined, id);
  assert.equal(PF1.Vehicles.Metal, "Metal");
  assert.equal(PF1.Custom, "Пользовательские");
  assert.equal(env.game.i18n.translations.PF1RU.Materials.Custom, "Свой материал");
});

test("the eight equipment captions use the PF1 layer and match the approved glossary and pinned keys", async () => {
  const read = async path => JSON.parse(await readFile(new URL(path, root)));
  const system = await read("lang/system/pf1.json");
  const overrides = await read("lang/overrides/phenomen.json");
  const { terms } = await read("terminology/glossary.json");
  const { pf1 } = await read("tests/fixtures/upstream-keys.json");
  const expected = {
    "PF1.BaseTypes.Label": "Базовые виды экипировки",
    "PF1.BaseTypes.Description": [
      "Укажите базовый вид экипировки, если от него зависит применение особенности (например, черты «Уверенное владение оружием») или владение конкретным видом оружия (например, по черте «Обращение с экзотическим оружием»).",
      "Также заполните это поле, если название предмета отличается от названия его базового вида. Например, для оружия Fate Blade укажите Dagger (кинжал).",
      "Название базового вида должно в точности совпадать с записью во владениях персонажа, включая регистр букв и пробелы."
    ].join("<p>"),
    "PF1.Hands": "Требуется рук",
    "PF1.SelectSpecific": "Выбор: {specifier}",
    "PF1.Application.EntrySelector.Title": "Редактор записей",
    "PF1.Application.ItemSelector.Quantity": "Количество",
    "PF1.Application.DocumentSelector.None": "Нет",
    "PF1.Select": "Выбрать"
  };
  const lookup = (obj, key) => key.split(".").reduce((value, part) => value?.[part], obj);
  for (const [key, value] of Object.entries(expected)) {
    assert.equal(lookup(system, key), value, key);
    assert.equal(lookup(overrides, key), undefined, key);
    const approved = terms.filter(t => t.key === key && t.status === "approved" && t.approvedBy === "user");
    assert.equal(approved.length, 1, key);
    assert.equal(approved[0].en, pf1.keys[key], key);
    assert.equal(approved[0].ru, value, key);
  }
});

test("selector titles format both specifiers and preserve inherited templates and other dialog labels", async () => {
  const env = environment();
  const { PF1 } = env.game.i18n.translations;
  PF1.Application = {
    EntrySelector: { Title: "Entry Selector", TitleIsolated: "{item} – {title}", TitleOwned: "{item} – {actor} – {title}" },
    ItemSelector: { Items: "Items", Title: "Item Selector" },
    DocumentSelector: { Title: "Document Selector", None: "None" }
  };
  await applyTranslations(env);
  const { EntrySelector, ItemSelector, DocumentSelector } = PF1.Application;
  assert.equal(PF1.SelectSpecific.replace("{specifier}", env.game.i18n.translations.TYPES.Item.class), "Выбор: Класс");
  assert.equal(PF1.SelectSpecific.replace("{specifier}", PF1.Ammunition), "Выбор: Боеприпасы");
  assert.equal(EntrySelector.TitleIsolated, "{item} – {title}");
  assert.equal(EntrySelector.TitleOwned, "{item} – {actor} – {title}");
  assert.equal(EntrySelector.Title, "Редактор записей");
  assert.deepEqual(ItemSelector, { Items: "Предметы", Title: "Выбор предмета", Quantity: "Количество" });
  assert.deepEqual(DocumentSelector, { Title: "Выбор документа", None: "Нет" });
});

test("interface localization preserves exact base types, custom proficiencies and existing attacks", async () => {
  const env = environment();
  const weapon = { name: "Fate Blade", system: { subType: "exotic", hands: 1, baseTypes: ["Dagger", "Мой вид "] } };
  const actor = {
    system: { traits: { weaponProf: ["Dagger", "Мой вид "], armorProf: ["Buckler"] } },
    items: [weapon, { system: { baseTypes: ["Dagger"], weapon: { category: "exotic" }, ammo: { default: "arrow-id" } } },
      { system: { weaponProf: ["Dagger"], armorProf: ["Buckler"], class: "fighter" } }]
  };
  const before = structuredClone(actor);
  env.game.actors = [actor];
  env.game.items = actor.items;
  await applyTranslations(env);
  assert.deepEqual(env.game.actors, [before]);
  assert.deepEqual(env.game.items, before.items);
  assert.deepEqual(Object.keys(env.game.i18n.translations.PF1.BaseTypes).sort(), ["Description", "Label"]);
  const custom = new Set(actor.system.traits.weaponProf);
  assert.ok(weapon.system.baseTypes.some(value => custom.has(value)));
  for (const value of ["dagger", "Dagger ", "Кинжал (Dagger)", "Мой вид"]) assert.ok(!custom.has(value));
});

test("class associations, HD, casting and favoured class captions match the approved glossary and layers", async () => {
  const expected = {
    "PF1.LinkTypeClassAssociations": "Связанные особенности",
    "PF1.LinkHelpClassAssociations": "При достижении указанного уровня класса связанные предметы автоматически добавляются персонажу. Здесь можно указать только предметы из библиотек.",
    "PF1.Tags": "Теги",
    "PF1.AssociatedClass": "Связанный класс",
    "PF1.Application.DocumentSelector.Title": "Выбор документа",
    "PF1.Application.ItemSelector.Title": "Выбор предмета",
    "PF1.Application.ItemSelector.Items": "Предметы",
    "PF1.Subtypes.Item.class.prestige.Single": "Престиж-класс",
    "PF1.Subtypes.Item.class.npc.Single": "Класс NPC",
    "PF1.Subtypes.Item.class.racial.Single": "КЗ народа",
    "PF1.Subtypes.Item.class.mythic.Single": "Мифический путь",
    "PF1.HealthPerTier": "ПЗ за ранг",
    "PF1.CustomHitDice": "Своя формула КЗ",
    "PF1.CustomHitDiceHint": "Например, floor(@item.level / 2)",
    "PF1.Vigor": "Пункты энергии",
    "PF1.Application.Settings.Health.Class.racial": "КЗ народа",
    "PF1.BAB": "Базовый модификатор атаки",
    "PF1.Any": "Любое",
    "PF1.StartingWealth": "Начальное богатство",
    "PF1.AverageShort": "В среднем",
    "PF1.ClassSkills": "Классовые навыки",
    "PF1.CustomSkill": "Свой навык",
    "PF1.FavouredClass.Bonuses.Label": "Бонусы избранного класса",
    "PF1.FavouredClass.Bonuses.hp": "Пункты здоровья",
    "PF1.FavouredClassBonus.HP": "Пункт здоровья",
    "PF1.FavouredClass.Bonuses.skill": "Пункты навыков",
    "PF1.FavouredClassBonus.Skill": "Пункт навыка",
    "PF1.FavouredClass.Bonuses.alt": "Альтернативный бонус",
    "PF1.FavouredClassBonus.Alt": "Альтернативный бонус",
    "PF1.SpellCasting": "Сотворение заклинаний",
    "PF1.SpellcastingAbility": "Характеристика заклинателя",
    "PF1.LevelOffset": "Поправка к УЗ",
    "PF1.CreateSpellbook": "Создать книгу заклинаний",
    "PF1.Error.NoFreeSpellbooks": "Нет свободных книг заклинаний",
    "PF1RU.Features.AssociatedClasses": "Связанные классы"
  };
  const corrections = new Set([
    "PF1.LinkTypeClassAssociations", "PF1.Tags", "PF1.Vigor", "PF1.BAB", "PF1.ClassSkills",
    "PF1.SpellCasting", "PF1.SpellcastingAbility"
  ]);
  const [system, overrides, glossary] = await Promise.all([
    "lang/system/pf1.json", "lang/overrides/phenomen.json", "terminology/glossary.json"
  ].map(async file => JSON.parse(await readFile(new URL(file, root)))));
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const inherited = {
    "PF1.Custom": "Пользовательские", "PF1.Formula": "Формула", "PF1.Low": "Низкий",
    "PF1.Medium": "Средний", "PF1.High": "Высокий", "PF1.Good": "Хорошая", "PF1.Poor": "Плохая"
  };
  for (const [k, label] of Object.entries(inherited)) setPath(dictionary, k, label);
  await applyTranslations(env);
  for (const [key, label] of Object.entries(expected)) {
    const [active, other] = corrections.has(key) ? [overrides, system] : [system, overrides];
    assert.equal(atPath(active, key), label, key);
    assert.equal(atPath(other, key), undefined, key);
    assert.equal(atPath(dictionary, key), label, key);
    assert.equal(glossary.terms.find(t => t.key === key && t.status === "approved")?.ru, label, key);
  }
  for (const [key, value] of Object.entries(inherited)) {
    assert.equal(atPath(dictionary, key), value);
    assert.equal(atPath(system, key), undefined);
    assert.equal(atPath(overrides, key), undefined);
  }
});

test("singular feat and attack labels preserve distinct subtypes and the broader buff category", async () => {
  const env = environment();
  await applyTranslations(env);
  const { PF1, TYPES } = env.game.i18n.translations;
  const { feat, attack, buff } = PF1.Subtypes.Item;
  const check = (group, id, Single, Plural) => assert.deepEqual(group[id], { Single, Plural }, id);
  check(feat, "feat", "Черта", "Черты");
  check(feat, "classFeat", "Классовая особенность", "Классовые особенности");
  check(feat, "trait", "Штрих", "Штрихи");
  check(feat, "racial", "Особенность народа", "Особенности народа");
  check(feat, "template", "Шаблон", "Шаблоны");
  check(feat, "misc", "Разное", "Разное");
  check(attack, "weapon", "Атака оружием", "Атаки оружием");
  check(attack, "natural", "Естественная атака", "Естественные атаки");
  check(attack, "ability", "Классовая способность", "Классовые способности");
  check(attack, "racialAbility", "Способность народа", "Способности народа");
  check(attack, "item", "Предмет", "Предметы");
  check(attack, "misc", "Разное", "Разное");
  check(buff, "feat", "Особенности", "Особенности");
  assert.equal(TYPES.Item.feat, "Особенность");
  assert.equal(PF1.Error.FeatDisabled, "Эта особенность отключена");
  for (const [id, label] of Object.entries({
    na: "Естественная (Ест)", ex: "Экстраординарная (Экс)", su: "Сверхъестественная (Св)", sp: "Псевдозаклинание (Пс)"
  })) {
    const { Label, Short } = PF1.AbilityTypes[id];
    assert.equal(`${Label} (${Short})`, label);
  }
});

test("trait and race builder dictionaries retain all IDs, third-party choices and separate template and movement labels", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const retained = {
    "PF1.Feats": "Черты", "PF1.Features": "Особенности", "PF1.PACKS.companion-features": "Companion Features",
    "PF1.Race": "Народ", "PF1.ChallengeRatingShort": "КО",
    "PF1.Movement.Short": "{speed} {unit} {mode}", "PF1.Trait.extra": "Свой штрих",
    "PF1.RaceTypes.extra": "Свой вариант", "PF1.RacialTraitCategories.extra": "Своя категория"
  };
  for (const [key, value] of Object.entries(retained)) setPath(dictionary, key, value);
  dictionary.PF1.CROffset = "Класс опасности";
  await applyTranslations(env);
  for (const [key, value] of Object.entries(retained)) assert.equal(atPath(dictionary, key), value, key);
  const { PF1 } = dictionary;
  assert.equal(PF1.TraitType, "Тип штриха");
  assert.deepEqual(PF1.Trait, {
    combat: "Боевой", magic: "Магический", faith: "Веры", social: "Социальный", campaign: "Кампании",
    cosmic: "Космический", equipment: "Экипировки", exemplar: "Образцовый", faction: "Фракции",
    family: "Семейный", mount: "Ездового животного", race: "Народа", region: "Региональный",
    religion: "Религиозный", drawback: "Недостаток", extra: "Свой штрих"
  });
  assert.equal(PF1.ModifierType.trait, "Штрих");
  assert.deepEqual(PF1.RacialTraitCategories, {
    defense: "Защита", featSkills: "Черты и навыки", magical: "Магия", movement: "Передвижение",
    senses: "Чувства", offense: "Нападение", other: "Прочее", weakness: "Слабости", extra: "Своя категория"
  });
  assert.equal(PF1.Advanced, "Дополнительно");
  assert.equal(PF1.RaceType, "Сила народа");
  assert.deepEqual(PF1.RaceTypes, {
    standard: "Стандартный", advanced: "Продвинутый", monstrous: "Чудовищный", extra: "Свой вариант"
  });
  assert.equal(PF1.RacePoints, "Пункты народа");
  assert.equal(PF1.Subtypes.Item.class.racial.Single, "КЗ народа");
  assert.equal(PF1.CROffset, "Поправка к классу опасности");
  assert.deepEqual(PF1.Template, {
    Inherited: "Врождённый", Acquired: "Приобретённый", Simple: "Простой", UsableWithSummons: "Применим к призванным существам"
  });
  assert.equal(PF1.InheritAs, "Наследуется ({inherited})");
  assert.equal(PF1.Movement.Label, "Передвижение");
});

test("the template offset alone corrects Phenomen and the feature browser reuses inherited labels", async () => {
  const [system, overrides, glossary] = await Promise.all([
    "lang/system/pf1.json", "lang/overrides/phenomen.json", "terminology/glossary.json"
  ].map(async file => JSON.parse(await readFile(new URL(file, root)))));
  assert.equal(overrides.PF1.CROffset, "Поправка к классу опасности");
  assert.equal(system.PF1.CROffset, undefined);
  for (const key of ["PF1.Feats", "PF1.Features", "PF1.PACKS.companion-features", "PF1.Race"]) {
    assert.equal(atPath(system, key), undefined, key);
    assert.equal(atPath(overrides, key), undefined, key);
  }
  assert.equal(Object.keys(system.PF1.Trait).length, 15);
  assert.equal(Object.keys(system.PF1.RacialTraitCategories).length, 8);
  assert.equal(Object.keys(system.PF1.RaceTypes).length, 3);
  assert.equal(glossary.terms.find(t => t.en === "Race Trait" && t.status === "approved")?.ru, "Штрих народа");
});

test("level-up wizard and report use approved labels and preserve inherited captions, costs and placeholders", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const inherited = {
    "PF1.NewClassFeaturePlural": "Новые классовые особенности",
    "PF1.Default": "По умолчанию",
    "PF1.Base": "Базовый",
    "PF1.Value": "Стоимость",
    "PF1.LevelUp.Chat.AbilityScore.Gain": "{abl}: +{value}"
  };
  for (const [k, v] of Object.entries(inherited)) setPath(dictionary, k, v);
  const approved = {
    "PF1.Manual": "Вручную",
    "PF1.Finish": "Завершить",
    "PF1.LevelUp.FC.Label": "Бонус избранного класса",
    "PF1.LevelUp.FC.None.Label": "Без бонуса",
    "PF1.LevelUp.FC.None.Desc": "Вы не получаете бонус, поскольку этот класс не предусматривает бонуса избранного класса или вы не выбрали бонус.",
    "PF1.LevelUp.FC.HP.Label": "Пункт здоровья",
    "PF1.LevelUp.FC.HP.Desc": "Вы получаете один пункт здоровья.",
    "PF1.LevelUp.FC.Skill.Label": "Пункт навыка",
    "PF1.LevelUp.FC.Skill.Desc": "Вы получаете один пункт навыка, который можете потратить по своему усмотрению.",
    "PF1.LevelUp.FC.Alt.Label": "Альтернативный бонус",
    "PF1.LevelUp.FC.Alt.Desc": "Вы получаете особый бонус, зависящий от вашего класса и народа.",
    "PF1.LevelUp.AbilityScore.Label": "Значение характеристики",
    "PF1.LevelUp.AbilityScore.NextTier": "Следующее повышение при достижении мифического ранга {tier}.",
    "PF1.LevelUp.AbilityScore.NextLevel": "Следующее повышение при достижении уровня персонажа {level}.",
    "PF1.LevelUp.AbilityScore.PointsLeft": "Осталось пунктов: {value}",
    "PF1.LevelUp.AbilityScore.Item.Name": "Повышение характеристик",
    "PF1.LevelUp.AbilityScore.Item.Desc": "<p>Эта особенность позволяет отслеживать изменения значений характеристик при получении костей здоровья.</p>",
    "PF1.LevelUp.Chat.Header": "Отчёт о повышении уровня",
    "PF1.LevelUp.Chat.Health.Header": "Здоровье",
    "PF1.LevelUp.Chat.FC.Header": "Бонус избранного класса",
    "PF1.LevelUp.Chat.AbilityScore.Header": "Повышение характеристики",
    "PF1.LevelUp.Chat.Extra.Header": "Дополнительно",
    "PF1.LevelUp.Chat.Extra.NewFeat": "Выберите одну новую черту",
    "PF1.LevelUp.Chat.Extra.NewFeats": "Новых черт на выбор: {newValue}",
    "PF1.LevelUp.Chat.Health.Manual": "Вручную: {add}",
    "PF1.LevelUp.Chat.Health.Roll": "Бросок: {add}",
    "PF1.LevelUp.Chat.Health.Auto": "Автоматически: {add}",
    "PF1.LevelUp.Chat.Health.Static": "Фиксированное значение: {add}",
    "PF1.LevelUp.Summary.Label": "Итоги",
    "PF1.LevelUp.SkipHint": "Добавить уровень класса без учёта выбранных в этом окне параметров. Персонаж всё равно получит связанные с классом особенности и базовые улучшения, включая повышение БМА.",
    "PF1.LevelUp.NewTier": "Новый ранг",
    "PF1.LevelUp.NewLevel": "Новый уровень",
    "PF1.LevelUp.Increase": "Повышение уровня: {class}",
    "PF1.LevelUp.Add": "Добавление класса: {class}",
    "PF1.LevelUp.Action": "Повысить уровень",
    "PF1.Chat.Visibility.Public": "Публично",
    "PF1.Chat.Visibility.Private": "Приватно для ведущего",
    "PF1.Chat.Visibility.Self": "Только себе",
    "PF1.Chat.Visibility.Blind": "Вслепую для ведущего",
    "PF1RU.LevelUp.Health.Value": "Значение"
  };
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  await applyTranslations(env);
  for (const [key, text] of Object.entries(inherited)) {
    assert.equal(atPath(dictionary, key), text, key);
    assert.equal(atPath(system, key), undefined, key);
  }
  for (const [key, text] of Object.entries(approved)) {
    assert.equal(atPath(dictionary, key), text, key);
    assert.equal(glossary.terms.find(term => term.key === key)?.ru, text, key);
  }
  const { AbilityScore, Chat } = dictionary.PF1.LevelUp;
  assert.equal(AbilityScore.NextTier.replace("{tier}", 4), "Следующее повышение при достижении мифического ранга 4.");
  assert.equal(AbilityScore.NextLevel.replace("{level}", 8), "Следующее повышение при достижении уровня персонажа 8.");
  assert.equal(AbilityScore.PointsLeft.replace("{value}", 1), "Осталось пунктов: 1");
  assert.equal(Chat.AbilityScore.Gain.replace("{abl}", "Сила").replace("{value}", 2), "Сила: +2");
  assert.equal(Chat.Extra.NewFeats.replace("{newValue}", 3), "Новых черт на выбор: 3");
  const anchor = '<a class="inline-roll">+6</a>';
  for (const mode of ["Manual", "Roll", "Auto", "Static"]) {
    assert.ok(Chat.Health[mode].replace("{add}", anchor).endsWith(": " + anchor), mode);
  }
});

test("shared item actions, charges and notes retain the upstream names, markup and approved contexts", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const glossary = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const inherited = {
    "PF1.Base": "Базовый",
    "PF1.MaximumUsesFormula": "Максимум применений",
    "PF1.Value": "Стоимость",
    "PF1.Unlimited": "Неограниченная"
  };
  const expected = {
    "PF1.NoDescription": "Нет описания.",
    "PF1.Instructions": "Инструкции",
    "PF1.NoInstrutions": "Инструкций нет.",
    "PF1.QuickCombatHint": "Также показывать этот предмет на вкладке «Бой».",
    "PF1.Delete": "Удалить",
    "PF1.DeleteItemTitle": "Удаление предмета: {name}",
    "PF1.DeleteChildLinks": "Также будут удалены следующие связанные предметы",
    "PF1.EditAction": "Редактировать действие",
    "PF1.DuplicateAction": "Дублировать действие",
    "PF1.DeleteAction": "Удалить действие",
    "PF1.DeleteActionTitle": "Удаление действия: {name}",
    "PF1.DeleteActionConfirmation": "Удалить это действие из «{name}»?",
    "PF1.ChargeSource": "Источник зарядов",
    "PF1.ChargeCostItemFormulaHint": "Сколько зарядов, применений, пунктов заклинаний и других ресурсов предмет расходует по умолчанию. Отрицательные значения восстанавливают заряды.",
    "PF1.ChargeCostFormula": "Формула расхода зарядов",
    "PF1.RechargeFormulaHint": "При восстановлении количество зарядов становится равным результату формулы. Чтобы изменить текущее количество зарядов на заданную величину, включите в формулу <code>@item.uses.value</code>.",
    "PF1.RechargeFormula": "Формула восстановления зарядов",
    "PF1.PricePerCharge": "Цена за заряд",
    "PF1.EffectNotesHint": "Эти примечания отображаются отдельно для каждого результата, например для каждой атаки.",
    "PF1.FootnotesHint": "Эти примечания отображаются только внизу карточки чата."
  };
  for (const key of Object.keys(expected)) setPath(dictionary, key, fixtures.pf1.keys[key]);
  for (const [key, text] of Object.entries(inherited)) setPath(dictionary, key, text);
  await applyTranslations(env);
  for (const [key, text] of Object.entries(expected)) {
    assert.equal(atPath(dictionary, key), text, key);
    assert.equal(atPath(system, key), text, key);
    assert.equal(glossary.terms.find(term => term.key === key)?.ru, text, key);
  }
  for (const [key, text] of Object.entries(inherited)) {
    assert.equal(atPath(dictionary, key), text, key);
    assert.equal(atPath(system, key), undefined, key);
  }
  const { PF1, PF1RU } = dictionary;
  assert.equal(PF1.NoInstructions, undefined);
  assert.equal(PF1.DeleteItemTitle.replace("{name}", "Предмет"), "Удаление предмета: Предмет");
  assert.equal(PF1.DeleteActionTitle.replace("{name}", "Атака"), "Удаление действия: Атака");
  assert.equal(PF1.DeleteActionConfirmation.replace("{name}", "Лук"), "Удалить это действие из «Лук»?");
  assert.equal(PF1.StackDetails.Base.replace("{value}", "12"), "Базовое значение: 12");
  assert.equal(PF1.Infinite, "Бессрочно");
  assert.equal(PF1RU.LimitedUses.Unlimited, "Неограниченно");
  assert.equal(PF1RU.LevelUp.Health.Value, "Значение");
  assert.equal(PF1RU.DictionaryFlags.Value, "Значение");
  assert.equal(PF1.UnidentifiedDescription, "Описание");
  assert.equal(PF1.EffectNotes, "Примечания к эффектам");
  assert.equal(PF1.Footnotes, "Примечания к действию");
});

test("item links, changes and scripts use approved layers and keep code literals intact", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const read = async file => JSON.parse(await readFile(new URL(file, root)));
  const system = await read("lang/system/pf1.json");
  const overrides = await read("lang/overrides/phenomen.json");
  const glossary = await read("terminology/glossary.json");
  const upstream = (await read("tests/fixtures/upstream-keys.json")).pf1.keys;
  const expected = {
    "PF1.Application.ChangeEditor.AddChange": "Добавить изменение",
    "PF1.LinkTypeChildren": "Дочерние предметы",
    "PF1.LinkHelpChildren": "При удалении этого предмета у персонажа также удаляются связанные с ним дочерние предметы.",
    "PF1.LinkHelpCharges": "Связанные предметы используют общий запас зарядов этого предмета. При создании связи их собственные настройки применений и восстановления зарядов сбрасываются.",
    "PF1.LinkTypeSupplements": "Дополнения",
    "PF1.LinkHelpSupplements": "При добавлении этого предмета персонажу вместе с ним добавляются все указанные дополнения.",
    "PF1.Hidden": "Скрыто",
    "PF1.ScriptCalls.Create": "Добавить вызов встроенного скрипта",
    "PF1.ScriptCalls.NewName": "Новый вызов скрипта",
    "PF1.ScriptCalls.Use.Info": "Скрипт выполняется при использовании предмета, например при атаке или употреблении зелья. Массив <code>shared.attacks</code>, если он доступен, содержит сведения об атаках этого действия.",
    "PF1.ScriptCalls.PostUse.Info": "Скрипт выполняется после использования предмета, когда система завершит обработку действия.",
    "PF1.ScriptCalls.Toggle.Info": "Скрипт выполняется при включении или отключении эффекта или особенности. Доступна дополнительная логическая переменная <code>state</code>.",
    "PF1.ScriptCalls.ChangeLevel.Info": "Скрипт выполняется при изменении уровня класса или эффекта. Дополнительные числовые переменные <code>level.previous</code> и <code>level.new</code> содержат предыдущий и новый уровень соответственно."
  };
  for (const key of Object.keys(expected)) setPath(dictionary, key, upstream[key]);
  dictionary.PF1.LinkTypeChildren = "Подссылки";
  await applyTranslations(env);
  for (const [key, text] of Object.entries(expected)) {
    const correction = key === "PF1.LinkTypeChildren";
    assert.equal(atPath(dictionary, key), text, key);
    assert.equal(atPath(correction ? overrides : system, key), text, key);
    assert.equal(atPath(correction ? system : overrides, key), undefined, key);
    assert.equal(glossary.terms.find(term => term.key === key)?.ru, text, key);
    const code = key === "PF1.ScriptCalls.Use.Info"
      ? ["<code>shared.attacks</code>"]
      : upstream[key].match(/<code>.*?<\/code>/g);
    assert.deepEqual(text.match(/<code>.*?<\/code>/g), code, key);
  }
});

test("mechanical flags, custom flags, tags and class links stay distinct across contexts", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const inherited = {
    Flags: "Метки", Name: "Имя", FlagsBoolean: "Логические метки", FlagsDictionary: "Словарные метки",
    Value: "Стоимость", LinkTypeCharges: "Заряды", Priority: "Приоритет", Target: "Цель", Add: "Добавить"
  };
  Object.assign(dictionary.PF1, inherited, { CheckFlags: "Метки" });
  await applyTranslations(env);
  const { PF1, PF1RU } = dictionary;
  for (const [key, text] of Object.entries(inherited)) assert.equal(PF1[key], text, key);
  assert.equal(PF1.EnabledCheckFlags, "Активные флаги");
  assert.equal(PF1.CheckFlags, "Флаги");
  assert.equal(PF1.Tags, "Теги");
  assert.equal(PF1RU.DictionaryFlags.Value, "Значение");
  assert.equal(PF1RU.LevelUp.Health.Value, "Значение");
  assert.equal(PF1.LinkTypeClassAssociations, "Связанные особенности");
  assert.equal(PF1RU.Features.AssociatedClasses, "Связанные классы");
  assert.equal(PF1.DeleteChildLinks, "Также будут удалены следующие связанные предметы");
});

test("content source UI keeps PF1 formats, examples and document placeholders", async () => {
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const read = async file => JSON.parse(await readFile(new URL(file, root)));
  const upstream = (await read("tests/fixtures/upstream-keys.json")).pf1.keys;
  const system = await read("lang/system/pf1.json");
  const glossary = await read("terminology/glossary.json");
  const expected = {
    "PF1.ContentSource.Info.Edition": "Издание",
    "PF1.ContentSource.Info.Errata": "Эррата",
    "PF1.ContentSource.Info.Release": "Дата выхода",
    "PF1.ContentSource.Info.Publisher": "Издатель",
    "PF1.ContentSource.Info.Title": "Название",
    "PF1.ContentSource.Info.TitleHint": "Название источника, обычно название книги.",
    "PF1.ContentSource.Info.EditionHint": "Например, 6",
    "PF1.ContentSource.Info.Pages": "Страницы",
    "PF1.ContentSource.Info.PagesHint": "Номер страницы, диапазон (например, 276-278) или список (например, 124,270)",
    "PF1.ContentSource.Info.IDHint": "Идентификатор книги или аналогичный код, например PZO1110",
    "PF1.ContentSource.Info.ErrataHint": "Версия или дата исправлений",
    "PF1.ContentSource.Info.PublisherHint": "Например, Paizo",
    "PF1.ContentSource.Extras": "Дополнительные источники",
    "PF1.ContentSource.Pages": "с. {pages}",
    "PF1.ContentSource.EditHint": "Изменить сведения об источнике",
    "PF1.ContentSource.NewEntry": "Новый источник",
    "PF1.ContentSource.DelEntry": "Удалить источник",
    "PF1.ContentSource.AddEntry": "Добавить источник",
    "PF1.ContentSource.Autofill": "Заполнено автоматически из реестра источников.",
    "PF1.ContentSource.Title": "Источники: {name}",
    "PF1.ContentSource.DelTitle": "Удаление источника: {entry}",
    "PF1.ContentSource.DelEntryDesc": "Удалить источник «{entry}»?",
    "PF1.ContentSource.Errors.DuplicateID": "Источник с таким ID уже существует."
  };
  dictionary.PF1.ContentSource = { Info: { ID: "ID" }, DateFormat: "YYYY-MM-DD" };
  for (const key of Object.keys(expected)) setPath(dictionary, key, upstream[key]);
  await applyTranslations(env);
  for (const [key, text] of Object.entries(expected)) {
    assert.equal(atPath(dictionary, key), text, key);
    assert.equal(glossary.terms.find(term => term.key === key)?.ru, text, key);
    assert.deepEqual(text.match(/\{\w+\}/g), upstream[key].match(/\{\w+\}/g), key);
  }
  const sources = dictionary.PF1.ContentSource;
  assert.equal(sources.Info.ID, "ID");
  assert.equal(sources.DateFormat, "YYYY-MM-DD");
  assert.equal(system.PF1.ContentSource.Info.ID, undefined);
  assert.equal(system.PF1.ContentSource.DateFormat, undefined);
  assert.equal(sources.Missing, "Нет сведений об источнике");
  for (const pages of ["124", "276-278", "124,270"]) {
    assert.equal(sources.Pages.replace("{pages}", pages), "с. " + pages);
  }
});

test("source translations leave registry entries, stored metadata and other locales untouched", async () => {
  for (const lang of ["en", "ru"]) {
    const env = environment({ lang });
    const dictionary = env.game.i18n.translations;
    dictionary.PF1.ContentSource = { Info: { Publisher: "Publisher" } };
    const registry = new Map([["PZO1110", { name: "Core Rulebook", abbr: "CRB", publisher: "Paizo" }]]);
    const sources = [{ id: "PZO1110", edition: 6, pages: "276-278" },
      { title: "Test", date: "2020-12-31", publisher: "Paizo", errata: "v2", pages: "124,270" }];
    env.game.pf1 = { registry: { sources: registry } };
    env.game.items = [{ system: { sources } }];
    const original = structuredClone([env.game.pf1, env.game.items]);
    await applyTranslations(env);
    assert.deepEqual([env.game.pf1, env.game.items], original);
    assert.equal(dictionary.PF1.ContentSource.Info.Publisher, lang === "ru" ? "Издатель" : "Publisher");
    if (lang === "en") assert.deepEqual(env.requested, []);
  }
});

test("item warnings keep both occurrences of the recipient and the independent charge source", async () => {
  const env = environment();
  await applyTranslations(env);
  const { PF1 } = env.game.i18n.translations;
  const expected = {
    "Warning.InvalidItemSheetDrop": "Недопустимый тип перетаскиваемых данных «Actor».",
    "Warning.LinkOwnerMismatch": "Нельзя создать связь с предметом другого владельца.",
    "Warning.NoMultiLink": "Нельзя несколько раз связать один и тот же предмет.",
    "Warning.CannotCreateChargeLink2": "Не удалось связать заряды предметов «Посох» и «Кольцо». Предмет «Кольцо» уже использует заряды предмета «Амулет».",
    "Warning.CannotCreateChargeLink": "Не удалось связать заряды предметов «Посох» и «Кольцо». Другие предметы уже используют заряды предмета «Кольцо».",
    "Warning.LinkOnlyUnowned": "Нельзя связывать предметы, принадлежащие персонажам.",
    "Warning.LinkOnlyCompendium": "Можно связывать только предметы из библиотек.",
    "Warning.InvalidInput": "Недопустимое значение",
    "Error.InvalidContentLinkDrop": "Не удалось создать ссылку из перетащенных данных.",
    "Error.NoItemPermission": "У вас нет права изменять этот предмет.",
    "Error.ItemNoOwner": "У этого предмета нет владельца."
  };
  const names = { source: "Посох", target: "Кольцо", deeptarget: "Амулет", type: "Actor" };
  for (const [path, message] of Object.entries(expected)) {
    const template = atPath(PF1, path);
    assert.equal(template.replace(/\{(\w+)\}/g, (_, key) => names[key]), message, path);
  }
  assert.equal(PF1.Warning.FormulaMustBeSimple, "Формула должна быть простой, без переменных, бросков костей и других нечисловых элементов.");
  assert.equal(PF1.Warning.FormulaMustBeDeterministic, "Формула не должна содержать бросков костей или других случайных элементов.");
});

test("PF1 pack labels resolve by the original collection suffix without changing document or attack labels", async () => {
  const env = environment();
  const { PF1 } = env.game.i18n.translations;
  Object.assign(PF1, { PACKS: { "class-abilities": "Class Abilities", other: "Other" }, Feats: "Черты", Features: "Особенности" });
  await applyTranslations(env);
  assert.deepEqual(PF1.PACKS, {
    classes: "Классы", "mythic-paths": "Мифические пути", feats: "Черты",
    races: "Народы", "class-abilities": "Классовые особенности", other: "Other"
  });
  assert.equal(PF1.Subtypes.Item.feat.classFeat.Single, "Классовая особенность");
  assert.equal(PF1.Subtypes.Item.attack.ability.Plural, "Классовые способности");
  assert.equal(PF1.Feats, "Черты");
  assert.equal(PF1.Features, "Особенности");
  assert.equal(PF1.Subtypes.Item.feat.classFeat.Plural, "Классовые особенности");
});

test("the first-class hint wraps the intact browser link in quotes and keeps the separate create icon", async () => {
  const env = environment();
  const { PF1 } = env.game.i18n.translations;
  PF1.Info_FirstClass_Compendium = "Библиотеки классов";
  PF1.ClassPlural = "Классы";
  await applyTranslations(env);
  assert.equal(PF1.Info_FirstClass_Compendium, "Библиотеки классов");
  for (const filters of ["base", "base,npc,racial"]) {
    const link = `<a data-action="browse" data-category="classes" data-filters="classType=${filters}" data-tooltip="PF1.BrowseClasses"><i class="fa-solid fa-folder-plus"></i> ${PF1.Info_FirstClass_Compendium}</a>`;
    const plus = '<i class="fa-solid fa-plus"></i>';
    const html = PF1.Info_FirstClass.replace("{browser}", link).replace("{create}", plus);
    assert.equal(html, `Перетащите класс из раздела «${link}»<br>или нажмите кнопку ${plus} выше, чтобы создать класс с нуля.`);
  }
  assert.equal(PF1.Info_MissingClass, "У персонажа нет класса. Откройте раздел «Классы» на вкладке «Сводка» листа персонажа.");
  assert.equal(PF1.ClassPlural, "Классы");
});

test("feat totals reuse base captions and keep technical tags and manual health separate", async () => {
  const env = environment();
  const dict = env.game.i18n.translations;
  Object.assign(dict.PF1, {
    BonusFeatFormula: "Бонусные черты", Tag: "Тэг", ByBonus: "За бонус", ByLevel: "За уровень",
    Total: "Всего", Value: "Стоимость", Custom: "Пользовательские"
  });
  await applyTranslations(env);
  const { PF1 } = dict;
  assert.equal(PF1.BonusFeatFormula, "Формула дополнительных черт");
  assert.deepEqual([PF1.ByBonus, PF1.ByLevel, PF1.Excess, PF1.Total], ["За счёт бонусов", "По уровню", "Сверх нормы", "Всего"]);
  assert.equal(PF1.Tag, "Тег");
  assert.equal(PF1.DisplayInChat, "Показать в чате");
  assert.equal(PF1.Value, "Стоимость");
  assert.equal(dict.PF1RU.LevelUp.Health.Value, "Значение");
  assert.equal(PF1.Custom, "Пользовательские");
});

test("experience and reward captions match the approved glossary without reading actors or settings", async () => {
  const env = environment();
  const translations = env.game.i18n.translations;
  const { terms } = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const { pf1 } = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const expected = {
    "PF1.Application.Settings.Experience.Title": "Настройки опыта",
    "PF1.Application.Settings.Experience.Label": "Настроить опыт",
    "PF1.Application.Settings.Experience.Hint": "Настройте учёт опыта и условия повышения уровня.",
    "PF1.Application.Settings.Experience.Reset": "Восстановлены стандартные настройки опыта. Сохраните изменения, чтобы применить их.",
    "PF1.Application.Settings.Experience.Disable": "Отключить учёт опыта",
    "PF1.Application.Settings.Experience.DisableHint": "Скрывает опыт и шкалу опыта на листах персонажей игроков. Позволяет повышать уровень независимо от накопленного опыта. Отключает автоматическое открытие окна распределения опыта после боя. Накопленный опыт сохраняется.",
    "PF1.Application.Settings.Experience.Track.Label": "Темп развития персонажа",
    "PF1.Application.Settings.Experience.Track.Hint": "Определяет, сколько опыта нужно для перехода на следующий уровень.",
    "PF1.Application.Settings.Experience.Track.Options.Slow": "Медленный",
    "PF1.Application.Settings.Experience.Track.Options.Medium": "Средний",
    "PF1.Application.Settings.Experience.Track.Options.Fast": "Быстрый",
    "PF1.Application.Settings.Experience.Track.Options.Custom": "Пользовательский",
    "PF1.Application.Settings.Experience.Track.CustomPlaceholder": "Например, @level * 1000",
    "PF1.Application.Settings.Experience.Track.CustomUsage": "Введите формулу расчёта опыта для каждого повышения уровня. Полученные значения складываются. Например, при <code>1000</code> для каждого повышения требуется 1000 пунктов опыта. При <code>@level * 1000</code> пороги составят 1000, 3000, 6000 и т. д. В формуле можно использовать данные персонажа. Переменная <code>@level</code> обозначает уровень перед повышением, начиная с 1.",
    "PF1.Application.Settings.Experience.Distributor": "Открывать окно распределения опыта",
    "PF1.Application.Settings.Experience.DistributorHint": "Открывает окно распределения опыта после боя с участием персонажей игроков. Если включена настройка «Пропускать запросы действий», флажок работает наоборот. Удерживайте Shift при завершении боя, чтобы разово изменить поведение этой настройки.",
    "PF1.Application.XPDistributor.Title": "Распределение опыта",
    "PF1.Application.XPDistributor.Options.BonusExperience": "Дополнительный опыт",
    "PF1.Application.XPDistributor.Reward": "Награда",
    "PF1.Application.XPDistributor.SplitExperience": "Доля каждого",
    "PF1.Application.XPDistributor.TotalExperience": "Всего опыта",
    "PF1.Application.XPDistributor.SplitEvenly": "Разделить поровну",
    "PF1.Application.XPDistributor.GiveToAll": "Каждому всю сумму",
    "PF1.Application.XPDistributor.Warnings.NoRecipients": "Не выбраны получатели опыта.",
    "PF1.Application.XPDistributor.Warnings.NoReward": "Нечего начислять. Проверьте сумму награды и число получателей.",
    "PF1.Application.XPDistributor.Result": "Опыт на персонажа: {xp}.",
    "PF1.PCs": "Персонажи игроков",
    "PF1.NPCs": "Персонажи ведущего",
    "PF1.Options": "Параметры",
    "PF1.XPValue": "Опыт: {value}"
  };
  const preserved = {
    "PF1.Application.Settings.Experience.Name": "Experience Configuration",
    "PF1.Application.Settings.Experience.Track.Options.thirdParty": "Custom progression",
    "PF1.Application.XPDistributor.Options.other": "Other",
    "PF1.Application.PartyRest.Title": "Party Rest",
    "PF1.SETTINGS.SkipActionDialogsN": "Skip Action Prompts",
    "PF1.Experience": "Опыт", "PF1.Formula": "Формула"
  };
  for (const key of Object.keys(expected)) {
    assert.ok(pf1.keys[key], key);
    setPath(translations, key, pf1.keys[key]);
    const term = terms.find((entry) => entry.key === key);
    assert.equal(term?.ru, expected[key], key);
    assert.equal(term.en, pf1.keys[key], key);
  }
  for (const [key, value] of Object.entries(preserved)) setPath(translations, key, value);
  for (const name of ["settings", "actors", "combat"]) {
    Object.defineProperty(env.game, name, { get: () => assert.fail(name) });
  }
  await applyTranslations(env);
  for (const [key, value] of Object.entries({ ...expected, ...preserved })) {
    assert.equal(atPath(translations, key), value, key);
  }
  assert.equal(translations.PF1.LevelUp.Action, "Повысить уровень");
  assert.equal(terms.find(({ en }) => en === "Experience Points")?.ru, "Пункты опыта");
});

test("experience formulas retain the three code spans and reward placeholders stay distinct", async () => {
  const env = environment();
  await applyTranslations(env);
  const { Application, XPValue } = env.game.i18n.translations.PF1;
  const track = Application.Settings.Experience.Track;
  assert.deepEqual(track.CustomUsage.match(/<code>[^<]+<\/code>/g), [
    "<code>1000</code>", "<code>@level * 1000</code>", "<code>@level</code>"
  ]);
  assert.doesNotMatch(track.CustomUsage, /PF2|единиц опыта|очков опыта/);
  assert.equal(Application.XPDistributor.Result.replace("{xp}", "133"), "Опыт на персонажа: 133.");
  assert.equal(XPValue.replace("{value}", "400"), "Опыт: 400");
  assert.notEqual(Application.XPDistributor.SplitEvenly, Application.XPDistributor.GiveToAll);
});

test("performance settings and only the two approved reach house rules use the system layer", async () => {
  const env = environment();
  const translations = env.game.i18n.translations;
  const { terms } = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const { pf1 } = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const overrides = JSON.parse(await readFile(new URL("lang/overrides/phenomen.json", root)));
  const expected = {
    "PF1.Application.Settings.Performance.Title": "Настройки производительности",
    "PF1.Application.Settings.Performance.Button": "Настроить производительность",
    "PF1.Application.Settings.Performance.Hint": "Настройте подсветку зоны досягаемости, чтобы снизить нагрузку на ваше устройство.",
    "PF1.Application.Settings.Performance.Reset": "Восстановлены стандартные настройки производительности. Сохраните изменения, чтобы применить их.",
    "PF1.Application.Settings.Performance.Options.reachLimit.Label": "Предел подсветки зоны досягаемости",
    "PF1.Application.Settings.Performance.Options.reachLimit.Hint": "Значения от 0 до 9 отключают подсветку при наведении. При значении 10 и выше первый шаг дистанции отображается полностью. На квадратной сетке дополнительные шаги отображаются в пределах указанной дистанции в футах или метрах. Стандартное значение — 60. На дистанцию самой атаки настройка не влияет.",
    "PF1.SETTINGS.Houserules.AltReach": "Альтернативное правило досягаемости",
    "PF1.SETTINGS.Houserules.AltReachHint": "При подсветке зоны досягаемости в 10 футов учитывается стоимость перемещения по диагонали на квадратной сетке. Внешние угловые клетки могут оказаться за пределами зоны досягаемости.",
    "PF1.MaximumRangeIncrements": "Максимальное число шагов дистанции"
  };
  const correction = "PF1.MaximumRangeIncrements";
  assert.deepEqual(Object.keys(system.PF1.SETTINGS.Houserules).sort(), ["AltReach", "AltReachHint"]);
  const untouched = {
    "PF1.SETTINGS.Houserules.NPCProficiencies": "NPC proficiencies",
    "PF1.Application.Settings.Performance.Options.other.Label": "Other",
    "PF1.Range": "Дистанция",
    "PF1.MinRange": "Минимальная дистанция"
  };
  for (const [key, value] of Object.entries(expected)) {
    const term = terms.find((entry) => entry.key === key);
    assert.equal(term?.ru, value, key);
    assert.equal(term.en, pf1.keys[key], key);
    assert.equal(atPath(system, key), key === correction ? undefined : value, key);
    assert.equal(atPath(overrides, key), key === correction ? value : undefined, key);
    setPath(translations, key, key === correction ? "Максимальное увеличение дистанции" : pf1.keys[key]);
  }
  for (const [key, value] of Object.entries(untouched)) setPath(translations, key, value);
  for (const name of ["settings", "actors", "scenes", "canvas", "targets"]) {
    Object.defineProperty(env.game, name, { get: () => assert.fail(name) });
  }
  await applyTranslations(env);
  for (const [key, value] of Object.entries({ ...expected, ...untouched })) {
    assert.equal(atPath(translations, key), value, key);
  }
});

test("reach, weapon properties, distance steps and formatted range captions remain distinct", async () => {
  const env = environment();
  await applyTranslations(env);
  const pf1 = env.game.i18n.translations.PF1;
  assert.equal(pf1.Reach, "Зона досягаемости");
  assert.equal(pf1.Distance.reach, pf1.Reach);
  assert.equal(pf1.BuffTarReach, "Природная зона досягаемости");
  assert.equal(pf1.WeaponProperty.Reach, "Длинное");
  assert.equal(pf1.WeaponProperty.Performance, "Постановочное");
  assert.equal(pf1.Application.Settings.Performance.Title, "Настройки производительности");
  assert.equal(pf1.MaximumRangeIncrements, "Максимальное число шагов дистанции");
  assert.equal(pf1.RangeNote, "Дистанция: {distance} {units}");
  assert.equal(pf1.MaxRangeNote, "Макс. дистанция: {distance} {units}");
  const { terms } = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  assert.equal(terms.find(({ en }) => en === "Range Increment")?.ru, "Шаг дистанции");
});

test("PF1 integration settings use the approved world, reset and module explanations", async () => {
  const { terms } = JSON.parse(await readFile(new URL("terminology/glossary.json", root)));
  const { approved_terms } = JSON.parse(await readFile(new URL("docs/localization-audit/policy.json", root)));
  const { pf1 } = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const system = JSON.parse(await readFile(new URL("lang/system/pf1.json", root)));
  const expected = {
    Title: "Интеграция с модулями",
    Label: "Настроить интеграции",
    Hint: "Выберите, с какими активными модулями будет взаимодействовать PF1. Эти настройки действуют для всего мира.",
    Reset: "Восстановлены стандартные настройки интеграций. Сохраните изменения, чтобы применить их.",
    Modules: {
      babele: {
        Info: "Перед составлением списка классов для заклинаний PF1 дождётся загрузки переводов Babele. Если снять флажок, названия классов могут остаться на английском языке. Сам модуль Babele продолжит работать."
      },
      "dice-so-nice": {
        Label: "Dice So Nice!",
        Info: "PF1 объединяет броски атаки и урона для совместного отображения трёхмерных костей. Подтверждение критического попадания и критический урон отображаются отдельно. Отключение интеграции может скрыть эти анимации, но не повлияет на результаты бросков."
      },
      "drag-ruler": {
        Info: "Скорость передвижения существа определяет границы цветных зон линейки Drag Ruler. Встроенная линейка Foundry 13 работает независимо от этой настройки."
      }
    }
  };
  assert.deepEqual(system.PF1.Application.Settings.Integration, expected);
  const keys = Object.keys(approved_terms).filter(key =>
    key.startsWith("PF1.Application.Settings.Integration.") || key.startsWith("PF1.SETTINGS.DragRuler"));
  assert.equal(keys.length, 13);
  for (const key of keys) {
    const value = approved_terms[key];
    const term = terms.find(t => (t.key ?? t.baseKey) === key);
    assert.equal(term?.ru, value, key);
    if (term.key) {
      assert.equal(term.en, pf1.keys[key], key);
      assert.equal(atPath(system, key), value, key);
    } else {
      assert.equal(atPath(system, key), undefined, key);
    }
  }
});

test("integration labels preserve base names and module IDs regardless of availability", async () => {
  for (const active of [undefined, false, true]) {
    const env = environment();
    for (const id of ["babele", "drag-ruler", "dice-so-nice"]) {
      if (active === undefined) env.game.modules.delete(id);
      else env.game.modules.set(id, { active });
    }
    const before = structuredClone(env.game.modules);
    const translations = env.game.i18n.translations;
    setPath(translations, "PF1.Application.Settings.Integration.Modules", {
      babele: { Label: "Babele" },
      "drag-ruler": { Label: "Drag Ruler" },
      "dice-so-nice": { Label: "Dice So Nice" },
      extra: { Label: "Other module" }
    });
    for (const name of ["settings", "dice3d", "packs", "babele"]) {
      Object.defineProperty(env.game, name, { get: () => assert.fail(name) });
    }
    await applyTranslations(env);
    const modules = translations.PF1.Application.Settings.Integration.Modules;
    assert.equal(modules.babele.Label, "Babele");
    assert.equal(modules["drag-ruler"].Label, "Drag Ruler");
    assert.equal(modules["dice-so-nice"].Label, "Dice So Nice!");
    assert.deepEqual(modules.extra, { Label: "Other module" });
    assert.equal(translations.PF1.Application.Settings.Performance.Title, "Настройки производительности");
    assert.deepEqual(env.game.modules, before);
  }
});

test("Drag Ruler ranges fit both unchanged Phenomen color templates", async () => {
  const env = environment();
  const translations = env.game.i18n.translations;
  const color = { name: "Цвет для {colorName}", hint: "Цвет заливки клеток на расстоянии {colorName}" };
  setPath(translations, "drag-ruler.settings.speedProviderSettings.color", { ...color });
  const reserved = { DragRulerUseElevationName: "Use elevation", DragRulerUseElevationHint: "Elevation hint" };
  translations.PF1.SETTINGS = { ...reserved };
  await applyTranslations(env);
  assert.deepEqual(translations["drag-ruler"].settings.speedProviderSettings.color, color);
  const settings = translations.PF1.SETTINGS;
  for (const [key, value] of Object.entries(reserved)) assert.equal(settings[key], value);
  const ranges = [settings.DragRulerWalk, settings.DragRulerDash, settings.DragRulerRun];
  assert.deepEqual(ranges.map(name => color.name.replace("{colorName}", name)), [
    "Цвет для перемещения", "Цвет для двойного перемещения", "Цвет для бега"
  ]);
  assert.deepEqual(ranges.map(name => color.hint.replace("{colorName}", name)), [
    "Цвет заливки клеток на расстоянии перемещения",
    "Цвет заливки клеток на расстоянии двойного перемещения",
    "Цвет заливки клеток на расстоянии бега"
  ]);
});

test("full sheet captions resolve in their assigned PF1 layers and close only R-01", async () => {
  const load = async (path) => JSON.parse(await readFile(new URL(path, root)));
  const { terms } = await load("terminology/glossary.json");
  const { pf1 } = await load("tests/fixtures/upstream-keys.json");
  const policy = await load("docs/localization-audit/policy.json");
  const system = await load("lang/system/pf1.json");
  const overrides = await load("lang/overrides/phenomen.json");
  const added = {
    "PF1.Application.PointBuy.Title": "Калькулятор покупки характеристик",
    "PF1.Application.PointBuy.SetupHint": "Здесь калькулятор покупки характеристик доступен временно. Его всегда можно открыть на вкладке «Настройки».",
    "PF1.Sense.lowlight": "Сумеречное зрение",
    "PF1.BaseSetup": "Основные настройки",
    "PF1.SpellBookPrimary": "Основная",
    "PF1.SpellBookSecondary": "Дополнительная (1)",
    "PF1.SpellBookTertiary": "Дополнительная (2)",
    "PF1.SpellBookSpelllike": "Псевдозаклинания",
    "PF1.UtilityFunctions": "Вспомогательные функции",
    "PF1.SETTINGS.NoManeuvers": "Без боевых манёвров"
  };
  const corrections = {
    "PF1.AbilityScoreLinks": "Привязка характеристик",
    "PF1.SkillFly": "Полёт",
    "PF1.CMB": "Модификатор боевых манёвров",
    "PF1.BonusCarryStrength": "Бонус Силы для расчета грузоподъемности"
  };
  const env = environment();
  const dictionary = env.game.i18n.translations;
  Object.assign(dictionary.PF1, { CMBAbbr: "МБМ", SkillFly: "Полет", CMB: "Модификатор боевых маневров",
    BonusCarryStrength: "Бонус силы переноски", AbilityScoreLinks: "Расчета параметров" });
  for (const key of Object.keys(added)) setPath(dictionary, key, pf1.keys[key]);
  await applyTranslations(env);
  for (const [key, label] of Object.entries({ ...added, ...corrections })) {
    const override = Object.hasOwn(corrections, key);
    assert.equal(atPath(override ? overrides : system, key), label, key);
    assert.equal(atPath(override ? system : overrides, key), undefined, key);
    assert.equal(atPath(dictionary, key), label, key);
    assert.equal(policy.approved_terms[key], label, key);
    const matches = terms.filter((entry) => entry.key === key);
    assert.equal(matches.length, 1, key);
    assert.equal(matches[0].en, pf1.keys[key], key);
    assert.equal(matches[0].ru, label, key);
  }
  assert.equal(dictionary.PF1.CMBAbbr, "МБМ");
  assert.ok(!policy.reviews.some(({ id }) => id === "R-01"));
  const resolved = policy.resolved_reviews.find(({ id }) => id === "R-01");
  assert.deepEqual(resolved.keys, ["PF1.AbilityScoreLinks"]);
  assert.equal(resolved.status, "approved");
});

test("actor overrides translate only the Little Helper caption and preserve the original lizard span", async () => {
  const key = "LittleHelper.Settings.ActorOverridesButton";
  const fixtures = JSON.parse(await readFile(new URL("tests/fixtures/upstream-keys.json", root)));
  const original = fixtures["little-helper"].keys[key];
  const expected = "Little Helper <span class='lil-thing'>🦎</span> Индивидуальные настройки";
  assert.equal(original.replace("Overrides", "Индивидуальные настройки"), expected);
  for (const active of [true, false]) {
    const env = environment();
    env.game.modules.get("koboldworks-pf1-little-helper").active = active;
    const dictionary = env.game.i18n.translations;
    setPath(dictionary, key, original);
    await applyTranslations(env);
    assert.equal(atPath(dictionary, key), active ? expected : original);
  }
});

test("weapon, action and Little Helper terms resolve in the correct layers with distinct shared labels", async () => {
  const [pf1, corrections, helper, glossary] = await Promise.all([
    "lang/system/pf1.json", "lang/overrides/phenomen.json", "lang/modules/little-helper.json", "terminology/glossary.json"
  ].map(async path => JSON.parse(await readFile(new URL(path, root)))));
  const expected = {
    "PF1.UnidentifiedName": "Название неопознанного предмета",
    "PF1RU.Item.UnidentifiedNameHint": "Это название видят игроки, пока предмет не опознан.",
    "PF1.UnidentifiedPriceShort": "Цена до опознания",
    "PF1.AttackAlignment": "Свойства мировоззрения",
    "PF1RU.Item.CustomAura": "Указать вручную",
    "PF1.Advanced": "Дополнительно",
    "PF1.Links": "Связи",
    "PF1.Carried": "При себе",
    "PF1.DamageAlignment.Override": "Заменяет значение предмета",
    "PF1.DamageAlignment.Inherit": "Наследуется от предмета",
    "PF1RU.LittleHelper.HideAttacks": "Скрывать броски атаки",
    "PF1RU.LittleHelper.AutoPowerAttack": "Автоматический сокрушительный удар",
    "PF1RU.LittleHelper.Keen": "Острое",
    "PF1RU.LittleHelper.UseDialog": "Окно применения",
    "LittleHelper.Options.RollModeOverride": "Режим броска",
    "PF1RU.LittleHelper.RollFormula": "Формула броска",
    "LittleHelper.Options.NoOverride": "По умолчанию",
    "PF1RU.LittleHelper.HideAttacksHint": "Позволяет скрыть броски атаки для действий, наносящих урон несколько раз, например заклинания «Волшебная стрела».",
    "PF1RU.LittleHelper.AutoPowerAttackHint": "Автоматически включает «Сокрушительный удар» для этой атаки. Его можно отключить в окне атаки.",
    "PF1RU.LittleHelper.KeenHint": "Удваивает диапазон критического удара, как свойство оружия «Острое».",
    "PF1RU.LittleHelper.UseDialogHint": "Позволяет всегда показывать или пропускать окно применения независимо от настроек системы и нажатия Shift.",
    "PF1RU.LittleHelper.RollModeHint": "Устанавливает режим броска независимо от выбранного в чате. Не действует, если режим задан скриптом.",
    "PF1RU.LittleHelper.RollFormulaHint": "Использует указанную формулу броска, если другая формула не задана принудительно.",
    "PF1.Timeworn": "Изношенный",
    "PF1.ActivationCost": "Время применения",
    "PF1.ChargeCost": "Расход зарядов",
    "PF1.AttackRollBonus": "Бонус к броску атаки",
    "PF1.CriticalThreatRange": "Порог крит. удара",
    "PF1RU.Action.CriticalThreatRangeHint": "Минимальный результат на d20, при котором попадание может стать критическим. Например, 19 означает диапазон 19–20.",
    "PF1.CriticalConfirmBonus": "Бонус к подтверждению крит. удара",
    "PF1.AddConditional": "Добавить условие",
    "LittleHelper.Options.ForceDisplay": "Всегда показывать",
    "LittleHelper.Options.ForceSkip": "Всегда пропускать",
    "PF1.NotificationCreatedAttack": "Для оружия «{item}» создана атака.",
  };
  const env = environment();
  const dictionary = env.game.i18n.translations;
  const kept = {
    "PF1.Custom": "Пользовательские", "PF1.Broken": "Сломан", "PF1.Equipped": "Экипирован",
    "PF1.CastingTime": "Время сотворения", "PF1.AddEffect": "Добавить эффект", "PF1.CreateAttack": "Создать атаку",
    "CHAT.RollPublic": "Публичный бросок", "CHAT.RollPrivate": "Бросок ведущему",
    "CHAT.RollSelf": "Бросок для себя", "CHAT.RollBlind": "Слепой бросок ведущему"
  };
  for (const [key, value] of Object.entries(kept)) setPath(dictionary, key, value);
  await applyTranslations(env);
  for (const [key, value] of Object.entries(expected)) {
    const system = key.startsWith("PF1RU.") || key.startsWith("PF1.DamageAlignment.") ||
      ["PF1.Timeworn", "PF1.AttackAlignment", "PF1.NotificationCreatedAttack"].includes(key);
    const layer = key.includes("LittleHelper.") ? helper : system ? pf1 : corrections;
    for (const data of [pf1, corrections, helper]) {
      assert.equal(atPath(data, key), data === layer ? value : undefined, key);
    }
    assert.equal(atPath(dictionary, key), value, key);
    assert.equal(glossary.terms.find(term => term.key === key)?.ru, value, key);
  }
  for (const [key, value] of Object.entries(kept)) assert.equal(atPath(dictionary, key), value, key);
  assert.equal(dictionary.PF1.SelectSpecific, "Выбор: {specifier}");
  assert.equal(dictionary.PF1.RaceTypes.advanced, "Продвинутый");
  assert.equal(dictionary.PF1.Application.Settings.Experience.Track.Options.Custom, "Пользовательский");
  assert.equal(dictionary.PF1RU.Materials.Custom, "Свой материал");
  assert.equal(dictionary.PF1RU.Item.TimewornHint, undefined);
  assert.equal(dictionary.PF1.CriticalMultiplier, "Множитель крит. удара");
  for (const name of ["Shortbow", "Короткий лук"]) {
    assert.equal(dictionary.PF1.NotificationCreatedAttack.replace("{item}", name), `Для оружия «${name}» создана атака.`);
  }

  const inactive = environment();
  inactive.game.modules.get("koboldworks-pf1-little-helper").active = false;
  await applyTranslations(inactive);
  assert.equal(inactive.game.i18n.translations.LittleHelper, undefined);
  assert.equal(inactive.game.i18n.translations.PF1RU.LittleHelper, undefined);
  assert.equal(inactive.game.i18n.translations.PF1.UnidentifiedPriceShort, "Цена до опознания");
});
