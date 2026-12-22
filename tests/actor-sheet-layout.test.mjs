import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { installActorSheetLayout } from "../scripts/actor-sheet-layout.mjs";

const moduleId = "foundry-pf1-ru";
const marker = "data-pf1-ru-layout";
const characterTemplate = "systems/pf1/templates/actors/character-sheet.hbs";
const npcTemplate = "systems/pf1/templates/actors/npc-sheet.hbs";
const activationLabels = JSON.parse(readFileSync(new URL("../lang/system/pf1.json", import.meta.url))).PF1.Activation;

class ActorSheetPFCharacter {
  template = characterTemplate;
}

class ActorSheetPFNPC {
  template = npcTemplate;
}

class ActorSheetPFNPCLite extends ActorSheetPFNPC {}

class ItemSheetPF {
  item = { type: "buff" };
  template = "systems/pf1/templates/items/buff.hbs";
}

class ItemSheetPF_Container extends ItemSheetPF {
  item = { type: "container" };
  template = "systems/pf1/templates/items/container.hbs";
}

class FeatBrowser { static typeName = "PF1.Feats"; }

class ItemActionSheet {
  template = "systems/pf1/templates/apps/item-action.hbs";
}

class ExperienceDistributor {
  static PARTS = { form: { template: "systems/pf1/templates/apps/experience-distributor.hbs" } };
}

class SensesSelector {
  static PARTS = { form: { template: "systems/pf1/templates/apps/senses-selector.hbs" } };
}

function environment({ lang = "ru", system = "pf1", active = true, helper = false } = {}) {
  const events = new Map();
  const links = new Set();
  const module = { active };
  const translations = { PF1: { Duration: "Длительность" } };
  const i18n = {
    lang,
    translations,
    localize: (key) => {
      const [, type, form] = /^PF1\.Activation\.([^.]+)\.(Single|Plural)$/.exec(key) ?? [];
      if (type) return activationLabels[type]?.[form] ?? key;
      return ({
        "PF1RU.LimitedUses.Unlimited": "Неограниченно",
        "PF1RU.ChangeTargets.SkillGroup": "Группа навыков",
        "PF1.Unlimited": "Unlimited",
        "PF1.Infinite": "Infinite",
        "PF1.Prepared": "Подготовлено",
        "PF1.Level": "Уровень",
        "PF1RU.Spell.Level": "Круг",
        "PF1RU.Spell.Progression.High": "Высокая",
        "PF1RU.Spell.Progression.Medium": "Средняя",
        "PF1RU.Spell.Progression.Low": "Низкая",
        "PF1RU.Features.Count": "Количество",
        "PF1.Custom": "Пользовательские",
        "PF1.Formula": "Формула",
        "PF1RU.Materials.Custom": "Свой материал",
        "PF1RU.Item.CustomAura": "Указать вручную",
        "PF1RU.LevelUp.Health.Value": "Значение",
        "PF1RU.DictionaryFlags.Value": "Значение",
        "PF1RU.LittleHelper.NoItemOptions": "Для предметов этого типа нет доступных настроек",
        "PF1.Time.Period.round.Label": "Раунд(ов)",
        "PF1.Time.Period.minute.Label": "Минут(а)",
        "TYPES.Item.class": "Класс",
        "PF1.Spellbook.Known": "Известно",
        "PF1.SpellComponents.Type.material.Label": "Реагент",
        "PF1.Save": "Сохранить",
        "PF1.SavingThrow": "Испытание",
        "PF1.DifficultyClass": "СЛ",
        "PF1.CasterLevelAbbr": "УЗ",
        "PF1.Distance.ftShort": "фт.",
        "PF1.Materials.Types.silver": "Серебро",
        "PF1.Materials.Types.alchemicalSilver": "Алхимическое серебро"
      }[key] ?? key);
    }
  };
  const game = { system: { id: system }, i18n, modules: new Map([[moduleId, module]]) };
  if (helper) game.modules.set("koboldworks-pf1-little-helper", { active: true });
  const hooks = { on: (name, fn) => events.set(name, fn), once: (name, fn) => events.set(name, fn) };
  const observers = new Set();
  const document = {
    defaultView: { MutationObserver: class {
      constructor(callback) { this.callback = callback; }
      observe() { observers.add(this.callback); }
      disconnect() { observers.delete(this.callback); }
    } },
    createElement(tag) {
      assert.equal(tag, "link");
      return { remove() { links.delete(this); } };
    },
    head: { append: (link) => links.add(link) }
  };
  const routes = [];
  const utils = {
    getRoute(path) {
      routes.push(path);
      return `/foundry/${path}`;
    }
  };
  const wrappers = new Map();
  const wrapper = {
    register(id, path, fn, type) {
      assert.equal(id, moduleId);
      assert.equal(type, "WRAPPER");
      wrappers.set(path, fn);
    }
  };
  const getActorSheets = () => ({ ActorSheetPFCharacter, ActorSheetPFNPC });
  const getItemSheets = () => ({ ItemSheetPF, ItemSheetPF_Container });
  installActorSheetLayout({
    game, hooks, utils, wrapper, getActorSheets, getItemSheets, getFeatBrowser: () => FeatBrowser,
    getActionSheet: () => ItemActionSheet,
    getExperienceDistributor: () => ExperienceDistributor,
    getSensesSelector: () => SensesSelector, document
  });
  return {
    events, links, module, game, routes, observers, wrappers,
    languageWrapper: wrappers.get("foundry.helpers.Localization.prototype.setLanguage"),
    formatWrapper: wrappers.get("foundry.helpers.Localization.prototype.format"),
    actionLabelsWrapper: wrappers.get("pf1.components.ItemAction.prototype.getLabels"),
    actorDataWrapper: wrappers.get("pf1.applications.actor.ActorSheetPF.prototype.getData"),
    itemChatDataWrapper: wrappers.get("pf1.documents.item.ItemPF.prototype.getChatData"),
    targetsWrapper: wrappers.get("pf1.utils.internal.getBuffTargetDictionary"),
    entryWrapper: wrappers.get("pf1.applications.EntrySelector.prototype._preparePartContext"),
    summaryWrapper: wrappers.get("pf1.applications.actor.ActorSheetPF.prototype.openItemSummary")
  };
}

function root(isActorRoot = true) {
  const attributes = new Set();
  return {
    matches: (selector) => isActorRoot && selector === ".pf1.sheet.actor",
    querySelectorAll: () => [],
    toggleAttribute(name, enabled) {
      if (enabled) attributes.add(name);
      else attributes.delete(name);
    },
    removeAttribute: (name) => attributes.delete(name),
    hasAttribute: (name) => attributes.has(name)
  };
}

function render(env, sheet, element = root()) {
  sheet.element = [element];
  env.events.get("renderActorSheet")(sheet, sheet.element);
  return element;
}

test("sheet layout waits for the client locale and loads one route-prefixed stylesheet for full PF1 sheets", () => {
  const env = environment();
  const character = render(env, new ActorSheetPFCharacter());
  assert.equal(character.hasAttribute(marker), false);
  assert.equal(env.links.size, 0);

  env.events.get("i18nInit")();
  const npc = render(env, new ActorSheetPFNPC());
  assert.equal(character.hasAttribute(marker), true);
  assert.equal(npc.hasAttribute(marker), true);
  assert.equal(env.links.size, 1);
  const [link] = env.links;
  assert.equal(link.rel, "stylesheet");
  assert.equal(link.href, "/foundry/modules/foundry-pf1-ru/styles/actor-sheet-ru.css");
  assert.deepEqual(env.routes, ["modules/foundry-pf1-ru/styles/actor-sheet-ru.css"]);
  assert.deepEqual(env.game.i18n.translations, { PF1: { Duration: "Длительность" } });
});

test("English clients, inactive modules, and other systems receive no layout", () => {
  const english = environment({ lang: "en" });
  english.events.get("i18nInit")();
  const sheet = render(english, new ActorSheetPFCharacter());
  assert.equal(sheet.hasAttribute(marker), false);
  assert.equal(english.links.size, 0);

  for (const options of [{ system: "pf2e" }, { active: false }]) {
    const env = environment(options);
    assert.equal(env.events.size, 0);
    assert.equal(env.links.size, 0);
    assert.equal(env.languageWrapper, undefined);
  }
});

test("only the exact stock classes with their full templates and window roots receive the marker", () => {
  const env = environment();
  env.events.get("i18nInit")();
  const limited = new ActorSheetPFCharacter();
  limited.template = "systems/pf1/templates/actors/limited-sheet.hbs";
  const customTemplate = new ActorSheetPFNPC();
  customTemplate.template = "modules/example/npc.hbs";
  const customClass = { template: characterTemplate };

  for (const sheet of [limited, customTemplate, customClass, new ActorSheetPFNPCLite()]) {
    assert.equal(render(env, sheet).hasAttribute(marker), false);
  }
  assert.equal(render(env, new ActorSheetPFNPC(), root(false)).hasAttribute(marker), false);
  assert.equal(env.links.size, 0);
});

test("rerenders reuse the stylesheet and remove stale markers on replacement and close", () => {
  const env = environment();
  env.events.get("i18nInit")();
  const character = new ActorSheetPFCharacter();
  const npc = new ActorSheetPFNPC();
  const first = render(env, character);
  const [originalLink] = env.links;
  render(env, character, first);
  const next = root();
  env.events.get("renderActorSheet")(character, [next]);
  const npcRoot = render(env, npc);
  assert.equal(first.hasAttribute(marker), false);
  assert.equal(next.hasAttribute(marker), true);
  assert.deepEqual([...env.links], [originalLink]);

  npc.template = "systems/pf1/templates/actors/limited-sheet.hbs";
  render(env, npc, npcRoot);
  assert.equal(npcRoot.hasAttribute(marker), false);
  assert.deepEqual([...env.links], [originalLink]);
  env.events.get("closeActorSheet")(character);
  assert.equal(next.hasAttribute(marker), false);
  assert.equal(env.links.size, 0);
});

