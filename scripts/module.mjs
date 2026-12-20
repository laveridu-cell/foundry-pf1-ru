import { installActorSheetLayout } from "./actor-sheet-layout.mjs";
import { installLocalization, registerCompendiums } from "./localization.mjs";

Hooks.once("init", () => {
  if (game.system.id !== "pf1") return;
  installLocalization({ game, utils: foundry.utils, wrapper: globalThis.libWrapper });
  installActorSheetLayout({
    game, hooks: Hooks, utils: foundry.utils, wrapper: globalThis.libWrapper,
    getActorSheets: () => globalThis.pf1?.applications?.actor,
    getItemSheets: () => globalThis.pf1?.applications?.item,
    getFeatBrowser: () => globalThis.pf1?.applications?.compendiumBrowser?.FeatBrowser,
    getActionSheet: () => globalThis.pf1?.applications?.component?.ItemActionSheet,
    getExperienceDistributor: () => globalThis.pf1?.applications?.ExperienceDistributor,
    getSensesSelector: () => globalThis.pf1?.applications?.SensesSelector,
    document: globalThis.document
  });
});

// Babele emits this during its init hook, before it reads packs on ready.
Hooks.once("babele.init", (babele) => registerCompendiums(game, babele));
