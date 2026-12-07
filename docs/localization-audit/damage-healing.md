# Урон и лечение в PF1 11.11

## Результаты задания №24

Пользователь визуально проверил основные окна и подписи опубликованной 0.1.6. Прежние длинные подписи энергии накладываются в графическом выборе. В следующую содержательную сборку входят «Позитивная энергия», «Негативная энергия» и «Быстрое исцеление». Таблицы ниже сохраняют фактические подписи партии №22 и историю согласования. [Результаты 0.1.6](../manual-testing.md#результаты-пользовательской-проверки-016--задание-24) · [Источники и решения №24](saving-throws.md#редакторские-исправления-и-вопросы).

`Untyped` в списке типа дополнительной поправки — подтверждённый ключ `PF1.ModifierType.untyped`. Графический выбор уже использует `PF1.DamageTypes.untyped.Label` («Без типа»). ST-03 ждёт согласования отдельной подписи. «Боеприпас» помещается. Вопросы `Bonus` и SYS-001–SYS-005 остаются открытыми. [Общие типы и правила сложения](saving-throws.md#типы-и-правила-сложения).

## Реализация задания №22

Для Foundry VTT 13 / PF1 11.11 реализованы **41 согласованное изменение**. Из них **35 первых переводов** находятся в системном слое и **6 исправлений Phenomen** в слое переопределений. «Боеприпас» из PR №21 сохранён сверх этой партии, как и «Мод.». Версия модуля остаётся **0.1.5**. [Сводка аудита](summary.md).

Во всех известных употреблениях используются следующие подписи. Формулы, имена в квадратных скобках, подстановки и технические ID сохранены.

### Бросок урона и лечения

| Ключ | Перевод | Слой |
| --- | --- | --- |
| `PF1.DamageBonus` | Модификатор урона | Исправления Phenomen |
| `PF1.DamageBonusHint` | напр. 1d4[Fire] + 2 | Системный |
| `PF1.DamageAbility` | Множитель характеристики | Исправления Phenomen |
| `PF1.HealBonus` | Модификатор лечения | Системный |
| `PF1.HealBonusHint` | напр. 1d6 + 6[Incredible Healer] | Системный |

### Применение урона и лечения

| Ключ | Перевод | Слой |
| --- | --- | --- |
| `PF1.Application.Damage.Instances` | Составляющие урона | Системный |
| `PF1.Application.Damage.ReduceBy` | Уменьшить на | Системный |
| `PF1.Application.Damage.DualHeal` | Лечение ПЗ и нелетального урона | Системный |
| `PF1.Application.Damage.DualHealHint` | Восстанавливает обычные ПЗ и уменьшает нелетальный урон. | Системный |
| `PF1.Application.Damage.AsWounds` | Применить к ранам | Системный |
| `PF1.Application.Damage.ApplyDamage` | Урон применён. Число целей: {targets}. | Системный |
| `PF1.Application.Damage.ApplyHeal` | Лечение применено. Число целей: {targets}. | Системный |
| `PF1.Warning.NoActorSelected` | Для действия не выбран ни один актёр. | Системный |
| `PF1.Error.NoActorPermissionAlt` | У вас нет прав на управление актёром «{name}». | Системный |
| `PF1.Error.CommandParse` | Не удалось разобрать команду чата. | Системный |

### Защитные механики

| Ключ | Перевод | Слой |
| --- | --- | --- |
| `PF1.EnRes` | Устойчивость к энергии | Исправления Phenomen |
| `PF1.DamImm` | Иммунитет к урону | Исправления Phenomen |

### Типы урона

| Ключ | Перевод | Слой |
| --- | --- | --- |
| `PF1.DamageTypes.untyped.Label` | Без типа | Системный |
| `PF1.DamageTypes.slashing.Label` | Режущий | Системный |
| `PF1.DamageTypes.slashing.Abbr` | Р | Системный |
| `PF1.DamageTypes.piercing.Label` | Колющий | Системный |
| `PF1.DamageTypes.piercing.Abbr` | К | Системный |
| `PF1.DamageTypes.bludgeoning.Label` | Дробящий | Системный |
| `PF1.DamageTypes.bludgeoning.Abbr` | Д | Системный |
| `PF1.DamageTypes.fire.Label` | Огонь | Системный |
| `PF1.DamageTypes.cold.Label` | Холод | Системный |
| `PF1.DamageTypes.electricity.Label` | Электричество | Системный |
| `PF1.DamageTypes.acid.Label` | Кислота | Системный |
| `PF1.DamageTypes.sonic.Label` | Звук | Системный |
| `PF1.DamageTypes.force.Label` | Сила | Системный |
| `PF1.DamageTypes.positive.Label` | Положительная энергия | Системный |
| `PF1.DamageTypes.negative.Label` | Отрицательная энергия | Системный |

### Категории и модификаторы урона

| Ключ | Перевод | Слой |
| --- | --- | --- |
| `PF1.DamageTypeCategory.physical` | Физический | Системный |
| `PF1.DamageTypeCategory.energy` | Энергетический | Системный |
| `PF1.DamageTypeCategory.misc` | Прочие | Системный |
| `PF1.DamageModifiers` | Модификаторы урона | Системный |
| `PF1.Precision` | Точный урон | Системный |
| `PF1.DamageTypes.areaOfEffect.Label` | Урон по области | Системный |
| `PF1.Splash` | Урон брызгами | Системный |

### Дополнительные редакторские исправления

| Ключ | Перевод | Слой |
| --- | --- | --- |
| `PF1.Multiplier` | Множитель | Исправления Phenomen |
| `PF1.CriticalMultiplier` | Множитель крит. удара | Исправления Phenomen |

### Общие употребления и границы партии

- «Модификатор урона» подписывает формулу `damage-bonus` в диалоге броска и числовое поле `powerAttack.damageBonus` в секции Power Attack / Deadly Aim редактора. Оба поля задают добавку к урону. «Множитель» обозначает коэффициент `powerAttack.multiplier`. «Множитель крит. удара» подписывает `ability.critMult`, `powerAttack.critMultiplier` и цель ситуационного модификатора `critMult`. [Диалог](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/attack-roll-dialog.hbs#L18), [редактор](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/item-action/action.hbs#L301), [цели модификаторов](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L2587).
- `Warning.NoActorSelected` также используется при испытании из карточки чата. `Error.NoActorPermissionAlt` используется при бросках и использовании действий, карточке защит, действиях ловушек и транспорта и применении урона или лечения. Общая формулировка сохраняет `{name}`. `Error.CommandParse` обрабатывает ошибки команд чата PF1 `/d`, `/damage`, `/h` и `/heal`, в том числе сбой вычисления формулы. [Карточка чата](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/utils/chat.mjs#L549), [проверка прав](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L3945), [команды чата](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/chat/chat-commands.mjs#L20).
- «Устойчивость к энергии» относится к `EnRes`, который виден в форме применения, на листе и в карточке защит. «Иммунитет к урону» относится к `DamImm`. В карточке защит PF1 добавляет под заголовком `EnRes` отдельные строки иммунитета и уязвимости с собственными подписями. Этот порядок сохраняется и требует визуальной проверки. Сохранены «Снижение урона», «Уязвимость к урону», «Твердость», «Нелетальный» и существующие `Apply`, `ApplyDamage`, `ApplyHealing`, `ApplyHalf`, `None`. Контекстные правила перевода Resistance сохраняются. [Формирование карточки защит](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L3454).
- `force` подписан «Сила» и остаётся отдельным типом урона. `precision` подписан «Точный урон». Точный урон обычно не умножается при критическом попадании, но не всякая неумножаемая составляющая относится к точному урону. `NonMultBonusFormula` остаётся в очереди. `Splash` подписывает флажок и метку карточки, его обработчик продолжает добавлять только метку. `WeaponTypeSplash` остаётся отдельным подтипом оружия. [Реестр типов](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/registry/damage-types.mjs#L160), [правило критических ударов](https://legacy.aonprd.com/coreRulebook/combat.html#critical-hits).
- `Bonus` ждёт проверки знака числовой поправки и всех общих контекстов. «Замена БМА» остаётся в очереди редактора. Другие неподтверждённые строки, включая редакторы, выборщики, настройки и сторонний модуль, остаются в своих очередях. Технические наблюдения SYS-001–SYS-005 требуют отдельных ручных прогонов. [Согласования DH-01–DH-05](../translation-review.md#задание-22--окончательные-решения), [ручной сценарий](../manual-testing.md#урон-и-лечение--партия-22), [технический реестр](../system-issues.md).

### Проверки партии №22

Пройдены `npm run check`, `npm test` (48 тестов), `npm run build`, `npm run check:release -- --tag v0.1.5` и `git diff --check`. Повторный аудит воспроизводится побайтово и показывает ровно 41 изменение нашего слоя относительно PR №21. Сверка ZIP подтверждает сохранность предыдущих строк, целостность архива из 26 файлов и побайтовое совпадение манифестов. Ручные проверки партии и системных сценариев остаются открытыми.

## Исследование задания №21

Задание №21. Исследование интерфейса Foundry VTT 13 / Pathfinder 1e 11.11 на базе опубликованного русификатора 0.1.5. Исходники PF1 закреплены на `418761d2e16a6037c0156bb4a241f7cea5a2986d`, Phenomen — на 13.351.54. Хеши словарей и архива Phenomen сверены с реестром. Таблицы ниже описывают предложения для следующей партии. В рабочих переводах этой ветки изменено одно значение: `PF1.AmmunitionAbbr` → «Боеприпас». [Закреплённые источники аудита](sources.json).

## Карта интерфейсов

В задании №66 локализованы четыре подписи PF1 Automate Damage 2.1b. «Общие настройки урона» открывает настройки предмета, «Применение урона (действие)» — настройки отдельного действия. Заголовки обозначают соответствующее применение урона. Формулы бросков и правила учёта защит используют прежние обработчики. [Итоговые ключи и проверка](post-release-0114.md#реализация-задания-66).

| Экран или путь | Владелец | Что видит игрок и от чего зависит доступ |
| --- | --- | --- |
| Лист → использовать действие предмета | PF1 `AttackDialog` | Общая форма для атаки, урона без атаки и лечения. Поле `damage-bonus` и его подсказка показаны при `hasDamage`; `isHealing` требует `actionType === "heal"` и наличия урона в данных действия. При `hasDamageAbility` есть селектор множителя характеристики, при настройке условий и области — соответствующие флажки. При отсутствии атаки кнопка «Использовать». [Шаблон](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/attack-roll-dialog.hbs#L18), [модель](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/components/action.mjs#L783) |
| Карточка действия в чате | PF1 `ChatAttack` и `attack-roll.hbs` | Обычный итог, критический итог при подготовленном подтверждении, раскрываемые части, кнопки полного значения и половины. Для лечения обе кнопки передают отрицательное значение. Подписи попадания, боеприпасов и защитного испытания остаются в своих очередях. [Шаблон](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/chat/attack-roll.hbs#L1) |
| `/d` / `/damage`, `/h` / `/heal`, `@Damage[…]` / `@Heal[…]` | PF1 | Команды делают числовой бросок и создают простую карточку с кнопками «Применить» и «Применить половину». Ссылки в тексте могут создать такую карточку (`card`) либо применить формулу напрямую к найденным актёрам. Имена команд, флаги, формулы и пользовательский текст сохраняются. [Команды](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/chat/chat-commands.mjs#L20), [обработчик ссылок](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/chat/text-enrichers.mjs#L521) |
| Карточка → применить к актёру или токену | PF1 `ApplyDamage` | По обычному клику прямое применение, при удержании `Shift` открывается форма коррекции. Источник актёров — выделенные (controlled) токены и резервный персонаж пользователя. Мишень, отмеченная как target, сама по себе не становится получателем. Для обновления актёра требуется право владельца. Форма показывает число, составляющие и метки урона по условию, числовую поправку, сводку цели, множители, доступные защиты и специальный режим лечения. [Точка входа](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L4046), [форма](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/apply-damage-dialog.hbs) |
| Лист → ПЗ / свойства; действие → формулы и типы; карточка защит | PF1 | Обычные и временные ПЗ, накопленный нелетальный урон, типы частей, DR/ER, иммунитеты, уязвимости и твёрдость. Выборщики `DamageTypeSelector` и `DamageResistanceSelector` настраивают данные, которые форма применения читает. Вариант «Раны и энергия» использует отдельные значения. Отдых и урон характеристикам входят в другие сценарии. [Лист](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-summary.hbs#L83), [защиты](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-traits.hbs#L63) |
| HUD токена, стандартный footer и видимость броска | Ядро Foundry с точками интеграции PF1 | Изменение полосы ПЗ вызывает `ActorPF.modifyTokenAttribute`, расходует временные ПЗ при отрицательной поправке и не открывает форму защит. `templates/generic/form-footer.hbs`, классы `ApplicationV2`, подсказки ядра и значения `CONFIG.Dice.rollModes` принадлежат Foundry. Подпись поля `PF1.RollMode` и текст кнопки `PF1.Apply` задаёт PF1. Точные подписи вариантов режима в работающем Foundry ещё требуют проверки. [HUD Foundry](https://foundryvtt.com/api/v13/classes/foundry.applications.hud.TokenHUD.html), [PF1 HUD](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L5257) |
| Global Damage Settings / Action Damage Settings | PF1 Automate Damage (`pf1-automate-damage`) | Кнопки на карточке предмета и в редакторе действия. В исследованном upstream 2.1b это `PF1.AutomateDamage.Buttons.GlobalSettings` и `PF1.AutomateDamage.Buttons.ActionSettings`. Их окна используют `PF1.AutomateDamage.GlobalSettings.Title` (Item Damage Settings) и `PF1.AutomateDamage.ActionSettings.Title` (Action Damage Settings). Модуль хранит настройки на предмете/действии и обрабатывает защиту своими средствами. Префикс `PF1` здесь принадлежит словарю модуля. Версия модуля в мире пользователя и его работа с PF1 11.11 здесь не проверялись. [Страница модуля](https://foundryvtt.com/packages/pf1-automate-damage), [английские ключи](https://github.com/Nevela-0/PF1-Automate-Damage/blob/0077c7e2097ceef46b6996ebbcb610ca22df0d30/lang/en.json#L156), [создание кнопок](https://github.com/Nevela-0/PF1-Automate-Damage/blob/0077c7e2097ceef46b6996ebbcb610ca22df0d30/scripts/damageSettingsForms.js#L2234) |

## Что делает система

- **Бросок и поправка.** `ActionUse` передаёт строку `damage-bonus` в части формулы, включая лечение. Прибавка или отрицательный член формулы меняют бросок. `DamageAbility` выбирает множитель положительного модификатора характеристики: предел `ability.max` применяется до множителя, штраф характеристики не умножается. Отдельное числовое поле `Bonus` в `ApplyDamage` находится уже после броска и допускает выбор типа только для урона. При лечении `_onSubmit` добавляет это число к отрицательному значению, поэтому положительная поправка в обработчике уменьшает восстановление, хотя в превью она прибавляется к положительному отображаемому числу. Этот случай нужно подтвердить в Foundry до выбора подписи. [Передача формулы](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/action-use/action-use.mjs#L177), [сборка броска](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/components/action.mjs#L1619), [превью и отправка](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/apply-damage.mjs#L875).
- **Половина, множитель и критический урон.** Карточка передаёт округлённую вниз половину. В частности, `data-ratio` виджета в PF1 11.11 не переносится в `applyDamageOptions`, а типизированные части передаются целиком. Для `Shift` с половинкой урона нужно сравнить исходное число, превью частей и запись ПЗ в тестовом мире. Форма даёт `×1.5`, `×1.0`, `×0.5` и `None` для каждой цели. Если пустое значение доходит как `null`, код превью использует 0, а отправка подставляет 1. Проверить действие `None` вручную. Кнопки `×2` в этом шаблоне и пункта удвоения в штатном обработчике меню чата не найдено. Критический итог включает повторные броски по критическому множителю и отдельные части критического урона. Это отдельный результат, приготовленный при угрозе и доступном подтверждении, который пользователь может выбрать, сверив попадание. [Половина](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/action-use/chat-attack.mjs#L361), [критический итог](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/action-use/chat-attack.mjs#L198), [обработчик кнопок](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/utils/chat.mjs#L434).
- **Нелетальный урон, лечение и временные ПЗ.** Обычный положительный итог уменьшает ПЗ, отрицательный восстанавливает их до максимума. Отдельного флажка `Lethal` в форме нет. `Nonlethal` ведёт отдельный счётчик, избыток сверх максимальных ПЗ поступает в обычную ветку урона. В карточке он может следовать из флажка действия, свойства оружия или правила минимального урона. При лечении флажок `Nonlethal` снижает только этот счётчик, `Dual Heal` — и обычные потери ПЗ, и нелетальный урон. Настройка клиента `dualHeal` задаёт его исходное значение (`false`). Временные ПЗ расходуются перед обычными ПЗ на оставшийся положительный урон и обычным лечением не восстанавливаются. Они отображаются на листе и в обратной связи. Флажка выдачи временных ПЗ в форме применения нет. При «Ранах и энергии» вместо соответствующих обычных опций показан `As Wounds`. [Применение к актёру](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L3910), [параметры формы](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/apply-damage-dialog.hbs#L54).
- **Защиты.** DR проверяет физическую часть и признаки обхода; ER уменьшает совпавшую энергетическую часть. Например, `silver` может обходить DR, а `fire` сопоставляется с устойчивостью к огню. Твёрдость — отдельная ветвь. Активная иммунность обнуляет часть только при проверенном полном совпадении её идентификаторов. Для смешанного урона есть незавершённая ветвь в коде. После защит учитывается ручное уменьшение, которое в превью пропускает части вне физической и энергетической категорий. Уязвимости выводятся списком из данных цели, но в расчёте `_refreshTarget` нет автоматического применения уязвимости. Множитель `×1.5` доступен вручную. Прямой вызов актёра без формы сам не рассчитывает DR/ER. EN `Energy Resistances` обозначает ограниченное уменьшение, тогда как иммунитет отменяет соответствующий урон. [Сопоставление DR/ER](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/apply-damage.mjs#L692), [иммунитет и расчёт](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/apply-damage.mjs#L765).
- **Типы.** В реестре PF1 `physical` — `slashing`, `piercing`, `bludgeoning`; `energy` — `fire`, `cold`, `electric`, `acid`, `sonic`; `misc` — `untyped`, `force`, `negative`, `positive`. `precision`, `nonlethal` и `areaOfEffect` — модификаторы реестра, у которых отдельная роль в выборе типа. Локализация не меняет ID. Принадлежность `positive` и `negative` к `misc` не выполняет автоматически инверсию лечения и урона для живых и нежити. В проверенных обработчиках знак задаёт источник применения. Типы и метки также используются в редакторе, карточках, выборах иммунитета и уязвимости. Названия пользовательских типов, материалов и обходов из реестра остаются данными мира. [Реестр](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/registry/damage-types.mjs#L66), [выбор типа](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/damage-type-selector.mjs#L90).

## Splash, BAB Override и заголовок боеприпаса

- `PF1.Splash` подписывает `action.splash` в редакторе и одноимённую метку свойств в карточке действия. Это булево значение с начальным `false`. Все чтения в исполняемом PF1 11.11 проверены: после сохранения оно добавляет метку, но не задаёт бросок касания, попадание, разброс, соседние цели, размещение области или формулу урона. Действия и шаблоны для подобных эффектов задаются отдельно. `PF1.WeaponTypeSplash` — другой ключ для подтипа оружия, его текущая подпись «Жидкостное» требует отдельного рассмотрения. «Урон брызгами» утверждён и предложен в следующую партию благодаря видимой метке карточки. [Флажок](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/item-action/action.hbs#L17), [метка](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/action-use/action-use.mjs#L1245), [Pathfinder Family, оружие и алхимический огонь](https://pathfinder.family/weapons).
- `PF1.BABOverride` — поле `bab` (`FormulaField`) конкретного действия. Пустое значение сохраняет БМА актёра; непустое выражение вычисляется с данными броска, результат записывается в локальное `attributes.bab.total`, затем в `@bab`. Допустимы число и формула, например `@attributes.bab.total + 5` для проверки. `rollAttack` подставляет его в часть `_bab`. Вычисление `min(3, ceil(@bab / 5) - 1)` использует уже заменённое значение. Например, переход от БМА 5 к 6 даёт одну последовательную атаку в профилях `standard`/`advanced` при полной атаке и выключенном `unchainedActionEconomy`. Если пользовательская формула числа атак использует `@bab`, она также видит замену. Число вручную заданных строк, одиночная атака и БМА в данных актёра не меняются. «Замена БМА» утверждена, внедрение в очереди редактора. [Поле](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/item-action/action.hbs#L83), [подстановка](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/components/action.mjs#L1078), [генерация атак](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/components/action.mjs#L1961), [формула последовательных атак](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L2498).
- `PF1.AmmunitionAbbr` используется в одном месте штатного интерфейса PF1 11.11 — заголовке `h3.ammo`, когда `usesAmmo` истинно. В исходном LESS ширина заголовка 160 px. Проверка пользователем подтверждает достаточную ширину для «Боеприпас». Изменена только строка системного слоя, старый вариант сохранён в истории словаря. `PF1.ModifierAbbr` («Мод.»), `PF1.AmmunitionType`, типы и ID боеприпасов остались прежними. Новую сборку с полным словом нужно визуально проверить отдельно от опубликованной 0.1.5. [Употребление](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/attack-roll-dialog.hbs#L153), [вёрстка](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/apps/attack-dialog.less#L30).

## Источники для таблиц

| Метка | Основание |
| --- | --- |
| UI | Назначение подписи в точных исходниках PF1. Русский вариант предложен для интерфейса |
| RU | «Сборник материалов по ролевой игре „Pathfinder“», библиографические сведения в реестре. Основные понятия: снижение урона, ПЗ и лечение, печатная с. 13 / PDF с. 14. Физические типы и сокращения Д/К/Р в главе о снаряжении, 149/150. Глава 7, твёрдость, 184/185. Глава 8, БМА и урон, 189/190, критические удары, 193/194, лечение, временные ПЗ и «Не смертельный урон», 199/200, метательное оружие с разбрызгиванием, 209/210. Проведение энергии и варианты «позитивная»/«негативная»: 121–122/122–123. Печатные и PDF-страницы сверены по колонтитулам. [Русская книга](https://drive.google.com/file/d/12bDq5ppWERwsM2xOppvLzT7VosCJET3T/view), [реестр](../licensing/SOURCES.md#русская-книга-правил-пользователя) |
| EN | *Pathfinder Roleplaying Game Core Rulebook*, sixth printing July 2013, главы 7–8 и Glossary. PDF по сохранённой ссылке не удалось скачать в текущей сессии, поэтому конкретные разделы сопоставлены с официальным Legacy PRD. Печатные и PDF-страницы английского экземпляра для этой партии не подтверждены. [Экземпляр](https://drive.google.com/file/d/1Fvp1p2SgLgPX4ITgpi8M29Mh8sz2aNsf/view?usp=drive_link), [Combat](https://legacy.aonprd.com/coreRulebook/combat.html), [Additional Rules](https://legacy.aonprd.com/coreRulebook/additionalRules.html), [Glossary](https://legacy.aonprd.com/coreRulebook/glossary.html) |
| Family | Сохранённый пользователем термин «Урон брызгами» проверен по позиции «Алхимический огонь» и описанию свойств оружия. [Оружие](https://pathfinder.family/weapons), [описание](https://pathfinder.family/weapons/description) |
| Решение | Пользовательский вариант или контекстное правило проекта. Для `Resistance` в способности существа — «Устойчивость», для заклинания и бонуса к испытанию — «Сопротивляемость». Новая подпись `EnRes` требует согласования для всех известных употреблений. [AGENTS.md](../../AGENTS.md), [словарь](../../terminology/glossary.json) |

## Перечень ключей и предложения

Префикс `PF1.` включён в ключи. `= EN` означает побайтово совпадающее значение Phenomen. «Сохранить» означает действующую корректную подпись либо сохранение до решения пользователя, «Предложение» — кандидат для согласования, «Очередь» — связанная существующая партия. Сохраняются подстановки, регистр технических ID и формулы. Реестр не включает общий перевод всех шаблонов листов, материалов, чата и настроек Foundry.

## 1. Бросок урона

| Ключ | EN | Phenomen | Вариант | Назначение | Источник | Другие контексты | Статус |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PF1.DamageBonus` | Damage Bonus | Бонус урона | Модификатор урона | Поле формулы damage-bonus допускает прибавку и штраф | UI, аналогия с Rolls.Bonus | Числовое поле Power Attack/Deadly Aim в редакторе | Предложение DH-01 |
| `PF1.DamageBonusHint` | e.g. 1d4[Fire] + 2 | = EN | напр. 1d4[Fire] + 2 | Пример формулы дополнительного урона | UI, формат №19 | Форма использования действия | Предложение DH-01 |
| `PF1.DamageAbility` | Damage Ability | Характеристика урона | Множитель характеристики | Селектор множителя вклада характеристики в урон | UI, EN | В форме действия; выбор самой характеристики отдельно | Предложение DH-01 |
| `PF1.Damage` | Damage | Урон | Урон | Заголовок и обычный итог урона | RU, EN | Чат, редактор, применение, настройки и лист | Сохранить |
| `PF1.DamageCritical` | Critical Damage | Критический урон | Критический урон | Отдельная строка критического итога | RU, EN | Карточка действия, подсказка броска | Сохранить |
| `PF1.CriticalConfirmation` | Critical Confirmation | Подтверждение | Подтверждение | Подпись броска подтверждения угрозы | EN, UI | Раскрываемые данные атаки | Сохранить |
| `PF1.CriticalMultiplier` | Critical Multiplier | Модификатор крит. удара | Модификатор крит. удара | Множитель критического урона | EN, UI | Редактор действия, Power Attack и оружие | Сохранить до редакторской партии |
| `PF1.BaseFormula` | Base Formula | = EN | Базовая формула | Обычные части damage.parts | UI | Редактор урона и лечения | Очередь редактора |
| `PF1.DamageFormulaHint` | e.g. sizeRoll(1, 8, @size) | = EN | напр. sizeRoll(1, 8, @size) | Пример формулы части; идентификаторы неизменны | UI, формат №19 | Обычная, критическая и неумножаемая части | Очередь редактора |
| `PF1.AddBaseInstance` | Add Base Instance | = EN | Добавить часть | Кнопка добавления обычной части формулы | UI | Редактор урона и лечения | Очередь редактора, DH-02 |
| `PF1.OnCritBonusFormula` | On-critical Bonus Formula | = EN | Формула добавки при крите | Формула части только для критического расчёта | EN, UI | Редактор действия и режимы ситуационных модификаторов | Очередь редактора |
| `PF1.NonMultBonusFormula` | Non-multiplying Bonus Formula | = EN | Формула неумножаемой добавки | Часть обычного броска без повторения в критических бросках | EN, UI | Редактор действия и режимы ситуационных модификаторов | Очередь редактора |
| `PF1.AddOnCritInstance` | Add On-critical Instance | = EN | Добавить часть при крите | Добавить формулу урона при критическом попадании | EN, UI | Редактор действия | Очередь редактора |
| `PF1.AddNonMultInstance` | Add Non-multiplying Instance | = EN | Добавить неумножаемую часть | Добавить часть, которая не повторяется в критических бросках | EN, UI | Редактор действия | Очередь редактора |
| `PF1.AbilityBonus` | Ability Bonus | = EN | Модификатор характеристики | Выбор характеристики и соседний множитель | EN, UI | Редактор урона и лечения | Очередь редактора |
| `PF1.MaxShort` | Max | = EN | Макс. | Короткая подпись предела вклада характеристики | UI | Редактор, общие числовые поля | Очередь редактора |
| `PF1.MaxAbilityHint` | Maximum ability score modifier allowed. Limit applied before multiplier. Unlimited if undefined. | = EN | Максимальный модификатор характеристики. Предел применяется до умножения. Пустое поле означает отсутствие предела. | Пояснение к ability.max | UI | Редактор урона и лечения | Очередь редактора |
| `PF1.SecondaryAttackAbilityMultiplier` | Secondary Attack Ability Multiplier | = EN | Множитель характеристики вторичной атаки | Отдельный множитель для вторичной естественной атаки | UI, EN | Редактор естественной атаки | Очередь редактора |

## 2. Бросок лечения

| Ключ | EN | Phenomen | Вариант | Назначение | Источник | Другие контексты | Статус |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PF1.HealBonus` | Heal Bonus | = EN | Модификатор лечения | Поле формулы damage-bonus при действии heal | RU, UI, аналогия с Rolls.Bonus | Родственное поле урона использует отдельный ключ | Предложение DH-01 |
| `PF1.HealBonusHint` | e.g. 1d6 + 6[Incredible Healer] | = EN | напр. 1d6 + 6[Incredible Healer] | Пример формулы лечения; помета в скобках сохраняется | UI, формат №19 | Форма использования действия | Предложение DH-01 |
| `PF1.Healing` | Healing | Лечение | Лечение | Заголовок и итог лечения | RU, EN | Карточка, редактор и форма применения | Сохранить |

## 3. Применение урона и лечения

| Ключ | EN | Phenomen | Вариант | Назначение | Источник | Другие контексты | Статус |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PF1.ApplyDamage` | Apply Damage | Применить урон | Применить урон | Заголовок формы и подсказка кнопки карточки | UI, RU | Карточки действий | Сохранить |
| `PF1.ApplyHealing` | Apply Healing | Применить лечение | Применить лечение | Заголовок формы и подсказка кнопки лечения | UI, RU | Карточки действий | Сохранить |
| `PF1.ApplyHalf` | Apply Half | Применить половину | Применить половину | Карточка передаёт половину с округлением вниз | UI, EN | Простая карточка урона/лечения и виджет урона действия | Сохранить |
| `PF1.Application.Damage.Instances` | Instances | = EN | Составляющие урона | Список сумм по типам; однотипные части могут объединяться | UI | Форма применения; родственные поля редактора | Предложение DH-02 |
| `PF1.Application.Damage.ReduceBy` | Reduce by | = EN | Уменьшить на | Ручное вычитание для каждой цели и общий ввод при нескольких | UI | В обоих режимах формы; отдельный ключ от DamRed | Предложение DH-02 |
| `PF1.Application.Damage.DualHeal` | Dual Heal | = EN | Лечение ПЗ и нелетального урона | Флажок применения к обоим значениям | RU, EN, UI | Клиентский default отдельным ключом | Предложение DH-02/04 |
| `PF1.Application.Damage.DualHealHint` | Heal both normal health and nonlethal. | = EN | Восстанавливает обычные ПЗ и уменьшает нелетальный урон. | Подсказка флажка; временные ПЗ не восстанавливаются | RU, EN, UI | Связано с настройкой DualHealDefault | Предложение DH-02/04 |
| `PF1.Application.Damage.AsWounds` | As Wounds | = EN | Применить к ранам | Флажок прямого изменения ран | UI, существующий Wounds | Вариант «Раны и энергия» | Предложение DH-02 |
| `PF1.Application.Damage.ApplyDamage` | Applied damage to {targets} target(s). | = EN | Урон применён. Число целей: {targets}. | Уведомление после успешных обновлений актёров | UI | Форма применения; {targets} — число | Предложение DH-02 |
| `PF1.Application.Damage.ApplyHeal` | Applied healing to {targets} target(s). | = EN | Лечение применено. Число целей: {targets}. | Уведомление после успешных обновлений актёров | UI, RU | Форма применения; {targets} — число | Предложение DH-02 |
| `PF1.Warning.NoActorSelected` | No actor(s) selected for the action. | = EN | Для действия не выбран ни один актёр. | Предупреждение без доступных получателей | UI | Также выбор актёров в других действиях и эффектах | Предложение после проверки общих контекстов |
| `PF1.Error.NoActorPermissionAlt` | You are not authorized to control actor "{name}" | = EN | У вас нет прав на управление актёром «{name}». | Применение от имени пользователя без права владельца | UI | Общие операции актёра; сохранить {name} | Предложение DH-02 |
| `PF1.Error.CommandParse` | Failed to parse chat command. | = EN | Не удалось разобрать команду чата. | Ошибка вычисления/обработки простой команды | UI | Команды /d и /h и родственные точки входа | Предложение DH-02 |
| `PF1.EnrichedText.Health.Damage` | Damage {value} {NL} | = EN | Урон {value} {NL} | Подпись ссылки @Damage с числом/формулой и опциональной меткой | UI, RU | Обогащённый текст и документы мира | Очередь ссылок, DH-04 |
| `PF1.EnrichedText.Health.Heal` | Heal {value} {NL} | = EN | Лечение {value} {NL} | Подпись ссылки @Heal с числом/формулой и опциональной меткой | UI, RU | Обогащённый текст и документы мира | Очередь ссылок, DH-04 |
| `PF1.EnrichedText.Health.NL` | NL | = EN | Нелет. | Короткая вставка при флаге nonlethal | UI, RU | Обе ссылки, сохранить смысл при лечении | Очередь ссылок, DH-04 |
| `PF1.EnrichedText.Subject` | Subject: {name} | = EN | Цель: {name} | Заголовок простой карточки, созданной для указанного актёра | UI | У других обогащённых ссылок та же подпись | Очередь ссылок |
| `PF1.EnrichedText.Errors.NoActors` | No valid actors found. | = EN | Подходящие актёры не найдены. | Предупреждение при обработке ссылки | UI | Общая функция поиска актёров | Очередь ссылок |

## 4. Типы урона и защитные механики

| Ключ | EN | Phenomen | Вариант | Назначение | Источник | Другие контексты | Статус |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PF1.DamRed` | Damage Reduction | Снижение урона | Снижение урона | Уменьшение физического урона при отсутствии обхода | RU, EN | Лист, форма применения, карточка защит | Сохранить |
| `PF1.EnRes` | Energy Resistances | Невоспр. к энергии | Устойчивость к энергии | Уменьшение совпавшей энергетической части | Решение, EN | Лист, форма применения и карточка защит | Предложение DH-03 |
| `PF1.DamImm` | Damage Immunities | Невоспр. к урону | Иммунитет к урону | Группа типов, полностью отменяющих совпавшую часть | RU, EN, UI | Лист, форма применения и выборщик | Предложение DH-03 |
| `PF1.DamVuln` | Damage Vulnerabilities | Уязвимость к урону | Уязвимость к урону | Группа типов уязвимости; отображается у цели | EN, UI | Лист, карточка и форма применения | Сохранить |
| `PF1.Hardness` | Hardness | Твердость | Твердость | Отдельный числовой предел защиты | RU, EN | Снаряжение, лист и форма применения | Сохранить |
| `PF1.Nonlethal` | Nonlethal | Нелетальный | Нелетальный | Отдельный счётчик или флаг изменения этого счётчика | RU, EN, UI | Лист, чат, редактор, снаряжение, реестр и форма применения | Сохранить до DH-04 |
| `PF1.Precision` | Precision | = EN | Точность | Модификатор типа в реестре, не основной тип | EN, UI | Выбор типа и карточка частей; «Урон от точности» вариант | Предложение DH-05 |
| `PF1.DamageType` | Damage Type | Тип урона | Тип урона | Заголовок выбора типов части | UI | Редактор действия и свойства | Сохранить |
| `PF1.DamageModifiers` | Damage Modifiers | = EN | Модификаторы урона | Заголовок модификаторов типа; в редакторе обозначает также материалы и обходы | UI | Выборщик типа и редактор действия | Предложение DH-05 |
| `PF1.DamageTypeCategory.physical` | Physical | = EN | Физический | Категория трёх физических типов | EN, UI | Выборщик типа | Предложение DH-05 |
| `PF1.DamageTypeCategory.energy` | Energy | = EN | Энергетический | Категория пяти энергетических типов | EN, UI | Выборщик типа | Предложение DH-05 |
| `PF1.DamageTypeCategory.misc` | Miscellaneous | = EN | Прочие | Категория остальных основных типов | UI | Выборщик типа | Предложение DH-05 |
| `PF1.DamageTypes.untyped.Label` | Untyped | = EN | Без типа | Тип урона без основной категории | UI | Реестр, карточки, селектор, окно применения | Предложение DH-05 |
| `PF1.DamageTypes.slashing.Label` | Slashing | = EN | Режущий | Физический тип slashing | RU, EN | Реестр, атаки, карточки, выбор защиты | Предложение DH-05 |
| `PF1.DamageTypes.slashing.Abbr` | S | = EN | Р | Сокращение режущего типа | RU, UI | Компактное отображение типа, сохранить ID | Предложение DH-05 |
| `PF1.DamageTypes.piercing.Label` | Piercing | = EN | Колющий | Физический тип piercing | RU, EN | Реестр, атаки, карточки, выбор защиты | Предложение DH-05 |
| `PF1.DamageTypes.piercing.Abbr` | P | = EN | К | Сокращение колющего типа | RU, UI | Компактное отображение типа, сохранить ID | Предложение DH-05 |
| `PF1.DamageTypes.bludgeoning.Label` | Bludgeoning | = EN | Дробящий | Физический тип bludgeoning | RU, EN | Реестр, атаки, карточки, выбор защиты | Предложение DH-05 |
| `PF1.DamageTypes.bludgeoning.Abbr` | B | = EN | Д | Сокращение дробящего типа | RU, UI | Компактное отображение типа, сохранить ID | Предложение DH-05 |
| `PF1.DamageTypes.fire.Label` | Fire | = EN | Огонь | Энергетический тип fire | RU, EN | Реестр, атаки, карточки, выбор защиты | Предложение DH-05 |
| `PF1.DamageTypes.cold.Label` | Cold | = EN | Холод | Энергетический тип cold | RU, EN | Реестр, атаки, карточки, выбор защиты | Предложение DH-05 |
| `PF1.DamageTypes.electricity.Label` | Electricity | = EN | Электричество | Энергетический тип electric | RU, EN | Реестр, атаки, карточки, выбор защиты | Предложение DH-05 |
| `PF1.DamageTypes.acid.Label` | Acid | = EN | Кислота | Энергетический тип acid | RU, EN | Реестр, атаки, карточки, выбор защиты | Предложение DH-05 |
| `PF1.DamageTypes.sonic.Label` | Sonic | = EN | Звук | Энергетический тип sonic | RU, EN | Реестр, атаки, карточки, выбор защиты | Предложение DH-05 |
| `PF1.DamageTypes.force.Label` | Force | = EN | Сила | Тип force в категории misc; возможна «Силовая энергия» | EN, UI | Реестр и селекторы; не характеристика Сила | Предложение DH-05 |
| `PF1.DamageTypes.positive.Label` | Positive | = EN | Положительная энергия | Тип positive в категории misc | RU, EN | Реестр и селекторы, не определяет знак применения | Предложение DH-04/05 |
| `PF1.DamageTypes.negative.Label` | Negative | = EN | Отрицательная энергия | Тип negative в категории misc | RU, EN | Реестр и селекторы, не определяет знак применения | Предложение DH-04/05 |
| `PF1.DamageTypes.areaOfEffect.Label` | Area of Effect | = EN | Урон по области | Модификатор AoE в реестре | UI | Выборщик типа, не флажок шаблона и не Splash | Предложение DH-05 |
| `PF1.Application.DamageResistanceSelector.DRTitle` | Damage Reduction Selection | = EN | Выбор снижения урона | Заголовок выбора DR | RU, UI | Лист и связанное окно свойств | Очередь выбора защит, DH-03 |
| `PF1.Application.DamageResistanceSelector.ERTitle` | Energy Resistance Selection | = EN | Выбор устойчивости к энергии | Заголовок выбора ER | Решение, UI | Лист и связанное окно свойств | Очередь выбора защит, DH-03 |
| `PF1.Application.DamageResistanceSelector.DamageAmount` | Amount | = EN | Величина | Колонка числового предела DR/ER | UI | Оба варианта выбора защит | Очередь выбора защит |
| `PF1.Application.DamageResistanceSelector.Bypassed` | Bypassed by | = EN | Обходится | Колонка признаков обхода DR | EN, UI | Выборщик на листе | Очередь выбора защит |
| `PF1.Application.DamageResistanceSelector.Resisted` | Against | = EN | Против | Колонка типа, который уменьшает ER | EN, UI | Выборщик на листе | Очередь выбора защит |
| `PF1.Application.DamageResistanceSelector.CombinationType` | Operator | = EN | Оператор | Колонка условия объединения двух значений | UI | Оба варианта выбора защит | Очередь выбора защит |
| `PF1.Application.DamageResistanceSelector.CombinationOr` | or | = EN | или | Подпись оператора выбора | UI | Оба варианта выбора защит | Очередь выбора защит |
| `PF1.Application.DamageResistanceSelector.CombinationAnd` | and | = EN | и | Подпись оператора выбора | UI | Оба варианта выбора защит | Очередь выбора защит |
| `PF1.Application.DamageResistanceSelector.CombinationFormattedOr` | {type1} or {type2} | = EN | {type1} или {type2} | Отображение двух альтернатив | UI | Лист, список защиты и форма применения | Предложение DH-03 |
| `PF1.Application.DamageResistanceSelector.CombinationFormattedAnd` | {type1} and {type2} | = EN | {type1} и {type2} | Отображение сочетания двух признаков | UI | Лист, список защиты и форма применения | Предложение DH-03 |
| `PF1.ImmuneTo` | Immune to {immunity} | = EN | Immune to {immunity} | Строка иммунитета к указанному типу, подстановка {immunity} | EN, UI | Карточка защит рядом с ER | Сохранить либо вынести в DH-03 при проверке формата |
| `PF1.VulnerableTo` | Vulnerable to {vulnerability} | = EN | Vulnerable to {vulnerability} | Строка уязвимости к указанному типу, подстановка {vulnerability} | EN, UI | Карточка защит рядом с ER | Сохранить либо вынести в DH-03 при проверке формата |

## 5. Общие элементы интерфейса

| Ключ | EN | Phenomen | Вариант | Назначение | Источник | Другие контексты | Статус |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PF1.Apply` | Apply | Применить | Применить | Кнопка отправки ApplyDamage и полной величины в простой карточке | UI | Общие формы и листы | Сохранить |
| `PF1.Bonus` | Bonus | = EN | Поправка | Числовой ввод в форме применения; тип выбирается при уроне | UI | Общие поля бонуса в других формах | Предложение после DH-02 и проверки употреблений |
| `PF1.ModifierType.untyped` | Untyped | = EN | Без типа | Нет специального типа у добавочного числа | UI | Классификация модификаторов, отдельно от DamageTypes.untyped.Label | Предложение после проверки употреблений |
| `PF1.Total` | Total | Всего | Всего | Подсказка итогового числа | UI | Карточка и общие суммы | Сохранить |
| `PF1.Tags` | Tags | Тэги | Тэги | Группа динамических меток обхода; действующая подпись «Тэги» | UI | Общие метки; редактура «Теги» отдельно | Сохранить до общей партии |
| `PF1.None` | None | Нет | Нет | Пустая опция множителя, тип или иной выбор по контексту | UI | Широко используется, в том числе в выборе защиты | Сохранить и проверить механику DH-02 |
| `PF1.Custom` | Custom | Пользовательские | Пользовательские | Раздел пользовательских типов | UI | Другие редакторы и списки | Сохранить |
| `PF1.Special` | Special | Особый | Особый | Свободное поле специальной защиты | UI | Другие листы, свойства записи | Сохранить |
| `PF1.AddEntry` | Add Entry | = EN | Добавить запись | Кнопка добавления защиты | UI | Общий элемент редакторов, уже в плане №16 | Существующая очередь |
| `PF1.Misc` | Miscellaneous | Разное | Разное | Группа встроенных флажков | UI | Общая форма, другие редакторы | Сохранить |
| `PF1.Conditionals` | Conditional Modifiers | Модификаторы состояний | Ситуационные модификаторы | Заголовок списка условий действия | Решение №19 | В том числе редактор; имена условий задаются пользователем | Утверждено, реализовано |
| `PF1.HeldMult` | Held (×{mult}) | = EN | Авто (×{mult}) | Наследуемый множитель характеристики | Решение №19 | Редактор множителя и Power Attack | Утверждено, реализовано |
| `PF1.MeasureTemplate` | Measure Template | Размер шаблона | Шаблон области | Флажок и вкладка шаблона области | Решение №19 | Редактор действия; размещение не подтверждено в №21 | Утверждено, реализовано |
| `PF1.RollMode` | Roll Mode | Режим бросков | Режим бросков | Подпись выбора режима броска | UI | Общие диалоги; варианты передаёт ядро | Сохранить |
| `PF1.Use` | Use | Использовать | Использовать | Отправка использования действия без атаки | UI | Другие действия | Сохранить |
| `PF1.HitPoints` | Hit Points | Очки здоровья | Пункты здоровья | Полный заголовок обычных ПЗ | Решение №16, RU | Лист и сводка повышения, оба контекста визуально подтверждены | Утверждено, реализовано |
| `PF1.HPShort` | HP | ПП | ПП | Короткая подпись пунктов прочности предмета | RU, UI | Сведения о прочности предмета, system.hp; на листе актёра используется HitPoints | Сохранить |
| `PF1.TempShort` | Temp. | Врем. | Врем. | Короткий заголовок временных значений | RU, UI | Листы персонажа и NPC, обычные ПЗ и энергия | Сохранить |
| `PF1.Current` | Current | Текущий | Текущий | Текущее значение ресурса | UI | Общий ключ | Сохранить |
| `PF1.Maximum` | Maximum | Максимум | Максимум | Верхний предел ресурса | UI | Общий ключ | Сохранить |
| `PF1.Wounds` | Wounds | Раны | Раны | Отдельный ресурс варианта правил | UI | Лист, настройки здоровья | Сохранить |
| `PF1.Vigor` | Vigor | Энергия | Энергия | Ресурс энергии в режиме ран; не тип урона | UI | Лист, настройки здоровья | Сохранить |
| `PF1.ActiveFeedback.Deltas.Health` | {value} Hit Points | = EN | {value} ПЗ | Всплывающая обратная связь об изменении обычных ПЗ | RU, UI | Изменение ПЗ и вне ApplyDamage | Очередь визуальной обратной связи |
| `PF1.ActiveFeedback.Deltas.TempHP` | {value} Temp. HP | = EN | {value} врем. ПЗ | Всплывающая обратная связь об изменении временных ПЗ | RU, UI | Изменение временных ПЗ и вне ApplyDamage | Очередь визуальной обратной связи |
| `PF1.ActiveFeedback.Deltas.Nonlethal` | {value} Nonlethal | = EN | {value} нелет. урона | Всплывающая обратная связь об изменении отдельного счётчика | RU, UI | Изменение счётчика и вне ApplyDamage | Очередь, DH-04 |
| `PF1.ActiveFeedback.Deltas.Wounds` | {value} Wounds | = EN | {value} ран | Всплывающая обратная связь ресурса ран | UI | Вариант «Раны и энергия» | Очередь визуальной обратной связи |
| `PF1.ActiveFeedback.Deltas.Vigor` | {value} Vigor | = EN | {value} энергии | Всплывающая обратная связь ресурса энергии | UI | Вариант «Раны и энергия» | Очередь визуальной обратной связи |
| `PF1.ActiveFeedback.Deltas.TempVigor` | {value} Temp. Vigor | = EN | {value} врем. энергии | Всплывающая обратная связь временной энергии | UI | Вариант «Раны и энергия» | Очередь визуальной обратной связи |
| `PF1.SETTINGS.DualHealDefault` | Dual Heal by default | = EN | Лечение ПЗ и нелетального урона по умолчанию | Клиентский флаг исходного значения Dual Heal | RU, EN, UI | Настройки PF1; действует и при прямом применении | Очередь настроек, DH-04 |
| `PF1.SETTINGS.DualHealDefaultHint` | Heal both hit points and nonlethal damage when healing hit points, as per the rule that magic and abilties heal both when normal hit points are healed (and as such resting is not affected). | = EN | При восстановлении ПЗ применяется и лечение нелетального урона. Это правило магии и способностей; отдых не затрагивается. | Подсказка настройки dualHeal | RU, EN, UI | Настройки PF1; связана с флажком формы | Очередь настроек, DH-04 |
| `PF1.NonApplicable` | N/A | Н/Д | Н/Д | Пустой выбор характеристики и ряда других неприменимых полей | UI | Редактор действия и прочие формы | Сохранить |
| `PF1.Multiplier` | Multiplier | Модификатор | Модификатор | Множитель в редакторе Power Attack | UI | Общее поле, отдельно от выбора доли применения | Сохранить |
| `PF1.Haste` | Haste | Ускорение | Ускорение | Флажок дополнительного броска | UI | Атака, формулы и описание эффектов | Сохранить |
| `PF1.PowerAttack` | Power Attack | Сокрушительный удар | Сокрушительный удар | Флажок черты, меняющей атаку и урон | UI | Действие, редактор и часть формулы | Сохранить |
| `PF1.DeadlyAim` | Deadly Aim | Убийственная меткость | Убийственная меткость | Флажок черты дистанционной атаки | UI | Действие, редактор и часть формулы | Сохранить |
| `PF1.Manyshot` | Manyshot | Залп | Залп | Флажок и подпись урона первого выстрела | UI | Действие и карточка атаки | Сохранить |
| `PF1.PrimaryAttack` | Primary Attack | Основная атака | Основная атака | Флажок основной естественной атаки | UI | Действие и редактор | Сохранить |
| `PF1.CustomRollDesc` | This roll uses a non-default formula | Этот бросок использует нестандартную формулу | Этот бросок использует нестандартную формулу | Подсказка нестандартной формулы карточки | UI | Общие броски | Сохранить |
| `PF1.DefenseDC` | Defense DC | = EN | СЛ защиты | Метка СЛ защиты от критического удара по Armor as DR | Проверка ширины | Карточка атаки при использовании варианта правил | Реализовано в №34, визуальная проверка ожидается. [Контекст](chat-cards.md#объём-задания-34-и-вопросы) |
| `PF1.AmmoRemaining` | Ammunition Remaining: {quantity} | = EN | Осталось боеприпасов: {quantity} | Подсказка количества в карточке атаки | UI | Чат и учёт боеприпасов | Очередь боеприпасов |
| `PF1.RecoverAmmunition` | Recover Ammunition | Восполнить боеприпасы | Восполнить боеприпасы | Кнопка восстановления количества | UI | Карточка атаки | Сохранить |
| `PF1.ForceRecover` | Recover (Force) | Восполнение (принудительно) | Восполнение (принудительно) | Принудительное восстановление | UI | Карточка атаки | Сохранить |
| `PF1.Subtypes.Item.loot.ammo.Single` | Ammunition | = EN | Боеприпас | Название подтипа добычи в единственном числе | UI, решение о заголовке столбца отдельно | Карточка атаки и предметы | Очередь боеприпасов |


### Унаследованные подписи общей формы атаки

Все остальные ключи общей формы и пять динамических подписей из исследования №19. Они используются при одновременном броске атаки, специальных действиях и связанных контекстах. [Исследование атаки](attack-roll.md).

| Ключ | EN | Phenomen | Вариант | Назначение | Источник | Другие контексты | Статус |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PF1.ApplyToAll` | Apply to all | = EN | Применить ко всем | Подсказка выбора одного боеприпаса для всех строк | UI, исследование №19 | Форма атаки | Сохранить |
| `PF1.Attack` | Attack | Атака | Атака | Общий заголовок атаки | UI, исследование №19 | Листы, редакторы, чат | Сохранить |
| `PF1.AttackRollBonus` | Attack Roll Bonus | Бонус проверки попадания | Бонус проверки попадания | Подпись бонуса атаки | UI, исследование №19 | Редактор и форма атаки | Сохранить |
| `PF1.CasterLevelCheck` | Caster Level Check | Проверка уровня заклинателя | Проверка уровня заклинателя | Флажок проверки уровня заклинателя | UI, исследование №19 | Лист и заклинательная атака | Сохранить |
| `PF1.CasterLevelOffset` | Caster Level Offset | Смещение уровня заклинателя | Смещение уровня заклинателя | Поправка уровня заклинателя | UI, исследование №19 | Настройки заклинательного действия | Сохранить |
| `PF1.Charge` | Charge | = EN | Атака с разбега | Ближний бой: переключатель разбега | UI, исследование №19 | Часть формулы атаки | Сохранить |
| `PF1.ConcentrationCheck` | Concentration Check | Проверка концентрации | Проверка концентрации | Флажок проверки концентрации | UI, исследование №19 | Листы, заклинательное действие | Сохранить |
| `PF1.Default` | Default | По умолчанию | По умолчанию | Подсказка боеприпаса по умолчанию | UI, исследование №19 | Другие поля выбора | Сохранить |
| `PF1.ExtraAttacks.FlurryAttack` | Flurry #{0} | = EN | Град ударов №{0} | Формат имени дополнительной атаки монаха | UI, исследование №19 | Лист и чат | Сохранить |
| `PF1.ExtraAttacks.Formula.LabelDefault` | Attack #{0} | = EN | Атака №{0} | Формат имени дополнительной атаки без подписи | UI, исследование №19 | Редактор, лист и чат | Сохранить |
| `PF1.Flanking` | Flanking | = EN | Взятие в тиски | Ближний бой: переключатель взятия в тиски | UI, исследование №19 | Часть формулы атаки | Сохранить |
| `PF1.FullAttack` | Full Attack | Полная Атака | Полная атака | Кнопка полной атаки | UI, исследование №19 | Форма атаки | Сохранить |
| `PF1.Held` | Held | Хват | Хват | Заголовок выбора хвата | UI, исследование №19 | Карточка и редактор | Сохранить |
| `PF1.HighGround` | High Ground | = EN | На возвышении | Ближний бой: переключатель преимущества высоты | UI, исследование №19 | Часть формулы атаки | Сохранить |
| `PF1.Name` | Name | Имя | Имя | Заголовок имён атак | UI, исследование №19 | Общая подпись имён | Сохранить |
| `PF1.NotSelected` | Not Selected | = EN | Не выбрано | Нет выбранной записи боеприпаса | UI, исследование №19 | Форма атаки | Сохранить |
| `PF1.PointBlankShot` | Point-Blank Shot | Стрельба вблизи | Стрельба вблизи | Флажок дистанционной черты | UI, исследование №19 | Часть формулы и черта | Сохранить |
| `PF1.RapidShot` | Rapid Shot | Быстрый выстрел | Быстрый выстрел | Флажок и название дополнительного выстрела | UI, исследование №19 | Часть формулы и черта | Сохранить |
| `PF1.Rolls.Bonus` | Check Bonus | = EN | Модификатор броска | Формула поправки к атаке | UI, исследование №19 | Употребляется в этой форме атаки | Сохранить |
| `PF1.Rolls.BonusHint` | e.g. 1d6[Inspiration] + 2[Aid] + 1 | = EN | напр. 1d6[Inspiration] + 2[Aid] + 1 | Пример формулы поправки | UI, исследование №19 | Общий диалог d20 | Сохранить |
| `PF1.Rolls.Check.Override` | Check Override | = EN | Замена d20 | Формула замены d20 | UI, исследование №19 | Общий диалог d20 и инициатива | Сохранить |
| `PF1.Rolls.Check.OverrideHint` | e.g. 2d20kl | = EN | напр. 2d20kl | Пример формулы замены d20 | UI, исследование №19 | Общий диалог d20 и инициатива | Сохранить |
| `PF1.SingleAttack` | Single Attack | Одиночная атака | Одиночная атака | Кнопка одиночной атаки | UI, исследование №19 | Форма атаки | Сохранить |
| `PF1.SpellLevelOffset` | Spell Level Offset | Смещение круга заклинаний | Смещение круга заклинаний | Поправка круга заклинания | UI, исследование №19 | Заклинательное действие | Сохранить |
| `PF1.WeaponHoldTypeOffhand` | Off-hand | Неведущая рука | Неведущей рукой | Подпись хвата oh | UI, исследование №19 | Карточки, редактор и ранний кэш | Сохранить |
| `PF1.WeaponHoldTypeOneHanded` | One-handed | = EN | Одной рукой | Подпись хвата 1h | UI, исследование №19 | Карточки, редактор и ранний кэш | Сохранить |
| `PF1.WeaponHoldTypeTwoHanded` | Two-handed | Двуручное | Двумя руками | Подпись хвата 2h | UI, исследование №19 | Карточки, редактор и ранний кэш | Сохранить |

## 6. Спорные термины и согласованные смежные подписи

| Ключ | EN | Phenomen | Вариант | Назначение | Источник | Другие контексты | Статус |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PF1.Splash` | Splash | = EN | Урон брызгами | Свойство действия, визуальная метка, не формула | Решение, Family, RU | Редактор и карточка чата | Утверждено, кандидат следующей партии |
| `PF1.WeaponTypeSplash` | Splash | Жидкостное | Жидкостное | Подтип оружия, отдельный от свойства действия | UI, Family | Карточки и редактор оружия | Очередь оружия, DH-05 |
| `PF1.BABOverride` | BAB Override | = EN | Замена БМА | Локальная формула БМА; может изменить последовательные атаки | Решение, UI | Редактор атакующего действия | Утверждено, очередь редактора |
| `PF1.AmmunitionAbbr` | Ammo | = EN | Боеприпас | Единственный заголовок столбца выбора боеприпасов | Решение №21 | В других штатных контекстах ключ не найден | Утверждено, редактура реализована |
| `PF1.ModifierAbbr` | Mod. | = EN | Мод. | Короткий заголовок столбца поправки атаки | Решение №19 и №21 | Форма использования действия | Утверждено, сохранено |

## Очередь по наблюдениям в Foundry

Точные ключи сопоставлены с существующей инвентаризацией. Статус отражает классификацию фактического отображаемого текста, а утверждённый вариант может ещё ожидать реализации. Похожие слова с другими ключами остаются в своих группах. [Инвентаризация](inventory.json), [план и очередь №16](plan.md#уточнение-очереди-по-наблюдениям-задания-16).

| Ключ | Группа аудита | Статус текста | Контекст |
| --- | --- | --- | --- |
| `PF1.Properties` | Общие элементы | Требует перевода | Заголовок в редакторе действия и карточках предметов. Общий ключ |
| `PF1.Splash` | Общие элементы | Требует перевода | Флажок и метка чата. Утверждён для следующей партии, см. раздел 6 |
| `PF1.TouchAttackShort` | Бой и действия | Контекст | Флажок touch в редакторе; краткая подпись касательной атаки, не отдельная кнопка расчёта урона |
| `PF1.BABOverride` | Бой и действия | Требует перевода | Формула bab. Согласовано для существующей очереди редактора, см. раздел 6 |
| `PF1.ExtraAttacks.Label` | Бой и действия | Требует перевода | Профиль и раздел дополнительных атак; ветви ExtraAttacks.* уже в аудите атаки |
| `PF1.AbilityBonus` | Характеристики | Требует перевода | Выбор характеристики и множителя в редакторе, см. раздел 1 |
| `PF1.BaseFormula` | Общие элементы | Требует перевода | Обычные части урона или лечения, см. раздел 1 |
| `PF1.MaxShort` | Общие элементы | Контекст | Поле ability.max у множителя. Отдельный ключ MaxAbilityHint |
| `PF1.AmmunitionType` | Предметы и снаряжение | Требует перевода | Тип боеприпаса в оружии, предметах и редакторе |
| `PF1.DefaultAmmo` | Предметы и снаряжение | Требует перевода | Боеприпас по умолчанию у оружия |
| `PF1.Capacity` | Предметы и снаряжение | Требует перевода | Вместимость боеприпасов у оружия |
| `PF1.Misfire` | Предметы и снаряжение | Требует перевода | Порог осечки в оружии и действии; также помета чата |
| `PF1.WeaponGroups` | Предметы и снаряжение | Требует перевода | Группы оружия в карточке и редакторе |
| `PF1.BaseTypes.Label` | Общие элементы | Требует перевода | Основные типы предмета; уже внесено в очередь по №16 |
| `PF1.Materials.Label` | Предметы и снаряжение | Требует перевода | Заголовок группы материалов |
| `PF1.Materials.Base` | Предметы и снаряжение | Требует перевода | Базовый материал |
| `PF1.Materials.Normal` | Предметы и снаряжение | Требует перевода | Основной материал; отдельный ключ от DamageType и иных общих Material |
| `PF1.Materials.Addon` | Предметы и снаряжение | Требует перевода | Дополнительные материалы. Отдельно существуют NormalOverride и AddonOverride |
| `PF1.AmmoType.arrow` | Предметы и снаряжение | Требует перевода | Вариант выбора типа боеприпаса в карточке и редакторе; внутренний ID сохраняется |
| `PF1.AmmoType.bolt` | Предметы и снаряжение | Требует перевода | Вариант выбора типа боеприпаса в карточке и редакторе; внутренний ID сохраняется |
| `PF1.AmmoType.repeatingBolt` | Предметы и снаряжение | Требует перевода | Вариант выбора типа боеприпаса в карточке и редакторе; внутренний ID сохраняется |
| `PF1.AmmoType.slingBullet` | Предметы и снаряжение | Требует перевода | Вариант выбора типа боеприпаса в карточке и редакторе; внутренний ID сохраняется |
| `PF1.AmmoType.gunBullet` | Предметы и снаряжение | Требует перевода | Вариант выбора типа боеприпаса в карточке и редакторе; внутренний ID сохраняется |
| `PF1.AmmoType.dragoonBullet` | Предметы и снаряжение | Требует перевода | Вариант выбора типа боеприпаса в карточке и редакторе; внутренний ID сохраняется |
| `PF1.AmmoType.dart` | Предметы и снаряжение | Требует перевода | Вариант выбора типа боеприпаса в карточке и редакторе; внутренний ID сохраняется |
| `PF1.AmmoType.siege` | Предметы и снаряжение | Требует перевода | Вариант выбора типа боеприпаса в карточке и редакторе; внутренний ID сохраняется |

## Исторические вопросы перед реализацией

- **DH-01.** Подтвердить подписи формул «Модификатор урона» и «Модификатор лечения», подсказки и название селектора «Множитель характеристики». Проверить общий ключ `DamageBonus` в редакторе Power Attack/Deadly Aim.
- **DH-02.** Подтвердить подписи применения и уведомления из таблицы. Уточнить по ручному прогону, как обозначить числовую поправку лечения и пустой множитель. Проверить разные пути половинного урона и ручное ×1.5.
- **DH-03.** Согласовать «Устойчивость к энергии» и «Иммунитет к урону» во всех штатных контекстах. Сравнить форму применения и карточку защит, где PF1 11.11 добавляет отдельные строки иммунитета и уязвимости в список ER. [Формирование карточки защит](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L3454).
- **DH-04.** Выбрать между сохранением «Нелетальный» и книжным вариантом «Несмертельный урон». Для типов энергии согласовать «положительная/отрицательная» либо «позитивная/негативная», с учётом употреблений на листе и в карточках.
- **DH-05.** Согласовать названия типов, сокращения Р/К/Д и варианты для `force`, `precision`, `areaOfEffect`. Название подтипа `WeaponTypeSplash` можно решить вместе с оружием.

Предлагаемый первый объём — поля формул броска, подписи и уведомления `ApplyDamage` и утверждённая метка `Splash`. Глобальные подписи, выборщики и типы добавлять после согласования и проверки их общих употреблений. Сценарии проверки описаны отдельно. [Реестр решений](../translation-review.md#урон-и-лечение--предложения-на-согласование), [чек-лист](../manual-testing.md#урон-и-лечение--сценарий-исследования-21).

## Проверка редакторской правки задания №21

В регрессионном тесте точный ключ заголовка возвращает «Боеприпас», а рядом сохраняются «Мод.», штатные поля боеприпасов и исходные строки `Splash` и `BABOverride`. Повторный аудит воспроизводится побайтово. Изменено одно рабочее значение, добавленных и удалённых ключей нет, покрытие сохраняется. Пройдены `npm run check`, 46 тестов, `npm run build`, `npm run check:release -- --tag v0.1.5` и `git diff --check`. Проверка нового заголовка в Foundry остаётся открытой.