test("the session language change removes and restores the CSS after the language API completes", async () => {
  const env = environment();
  env.events.get("i18nInit")();
  const sheet = render(env, new ActorSheetPFCharacter());
  const switchLanguage = (lang) => env.languageWrapper.call(env.game.i18n, async (language) => {
    await Promise.resolve();
    env.game.i18n.lang = language;
    return language;
  }, lang);

  const switching = switchLanguage("en");
  assert.equal(sheet.hasAttribute(marker), true);
  assert.equal(await switching, "en");
  assert.equal(sheet.hasAttribute(marker), false);
  assert.equal(env.links.size, 0);
  assert.equal(await switchLanguage("ru"), "ru");
  assert.equal(sheet.hasAttribute(marker), true);
  assert.equal(env.links.size, 1);
  env.module.active = false;
  await switchLanguage("ru");
  assert.equal(sheet.hasAttribute(marker), false);
  assert.equal(env.links.size, 0);
});

function itemWindow({ action = false, notes = !action } = {}) {
  const win = root(false);
  const period = { textContent: "Неограниченная", value: "", selected: true };
  const maximum = { placeholder: "Бессрочно", value: "1d4[Uses] + @abilities.int.mod" };
  const duration = { textContent: "Бессрочно", value: "" };
  win.matches = (selector) => selector === (action ? ".pf1.sheet.item-action" : ".pf1.sheet.item");
  win.querySelector = (selector) => ({
    '.tab.changes > .contextnotes-list': notes ? {} : null,
    [`select[name="${action ? "uses.self.per" : "system.uses.per"}"] > option[value=""]`]: period,
    'input[name="system.uses.maxFormula"]': action ? null : maximum,
    'select[name="system.duration.units"] > option[value=""]': duration
  }[selector] ?? null);
  return { win, period, maximum, duration };
}

test("the dictionary heading and the Little Helper empty-options hint localize only on stock item sheets", async () => {
  const env = environment({ helper: true });
  const { win } = itemWindow({ notes: false });
  const heading = { textContent: "Стоимость" };
  const note = { textContent: "No options available for item of this type.", childElementCount: 0 };
  const otherHint = { textContent: "Hide attack rolls", childElementCount: 0 };
  const nestedHint = { textContent: note.textContent, childElementCount: 1 };
  const originalQuery = win.querySelector;
  win.querySelector = (selector) => ({
    '.tab.advanced[data-tab="advanced"]': {},
    '.tab.advanced[data-tab="advanced"] .dictionary-flags + table > thead > tr > th:nth-child(2)': heading
  }[selector] ?? originalQuery(selector));
  let helperHints = [];
  win.querySelectorAll = (selector) => selector ===
    '.tab.advanced[data-tab="advanced"] > .lil-advanced-options > .flexrow > p.hint' ? helperHints : [];
  env.events.get("i18nInit")();
  const renderItem = (sheet) => env.events.get("renderItemSheet")(sheet, [win]);
  const item = new ItemSheetPF_Container();
  renderItem(item);
  assert.equal(heading.textContent, "Значение");
  assert.equal(win.hasAttribute("data-pf1-ru-item-layout"), true);
  helperHints = [note, otherHint, nestedHint];
  await Promise.resolve();
  assert.equal(note.textContent, "Для предметов этого типа нет доступных настроек");
  assert.equal(otherHint.textContent, "Hide attack rolls");
  assert.equal(nestedHint.textContent, "No options available for item of this type.");
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.equal(heading.textContent, "Стоимость");
  assert.equal(note.textContent, "No options available for item of this type.");
  env.events.get("closeItemSheet")(item);
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "ru"; });
  renderItem(new (class extends ItemSheetPF {})());
  assert.equal(heading.textContent, "Стоимость");
  env.game.modules.get("koboldworks-pf1-little-helper").active = false;
  renderItem(item);
  await Promise.resolve();
  assert.equal(heading.textContent, "Значение");
  assert.equal(note.textContent, "No options available for item of this type.");
});

test("dictionary flag selector changes only a render heading and retains all entries and technical fields", async () => {
  const env = environment();
  env.events.get("i18nInit")();
  const entries = Object.freeze([Object.freeze(["Value", "Стоимость"])]);
  const data = Object.freeze({ fields: Object.freeze(["PF1.Name", "PF1.Value", "Extra"]), entries, isBoolean: false });
  const selector = { attribute: "system.flags.dictionary", isFlag: true, isBoolean: false, document: { type: "equipment" } };
  const context = (owner, part = "form") => env.entryWrapper.call(owner, async () => data, part);
  const rendered = await context(selector);
  assert.deepEqual(rendered.fields, ["PF1.Name", "PF1RU.DictionaryFlags.Value", "Extra"]);
  assert.equal(rendered.entries, entries);
  assert.deepEqual(data.fields, ["PF1.Name", "PF1.Value", "Extra"]);
  assert.equal(await context({ ...selector, isFlag: false }), data);
  assert.equal(await context({ ...selector, isBoolean: true }), data);
  assert.equal(await context({ ...selector, attribute: "system.flags.boolean" }), data);
  assert.equal(await context(selector, "footer"), data);
  env.game.i18n.lang = "en";
  assert.equal(await context(selector), data);
});

test("unidentified items keep the original chat data and visibility flags", async () => {
  const env = environment({ helper: true });
  env.events.get("i18nInit")();
  const item = Object.freeze({ type: "weapon", defaultAction: { duration: { units: "round" } } });
  const data = Object.freeze({
    isIdentified: false, showIdentified: false, identifiedDescription: "Закрытое свойство",
    unidentifiedDescription: "Видимое описание", properties: Object.freeze(["2 Раунд(ов)"])
  });
  assert.equal(await env.itemChatDataWrapper.call(item, async () => data), data);
  let inspected = false;
  const row = { dataset: { itemId: "unknown" }, querySelector() { inspected = true; } };
  const actor = { items: new Map([["unknown", item]]) };
  await env.summaryWrapper.call({ actor }, async (_row) => {}, row);
  assert.equal(inspected, false);
});

test("item and action captions affect only limited-use fields and preserve selected values and the formula", async () => {
  const env = environment();
  const item = itemWindow();
  const action = itemWindow({ action: true });
  const itemSheet = new ItemSheetPF();
  const actionSheet = new ItemActionSheet();
  const renderItem = (content) => env.events.get("renderItemSheet")(itemSheet, [content.win]);
  renderItem(item);
  env.events.get("renderItemActionSheet")(actionSheet, [action.win]);
  assert.equal(item.period.textContent, "Неограниченная");
  env.events.get("i18nInit")();
  assert.deepEqual(item.period, { textContent: "Неограниченно", value: "", selected: true });
  assert.deepEqual(action.period, item.period);
  assert.deepEqual(item.maximum, { placeholder: "Неограниченно", value: "1d4[Uses] + @abilities.int.mod" });
  assert.deepEqual(item.duration, { textContent: "Бессрочно", value: "" });

  const rerendered = itemWindow();
  renderItem(rerendered);
  assert.deepEqual(rerendered.period, item.period);
  assert.equal(item.win.hasAttribute("data-pf1-ru-item-layout"), false);
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.equal(rerendered.period.textContent, "Unlimited");
  assert.equal(rerendered.maximum.placeholder, "Infinite");
  assert.equal(action.period.textContent, "Unlimited");
});

test("PF1 item context-note forms share the stylesheet and receive a separate scoped marker", () => {
  const env = environment();
  env.events.get("i18nInit")();
  const actor = render(env, new ActorSheetPFCharacter());
  const [originalLink] = env.links;
  const item = new ItemSheetPF_Container();
  const { win } = itemWindow();
  env.events.get("renderItemSheet")(item, [win]);
  assert.equal(win.hasAttribute("data-pf1-ru-item-layout"), true);
  assert.equal(win.hasAttribute(marker), false);
  assert.deepEqual([...env.links], [originalLink]);
  assert.equal(actor.hasAttribute(marker), true);
  env.events.get("closeItemSheet")(item);
  assert.equal(win.hasAttribute("data-pf1-ru-item-layout"), false);
  assert.deepEqual([...env.links], [originalLink]);

  const subclass = new (class CustomSheet extends ItemSheetPF {})();
  const customTemplate = new ItemSheetPF();
  customTemplate.template = "modules/other/custom.hbs";
  for (const sheet of [subclass, customTemplate]) {
    const example = itemWindow();
    env.events.get("renderItemSheet")(sheet, [example.win]);
    assert.equal(example.win.hasAttribute("data-pf1-ru-item-layout"), false);
    assert.equal(example.period.textContent, "Неограниченная");
  }
  const noNotes = itemWindow({ notes: false });
  env.events.get("renderItemSheet")(new ItemSheetPF(), [noNotes.win]);
  assert.equal(noNotes.win.hasAttribute("data-pf1-ru-item-layout"), false);
  assert.equal(noNotes.period.textContent, "Неограниченно");
});

test("both PF1 target dictionaries relabel only the skill group and keep every target ID and item", () => {
  const env = environment();
  const base = [
    { key: "skills", label: "PF1.Skills", items: [{ key: "skillAbility.dex" }] },
    { key: "skill", label: "PF1.BuffTarSpecificSkill", items: [{ key: "skill.crf.art" }] }
  ];
  assert.equal(env.targetsWrapper(() => base), base);
  env.events.get("i18nInit")();
  const options = { actor: {}, item: {} };
  for (const type of ["buffs", "contextNotes"]) {
    const groups = env.targetsWrapper((...args) => {
      assert.deepEqual(args, [type, options]);
      return base;
    }, type, options);
    assert.equal(groups[0].label, "Группа навыков");
    assert.equal(groups[0].key, "skills");
    assert.equal(groups[0].items, base[0].items);
    assert.equal(groups[1], base[1]);
    assert.equal(base[0].label, "PF1.Skills");
  }
  env.game.i18n.lang = "en";
  assert.equal(env.targetsWrapper(() => base), base);
  env.game.i18n.lang = "ru";
  env.module.active = false;
  assert.equal(env.targetsWrapper(() => base), base);
});

