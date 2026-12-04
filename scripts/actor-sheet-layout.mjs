import { MODULE_ID } from "./localization.mjs";

const MARKER = "data-pf1-ru-layout";
const WINDOW_SELECTOR = ".pf1.sheet.actor";
const CSS_PATH = `modules/${MODULE_ID}/styles/actor-sheet-ru.css`;
const TEMPLATES = {
  ActorSheetPFCharacter: "systems/pf1/templates/actors/character-sheet.hbs",
  ActorSheetPFNPC: "systems/pf1/templates/actors/npc-sheet.hbs"
};

export function installActorSheetLayout({ game, hooks, utils, wrapper, getActorSheets, document }) {
  const isActive = () => game.system.id === "pf1" && game.modules.get(MODULE_ID)?.active;
  if (!isActive()) return;

  const roots = new Map();
  let localeReady = false;
  let stylesheet;

  function refresh() {
    const enabled = localeReady && isActive() && game.i18n.lang === "ru";
    if (enabled && roots.size) {
      if (!stylesheet) {
        stylesheet = document.createElement("link");
        stylesheet.rel = "stylesheet";
        stylesheet.href = `/${utils.getRoute(CSS_PATH).replace(/^\/+/, "")}`;
        document.head.append(stylesheet);
      }
    } else {
      stylesheet?.remove();
      stylesheet = undefined;
    }

    for (const root of roots.values()) root.toggleAttribute(MARKER, enabled);
  }

  hooks.on("renderActorSheet", (sheet, html) => {
    const previousRoot = roots.get(sheet);
    const pending = html?.[0];
    const root = pending?.matches?.(WINDOW_SELECTOR) ? pending : sheet.element?.[0];
    const classes = getActorSheets();
    const fullSheet = Object.entries(TEMPLATES).some(([name, template]) =>
      sheet.constructor === classes?.[name] && sheet.template === template
    );

    if (previousRoot && (previousRoot !== root || !fullSheet)) previousRoot.removeAttribute(MARKER);
    if (fullSheet && root?.matches?.(WINDOW_SELECTOR)) roots.set(sheet, root);
    else roots.delete(sheet);

    refresh();
  });

  hooks.on("closeActorSheet", (sheet) => {
    roots.get(sheet)?.removeAttribute(MARKER);
    roots.delete(sheet);
    refresh();
  });

  hooks.once("i18nInit", () => {
    localeReady = true;
    refresh();
  });

  // i18nInit fires only at startup. Observe later session-language changes on the
  // class, leaving the existing wrapper on the game.i18n instance in place.
  wrapper.register(MODULE_ID, "foundry.helpers.Localization.prototype.setLanguage", async function (wrapped, ...args) {
    const result = await wrapped(...args);
    if (this === game.i18n) refresh();
    return result;
  }, "WRAPPER");
}
