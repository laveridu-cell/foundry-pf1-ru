import { MODULE_ID } from "./localization.mjs";

const ACTOR_MARKER = "data-pf1-ru-layout";
const ITEM_MARKER = "data-pf1-ru-item-layout";
const ACTION_MARKER = "data-pf1-ru-action-layout";
const LEVEL_UP_MARKER = "data-pf1-ru-level-up-layout";
const LEVEL_UP_TEMPLATE = "systems/pf1/templates/apps/level-up.hbs";
const SOURCE_MARKER = "data-pf1-ru-source-editor";
const SOURCE_TEMPLATE = "systems/pf1/templates/apps/content-source-editor.hbs";
const SOURCE_DELETE_MARKER = "data-pf1-ru-source-delete";
const XP_MARKER = "data-pf1-ru-xp-layout";
const XP_WINDOW = ".pf1-v2.experience-distributor";
const XP_TEMPLATE = "systems/pf1/templates/apps/experience-distributor.hbs";
const SENSES_MARKER = "data-pf1-ru-senses-layout";
const ACTOR_WINDOW = ".pf1.sheet.actor";
const ITEM_WINDOW = ".pf1.sheet.item";
const ACTION_WINDOW = ".pf1.sheet.item-action";
const ACTION_TEMPLATE = "systems/pf1/templates/apps/item-action.hbs";
const SENSES_WINDOW = ".pf1-v2.senses-selector";
const SENSES_TEMPLATE = "systems/pf1/templates/apps/senses-selector.hbs";
const LITTLE_HELPER_ID = "koboldworks-pf1-little-helper";
const UNLIMITED_USES = "PF1RU.LimitedUses.Unlimited";
const SPELL_LEVEL = "PF1RU.Spell.Level";
const SPELL_PROGRESSION = {
  high: "PF1RU.Spell.Progression.High",
  med: "PF1RU.Spell.Progression.Medium",
  low: "PF1RU.Spell.Progression.Low"
};
const CLASS_FILTER_FIELDS = new Set([
  "system.bab", "system.savingThrows.fort.value", "system.savingThrows.ref.value", "system.savingThrows.will.value"
]);
const CLASS_LIST = '.type-feat .tab.details .entry-selector[data-for="system.associations.classes"]';
const DURATION_FORMATS = new Set(["PF1.Time.Format", "PF1.EnrichedText.Condition.Duration"]);
const NUMERIC_PERIODS = new Set(["turn", "round", "second", "minute", "hour", "day", "month", "year"]);
const TIMED_ACTIVATIONS = new Set(["round", "minute", "hour"]);
const CSS_PATH = `modules/${MODULE_ID}/styles/actor-sheet-ru.css`;
const SPELL_LIST = '.tab.spellbook > .spellbooks-body > .spellbook-group > .item-groups-list > .item-list[data-type="spell"]';
const SPELL_NAMES = `${SPELL_LIST} > li.item[data-item-id] > .item-name > h4`;
const SPELL_SUMMARY = `${SPELL_LIST} > li.item[data-item-id] > .item-summary`;
const CANTRIP_COUNTERS = `${SPELL_LIST} > li.spellbook-header[data-level="0"] > .spell-uses`
  + ' :is(.spell-input-readonly, span.spell-slots, span.spell-max)';
const SPELL_AVAILABILITY = new Set([
  "system.learnedAt.class", "system.learnedAt.domain", "system.learnedAt.subDomain", "system.learnedAt.bloodline"
]);
const TOOLTIP_SELECTOR = "[title], [data-tooltip], [data-tooltip-extended]";
const HELPER_TIP = ".lil-tooltip";
const HELPER_KNOWN = "label.lil-spells-known";
const HELPER_FEAT_COUNT = "label.lil-feats-possessed";
const HELPER_DURATION = ".tag.duration.scaling";
const HELPER_CHAT_LEVEL = ".pf1.chat-card.item-card > .card-header > .lil-header-details > span.lil-detail";
const FEATURE_LIST = ".tab.features > .feats-body > .item-groups-list > .item-list";
const SPELL_CLASS_LABEL = '.tab.details[data-tab="details"] .data-selector >'
  + ' .entry-selector[data-for="system.learnedAt.class"] + label';
const MATERIAL_CUSTOM = '.form-group > .form-fields > label.checkbox > input[type="checkbox"]:is('
  + '[name="system.material.base.custom"], [name="system.material.normal.custom"],'
  + '[name="system.armor.material.base.custom"], [name="system.armor.material.normal.custom"],'
  + '[name="material.normal.custom"])';