test("the skill and context-note layout styles use separate full-sheet selectors and adaptive widths", () => {
  const css = readFileSync(new URL("../styles/actor-sheet-ru.css", import.meta.url), "utf8");
  assert.match(css, /\.pf1\.sheet\.actor\[data-pf1-ru-layout\] \.tab\.skills > \.skillset-body > \.tab\[data-group="skillset"\]\s+> \.skills-list > li\.skill \{\s+grid-template-columns: minmax\(0, 1fr\) 24px 3em repeat\(2, 4em\) 5\.5em repeat\(2, 4em\) 40px;/);
  assert.match(css, /\.pf1\.sheet\.item\[data-pf1-ru-item-layout\] \.tab\.changes > \.contextnotes-list\s+:is\(li\.item-list-header, \.context-notes > li\.context-note\) > \.item-target \{\s+flex: 0 0 clamp\(124px, 42cqi, 272px\);/);
  assert.match(css, /\.pf1\.sheet\.item\[data-pf1-ru-item-layout\][^{]*> \.context-note-target \{[^}]*white-space: normal;/);
});

test("the speed group can wrap only on the marked full actor summary", () => {
  const css = readFileSync(new URL("../styles/actor-sheet-ru.css", import.meta.url), "utf8");
  assert.match(css, /\.pf1\.sheet\.actor\[data-pf1-ru-layout\] \.tab\.summary > \.attributes \{\s+flex-wrap: wrap;\s*\}/);
});

test("full Russian spellbooks give spell names a text-only tooltip and preserve existing tooltips", async () => {
  const env = environment();
  const sheet = new ActorSheetPFCharacter();
  const element = root();
  const makeHeading = (textContent, title = "", tooltip = false) => ({
    textContent, title, closest() { return this.title || tooltip ? this : null; },
    removeAttribute(name) { assert.equal(name, "title"); this.title = ""; }
  });
  const name = makeHeading("Свет (Light) <b>");
  const native = makeHeading("Ступор (Daze)", "Original");
  const foundry = makeHeading("Сообщение (Message)", "", true);
  element.querySelectorAll = (selector) => {
    if (selector.includes(".spellbook-header")) return [];
    assert.match(selector, /\.spellbooks-body.*\[data-type="spell"\].*h4$/);
    return [name, native, foundry];
  };
  render(env, sheet, element);
  assert.equal(name.title, "");
  env.events.get("i18nInit")();
  assert.equal(name.title, name.textContent);
  assert.equal(native.title, "Original");
  assert.equal(foundry.title, "");

  name.textContent = "Починка (Mending)";
  render(env, sheet, element);
  assert.equal(name.title, name.textContent);
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.equal(name.title, "");
  assert.equal(native.title, "Original");

  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "ru"; });
  assert.equal(name.title, name.textContent);
  env.events.get("closeActorSheet")(sheet);
  assert.equal(name.title, "");
  assert.equal(native.title, "Original");
});

test("spellbook rules distinguish single-line entries from wrapping level headings and compact only narrow lists", () => {
  const css = readFileSync(new URL("../styles/actor-sheet-ru.css", import.meta.url), "utf8");
  assert.match(css, /> li\.item\[data-item-id\] > \.item-name > h4 \{[^}]*white-space: nowrap;[^}]*overflow: hidden;[^}]*text-overflow: ellipsis;/);
  assert.match(css, /> li\.item-list-header > \.item-name > h3 \{[^}]*white-space: normal;[^}]*overflow-wrap: normal;/);
  assert.match(css, /--pf1-ru-spell-uses: 100px;/);
});

test("Russian spellbooks format only the read-only zero-circle counter and restore the original text", async () => {
  const env = environment();
  const element = root();
  const infinite = { textContent: " Infinity " };
  const finite = { textContent: "12" };
  element.querySelectorAll = (selector) => {
    if (selector.endsWith("h4")) return [];
    assert.match(selector, /\.spellbook-header\[data-level="0"\].*spell-input-readonly/);
    return [infinite, finite];
  };
  render(env, new ActorSheetPFNPC(), element);
  env.events.get("i18nInit")();
  assert.equal(infinite.textContent, "∞");
  assert.equal(finite.textContent, "12");
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.equal(infinite.textContent, " Infinity ");
});

test("spell availability changes the column heading for spell data without mutating the entry context", async () => {
  const env = environment();
  env.events.get("i18nInit")();
  const base = Object.freeze({ fields: Object.freeze(["TYPES.Item.class", "PF1.Level"]), entries: [["Wizard", 4]] });
  for (const suffix of ["class", "domain", "subDomain", "bloodline", "other"]) {
    const receiver = { document: { type: "spell" }, attribute: "system.learnedAt." + suffix };
    const result = await env.entryWrapper.call(receiver, async () => base, "form");
    assert.equal(result.fields[1], suffix === "other" ? "PF1.Level" : "PF1RU.Spell.Level");
    assert.equal(result.entries, base.entries);
  }
  assert.equal(base.fields[1], "PF1.Level");
  const actor = { document: { type: "class" }, attribute: "system.learnedAt.class" };
  assert.equal(await env.entryWrapper.call(actor, async () => base, "form"), base);
});

test("rendered spell headers use Circle while the common and surrounding labels keep Level", async () => {
  const env = environment();
  env.events.get("i18nInit")();
  const labels = [{ textContent: "Школа" }, { textContent: "Уровень" }, { textContent: "Сфера" }];
  const header = { querySelectorAll: (selector) => selector === ":scope > p:first-child > strong" ? labels : [] };
  const chat = { querySelector: (selector) => selector.endsWith(".spell-description:first-child") ? header : null };
  env.events.get("renderChatMessagePF")({}, chat);
  assert.deepEqual(labels.map((label) => label.textContent), ["Школа", "Круг", "Сфера"]);
  assert.equal(env.game.i18n.localize("PF1.Level"), "Уровень");

  labels[1].textContent = "Level";
  const sheet = { actor: { items: new Map([["spellId", { type: "spell" }]]) } };
  const row = { dataset: { itemId: "spellId" }, querySelector: () => header };
  assert.equal(await env.summaryWrapper.call(sheet, async () => 3, row), 3);
  assert.equal(labels[1].textContent, "Круг");
  labels[1].textContent = "Уровень";
  const spell = new ItemSheetPF();
  spell.item = { type: "spell" };
  spell.template = "systems/pf1/templates/items/spell.hbs";
  const element = { ...root(false), matches: (selector) => selector === ".pf1.sheet.item",
    querySelector: (selector) => selector.startsWith(".tab.description") ? header : null };
  spell.element = [element];
  env.events.get("renderItemSheet")(spell, spell.element);
  assert.equal(labels[1].textContent, "Круг");
});

test("both silver IDs remain selectable in both DR fields with their own labels", () => {
  const env = environment();
  env.events.get("i18nInit")();
  const makeOptions = (selectedValue) => ["silver", "alchemicalSilver"].map((value) => ({
    value, selected: value === selectedValue, textContent: "Серебро"
  }));
  const options = [...makeOptions("silver"), ...makeOptions("alchemicalSilver")];
  const html = { querySelectorAll(selector) {
    assert.match(selector, /types0.*types1.*alchemicalSilver.*silver/);
    return options;
  } };
  const hook = env.events.get("renderDamageResistanceSelector");
  hook({ isDR: false }, html);
  assert.ok(options.every((option) => option.textContent === "Серебро"));
  hook({ isDR: true }, html);
  assert.deepEqual(options.map((option) => [option.value, option.selected, option.textContent]), [
    ["silver", true, "Серебро"], ["alchemicalSilver", false, "Алхимическое серебро"],
    ["silver", false, "Серебро"], ["alchemicalSilver", true, "Алхимическое серебро"]
  ]);
});

test("the stock Russian spell sheet restores the prepared copy caption without changing either form input", async () => {
  const env = environment();
  env.events.get("i18nInit")();
  const spell = new ItemSheetPF();
  spell.item = { type: "spell" };
  spell.template = "systems/pf1/templates/items/spell.hbs";

  const countCaption = { textContent: "Подготовка" };
  const checkboxCaption = { nodeType: 3, textContent: " Подготовка" };
  const count = Object.freeze({ value: "2", closest: () => ({ parentElement: { querySelector: () => countCaption } }) });
  const checkbox = Object.freeze({ checked: true, value: "1", nextSibling: checkboxCaption });
  const details = {
    querySelector(selector) {
      if (selector === 'input[name="system.preparation.max"]') return count;
      if (selector === 'label.checkbox > input[type="checkbox"][name="system.preparation.value"]') return checkbox;
      return null;
    }
  };
  const element = { ...root(false), matches: (selector) => selector === ".pf1.sheet.item",
    querySelector: (selector) => selector === '.tab.details[data-tab="details"]' ? details : null };
  spell.element = [element];
  env.events.get("renderItemSheet")(spell, spell.element);
  assert.equal(countCaption.textContent, "Подготовлено");
  assert.equal(checkboxCaption.textContent, " Подготовлено");
  assert.equal(count.value, "2");
  assert.equal(checkbox.checked, true);

  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  checkboxCaption.textContent = " Prepared";
  env.events.get("renderItemSheet")(spell, spell.element);
  assert.equal(checkboxCaption.textContent, " Prepared");
});

test("Little Helper spell hints suppress duplicate titles and localize captions without touching their data", async () => {
  const env = environment({ helper: true });
  const element = root();
  const text = (data) => ({ data, nodeType: 3 });
  const label = (value) => ({ firstChild: text(value), get textContent() { return this.firstChild.data; } });
  const known = label("Known: 4");
  const material = label("Material");
  const save = label("Сохранить");
  const dc = text("DC ");
  const type = text(" Воля");
  const value = { textContent: "18" };
  const roll = { firstChild: dc, childNodes: [dc, value, type] };
  const tip = { querySelector: (selector) => selector.endsWith("li.material > label") ? material :
    { querySelector: (nested) => nested.endsWith("> label") ? save : roll } };
  let enhanced = false;
  const name = {
    textContent: "Ступор (Daze)", title: "", closest() { return this.title ? this : null; },
    parentElement: { parentElement: { querySelector: () => enhanced ? tip : null } },
    removeAttribute() { this.title = ""; }
  };
  const fallback = { ...name, parentElement: { parentElement: { querySelector: () => null } } };
  element.querySelectorAll = (selector) => {
    if (selector.endsWith("h4")) return [name, fallback];
    if (selector.endsWith(".lil-spells-known")) return enhanced ? [known] : [];
    if (selector.endsWith(".lil-tooltip")) return enhanced ? [tip] : [];
    return [];
  };
  env.events.get("i18nInit")();
  render(env, new ActorSheetPFCharacter(), element);
  assert.equal(name.title, "Ступор (Daze)");
  enhanced = true;
  for (const observer of env.observers) observer([{ target: { closest: () => true } }]);
  assert.equal(name.title, "");
  assert.equal(fallback.title, "Ступор (Daze)");
  assert.equal(known.textContent, "Известно: 4");
  assert.equal(material.textContent, "Реагент");
  assert.equal(save.textContent, "Испытание");
  assert.equal(dc.data, "СЛ ");
  assert.deepEqual(roll.childNodes, [dc, value, type]);
  assert.equal(value.textContent, "18");
  assert.equal(type.data, " Воля");
  assert.equal(env.game.i18n.localize("PF1.Save"), "Сохранить");
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.equal(env.observers.size, 0);
  assert.deepEqual([known.textContent, material.textContent, save.textContent, dc.data],
    ["Known: 4", "Material", "Сохранить", "DC "]);
  assert.equal(fallback.title, "");
});

