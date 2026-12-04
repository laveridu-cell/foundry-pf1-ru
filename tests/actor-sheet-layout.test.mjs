import assert from "node:assert/strict";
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

function environment({ lang = "ru", system = "pf1", active = true } = {}) {
  const events = new Map();
  const links = new Set();
  const module = { active };
  const translations = { PF1: { Duration: "Длительность" } };
  const game = { system: { id: system }, i18n: { lang, translations }, modules: new Map([[moduleId, module]]) };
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
  let languageWrapper;
  const wrapper = {
    register(id, path, fn, type) {
      assert.equal(id, moduleId);
      assert.equal(path, "foundry.helpers.Localization.prototype.setLanguage");
      assert.equal(type, "WRAPPER");
      languageWrapper = fn;
    }
  };
  const getActorSheets = () => ({ ActorSheetPFCharacter, ActorSheetPFNPC });
  installActorSheetLayout({ game, hooks, utils, wrapper, getActorSheets, document });
  return { events, links, module, game, routes, languageWrapper };
}

function root(isActorRoot = true) {
  const attributes = new Set();
  return {
    matches: (selector) => isActorRoot && selector === ".pf1.sheet.actor",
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