const ITEM_ADVANCED = '.tab.advanced[data-tab="advanced"]';
const DICTIONARY_VALUE = "PF1RU.DictionaryFlags.Value";
const DICTIONARY_VALUE_HEADING = `${ITEM_ADVANCED} .dictionary-flags + table > thead > tr > th:nth-child(2)`;
const HELPER_ITEM_OPTIONS_HINT = `${ITEM_ADVANCED} > .lil-advanced-options > .flexrow > p.hint`;
const HELPER_NO_ITEM_OPTIONS = "No options available for item of this type.";
// item-config.hbs uses literal text except for the roll-mode label and select options.
const HELPER_ITEM_FIELDS = new Map([
  ["flags.lilhelper.item.hideAttacks", "HideAttacks"],
  ["flags.lilhelper.item.autoPowerAttack", "AutoPowerAttack"],
  ["flags.lilhelper.item.keen", "Keen"],
  ["flags.lilhelper.item.skipDialog", "UseDialog"],
  ["flags.lilhelper.item.rollmodeOverride", "RollMode"],
  ["flags.lilhelper.item.rollOverride", "RollFormula"]
]);
const TEMPLATES = {
  ActorSheetPFCharacter: "systems/pf1/templates/actors/character-sheet.hbs",
  ActorSheetPFNPC: "systems/pf1/templates/actors/npc-sheet.hbs"
};

function sheetRoot(sheet, html, selector) {
  const pending = html?.[0];
  if (pending?.matches?.(selector)) return pending;
  const root = sheet.element?.[0];
  if (root?.matches?.(selector)) return root;
}

function isFullActorSheet(sheet, classes) {
  return Object.entries(TEMPLATES).some(([name, template]) =>
    sheet.constructor === classes?.[name] && sheet.template === template
  );
}

function lowerTimeUnit(unit) {
  return unit.replace(/^\p{Lu}/u, (initial) => initial.toLowerCase());
}

function numericTime(text) {
  if (typeof text !== "string") return;
  return /^(\s*[+-]?\d+(?:[.,]\d+)?(?:e[+-]?\d+)?\s+)(\p{L}\S*)(\s*)$/iu.exec(text);
}

function numericTimeLabel(text, unit) {
  const parsed = numericTime(text);
  const lower = lowerTimeUnit(unit);
  if (parsed && [unit, lower].includes(parsed[2])) return parsed[1] + lower + parsed[3];
}