test("Little Helper feature counts change only the caption on a Russian full sheet", async () => {
  const env = environment({ helper: true });
  const element = root();
  const count = { firstChild: { data: "Count: 123", nodeType: 3 } };
  const empty = { firstChild: { data: "Count: 0", nodeType: 3 } };
  const custom = { firstChild: { data: "Count: custom", nodeType: 3 } };
  element.querySelectorAll = (selector) => selector === ".tab.features > .feats-body > .item-groups-list > .item-list"
    + " > .item-list-header > .item-name > .lil-right-justify > label.lil-feats-possessed"
    ? [count, empty, custom] : [];
  env.events.get("i18nInit")();
  render(env, new ActorSheetPFNPCLite(), element);
  assert.equal(count.firstChild.data, "Count: 123");
  render(env, new ActorSheetPFNPC(), element);
  assert.equal(count.firstChild.data, "Количество: 123");
  assert.equal(empty.firstChild.data, "Количество: 0");
  assert.equal(custom.firstChild.data, "Count: custom");
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.equal(count.firstChild.data, "Count: 123");
  assert.equal(empty.firstChild.data, "Count: 0");
});

test("only the stock spell availability class caption reuses the class item type label", async () => {
  const env = environment();
  const spell = new ItemSheetPF();
  spell.item = { type: "spell" };
  spell.template = "systems/pf1/templates/items/spell.hbs";
  const caption = { textContent: "Уровень заклинателя" };
  const element = { ...root(false), matches: () => true,
    querySelector: (selector) => selector.includes('data-for="system.learnedAt.class"') ? caption : null };
  env.events.get("i18nInit")();
  env.events.get("renderItemSheet")(spell, [element]);
  assert.equal(caption.textContent, "Класс");
  assert.equal(element.hasAttribute("data-pf1-ru-item-layout"), true);
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.equal(caption.textContent, "Уровень заклинателя");
  assert.equal(element.hasAttribute("data-pf1-ru-item-layout"), false);
});

test("the senses grid is limited to the stock selector and is removed when it closes", () => {
  const env = environment();
  const senses = new SensesSelector();
  const element = { ...root(false), matches: (selector) => selector === ".pf1-v2.senses-selector" };
  const renderSenses = env.events.get("renderSensesSelector");
  env.events.get("i18nInit")();
  renderSenses({}, element);
  assert.equal(element.hasAttribute("data-pf1-ru-senses-layout"), false);
  renderSenses(senses, element);
  assert.equal(element.hasAttribute("data-pf1-ru-senses-layout"), true);
  env.events.get("closeSensesSelector")(senses);
  assert.equal(element.hasAttribute("data-pf1-ru-senses-layout"), false);
});

test("release layout changes are scoped to settings, senses, and the two exact item field groups", () => {
  const css = readFileSync(new URL("../styles/actor-sheet-ru.css", import.meta.url), "utf8");
  assert.match(css, /\.spellbook-info \{[\s\S]*\.spellPreparationMode.*\.casterType[\s\S]*\.lil-progression-table-button/);
  assert.match(css, /\.stacked\.autoslots > label\.checkbox \{\s+flex-basis: 12\.5rem;\s+block-size: auto;/);
  assert.match(css, /\[data-pf1-ru-senses-layout\][\s\S]*grid-template-columns: minmax\(0, 3fr\) minmax\(0, 2fr\)/);
  assert.match(css, /\[data-pf1-ru-item-layout\][\s\S]*data-for="system.learnedAt.class"/);
  assert.match(css, /\[data-pf1-ru-item-layout\][\s\S]*input\[type="number"\]:is\([^)]+\[name="system.spellFailure"\]/);
});

test("progression labels are feminine only in stock spellbook choices and preserve the original IDs", async () => {
  const env = environment();
  const progression = Object.freeze({ high: "Высокий", med: "Средний", low: "Низкий", custom: "Другая" });
  const preparation = Object.freeze({ prestige: "Ассасин Красного Богомола" });
  const choices = Object.freeze({ casterProgression: progression, casterPreparation: preparation });
  const base = Object.freeze({ choices });
  const wrapped = async () => base;
  const character = new ActorSheetPFCharacter();
  assert.equal(await env.actorDataWrapper.call(character, wrapped), base);
  env.events.get("i18nInit")();
  for (const sheet of [character, new ActorSheetPFNPC()]) {
    const result = await env.actorDataWrapper.call(sheet, wrapped);
    assert.deepEqual(result.choices.casterProgression,
      { high: "Высокая", med: "Средняя", low: "Низкая", custom: "Другая" });
    assert.equal(result.choices.casterPreparation, preparation);
  }
  assert.deepEqual(base.choices.casterProgression, progression);
  assert.equal(await env.actorDataWrapper.call(new ActorSheetPFNPCLite(), wrapped), base);
  const noBook = { choices: {} };
  assert.equal(await env.actorDataWrapper.call(character, async () => noBook), noBook);
  env.game.i18n.lang = "en";
  assert.equal(await env.actorDataWrapper.call(character, wrapped), base);
});

test("only numeric duration formatters change the unit's first letter, with all original values intact", () => {
  const env = environment();
  env.events.get("i18nInit")();
  const format = (key, data) => key === "PF1.EnrichedText.Condition.Duration" ?
    `Длительность: ${data.period} ${data.unit}` : `${data.value} ${data.unit}`;
  const unitFormat = (key, data) => env.formatWrapper.call(env.game.i18n, format, key, data);
  const periods = [
    [1, "Ход(ов)", "1 ход(ов)"], [1, "Раунд(ов)", "1 раунд(ов)"], [10, "Минут(а)", "10 минут(а)"],
    [2, "Час(ов)", "2 час(ов)"], [3, "Дн(ей)", "3 дн(ей)"], [4, "Месяц(ев)", "4 месяц(ев)"],
    [5, "Год(лет)", "5 год(лет)"], [6, "Seconds", "6 seconds"], ["1d4 + @cl", "Раунд(ов)", "1d4 + @cl раунд(ов)"],
    ["2 – 4", "Минут(а)", "2 – 4 минут(а)"]
  ];
  for (const [value, unit, expected] of periods) {
    const data = Object.freeze({ value, unit });
    assert.equal(unitFormat("PF1.Time.Format", data), expected);
    assert.equal(data.unit, unit);
  }
  assert.equal(unitFormat("PF1.EnrichedText.Condition.Duration", { period: 10, unit: "Минут(а)" }),
    "Длительность: 10 минут(а)");
  const data = Object.freeze({ value: 1, unit: "Раунд(ов)" });
  assert.equal(unitFormat("PF1.Unrelated", data), "1 Раунд(ов)");
  assert.equal(env.formatWrapper.call({}, format, "PF1.Time.Format", data), "1 Раунд(ов)");
  env.game.i18n.lang = "en";
  assert.equal(unitFormat("PF1.Time.Format", { value: 1, unit: "Round" }), "1 Round");
});

test("one common grid sizes the five exact equipment rows", () => {
  const css = readFileSync(new URL("../styles/actor-sheet-ru.css", import.meta.url), "utf8");
  const grid = css.match(/\.pf1\.sheet\.item\[data-pf1-ru-item-layout\] [^{}]*system\.armor\.value[^{}]*\{[\s\S]*?\n\}/)[0];
  assert.deepEqual([...grid.matchAll(/\[name="([^"]+)"\]/g)].map((match) => match[1]),
    ["system.armor.value", "system.armor.enh", "system.armor.dex", "system.armor.acp", "system.spellFailure"]);
  assert.match(grid, /display: grid;\s+grid-template-columns: minmax\(0, 1fr\) clamp\(120px, 33%, 240px\)/);
  assert.match(grid, /overflow-wrap: normal/);
  assert.match(grid, /label\s*\{[^}]*\.lil-extra-icon\s*\{\s*position: static/);
});

test("the three damage rows use one layout only on the stock Russian action sheet", async () => {
  const env = environment();
  const element = root(false);
  element.matches = (selector) => selector === ".pf1.sheet.item-action";
  element.querySelector = () => null;
  const actionMarker = "data-pf1-ru-action-layout";
  const sheet = new ItemActionSheet();
  const renderAction = env.events.get("renderItemActionSheet");
  env.events.get("i18nInit")();
  renderAction(new (class extends ItemActionSheet {})(), [element]);
  assert.equal(element.hasAttribute(actionMarker), false);
  renderAction(sheet, [element]);
  assert.equal(element.hasAttribute(actionMarker), true);
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.equal(element.hasAttribute(actionMarker), false);
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "ru"; });
  assert.equal(element.hasAttribute(actionMarker), true);
  env.events.get("closeItemActionSheet")(sheet);
  assert.equal(element.hasAttribute(actionMarker), false);
  assert.equal(env.links.size, 0);

  const css = readFileSync(new URL("../styles/actor-sheet-ru.css", import.meta.url), "utf8");
  const rule = css.slice(css.indexOf(`.pf1.sheet.item-action[${actionMarker}]`));
  assert.deepEqual([...rule.matchAll(/\[data-key="([^"]+)"\]/g)].map((match) => match[1]),
    ["damage.parts", "damage.critParts", "damage.nonCritParts"]);
  assert.match(rule, /\.damage-part\[data-damage-part\]/);
  assert.match(rule, /output\.lil-resolved-formula[^}]*white-space: normal/);
  assert.match(rule, /\.damage-type-visual[^}]*clamp\(145px, 31%, 240px\)/);
});

test("the expanded spellbook lowers only the calculated property, including after a rerender", async () => {
  const env = environment();
  env.events.get("i18nInit")();
  const makeTag = (data) => {
    const node = { data, nodeType: 3 };
    return { childNodes: [node], firstChild: node, get textContent() { return node.data; } };
  };
  const earlierProperty = makeTag("10 Минут(а)");
  const original = makeTag("10\u00a0Минут(а)");
  const formatted = makeTag("10 минут(а)");
  const action = { duration: { value: "2 * @cl", units: "minute" } };
  const item = { type: "spell", defaultAction: action };
  const sheet = { actor: { items: new Map([["spell", item]]) } };
  const row = {
    dataset: { itemId: "spell" },
    parentElement: { matches: (selector) => selector.includes(".tab.spellbook") },
    querySelector: () => null,
    querySelectorAll: (selector) => {
      assert.match(selector, /\.item-summary > \.item-properties > \.tag:not\(\.duration\)$/);
      return [earlierProperty, original];
    }
  };
  const open = (options) => env.summaryWrapper.call(sheet, async () => {}, row, options);
  await open();
  assert.equal(original.textContent, "10\u00a0минут(а)");
  assert.equal(earlierProperty.textContent, "10 Минут(а)");
  row.querySelectorAll = () => [earlierProperty, formatted];
  await open();
  assert.equal(earlierProperty.textContent, "10 Минут(а)");
  await open({ rollData: { action: { duration: { units: "spec" } } } });
  row.parentElement.matches = () => false;
  row.querySelectorAll = () => [earlierProperty];
  await open();
  assert.equal(earlierProperty.textContent, "10 Минут(а)");
  assert.equal(action.duration.value, "2 * @cl");
});

test("a late Little Helper duration preserves its icon, unrelated text and the English client", async () => {
  const env = environment({ helper: true });
  const element = root();
  const icon = { nodeType: 1 };
  const value = { nodeType: 3, data: "10 Минут(а)" };
  const tag = { childNodes: [icon, value], lastChild: value };
  const text = { lastChild: { nodeType: 3, data: "10 Минут(а), по решению ведущего" } };
  let inserted = [];
  element.querySelectorAll = (selector) => selector.endsWith(".tag-list > .tag.duration.scaling") ? inserted : [];
  env.events.get("i18nInit")();
  render(env, new ActorSheetPFCharacter(), element);
  inserted = [tag, text];
  for (const observer of env.observers) observer([{ target: { closest: () => true } }]);
  assert.equal(value.data, "10 минут(а)");
  assert.equal(text.lastChild.data, "10 Минут(а), по решению ведущего");
  assert.deepEqual(tag.childNodes, [icon, value]);
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.equal(value.data, "10 Минут(а)");
});

test("the main spellbook row displays Mending's casting time apart from its instantaneous duration", () => {
  const env = environment();
  const action = Object.freeze({
    activation: Object.freeze({ type: "minute", cost: 10 }),
    duration: Object.freeze({ units: "inst" })
  });
  const options = Object.freeze({ rollData: {} });
  const original = Object.freeze({ activation: "10 Минут(а)", duration: "Мгновенная" });
  // The PF1 spellbook template reads this field from the result of the item's getLabels call.
  const renderSpellRow = ({ labels }) =>
    `<li class="item flexrow" data-item-id="mending"><h4>Починка (Mending)</h4>
      <div class="item-detail spell-activation"><span>${labels.activation}</span></div></li>`;
  const renderLabels = () => env.actionLabelsWrapper.call(action, (passed) => {
    assert.equal(passed, options);
    return original;
  }, options);
  assert.equal(renderLabels(), original);

  env.events.get("i18nInit")();
  const labels = renderLabels();
  const row = renderSpellRow({ labels });
  assert.match(row, /data-item-id="mending"/);
  assert.match(row, /class="item-detail spell-activation"><span>10 минут\(а\)<\/span>/);
  assert.doesNotMatch(row, /Мгновенная/);
  assert.equal(labels.duration, original.duration);
  assert.equal(original.activation, "10 Минут(а)");
  assert.equal(env.game.i18n.localize("PF1.Activation.minute.Single"), "Минута");
  assert.equal(env.game.i18n.localize("PF1.Activation.minute.Plural"), "Минут(а)");
  env.game.i18n.lang = "en";
  assert.equal(renderLabels(), original);
});

test("only numbered minute, hour and round activation units change case in shared action labels", () => {
  const env = environment();
  env.events.get("i18nInit")();
  for (const [type, cost, original, expected] of [
    ["minute", 1, "1 Минута", "1 минута"],
    ["hour", 1, "1 Час", "1 час"],
    ["hour", 2, "2\u00a0Час(ов)", "2\u00a0час(ов)"],
    ["round", 1, "Раунд", "Раунд"],
    ["round", 2, "2 Раунд(ов)", "2 раунд(ов)"],
    ["standard", 1, "Стандартное действие", "Стандартное действие"],
    ["action", 2, "2 Действия", "2 Действия"],
    ["special", 10, "Особое", "Особое"],
    ["minute", 10, "10 минут(а)", "10 минут(а)"],
    ["minute", 10, "10 Минут(а) или больше", "10 Минут(а) или больше"]
  ]) {
    const labels = Object.freeze({ activation: original, duration: "2 раунд(ов)" });
    const result = env.actionLabelsWrapper.call({ activation: { type, cost } }, () => labels);
    assert.equal(result.activation, expected, type);
    assert.equal(result.duration, labels.duration);
    if (original === expected) assert.equal(result, labels);
  }
});

test("the level-up button can fit its Russian caption in the stock class list", () => {
  const css = readFileSync(new URL("../styles/actor-sheet-ru.css", import.meta.url), "utf8");
  const summaryScope = css.slice(css.indexOf(".pf1.sheet.actor[data-pf1-ru-layout] .tab.summary .classes-body"));
  assert.match(summaryScope, /^.+\s+\.item-list\[data-list="class"\]\[data-type="class"\] > li > \.item-detail\.item-button\s*\{/);
  assert.match(css, /> button\.level-up\s*\{[^}]*max-inline-size: 100%[^}]*height: auto[^}]*white-space: normal/);
});

