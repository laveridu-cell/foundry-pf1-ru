import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { installActorSheetLayout } from "../scripts/actor-sheet-layout.mjs";

const moduleId = "foundry-pf1-ru";
const marker = "data-pf1-ru-layout";
const characterTemplate = "systems/pf1/templates/actors/character-sheet.hbs";
const npcTemplate = "systems/pf1/templates/actors/npc-sheet.hbs";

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

class ItemActionSheet {
  template = "systems/pf1/templates/apps/item-action.hbs";
}

function environment({ lang = "ru", system = "pf1", active = true } = {}) {
  const events = new Map();
  const links = new Set();
  const module = { active };
  const translations = { PF1: { Duration: "Длительность" } };
  const i18n = {
    lang,
    translations,
    localize: (key) => ({
      "PF1RU.LimitedUses.Unlimited": "Неограниченно",
      "PF1RU.ChangeTargets.SkillGroup": "Группа навыков",
      "PF1.Unlimited": "Unlimited",
      "PF1.Infinite": "Infinite",
      "PF1.Prepared": "Подготовлено",
      "PF1.Level": "Уровень",
      "PF1RU.Spell.Level": "Круг",
      "PF1.Materials.Types.silver": "Серебро",
      "PF1.Materials.Types.alchemicalSilver": "Алхимическое серебро"
    }[key] ?? key)
  };
  const game = { system: { id: system }, i18n, modules: new Map([[moduleId, module]]) };
  const hooks = { on: (name, fn) => events.set(name, fn), once: (name, fn) => events.set(name, fn) };
  const document = {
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
    game, hooks, utils, wrapper, getActorSheets, getItemSheets, getActionSheet: () => ItemActionSheet, document
  });
  return {
    events, links, module, game, routes,
    languageWrapper: wrappers.get("foundry.helpers.Localization.prototype.setLanguage"),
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
  assert.match(css, /@container pf1-ru-list \(width < 700px\) \{[\s\S]*--pf1-ru-spell-uses: 80px;/);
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
  const element = { matches: (selector) => selector === ".pf1.sheet.item",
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
  const element = { matches: (selector) => selector === ".pf1.sheet.item",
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