export function installActorSheetLayout({
  game, hooks, utils, wrapper, getActorSheets, getItemSheets, getFeatBrowser, getActionSheet,
  getSensesSelector, getExperienceDistributor, document
}) {
  const isActive = () => game.system.id === "pf1" && game.modules.get(MODULE_ID)?.active;
  if (!isActive()) return;

  const roots = new Map();
  const usageForms = new Map();
  const spellTitles = new WeakMap();
  const infinityCounters = new WeakMap();
  const helperLabels = new WeakMap();
  const itemCaptions = new WeakMap();
  const changeButtons = new WeakSet();
  const abilityHints = new WeakMap();
  let localeReady = false;
  let stylesheet;
  const isRussian = () => localeReady && isActive() && game.i18n.lang === "ru";
  const periodLabel = (action) => {
    const period = action?.duration?.units;
    if (NUMERIC_PERIODS.has(period)) return game.i18n.localize(`PF1.Time.Period.${period}.Label`);
  };

  function syncSpellTitles(root, enabled, withHelper) {
    for (const heading of root.querySelectorAll(SPELL_NAMES)) {
      const previous = spellTitles.get(heading);
      if (previous !== undefined) {
        if (heading.title === previous) heading.removeAttribute("title");
        spellTitles.delete(heading);
      }
      const helperTip = withHelper && heading.parentElement.parentElement.querySelector(`:scope > ${HELPER_TIP}`);
      if (enabled && !helperTip && !heading.closest(TOOLTIP_SELECTOR) && !heading.querySelector?.(TOOLTIP_SELECTOR)) {
        const title = heading.textContent.trim();
        if (title) {
          heading.title = title;
          spellTitles.set(heading, title);
        }
      }
    }
  }

  function clearHelperLabels(root) {
    const labels = helperLabels.get(root);
    if (!labels) return;
    labels.observer.disconnect();
    for (const [node, { original, rendered }] of labels.edits) {
      if (node.data === rendered) node.data = original;
    }
    helperLabels.delete(root);
  }

  function watchHelperLabels(root) {
    const edits = new Map();
    const durationUnits = new Set([...NUMERIC_PERIODS].map((period) =>
      game.i18n.localize(`PF1.Time.Period.${period}.Label`)));
    const replaceText = (node, rendered) => {
      if (node.data === rendered) return;
      edits.set(node, { original: node.data, rendered });
      node.data = rendered;
    };
    const replacePrefix = (node, prefix, key) => {
      if (node?.nodeType !== 3 || !node.data.startsWith(prefix)) return;
      replaceText(node, game.i18n.localize(key) + node.data.slice(prefix.length));
    };
    const sync = () => {
      syncSpellTitles(root, true, true);
      for (const tag of root.querySelectorAll(`${SPELL_SUMMARY} > .tag-list > ${HELPER_DURATION}`)) {
        // Little Helper can append this calculated tag after the PF1 summary has rendered.
        const node = tag.lastChild;
        const parts = node?.nodeType === 3 && numericTime(node.data);
        if (parts && durationUnits.has(parts[2])) {
          replaceText(node, parts[1] + lowerTimeUnit(parts[2]) + parts[3]);
        }
      }
      for (const label of root.querySelectorAll(`${SPELL_LIST} > .spellbook-header .lil-spell-details > ${HELPER_KNOWN}`)) {
        if (/^Known:\s*\d+$/.test(label.firstChild?.data ?? "")) {
          replacePrefix(label.firstChild, "Known", "PF1.Spellbook.Known");
        }
      }
      for (const label of root.querySelectorAll(
        `${FEATURE_LIST} > .item-list-header > .item-name > .lil-right-justify > ${HELPER_FEAT_COUNT}`
      )) {
        if (/^Count:\s*\d+$/.test(label.firstChild?.data ?? "")) {
          replacePrefix(label.firstChild, "Count", "PF1RU.Features.Count");
        }
      }
      for (const tip of root.querySelectorAll(`${SPELL_LIST} > li.item[data-item-id] > ${HELPER_TIP}`)) {
        const material = tip.querySelector(":scope > ul.details > li.material > label");
        if (material?.textContent === "Material") {
          replacePrefix(material.firstChild, "Material", "PF1.SpellComponents.Type.material.Label");
        }
        const save = tip.querySelector(":scope > ul.details > li.save");
        const caption = save?.querySelector(":scope > label");
        if (caption && ["Save", game.i18n.localize("PF1.Save")].includes(caption.textContent)) {
          replacePrefix(caption.firstChild, caption.textContent, "PF1.SavingThrow");
        }
        const prefix = save?.querySelector(":scope > .save.composite")?.firstChild;
        if (prefix?.data === "DC ") replacePrefix(prefix, "DC", "PF1.DifficultyClass");
      }
    };
    const helperNodes = `${HELPER_TIP}, ${HELPER_KNOWN}, ${HELPER_FEAT_COUNT}, ${HELPER_DURATION}`;
    const observer = new document.defaultView.MutationObserver((records) => {
      if (isRussian() && records.some(({ target, addedNodes, removedNodes }) => target.closest?.(helperNodes)
        || [...addedNodes, ...removedNodes].some((node) => node.matches?.(helperNodes) || node.querySelector?.(helperNodes)))) {
        sync();
      }
    });
    helperLabels.set(root, { observer, edits });
    observer.observe(root, { childList: true, subtree: true });
    // Little Helper can insert its controls in a later render hook.
    sync();
  }

  function syncActorLabels(root, enabled) {
    clearHelperLabels(root);
    if (enabled && game.modules.get(LITTLE_HELPER_ID)?.active) watchHelperLabels(root);
    else syncSpellTitles(root, enabled, false);

    for (const counter of root.querySelectorAll(CANTRIP_COUNTERS)) {
      if (enabled && counter.textContent.trim() === "Infinity") {
        infinityCounters.set(counter, counter.textContent);
        counter.textContent = "∞";
      } else if (!enabled && infinityCounters.has(counter)) {
        if (counter.textContent === "∞") counter.textContent = infinityCounters.get(counter);
        infinityCounters.delete(counter);
      }
    }
  }

  function syncItemCaption(label, key, enabled) {
    if (!label) return;
    const previous = itemCaptions.get(label);
    if (enabled) {
      const rendered = game.i18n.localize(key);
      if (label.textContent === rendered) return;
      const original = previous?.rendered === label.textContent ? previous.original : label.textContent;
      itemCaptions.set(label, { original, rendered });
      label.textContent = rendered;
    } else if (previous) {
      if (label.textContent === previous.rendered) label.textContent = previous.original;
      itemCaptions.delete(label);
    }
  }

  function syncLevelUpCaptions(root, enabled) {
    // PF1.Value also labels item prices. Only touch the plain label next to the manual HP input.
    const input = root.querySelector('.segment.health input[name="health.manual"]');
    const label = input?.previousElementSibling;
    if (label?.matches("label") && !label.childElementCount) {
      syncItemCaption(label, "PF1RU.LevelUp.Health.Value", enabled);
    }

    // ability-score.hbs already formatted the number. Preserve it exactly, including its sign.
    const prefix = game.i18n.localize("PF1.Base") + ": ";
    for (const cell of root.querySelectorAll(".ability-scores > .ability-score > .value[data-tooltip]")) {
      const current = cell.dataset.tooltip;
      const previous = abilityHints.get(cell);
      if (!enabled) {
        if (previous?.rendered === current) cell.dataset.tooltip = previous.original;
        abilityHints.delete(cell);
      } else if (current.startsWith(prefix)) {
        const rendered = game.i18n.format("PF1.StackDetails.Base", { value: current.slice(prefix.length) });
        abilityHints.set(cell, { original: current, rendered });
        cell.dataset.tooltip = rendered;
      }
    }
  }

  function syncMaterialFields(root, enabled) {
    for (const input of root.querySelectorAll(MATERIAL_CUSTOM)) {
      input.closest(".form-group").toggleAttribute("data-pf1-ru-material", enabled);
      // PF1 places the caption directly after the checkbox. Keep the input and any helper controls intact.
      const caption = input.nextSibling;
      if (caption?.nodeType !== 3) continue;
      const text = caption.textContent.trim();
      if (!enabled || text === "Custom" || text === game.i18n.localize("PF1.Custom")) {
        syncItemCaption(caption, "PF1RU.Materials.Custom", enabled);
      }
    }
  }

  function syncHelperOptions(root, enabled) {
    for (const hint of root.querySelectorAll(HELPER_ITEM_OPTIONS_HINT)) {
      if (hint.childElementCount) continue;
      const source = itemCaptions.get(hint)?.original ?? hint.textContent;
      if (source.trim() === HELPER_NO_ITEM_OPTIONS) {
        syncItemCaption(hint, "PF1RU.LittleHelper.NoItemOptions", enabled);
        continue;
      }

      const row = hint.parentElement;
      if (!row) continue;
      const control = row.querySelector(":scope > label > input, :scope > select, :scope > input");
      const field = HELPER_ITEM_FIELDS.get(control?.name);
      if (!field) continue;

      const key = `PF1RU.LittleHelper.${field}`;
      syncItemCaption(hint, key + "Hint", enabled);
      if (field === "RollMode") continue;

      // Checkboxes sit inside their labels. Never replace the input or its listeners.
      const label = row.querySelector(":scope > label");
      if (control.type === "checkbox") {
        const text = control.nextSibling;
        if (text?.nodeType === 3 && text.textContent.trim()) syncItemCaption(text, key, enabled);
      } else if (label && !label.childElementCount) syncItemCaption(label, key, enabled);
    }
  }

  function syncCriticalHint(root, enabled) {
    const input = root.querySelector('.tab.action[data-tab="action"] .form-fields > input[name="ability.critRange"]');
    const group = input?.closest(".form-group");
    if (!group) return;
    const hint = "PF1RU.Action.CriticalThreatRangeHint";
    if (enabled && !group.matches(TOOLTIP_SELECTOR)) {
      group.dataset.tooltip = hint;
    } else if (!enabled && group.dataset.tooltip === hint) delete group.dataset.tooltip;
  }

  function syncItemCaptions(root, enabled) {
    const name = root.querySelector?.('.item-name input.unidentified[name="system.unidentified.name"]');
    const nameHint = "PF1RU.Item.UnidentifiedNameHint";
    if (name?.dataset?.tooltip === (enabled ? "PF1.UnidentifiedName" : nameHint)) {
      name.dataset.tooltip = enabled ? nameHint : "PF1.UnidentifiedName";
    }
    const custom = root.querySelector?.('.form-fields > label.checkbox > input[name="system.aura.custom"]');
    const caption = custom?.nextSibling;
    if (caption?.nodeType === 3 && (!enabled || caption.textContent.trim() === game.i18n.localize("PF1.Custom"))) {
      syncItemCaption(caption, "PF1RU.Item.CustomAura", enabled);
    }

    // PF1 11.11 uses the generic Add tooltip for both changes and context notes.
    const add = root.querySelector?.('.tab.changes .changes-list .change-control.add-change[data-target="change"][data-action="add"]');
    const tooltip = "PF1.Application.ChangeEditor.AddChange";
    if (enabled && add?.dataset?.tooltip === "PF1.Add") {
      changeButtons.add(add);
      add.dataset.tooltip = tooltip;
    } else if (!enabled && changeButtons.has(add)) {
      if (add.dataset.tooltip === tooltip) add.dataset.tooltip = "PF1.Add";
      changeButtons.delete(add);
    }

    // PF1 reads data-title on click and formats the item and actor names itself.
    const classes = root.querySelector?.(CLASS_LIST);
    const original = "PF1.LinkTypeClassAssociations";
    const associated = "PF1RU.Features.AssociatedClasses";
    if (classes?.dataset?.title === (enabled ? original : associated)) {
      classes.dataset.title = enabled ? associated : original;
    }
    syncItemCaption(root.querySelector?.(SPELL_CLASS_LABEL), "TYPES.Item.class", enabled);
    syncItemCaption(root.querySelector?.(DICTIONARY_VALUE_HEADING), DICTIONARY_VALUE, enabled);
    syncHelperOptions(root, enabled && game.modules.get(LITTLE_HELPER_ID)?.active);
  }

  function localizeSpellHeader(root) {
    const level = [...root.querySelectorAll(":scope > p:first-child > strong")].find(
      (label) => ["Level", game.i18n.localize("PF1.Level")].includes(label.textContent)
    );
    if (level) level.textContent = game.i18n.localize(SPELL_LEVEL);
  }

  function localizeSpellPreparation(root) {
    const details = root.querySelector('.tab.details[data-tab="details"]');
    if (!details) return;
    const prepared = game.i18n.localize("PF1.Prepared");
    // The spell form has either a numeric count or a checkbox for each prepared entry.
    const count = details.querySelector('input[name="system.preparation.max"]');
    const caption = count?.closest(".form-fields")?.parentElement?.querySelector(":scope > label");
    if (caption) caption.textContent = prepared;

    const checkbox = details.querySelector('label.checkbox > input[type="checkbox"][name="system.preparation.value"]');
    const checkboxCaption = checkbox?.nextSibling;
    if (checkboxCaption?.nodeType === 3) checkboxCaption.textContent = ` ${prepared}`;
  }

  // Single-line inputs cannot wrap these examples. Let CSS repeat the original
  // placeholder below an empty field without changing its name or value.
  function syncSourceHints(root, enabled) {
    for (const input of root.querySelectorAll(
      '.source input[name^="system.sources."][placeholder]:is([name$=".pages"], [name$=".id"])'
    )) {
      const fields = input.closest(".form-fields");
      if (!fields) continue;
      if (enabled) fields.dataset.pf1RuSourceHint = input.placeholder;
      else delete fields.dataset.pf1RuSourceHint;
    }
  }

  function refresh() {
    const enabled = isRussian();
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

    for (const { root, marker } of roots.values()) {
      if (marker === ACTOR_MARKER && root.hasAttribute(marker) !== Boolean(enabled)) syncActorLabels(root, enabled);
      if (marker === SOURCE_MARKER) syncSourceHints(root, enabled);
      if (marker === LEVEL_UP_MARKER) syncLevelUpCaptions(root, enabled);
      if (marker === ITEM_MARKER) syncItemCaptions(root, enabled);
      if (marker === ACTION_MARKER) syncCriticalHint(root, enabled);
      if (marker === ITEM_MARKER || marker === ACTION_MARKER) syncMaterialFields(root, enabled);
      root.toggleAttribute(marker, enabled);
    }

    for (const form of usageForms.values()) {
      if (!enabled && !form.localized) continue;
      if (form.period) {
        form.period.textContent = game.i18n.localize(enabled ? UNLIMITED_USES : "PF1.Unlimited");
      }
      if (form.maximum) {
        form.maximum.placeholder = game.i18n.localize(enabled ? UNLIMITED_USES : "PF1.Infinite");
      }
      form.localized = enabled;
    }
  }

  function trackRoot(sheet, root, marker) {
    const previous = roots.get(sheet);
    if (previous && previous.root !== root) {
      previous.root.removeAttribute(previous.marker);
      if (previous.marker === ACTOR_MARKER) syncActorLabels(previous.root, false);
      if (previous.marker === SOURCE_MARKER) syncSourceHints(previous.root, false);
      if (previous.marker === LEVEL_UP_MARKER) syncLevelUpCaptions(previous.root, false);
      if (previous.marker === ITEM_MARKER) syncItemCaptions(previous.root, false);
      if (previous.marker === ACTION_MARKER) syncCriticalHint(previous.root, false);
      if (previous.marker === ITEM_MARKER || previous.marker === ACTION_MARKER) syncMaterialFields(previous.root, false);
    }
    if (root) roots.set(sheet, { root, marker });
    else roots.delete(sheet);
  }

  function trackUsage(sheet, root, periodName, maximumName) {
    const period = root?.querySelector(`select[name="${periodName}"] > option[value=""]`);
    const maximum = maximumName && root?.querySelector(`input[name="${maximumName}"]`);
    if (period || maximum) {
      const previous = usageForms.get(sheet);
      const localized = previous?.localized && previous.period === period && previous.maximum === maximum;
      usageForms.set(sheet, { period, maximum, localized });
    } else usageForms.delete(sheet);
  }

  hooks.on("renderActorSheet", (sheet, html) => {
    const fullSheet = isFullActorSheet(sheet, getActorSheets());
    const root = fullSheet ? sheetRoot(sheet, html, ACTOR_WINDOW) : undefined;
    trackRoot(sheet, root, ACTOR_MARKER);
    if (root?.hasAttribute(ACTOR_MARKER)) syncActorLabels(root, isRussian());
    refresh();
  });

  hooks.on("renderContentSourceEditor", (app, html) => {
    const root = app.template === SOURCE_TEMPLATE ? sheetRoot(app, html, ".pf1.sheet.content-source-editor") : undefined;
    trackRoot(app, root, SOURCE_MARKER);
    refresh();
  });

  // PF1 does not assign a specific class to this DialogV2. Match both localized
  // strings against the same open source entry before allowing the title to wrap.
  hooks.on("renderDialogV2", (dialog, element) => {
    if (!isRussian() || typeof dialog.options?.content !== "string") return;
    for (const { root, marker } of roots.values()) {
      if (marker !== SOURCE_MARKER) continue;
      for (const name of root.querySelectorAll('nav[data-group="sources"] .source > .name')) {
        const entry = name.textContent.trim();
        if (dialog.title !== game.i18n.format("PF1.ContentSource.DelTitle", { entry })) continue;
        if (dialog.options.content !== game.i18n.format("PF1.ContentSource.DelEntryDesc", { entry })) continue;
        trackRoot(dialog, element, SOURCE_DELETE_MARKER);
        refresh();
        return;
      }
    }
  });

  hooks.on("renderLevelUpForm", (app, html) => {
    const root = app.template === LEVEL_UP_TEMPLATE ? sheetRoot(app, html, ".app.pf1.level-up") : undefined;
    trackRoot(app, root, LEVEL_UP_MARKER);
    refresh();
  });

  hooks.on("renderCompendiumBrowser", (app, html, data) => {
    if (app.constructor.typeName !== "PF1.Classes") return;
    // Filter IDs are random. Identify the field in the current render data.
    const bab = data?.filters?.find(filter => filter.field === "system.bab");
    const root = sheetRoot(app, html, ".pf1.compendium-browser");
    const heading = bab && root?.querySelector(`.filter[data-filter-id="${bab.id}"] > h3`);
    trackRoot(app, heading, "data-pf1-ru-bab-filter");
    refresh();
  });

  hooks.on("renderItemSheet", (sheet, html) => {
    const classes = getItemSheets();
    const stockClass = [classes?.ItemSheetPF, classes?.ItemSheetPF_Container].includes(sheet.constructor);
    const stockTemplate = `systems/pf1/templates/items/${sheet.item?.type}.hbs`;
    const root = stockClass && sheet.template === stockTemplate ? sheetRoot(sheet, html, ITEM_WINDOW) : undefined;
    if (isRussian() && root && sheet.item.type === "spell") {
      const header = root.querySelector(".tab.description[data-tab=description] > .spell-description");
      if (header) localizeSpellHeader(header);
      localizeSpellPreparation(root);
    }
    const advanced = root?.querySelector(ITEM_ADVANCED);
    const layout = root && (advanced || ["spell", "equipment"].includes(sheet.item.type) ||
      root.querySelector(MATERIAL_CUSTOM) || root.querySelector(".tab.changes > .contextnotes-list"));
    trackRoot(sheet, layout ? root : undefined, ITEM_MARKER);
    trackUsage(sheet, root, "system.uses.per", "system.uses.maxFormula");
    refresh();

    if (advanced && isRussian() && game.modules.get(LITTLE_HELPER_ID)?.active) {
      // Little Helper inserts its options synchronously in the same render hook.
      queueMicrotask(() => {
        if (roots.get(sheet)?.root === root && isRussian()) syncItemCaptions(root, true);
      });
    }
  });

  hooks.on("renderExperienceDistributor", (app, html) => {
    const stock = app.constructor === getExperienceDistributor?.() && app.constructor.PARTS?.form?.template === XP_TEMPLATE;
    const root = html?.matches?.(XP_WINDOW) ? html : app.element;
    trackRoot(app, stock && root?.matches?.(XP_WINDOW) ? root : undefined, XP_MARKER);
    refresh();
  });

  hooks.on("renderSensesSelector", (app, html) => {
    const stock = app.constructor === getSensesSelector?.() && app.constructor.PARTS?.form?.template === SENSES_TEMPLATE;
    const root = html?.matches?.(SENSES_WINDOW) ? html : app.element;
    trackRoot(app, stock && root?.matches?.(SENSES_WINDOW) ? root : undefined, SENSES_MARKER);
    refresh();
  });

  hooks.on("renderItemActionSheet", (sheet, html) => {
    const root = sheet.constructor === getActionSheet() && sheet.template === ACTION_TEMPLATE ?
      sheetRoot(sheet, html, ACTION_WINDOW) : undefined;
    trackRoot(sheet, root, ACTION_MARKER);
    trackUsage(sheet, root, "uses.self.per");
    refresh();
  });

  // ActionUse.getMessageData already calculated the maximum in system units.
  // Relabel only the unmodified numeric header, leaving the footer and all roll data alone.
  hooks.on("pf1PreDisplayActionUse", (use) => {
    if (!isRussian() || !["attack", "weapon"].includes(use.item?.type)) return;
    const { chatTemplate, action, templateData } = use.shared;
    if (chatTemplate !== "systems/pf1/templates/chat/attack-roll.hbs" || action?.actionType !== "rwak"
      || !["ft", "mi"].includes(action.range?.units) || !(action.range.maxIncrements > 1)
      || !Number.isFinite(templateData?.range) || templateData.range <= 0) return;

    for (const unit of ["ft", "m"]) {
      const data = { distance: templateData.range, units: game.i18n.localize(`PF1.Distance.${unit}Short`) };
      if (templateData.rangeLabel === game.i18n.format("PF1.RangeNote", data)) {
        templateData.rangeLabel = game.i18n.format("PF1.MaxRangeNote", data);
        break;
      }
    }
  });

  hooks.on("renderChatMessagePF", (_message, html) => {
    if (!isRussian()) return;
    const header = html.querySelector(".pf1.chat-card > .card-content > .item-description > .spell-description:first-child");
    if (header) localizeSpellHeader(header);
  });

  hooks.on("renderChatMessageHTML", (_message, html) => {
    if (!isRussian() || !game.modules.get(LITTLE_HELPER_ID)?.active) return;

    // Little Helper inserts its header details synchronously in this same hook.
    queueMicrotask(() => {
      if (!isRussian() || !game.modules.get(LITTLE_HELPER_ID)?.active) return;
      for (const element of html.querySelectorAll(`${HELPER_CHAT_LEVEL}:is(.lil-cl, .lil-sl)`)) {
        const node = element.firstChild;
        if (element.childNodes.length !== 1 || node.nodeType !== 3) continue;

        const isCasterLevel = element.classList.contains("lil-cl");
        const prefix = isCasterLevel ? "CL" : "SL";
        const suffix = node.data.slice(prefix.length);
        if (!node.data.startsWith(prefix) || !/^ [+-]?\d/.test(suffix)) continue;

        const key = isCasterLevel ? "PF1.CasterLevelAbbr" : SPELL_LEVEL;
        node.data = game.i18n.localize(key) + suffix;
      }
    });
  });

  hooks.on("renderDamageResistanceSelector", (app, html) => {
    if (!isRussian() || app.isDR !== true) return;
    const labels = {
      alchemicalSilver: game.i18n.localize("PF1.Materials.Types.alchemicalSilver"),
      silver: game.i18n.localize("PF1.Materials.Types.silver")
    };
    for (const option of html.querySelectorAll(
      'table tr.resistance select:is([data-index="types0"], [data-index="types1"])'
      + ' > :is(option[value="alchemicalSilver"], option[value="silver"])'
    )) option.textContent = labels[option.value];
  });

  for (const name of [
    "ActorSheet", "ItemSheet", "ItemActionSheet", "SensesSelector", "CompendiumBrowser", "LevelUpForm",
    "ContentSourceEditor", "ExperienceDistributor", "DialogV2"
  ]) {
    hooks.on(`close${name}`, (sheet) => {
      if (!roots.has(sheet) && !usageForms.has(sheet)) return;
      trackRoot(sheet);
      usageForms.delete(sheet);
      refresh();
    });
  }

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

  // PF1 cards, descriptions and Little Helper share this numeric formatter.
  wrapper.register(MODULE_ID, "foundry.helpers.Localization.prototype.format", function (wrapped, ...args) {
    const [key, data] = args;
    if (this !== game.i18n || !isRussian()) return wrapped(...args);

    if (key === "PF1.MaxRangeNote" && data?.units === "ft") {
      args[1] = { ...data, units: game.i18n.localize("PF1.Distance.ftShort") };
    } else if (DURATION_FORMATS.has(key) && typeof data?.unit === "string") {
      const unit = lowerTimeUnit(data.unit);
      if (unit !== data.unit) args[1] = { ...data, unit };
    }
    return wrapped(...args);
  }, "WRAPPER");

  // The spellbook, item headers and chat use the activation label composed by PF1.
  wrapper.register(MODULE_ID, "pf1.components.ItemAction.prototype.getLabels", function (wrapped, ...args) {
    const labels = wrapped(...args);
    if (!isRussian()) return labels;

    const { type, cost } = this.activation ?? {};
    if (!TIMED_ACTIVATIONS.has(type)) return labels;

    const form = cost > 1 ? "Plural" : "Single";
    const unit = game.i18n.localize(`PF1.Activation.${type}.${form}`);
    const activation = numericTimeLabel(labels.activation, unit);
    if (activation === undefined || activation === labels.activation) return labels;

    return { ...labels, activation };
  }, "WRAPPER");

  // ItemPF builds the numeric duration tag by joining the value and unit directly.
  wrapper.register(MODULE_ID, "pf1.documents.item.ItemPF.prototype.getChatData", async function (wrapped, ...args) {
    const data = await wrapped(...args);
    if (!isRussian() || !data.showIdentified || !Array.isArray(data.properties)) return data;

    const { actionId, rollData } = args[0] ?? {};
    const action = rollData?.action ?? (actionId ? this.actions.get(actionId) : this.defaultAction);
    const unit = periodLabel(action);
    if (!unit) return data;
    const index = data.properties.findLastIndex((property) => numericTimeLabel(property, unit) !== undefined);
    if (index === -1) return data;
    const label = numericTimeLabel(data.properties[index], unit);
    if (label === data.properties[index]) return data;

    const properties = [...data.properties];
    properties[index] = label;
    return { ...data, properties };
  }, "WRAPPER");

  wrapper.register(MODULE_ID, "pf1.applications.item.ItemSheetPF.prototype.getData", async function (wrapped, ...args) {
    const context = await wrapped(...args);
    if (!isRussian() || this.constructor !== getItemSheets()?.ItemSheetPF || this.item.type !== "class" ||
      this.template !== "systems/pf1/templates/items/class.hbs") return context;

    // BAB and saves already contain localized text. The spell select localizes keys at render time.
    const { config, system, labels, casting } = context;
    const formula = game.i18n.localize("PF1.Formula");
    const saves = { ...labels.saves };
    for (const id of ["fort", "ref", "will"]) {
      if (system.savingThrows[id]?.value === "custom") saves[id] = formula;
    }
    return {
      ...context,
      config: {
        ...config,
        classBAB: { ...config.classBAB, custom: formula },
        classSavingThrows: { ...config.classSavingThrows, custom: formula }
      },
      labels: { ...labels, bab: system.bab === "custom" ? formula : labels.bab, saves },
      casting: { ...casting, progression: { ...casting.progression, ...SPELL_PROGRESSION } }
    };
  }, "WRAPPER");

  // The browser covers every feat subtype. The actor counter still counts feats alone.
  wrapper.register(MODULE_ID, "pf1.applications.compendiumBrowser.CompendiumBrowser.prototype.title",
    function (wrapped, ...args) {
      const title = wrapped(...args);
      if (!isRussian() || this.constructor !== getFeatBrowser() || this.constructor.typeName !== "PF1.Feats") return title;
      const browserTitle = key => game.i18n.format("PF1.CompendiumBrowserTitle", { type: game.i18n.localize(key) });
      return title === browserTitle("PF1.Feats") ? browserTitle("PF1.Features") : title;
    }, "WRAPPER");

  wrapper.register(MODULE_ID, "pf1.applications.compendiumBrowser.CompendiumBrowser.prototype.getData",
    async function (wrapped, ...args) {
      const context = await wrapped(...args);
      if (!isRussian() || this.constructor.typeName !== "PF1.Classes") return context;
      const formula = game.i18n.localize("PF1.Formula");
      const filters = context.filters.map(filter => {
        if (!CLASS_FILTER_FIELDS.has(filter.field)) return filter;
        const choices = filter.choices.map(choice => choice.key === "custom" ? { ...choice, label: formula } : choice);
        return { ...filter, choices };
      });
      return { ...context, filters };
    }, "WRAPPER");

  wrapper.register(MODULE_ID, "pf1.applications.actor.ActorSheetPF.prototype.getData", async function (wrapped, ...args) {
    const context = await wrapped(...args);
    const progression = context.choices?.casterProgression;
    if (!progression || !isRussian() || !isFullActorSheet(this, getActorSheets())) return context;

    const casterProgression = Object.fromEntries(Object.entries(progression).map(([id, label]) =>
      [id, Object.hasOwn(SPELL_PROGRESSION, id) ? game.i18n.localize(SPELL_PROGRESSION[id]) : label]
    ));
    return { ...context, choices: { ...context.choices, casterProgression } };
  }, "WRAPPER");

  // Both PF1 target pickers use this dictionary. Keep the original groups and item IDs.
  wrapper.register(MODULE_ID, "pf1.utils.internal.getBuffTargetDictionary", function (wrapped, ...args) {
    const categories = wrapped(...args);
    if (!isRussian()) return categories;
    return categories.map((category) => category.key === "skills" ?
      { ...category, label: game.i18n.localize("PF1RU.ChangeTargets.SkillGroup") } : category);
  }, "WRAPPER");

  wrapper.register(MODULE_ID, "pf1.applications.EntrySelector.prototype._preparePartContext",
    async function (wrapped, partId, ...args) {
      const context = await wrapped(partId, ...args);
      if (!isRussian() || partId !== "form" || !Array.isArray(context.fields)) return context;

      const [name, value, ...otherFields] = context.fields;
      if (this.attribute === "system.flags.dictionary" && this.isFlag && !this.isBoolean && value === "PF1.Value") {
        return { ...context, fields: [name, DICTIONARY_VALUE, ...otherFields] };
      }
      if (this.document?.type === "spell" && SPELL_AVAILABILITY.has(this.attribute) && value === "PF1.Level") {
        return { ...context, fields: [name, SPELL_LEVEL, ...otherFields] };
      }
      return context;
    }, "WRAPPER");

  wrapper.register(MODULE_ID, "pf1.applications.actor.ActorSheetPF.prototype.openItemSummary",
    async function (wrapped, row, ...args) {
      const result = await wrapped(row, ...args);
      if (!isRussian()) return result;

      const item = this.actor.items.get(row.dataset.itemId);
      if (item?.type !== "spell") return result;

      const header = row.querySelector(":scope > .item-summary > .description.identified > .spell-description");
      if (header) localizeSpellHeader(header);

      const unit = periodLabel(args[0]?.rollData?.action ?? item.defaultAction);
      if (unit && row.parentElement?.matches(SPELL_LIST)) {
        const tags = row.querySelectorAll(":scope > .item-summary > .item-properties > .tag:not(.duration)");
        const tag = [...tags].findLast((element) => element.childNodes.length === 1
          && element.firstChild.nodeType === 3 && numericTimeLabel(element.textContent, unit) !== undefined);
        if (tag) tag.firstChild.data = numericTimeLabel(tag.textContent, unit);
      }
      return result;
    }, "WRAPPER");
}