test("only the max-range formatter localizes the display unit returned by PF1", () => {
  const env = environment();
  env.events.get("i18nInit")();
  const data = Object.freeze({ distance: 5, units: "ft" });
  const wrap = (client, key, values) => env.formatWrapper.call(client, (_key, args) => args, key, values);
  assert.deepEqual(wrap(env.game.i18n, "PF1.MaxRangeNote", data), { distance: 5, units: "фт." });
  assert.equal(wrap(env.game.i18n, "PF1.RangeNote", data), data);
  for (const units of ["mi", "km", "m", "feet", "фт."]) {
    const values = { distance: 5, units };
    assert.equal(wrap(env.game.i18n, "PF1.MaxRangeNote", values), values);
  }
  assert.equal(wrap({}, "PF1.MaxRangeNote", data), data);
  env.game.i18n.lang = "en";
  assert.equal(wrap(env.game.i18n, "PF1.MaxRangeNote", data), data);
});

test("the chat hook localizes only Little Helper's spell levels even when it runs before insertion", async () => {
  const env = environment({ helper: true });
  const makeLabel = (cls, data, extra = []) => {
    const node = { nodeType: 3, data };
    return { firstChild: node, childNodes: [node, ...extra], classList: { contains: (name) => cls === name } };
  };
  const casterLevel = makeLabel("lil-cl", "CL 4");
  const spellLevel = makeLabel("lil-sl", "SL 0");
  const alreadyLocalized = makeLabel("lil-sl", "Круг 3");
  const nestedText = makeLabel("lil-cl", "CL 6", [{ nodeType: 1 }]);
  const unrelatedText = makeLabel("lil-cl", "CL @cl");
  const html = {
    querySelectorAll(selector) {
      assert.equal(selector, ".pf1.chat-card.item-card > .card-header > .lil-header-details > span.lil-detail:is(.lil-cl, .lil-sl)");
      return elements;
    }
  };
  let elements = [];
  env.events.get("i18nInit")();
  const render = env.events.get("renderChatMessageHTML");
  render({}, html);
  elements = [casterLevel, spellLevel, alreadyLocalized, nestedText, unrelatedText];
  await Promise.resolve();
  assert.deepEqual(elements.map((label) => label.firstChild.data), ["УЗ 4", "Круг 0", "Круг 3", "CL 6", "CL @cl"]);

  elements = [makeLabel("lil-sl", "SL 0")];
  render({}, html);
  env.game.i18n.lang = "en";
  await Promise.resolve();
  assert.equal(elements[0].firstChild.data, "SL 0");
  env.game.i18n.lang = "ru";
  env.game.modules.get("koboldworks-pf1-little-helper").active = false;
  render({}, html);
  await Promise.resolve();
  assert.equal(elements[0].firstChild.data, "SL 0");
});

test("numeric item duration tags change case while earlier descriptive properties and special durations remain intact", async () => {
  const env = environment();
  env.events.get("i18nInit")();
  const item = {
    defaultAction: { duration: { units: "round" } },
    actions: new Map([["alternate", { duration: { units: "minute" } }]])
  };
  const properties = Object.freeze(["2 Раунд(ов)", "2 Раунд(ов)", "Усиление +1"]);
  const data = Object.freeze({ showIdentified: true, description: "2 Раунд(ов)", properties });
  const localized = await env.itemChatDataWrapper.call(item, async () => data);
  assert.deepEqual(localized.properties, ["2 Раунд(ов)", "2 раунд(ов)", "Усиление +1"]);
  assert.equal(localized.description, data.description);
  assert.equal(data.properties, properties);

  const alternate = { ...data, properties: ["1.5 Минут(а)"] };
  const result = await env.itemChatDataWrapper.call(item, async () => alternate, { actionId: "alternate" });
  assert.deepEqual(result.properties, ["1.5 минут(а)"]);
  const special = { rollData: { action: { duration: { units: "spec" } } } };
  assert.equal(await env.itemChatDataWrapper.call(item, async () => data, special), data);
  env.game.i18n.lang = "en";
  assert.equal(await env.itemChatDataWrapper.call(item, async () => data), data);
});

test("only the stock Russian item and activation ammo selectors get room to wrap onto a new line", () => {
  const css = readFileSync(new URL("../styles/actor-sheet-ru.css", import.meta.url), "utf8");
  const rule = css.match(/[^{}]*select:is\(\[name="system\.ammo\.type"\][^{}]*\{[\s\S]*?\n\}/)[0];
  assert.match(rule, /\.item\[data-pf1-ru-item-layout\] \.tab\.details/);
  assert.match(rule, /\.item-action\[data-pf1-ru-action-layout\] \.tab\.activation/);
  assert.deepEqual([...rule.matchAll(/\[name="([^"]+)"\]/g)].map(m => m[1]),
    ["system.ammo.type", "system.extraType", "ammo.type"]);
  assert.match(rule, /flex-wrap: wrap/);
  assert.match(rule, /\.form-fields > select\s*\{\s*inline-size: 100%/);
});

test("only stock material fields localize the Custom text node and restore it on language change and close", async () => {
  const env = environment();
  env.events.get("i18nInit")();
  const names = [
    "system.material.base.custom", "system.material.normal.custom",
    "system.armor.material.base.custom", "system.armor.material.normal.custom", "material.normal.custom"
  ];
  for (const name of names) {
    const action = name === "material.normal.custom";
    const { win } = itemWindow({ action });
    const sheet = action ? new ItemActionSheet() : new ItemSheetPF();
    const event = action ? "ItemActionSheet" : "ItemSheet";
    const field = root(false);
    const original = "  Пользовательские\n";
    const caption = { nodeType: 3, textContent: original };
    const input = { name, checked: true, nextSibling: caption, closest: () => field };
    win.querySelectorAll = selector => {
      if (!selector.includes("material.normal.custom")) return [];
      assert.deepEqual([...selector.matchAll(/\[name="([^"]+)"\]/g)].map(match => match[1]), names);
      return [input];
    };
    const render = () => env.events.get("render" + event)(sheet, [win]);
    render();
    render();
    assert.equal(caption.textContent, "Свой материал");
    assert.equal(input.checked, true);
    assert.equal(input.name, name);
    assert.ok(field.hasAttribute("data-pf1-ru-material"));
    await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
    assert.equal(caption.textContent, original);
    assert.equal(field.hasAttribute("data-pf1-ru-material"), false);
    await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "ru"; });
    assert.equal(caption.textContent, "Свой материал");
    env.events.get("close" + event)(sheet);
    assert.equal(caption.textContent, original);
    assert.equal(field.hasAttribute("data-pf1-ru-material"), false);
    caption.textContent = "Подпись другого модуля";
    render();
    assert.equal(caption.textContent, "Подпись другого модуля");
    env.events.get("close" + event)(sheet);
  }
});

test("Russian selector headers can grow without changing other window titles or font size", () => {
  const css = readFileSync(new URL("../styles/actor-sheet-ru.css", import.meta.url), "utf8");
  const scope = '.application.pf1-v2:is(.document-selector, .entry-selector[id^="EntrySelector-system-baseTypes-"]):not(.minimized)';
  const rule = css.slice(css.indexOf(scope)).split("\n}")[0];
  assert.ok(rule.startsWith(scope));
  assert.match(rule, /> \.window-header\s*\{[^{}]*height: auto;/);
  assert.match(rule, /& > \.window-title\s*\{[^{}]*white-space: normal;/);
  assert.doesNotMatch(rule, /font-size:|text-overflow:|word-break:/);
});

test("the feature editor only changes the class list title key and restores it on locale change", async () => {
  const env = environment();
  env.events.get("i18nInit")();
  const sheet = Object.assign(new ItemSheetPF(), {
    item: { type: "feat" }, template: "systems/pf1/templates/items/feat.hbs"
  });
  const original = { for: "system.associations.classes", fields: "PF1.ClassPlural", title: "PF1.LinkTypeClassAssociations" };
  const entry = { dataset: { ...original } };
  const element = { ...root(false), matches: () => true, querySelector(selector) {
    if (selector === '.type-feat .tab.details .entry-selector[data-for="system.associations.classes"]') return entry;
    if (selector === '.tab.advanced[data-tab="advanced"]') return {};
  } };
  env.events.get("renderItemSheet")(sheet, [element]);
  assert.deepEqual(entry.dataset, { ...original, title: "PF1RU.Features.AssociatedClasses" });
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.deepEqual(entry.dataset, original);
  entry.dataset.title = "Other.CustomTitle";
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "ru"; });
  assert.equal(entry.dataset.title, "Other.CustomTitle");
});

test("stock class sheet localizes progression labels without touching config, system or spell IDs", async () => {
  const env = environment();
  const render = env.wrappers.get("pf1.applications.item.ItemSheetPF.prototype.getData");
  const sheet = Object.assign(new ItemSheetPF(), {
    item: { type: "class" }, template: "systems/pf1/templates/items/class.hbs"
  });
  const custom = "Пользовательские";
  const config = {
    classBAB: { low: "Низкий", med: "Средний", high: "Высокий", custom },
    classSavingThrows: { high: "Хорошая", low: "Плохая", custom },
    maneuverability: { custom }
  };
  const context = {
    config,
    labels: { bab: custom, saves: { fort: "Хорошая", ref: "Плохая", will: custom } },
    system: { bab: "custom", tag: "Wizard", savingThrows: {
      fort: { value: "high" }, ref: { value: "low" }, will: { value: "custom", custom: "@level / 2" }
    } },
    casting: { progression: { low: "PF1.Low", med: "PF1.Medium", high: "PF1.High", extra: "Other" } }
  };
  const original = structuredClone(context);
  const get = () => render.call(sheet, async () => context);
  assert.equal(await get(), context);
  env.events.get("i18nInit")();
  const view = await get();
  assert.deepEqual(view.config.classBAB, { ...config.classBAB, custom: "Формула" });
  assert.deepEqual(view.config.classSavingThrows, { ...config.classSavingThrows, custom: "Формула" });
  assert.deepEqual(view.labels, { bab: "Формула", saves: { fort: "Хорошая", ref: "Плохая", will: "Формула" } });
  assert.deepEqual(Object.keys(view.casting.progression), ["low", "med", "high", "extra"]);
  assert.deepEqual(Object.values(view.casting.progression).map(env.game.i18n.localize), ["Низкая", "Средняя", "Высокая", "Other"]);
  assert.equal(view.system, context.system);
  assert.equal(view.config.maneuverability, config.maneuverability);
  assert.deepEqual(context, original);
  sheet.template = "other/class.hbs";
  assert.equal(await get(), context);
  assert.equal(await render.call(new ItemSheetPF(), async () => context), context);
});

test("class browser changes only the four custom progression captions, retaining choices and search state", async () => {
  const env = environment();
  env.events.get("i18nInit")();
  const render = env.wrappers.get("pf1.applications.compendiumBrowser.CompendiumBrowser.prototype.getData");
  const fields = ["system.bab", ...["fort", "ref", "will"].map(id => `system.savingThrows.${id}.value`), "system.tags"];
  const choices = [{ key: "custom", label: "Пользовательские", active: true }, { key: "none", label: "Нет" }];
  const context = { query: "custom", filters: fields.map(field => ({ field, choices })) };
  const original = structuredClone(context);
  const get = typeName => render.call({ constructor: { typeName } }, async () => context);
  const view = await get("PF1.Classes");
  assert.equal(view.query, "custom");
  for (const [i, filter] of view.filters.entries()) {
    assert.equal(filter.field, fields[i]);
    assert.deepEqual(filter.choices, i === 4 ? choices : [{ ...choices[0], label: "Формула" }, choices[1]]);
  }
  assert.deepEqual(context, original);
  assert.equal(await get("PF1.Feats"), context);
  env.game.i18n.lang = "en";
  assert.equal(await get("PF1.Classes"), context);
});

test("only the class browser BAB heading gets space for the active filter count", async () => {
  const env = environment();
  env.events.get("i18nInit")();
  const app = { constructor: { typeName: "PF1.Classes" } };
  const heading = root(false);
  const win = {
    matches: selector => selector === ".pf1.compendium-browser",
    querySelector: selector => selector === '.filter[data-filter-id="abc123"] > h3' ? heading : null
  };
  const data = { filters: [{ field: "system.tags", id: "tags" }, { field: "system.bab", id: "abc123" }] };
  const render = env.events.get("renderCompendiumBrowser");
  render({ constructor: { typeName: "PF1.Items" } }, [win], data);
  assert.equal(heading.hasAttribute("data-pf1-ru-bab-filter"), false);
  render(app, [win], data);
  assert.equal(heading.hasAttribute("data-pf1-ru-bab-filter"), true);
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.equal(heading.hasAttribute("data-pf1-ru-bab-filter"), false);
  env.events.get("closeCompendiumBrowser")(app);
  assert.equal(env.links.size, 0);
});

test("only the stock feat browser title uses the broader Features label", () => {
  const { game, events, wrappers } = environment();
  const labels = Object.freeze({ "PF1.Feats": "Черты", "PF1.Features": "Особенности" });
  game.i18n.localize = key => labels[key] ?? key;
  game.i18n.format = (key, data) => {
    assert.equal(key, "PF1.CompendiumBrowserTitle");
    return `Поиск — ${data.type}`;
  };
  const getter = wrappers.get("pf1.applications.compendiumBrowser.CompendiumBrowser.prototype.title");
  const browser = new FeatBrowser();
  const title = (app, original = "Поиск — Черты") => getter.call(app, () => original);
  assert.equal(title(browser), "Поиск — Черты");
  events.get("i18nInit")();
  assert.equal(title(browser), "Поиск — Особенности");
  assert.equal(FeatBrowser.typeName, "PF1.Feats");
  assert.equal(game.i18n.localize("PF1.Feats"), "Черты");
  assert.equal(title(browser, "Особое окно"), "Особое окно");
  class OtherBrowser extends FeatBrowser {}
  assert.equal(title(new OtherBrowser()), "Поиск — Черты");
  assert.equal(title({ constructor: { typeName: "PF1.Classes" } }, "Поиск — Классы"), "Поиск — Классы");
  game.i18n.lang = "en";
  assert.equal(title(browser, "Compendium Browser: Feats"), "Compendium Browser: Feats");
});

test("Russian feature layout wraps intact subtype and ability selects only in the stock details pair", async () => {
  const css = readFileSync(new URL("../styles/actor-sheet-ru.css", import.meta.url), "utf8");
  const selector = '.pf1.sheet.item.type-feat[data-pf1-ru-item-layout] .tab.details[data-tab="details"]';
  const start = css.indexOf(selector);
  assert.ok(start >= 0);
  const rule = css.slice(start, css.indexOf("\n}", start) + 2);
  assert.ok(rule.includes('.form-group.select:has(> .form-fields > select[name="system.subType"] + select[name="system.abilityType"])'));
  assert.match(rule, /& > \.form-fields \{[^}]*flex-wrap: wrap/);
  assert.match(rule, /& > \.form-fields > select \{[^}]*flex: 1 1 max\(196px, 15em\)/);
  assert.doesNotMatch(rule, /font-size|text-overflow|overflow: hidden/);

  const env = environment();
  env.events.get("i18nInit")();
  const sheet = Object.assign(new ItemSheetPF(), {
    item: { type: "feat" }, template: "systems/pf1/templates/items/feat.hbs"
  });
  const element = { ...root(false), matches: () => true,
    querySelector: selector => selector === '.tab.advanced[data-tab="advanced"]' ? {} : null };
  env.events.get("renderItemSheet")(sheet, [element]);
  assert.equal(element.hasAttribute("data-pf1-ru-item-layout"), true);
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.equal(element.hasAttribute("data-pf1-ru-item-layout"), false);
});

test("manual HP caption follows only the stock PF1 level-up form and restores on close or language change", async () => {
  for (const options of [{ lang: "en" }, { active: false }, { system: "other" }, {}]) {
    const env = environment(options);
    if (options.system === "other" || options.active === false) {
      assert.equal(env.events.has("renderLevelUpForm"), false);
      continue;
    }
    env.events.get("i18nInit")();
    const label = { textContent: "Стоимость", matches: selector => selector === "label" };
    const manual = Object.freeze({ name: "health.manual", value: "7", previousElementSibling: label });
    const form = root(false);
    form.matches = selector => selector === ".app.pf1.level-up";
    form.querySelector = selector => selector === '.segment.health input[name="health.manual"]' ? manual : undefined;
    const app = { template: "custom.hbs", element: [form] };
    const show = () => env.events.get("renderLevelUpForm")(app, [form]);
    show();
    assert.equal(label.textContent, "Стоимость");
    app.template = "systems/pf1/templates/apps/level-up.hbs";
    label.childElementCount = 1;
    show();
    assert.equal(label.textContent, "Стоимость");
    label.childElementCount = 0;
    show();
    if (Object.keys(options).length) {
      assert.equal(label.textContent, "Стоимость");
      continue;
    }
    assert.equal(label.textContent, "Значение");
    await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
    assert.equal(label.textContent, "Стоимость");
    env.game.i18n.lang = "ru";
    show();
    show();
    assert.equal(label.textContent, "Значение");
    env.events.get("closeLevelUpForm")(app);
    assert.equal(label.textContent, "Стоимость");
    assert.equal(manual.value, "7");
    assert.equal(env.links.size, 0);
  }
});

test("only level-up ability tooltips reuse the base-value format and preserve PF1's numeric text", async () => {
  const env = environment();
  const i18n = env.game.i18n;
  const localize = i18n.localize;
  i18n.localize = key => key === "PF1.Base" ? "Базовый" : localize(key);
  i18n.format = (key, { value }) => {
    assert.equal(key, "PF1.StackDetails.Base");
    return "Базовое значение: " + value;
  };
  const form = root(false);
  form.matches = selector => selector === ".app.pf1.level-up";
  const values = ["Базовый: 12", "Базовый: −2,50", "Чужая подсказка"];
  const cells = values.map(tooltip => ({ dataset: { tooltip }, textContent: "14" }));
  form.querySelector = () => undefined;
  form.querySelectorAll = selector => selector === ".ability-scores > .ability-score > .value[data-tooltip]" ? cells : [];
  const app = { template: "custom.hbs" };
  const show = () => env.events.get("renderLevelUpForm")(app, [form]);
  const hints = () => cells.map(cell => cell.dataset.tooltip);
  env.events.get("i18nInit")();
  show();
  assert.deepEqual(hints(), values);
  app.template = "systems/pf1/templates/apps/level-up.hbs";
  show();
  show();
  assert.deepEqual(hints(), ["Базовое значение: 12", "Базовое значение: −2,50", values[2]]);
  assert.ok(cells.every(cell => cell.textContent === "14"));
  cells[0].dataset.tooltip = "Базовый: 13";
  show();
  assert.equal(hints()[0], "Базовое значение: 13");
  await env.languageWrapper.call(i18n, async () => { i18n.lang = "en"; });
  assert.deepEqual(hints(), ["Базовый: 13", values[1], values[2]]);
  await env.languageWrapper.call(i18n, async () => { i18n.lang = "ru"; });
  cells[1].dataset.tooltip = "Подсказка другого модуля";
  env.events.get("closeLevelUpForm")(app);
  assert.deepEqual(hints(), ["Базовый: 13", "Подсказка другого модуля", values[2]]);
});

test("action names and PF1 confirmations can wrap without resizing fields or other dialogs", () => {
  const css = readFileSync(new URL("../styles/actor-sheet-ru.css", import.meta.url), "utf8");
  const scope = ".pf1.sheet.item[data-pf1-ru-item-layout] .action-parts .action-part > .item-name > h4";
  const rule = css.slice(css.indexOf(scope)).split("\n}")[0];
  assert.ok(rule.startsWith(scope));
  assert.match(rule, /white-space: normal/);
  const dialogs = css.slice(css.indexOf("dialog.application.pf1-v2:is(.delete-item, .delete-action)")).split("\n}")[0];
  assert.match(dialogs, /html-editor:has\(\[name="system\.description\.instructions"\]\)/);
  assert.match(dialogs, /item-action\[data-pf1-ru-action-layout\]/);
  assert.match(dialogs, /& > \.window-title\s*\{[^{}]*white-space: normal/);
  assert.doesNotMatch(rule + dialogs, /font-size:|text-overflow:|word-break:/);
});

test("Add Change tooltip is scoped to the stock Russian changes button and reversible", async () => {
  const env = environment();
  env.events.get("i18nInit")();
  const sheet = new ItemSheetPF();
  const button = { dataset: { tooltip: "PF1.Add", action: "add", target: "change" } };
  const element = { ...root(false), matches: () => true, querySelector(selector) {
    if (selector === '.tab.changes .changes-list .change-control.add-change[data-target="change"][data-action="add"]') return button;
    if (selector === '.tab.advanced[data-tab="advanced"]') return {};
  } };
  const render = app => env.events.get("renderItemSheet")(app, [element]);
  render(Object.assign(new ItemSheetPF(), { template: "other/buff.hbs" }));
  assert.equal(button.dataset.tooltip, "PF1.Add");
  render(sheet);
  assert.deepEqual(button.dataset, { tooltip: "PF1.Application.ChangeEditor.AddChange", action: "add", target: "change" });
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.equal(button.dataset.tooltip, "PF1.Add");
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "ru"; });
  assert.equal(button.dataset.tooltip, "PF1.Application.ChangeEditor.AddChange");
  button.dataset.tooltip = "Other.Hint";
  render(sheet);
  env.events.get("closeItemSheet")(sheet);
  assert.equal(button.dataset.tooltip, "Other.Hint");
});

test("Russian source examples wrap only in the stock editor and do not change submitted values", async () => {
  const env = environment();
  env.events.get("i18nInit")();
  const sheet = { template: "systems/pf1/templates/apps/content-source-editor.hbs" };
  const group = { dataset: {} };
  const input = {
    name: "system.sources.0.pages", value: "124,270", placeholder: "Номер страницы, диапазон или список",
    closest: () => group
  };
  const element = { ...root(false), matches: selector => selector === ".pf1.sheet.content-source-editor",
    querySelectorAll: selector => selector.includes('[name$=".pages"]') ? [input] : [] };
  const render = env.events.get("renderContentSourceEditor");
  render({ template: "other/content-source-editor.hbs" }, [element]);
  assert.deepEqual(group.dataset, {});
  render(sheet, [element]);
  assert.equal(group.dataset.pf1RuSourceHint, input.placeholder);
  assert.ok(element.hasAttribute("data-pf1-ru-source-editor"));
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.deepEqual(group.dataset, {});
  assert.equal(element.hasAttribute("data-pf1-ru-source-editor"), false);
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "ru"; });
  env.events.get("closeContentSourceEditor")(sheet);
  assert.deepEqual(group.dataset, {});
  assert.equal(input.name, "system.sources.0.pages");
  assert.equal(input.value, "124,270");
});

test("only the confirmation matching both localized strings of an open source gets a wrapping title", () => {
  const env = environment();
  env.events.get("i18nInit")();
  const texts = JSON.parse(readFileSync(new URL("../lang/system/pf1.json", import.meta.url))).PF1.ContentSource;
  env.game.i18n.format = (key, { entry }) => texts[key.split(".").at(-1)].replace("{entry}", entry);
  const editor = { template: "systems/pf1/templates/apps/content-source-editor.hbs" };
  const element = { ...root(false), matches: () => true,
    querySelectorAll: selector => selector.startsWith("nav") ? [{ textContent: " Core Rulebook " }] : [] };
  const dialog = { title: "Удаление источника: Core Rulebook", options: { content: "Удалить источник «Core Rulebook»?" } };
  const target = root(false);
  const marker = "data-pf1-ru-source-delete";
  const render = env.events.get("renderDialogV2");
  render(dialog, target);
  assert.equal(target.hasAttribute(marker), false);
  env.events.get("renderContentSourceEditor")(editor, [element]);
  render({ ...dialog, title: "Other" }, target);
  render({ ...dialog, options: { content: "Other" } }, target);
  assert.equal(target.hasAttribute(marker), false);
  render(dialog, target);
  assert.ok(target.hasAttribute(marker));
  env.events.get("closeDialogV2")(dialog);
  assert.equal(target.hasAttribute(marker), false);
});

test("only the stock Russian XP distributor gets the layout, even without an actor sheet", async () => {
  const env = environment({ lang: "en" });
  const app = new ExperienceDistributor();
  const element = { ...root(false), matches: (selector) => selector === ".pf1-v2.experience-distributor" };
  const attr = "data-pf1-ru-xp-layout";
  const show = env.events.get("renderExperienceDistributor");
  const setLanguage = (lang) => env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = lang; });
  env.events.get("i18nInit")();
  show(app, element);
  assert.equal(element.hasAttribute(attr), false);
  await setLanguage("ru");
  assert.equal(element.hasAttribute(attr), true);
  assert.equal(env.links.size, 1);
  await setLanguage("en");
  assert.equal(element.hasAttribute(attr), false);
  assert.equal(env.links.size, 0);
  await setLanguage("ru");
  env.events.get("closeExperienceDistributor")(app);
  assert.equal(element.hasAttribute(attr), false);
  show({}, element);
  assert.equal(env.links.size, 0);
  app.element = element;
  show(app, root(false));
  assert.equal(element.hasAttribute(attr), true);
  env.events.get("closeExperienceDistributor")(app);
  assert.equal(env.links.size, 0);
});

test("full Russian sheets share spare primary tab width and retain visible currency and settings controls", () => {
  const css = readFileSync(new URL("../styles/actor-sheet-ru.css", import.meta.url), "utf8");
  const block = (selector) => {
    const prefix = `.pf1.sheet.actor[data-pf1-ru-layout] ${selector} {`;
    const start = css.indexOf(prefix);
    assert.notEqual(start, -1, selector);
    return css.slice(start, css.indexOf("\n}", start));
  };
  const tabs = block('nav.sheet-navigation.tabs[data-group="primary"]');
  assert.match(tabs, /> \.item\[data-tab\] \{\s+flex-basis: auto;/);
  assert.doesNotMatch(tabs, /font-size|height:|nth-child|nowrap/);
  const currency = block(".tab.inventory > header > .currencies > .currency > h3");
  assert.match(currency, /var\(--font-size-12,/);
  assert.match(currency, /align-items: center/);
  assert.match(currency, /flex-wrap: wrap/);
  assert.ok(css.includes("form.application.pf1-v2.pointbuy-calculator:not(.minimized) > .window-header,"));
  const settings = block(".tab.settings");
  assert.match(settings, /\.spellbook-usage label\.checkbox \{\s+height: auto;/);
  assert.match(settings, /\.ability-scores > \.links > div > label \{\s+height: auto;/);
  assert.doesNotMatch(tabs + currency + settings, /display: none|overflow: hidden|text-overflow: ellipsis/);
});

test("the GM name and action threshold get separate hints without replacing player data or existing tips", async () => {
  const env = environment();
  const item = itemWindow().win;
  const action = itemWindow({ action: true }).win;
  const name = { dataset: { tooltip: "PF1.UnidentifiedName" }, value: "Лук +1", placeholder: "Название неопознанного предмета" };
  const caption = { nodeType: 3, textContent: " Пользовательские" };
  const aura = { nextSibling: caption, checked: true };
  const group = { dataset: {}, matches: selector => selector.includes("[data-tooltip]") && "tooltip" in group.dataset };
  const threshold = { value: "19", closest: selector => selector === ".form-group" ? group : null };
  const original = item.querySelector;
  item.querySelector = selector => ({
    '.item-name input.unidentified[name="system.unidentified.name"]': name,
    '.form-fields > label.checkbox > input[name="system.aura.custom"]': aura
  }[selector] ?? original(selector));
  action.querySelector = selector => selector ===
    '.tab.action[data-tab="action"] .form-fields > input[name="ability.critRange"]' ? threshold : null;
  env.events.get("i18nInit")();
  const sheet = new ItemSheetPF();
  const editor = new ItemActionSheet();
  env.events.get("renderItemSheet")(sheet, [item]);
  env.events.get("renderItemActionSheet")(editor, [action]);
  assert.equal(name.dataset.tooltip, "PF1RU.Item.UnidentifiedNameHint");
  assert.equal(name.placeholder, "Название неопознанного предмета");
  assert.equal(name.value, "Лук +1");
  assert.equal(caption.textContent, "Указать вручную");
  assert.equal(aura.checked, true);
  assert.equal(group.dataset.tooltip, "PF1RU.Action.CriticalThreatRangeHint");
  assert.equal(threshold.value, "19");
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "en"; });
  assert.equal(name.dataset.tooltip, "PF1.UnidentifiedName");
  assert.equal(caption.textContent, " Пользовательские");
  assert.deepEqual(group.dataset, {});
  name.dataset.tooltip = "Other.Name";
  group.dataset.tooltip = "Other.Range";
  await env.languageWrapper.call(env.game.i18n, async () => { env.game.i18n.lang = "ru"; });
  assert.equal(name.dataset.tooltip, "Other.Name");
  assert.equal(group.dataset.tooltip, "Other.Range");
});

test("Little Helper item captions survive late insertion and refresh without replacing controls", async () => {
  const labels = JSON.parse(readFileSync(new URL("../lang/modules/little-helper.json", import.meta.url))).PF1RU.LittleHelper;
  const fields = [
    ["hideAttacks", "HideAttacks", "checkbox"], ["autoPowerAttack", "AutoPowerAttack", "checkbox"],
    ["keen", "Keen", "checkbox"], ["skipDialog", "UseDialog", "select-one", "-1"],
    ["rollmodeOverride", "RollMode", "select-one", "blindroll"], ["rollOverride", "RollFormula", "text", "2d20kl"]
  ];
  for (const [helper, lang] of [[true, "ru"], [false, "ru"], [true, "en"]]) {
    const env = environment({ helper, lang });
    const base = env.game.i18n.localize;
    env.game.i18n.localize = key => labels[key.split(".").at(-1)] ?? base(key);
    const { win } = itemWindow();
    const sheet = new ItemSheetPF();
    const original = win.querySelector;
    win.querySelector = selector => selector === '.tab.advanced[data-tab="advanced"]' ? {} : original(selector);
    const hints = [];
    win.querySelectorAll = selector => selector.endsWith(".lil-advanced-options > .flexrow > p.hint") ? hints : [];
    env.events.get("i18nInit")();
    const renderItem = () => env.events.get("renderItemSheet")(sheet, [win]);
    renderItem();
    const rows = fields.map(([name, key, type, value]) => {
      const label = { nodeType: type === "checkbox" ? 3 : 1, textContent: key };
      const control = Object.freeze({ name: "flags.lilhelper.item." + name, type, value, checked: true, nextSibling: label });
      const parentElement = { querySelector: selector => selector === ":scope > label" ? label : control };
      const hint = { parentElement, textContent: "Original " + name, childElementCount: 0 };
      hints.push(hint);
      return { label, control, hint, key };
    });
    await Promise.resolve();
    const enabled = helper && lang === "ru";
    for (let pass = 0; pass < 2; pass++) {
      for (const [i, { label, control, hint, key }] of rows.entries()) {
        assert.equal(label.textContent, enabled && key !== "RollMode" ? labels[key] : key);
        assert.equal(hint.textContent, enabled ? labels[key + "Hint"] : "Original " + fields[i][0]);
        assert.equal(control.value, fields[i][3]);
      }
      renderItem();
      await Promise.resolve();
    }
    env.events.get("closeItemSheet")(sheet);
    for (const { label, hint, key } of rows) {
      assert.equal(label.textContent, key);
      assert.match(hint.textContent, /^Original /);
    }
  }
});

test("only a stock multi-increment shot gets the maximum range heading, once and in the original units", () => {
  const env = environment();
  const { PF1 } = JSON.parse(readFileSync(new URL("../lang/system/pf1.json", import.meta.url)));
  const i18n = env.game.i18n;
  i18n.localize = key => PF1.Distance[key.split(".").at(-1)];
  i18n.format = (key, data) => PF1[key.slice(4)].replace(/\{(\w+)\}/g, (_, field) => data[field]);
  env.events.get("i18nInit")();
  const display = env.events.get("pf1PreDisplayActionUse");
  function shot({ type = "attack", actionType = "rwak", units = "ft", step = 60, count = 10,
    symbol = "фт.", label, template = "systems/pf1/templates/chat/attack-roll.hbs" } = {}) {
    const range = step * count;
    const action = Object.freeze({ actionType, range: Object.freeze({ units, value: String(step), maxIncrements: count }) });
    const properties = Object.freeze(["Макс. дистанция: " + range + " " + symbol]);
    const templateData = { range, properties, rangeLabel: label ?? "Дистанция: " + range + " " + symbol };
    const use = { item: { type }, shared: { action, templateData, chatTemplate: template } };
    assert.equal(display(use), undefined);
    display(use);
    assert.equal(templateData.properties, properties);
    assert.equal(templateData.range, range);
    assert.equal(action.range.value, String(step));
    return templateData.rangeLabel;
  }
  assert.equal(shot(), "Макс. дистанция: 600 фт.");
  assert.equal(shot({ type: "weapon", step: 80, count: 5 }), "Макс. дистанция: 400 фт.");
  assert.equal(shot({ step: 18, symbol: "м" }), "Макс. дистанция: 180 м");
  assert.equal(shot({ count: 1 }), "Дистанция: 60 фт.");
  for (const options of [{ type: "spell" }, { actionType: "twak" }, { actionType: "mwak" },
    { units: "reach" }, { units: "close" }, { template: "other.hbs" }]) {
    assert.equal(shot(options), "Дистанция: 600 фт.");
  }
  assert.equal(shot({ label: "Other" }), "Other");
  i18n.lang = "en";
  assert.equal(shot(), "Дистанция: 600 фт.");
});

test("Russian item widths target the unidentified price, aura and helper selects and only attack conditionals", () => {
  const css = readFileSync(new URL("../styles/actor-sheet-ru.css", import.meta.url), "utf8");
  const item = ".pf1.sheet.item[data-pf1-ru-item-layout]";
  const action = ".pf1.sheet.item-action[data-pf1-ru-action-layout]";
  const rules = css.slice(css.indexOf("/* Keep the GM's fractional price"), css.indexOf("/* Keep the full ammunition name"));
  assert.deepEqual(rules.split("\n").filter(line => line.startsWith(".")).map(line => line.split(" ")[0]),
    [item, item, item, action]);
  assert.match(rules, /label\.number:has\(> input\[name="system\.unidentified\.price"\]\) \{\s+flex-wrap: wrap;/);
  assert.match(rules, /\[name="system\.aura\.school"\] \{\s+flex: 1 0 11em;/);
  assert.match(rules, /select:is\(\.lil-skip-dialog-override, \.lil-rollmode-override\)/);
  assert.match(rules, /\.conditional-modifier:has\(> select\.conditional-type\):has\(> select\.conditional-critical\) \{\s+flex-wrap: wrap;/);
  assert.doesNotMatch(rules, /font-size:|overflow: hidden|!important/);
});
