# Редактор действия, карточки и сводка — задание №69

Реализованы все 19 согласованных позиций. В словари добавлены 16 ключей. Для трёх подписей в чате использованы действующие ключи в конкретных местах вывода. Целевая среда — Foundry VTT 13, PF1 11.11, закреплённый Phenomen 13.351.54 и Little Helper 0.13.9. [Исходники аудита](sources.json) · [Английские ключи PF1][pf1-en] · [Английские ключи Little Helper][lh-en].

## Подписи и контексты

| Исходный ключ и владелец | English | Phenomen | Русский результат | Контекст и реализация |
| --- | --- | --- | --- | --- |
| `PF1.BABOverride` | BAB Override | BAB Override | Перезапись БМА | Слой PF1. Поле формулы `bab` у атакующего действия. Новое решение заменяет прежний кандидат «Замена БМА». Формула и вычисление сохраняются. [Шаблон][action] |
| `PF1.ExtraAttacks.Label` | Extra Attacks | Extra Attacks | Дополнительные атаки | Слой PF1. Подпись селектора режима и заголовок блока ручных и формульных атак. [Шаблон][extra-attacks] |
| `PF1.ExtraAttacks.Standard` | Iteratives | Iteratives | Последовательные атаки | Слой PF1. Подпись режима `standard` для атак за высокий БМА. Вариант `advanced` дополнительно допускает ручные и формульные атаки. [Настройка режимов][extra-config] |
| `PF1.PerAttack` | Per Attack | Per Attack | За каждую атаку | Слой PF1. Флажок `uses.perAttack` у расхода ресурса предмета в форме активации. Цена боеприпасов использует другой ключ. [Форма активации][activation] |
| `PF1.EnhancementBonusOverride` | Enhancement Bonus Override | Enhancement Bonus Override | Перезапись бонуса усиления | Слой PF1. Числовое поле `enh.value` для атаки или оружия с исходным усилением в заполнителе. [Шаблон][action] |
| `PF1.InheritAs` | Inherit ({inherited}) | Inherit ({inherited}) | Наследуется ({inherited}) | Слой PF1. Вариант с пустым значением в селекторах хвата и типа боеприпаса. Сохранена подстановка значения родителя. Оба контекста допускают «Наследуется (…)». [Хват][action] · [Боеприпасы][action-data] |
| `PF1.OnCritBonusFormula` | On-critical Bonus Formula | On-critical Bonus Formula | Формула дополнительного урона при критическом ударе | Слой PF1. Заголовок `damage.critParts` и вариант `crit` в селекторе ситуационного модификатора урона. [Шаблон урона][damage] · [Селектор][conditional] |
| `PF1.AddOnCritInstance` | Add On-critical Instance | Add On-critical Instance | Добавить компонент урона при критическом ударе | Слой PF1. Кнопка добавления строки в `damage.critParts`. [Шаблон урона][damage] |
| `PF1.NonMultBonusFormula` | Non-multiplying Bonus Formula | Non-multiplying Bonus Formula | Формула неумножаемого урона | Слой PF1. Заголовок `damage.nonCritParts` и вариант `nonCrit` в селекторе ситуационного модификатора урона. [Шаблон урона][damage] · [Селектор][conditional] |
| `PF1.AddNonMultInstance` | Add Non-multiplying Instance | Add Non-multiplying Instance | Добавить компонент неумножаемого урона | Слой PF1. Кнопка добавления строки в `damage.nonCritParts`. [Шаблон урона][damage] |
| `PF1.CasterLevelOffset` | Caster Level Offset | Смещение уровня заклинателя | Поправка к уровню заклинателя | Переопределение Phenomen. Поле `system.clOffset` в разделе «Поправки» и `cl-offset` в диалоге броска. [Редактор][offsets] · [Диалог броска][roll-offsets] |
| `PF1.SpellLevelOffset` | Spell Level Offset | Смещение круга заклинаний | Поправка к кругу заклинания | Переопределение Phenomen. Поле `system.slOffset` в разделе «Поправки» и `sl-offset` в диалоге броска. [Редактор][offsets] · [Диалог броска][roll-offsets] |
| Little Helper, буквальная метка элемента `.lil-cl` | CL ${cl} | Ключа нет | УЗ + исходное число | Контекст карточки. Используется `PF1.CasterLevelAbbr`, где Phenomen даёт CL, а наш слой уже даёт «УЗ». Системный ключ также подписывает цели УЗ по школам и сохраняет действующее значение. [Логика Little Helper][lh-card] · [Цели PF1][pf1-cl] |
| Little Helper, буквальная метка элемента `.lil-sl` | SL ${sl} | Ключа нет | Круг + исходное число, включая 0 | Контекст карточки. Используется действующий `PF1RU.Spell.Level`. У Little Helper обе метки зависят от видимости сообщения, прозрачности и идентификации. [Логика Little Helper][lh-card] |
| PF1, значение `ft` подстановки `units` в `PF1.MaxRangeNote` | Max range: {distance} {units} | Max range: {distance} {units}, `PF1.Distance.ftShort` — ft | Макс. дистанция: 5 фт. | Контекст форматирования метки в раскрытых свойствах и чате. Штатный пересчёт передаёт `ft` как ID. Форматтер использует `PF1.Distance.ftShort` только для этой пары ключа и единицы. Шаблон и обе подстановки сохранены. [Подготовка свойств][item-props] · [Пересчёт][distance] |
| `LittleHelper.QuickSkills.Title` | Quick Skills | Ключа нет | Избранные навыки | Словарь Little Helper. Заголовок блока сводки и название пункта настроек модуля. Заголовки редактора настроек навыков используют отдельные ключи. [Сводка и настройки][lh-skills] |
| `PF1.Subtypes.Item.class.base.Single` | Base Class | Base Class | Базовый класс | Слой PF1. Подтип `base` в сводке, свойствах и редакторе класса, создании документа и фильтре библиотеки. [Сводка][summary] · [Конфигурация][class-config] · [Редактор][class-sheet] · [Фильтр][class-filter] · [Создание][class-create] · [Свойства][class-props] |
| `PF1.LevelUp.Action` | Level Up | Level Up | Повысить уровень | Слой PF1. Кнопка повышения уровня в сводке, когда штатная логика допускает её показ. Заголовок мастера имеет собственный ключ. [Сводка][summary] · [Заголовок мастера][level-form] |
| `PF1.IdentifyCurseDC` | Identify Curse DC | Identify Curse DC | СЛ обнаружения проклятия | Переопределение Phenomen для ауры и боковой панели. Строка доступна ведущему у проклятого предмета. СЛ опознания остаётся самостоятельной строкой. Штатная СЛ обнаружения равна обычной СЛ плюс 10. [Аура][aura] · [Боковая панель][sidebar] · [Подготовка значений][item-sheet] |

Обработка заголовков чата запускается после завершения синхронных обработчиков `renderChatMessageHTML`. Она меняет префикс одиночного числового текста только у двух элементов, вставленных Little Helper в штатную шапку карточки PF1. Идентификаторы, формулы, описания и настройки видимости продолжают обрабатываться штатно. Для хвата сохранены варианты «Одной рукой», «Двумя руками» и «Неведущей рукой», а «По умолчанию» относится к самостоятельным ключам Default. [Подключение обработчика Little Helper][lh-hook] · [Решения проекта](../../AGENTS.md#редактор-действия-карточки-и-сводка--решения-69).

В штатной сводке колонка действия имеет ширину 64 px. На стенде русская кнопка занимала около 99 px и заходила в колонку иконок. Для полного русского листа ширина колонки класса может вырасти до 7,5 rem, а кнопка может переноситься по словам. В измеренном окне колонка занимает 120 px, кнопка — около 107 px. Заголовок и строки используют одну ширину. [Штатные размеры](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/less/sheets/common/item-list.less#L287).

## Очередь

Все согласованные позиции включены. В смежных контекстах найдены отдельные строки, требующие согласования.

| Область | Наблюдения |
| --- | --- |
| Дополнительные атаки | `PF1.ExtraAttacks.Advanced` — Iteratives + Custom, `PF1.ExtraAttacks.Custom` — Custom, `PF1.ExtraAttacks.Add` — Add Extra Attack, `PF1.ExtraAttacks.ModifierFormula` — Attack Modifier Formula и соседние подписи формульного режима. `LittleHelper.DataSources.BABIteratives` — BAB iteratives в источниках расчёта |
| Боеприпасы | `PF1.AmmunitionPerAttack` — Ammunition Cost (Per Attack), отдельный ключ |
| Сводка и классы | `PF1.LevelUp.Increase`, `PF1.LevelUp.Add` и `PF1.LevelUp.Chat.Header` относятся к мастеру и его отчёту. Соседние подтипы классов ведутся в очереди классов |
| Little Helper | `LittleHelper.QuickSkills.DefaultTitle`, `LittleHelper.QuickSkills.ActorTitle`, `LittleHelper.QuickSkills.DefaultSkills`, `LittleHelper.QuickSkills.NoneMatched` и `LittleHelper.Feature.summary-quick-skills.Label` используются отдельно от заголовка блока |
| Остальные этапы | Общие редакторы предметов, оружие, доспехи, боеприпасы, материалы и отдельные модули остаются в тематической очереди после 0.1.15 |

[Очередь наблюдений 0.1.15](post-release-0115.md#дальнейшая-очередь) · [План](plan.md).

## Проверки

| Проверка | Результат |
| --- | --- |
| Редактор действия | Стенд Chromium со штатными шаблонами и стилями PF1 11.11. При 520, 580, 800 и 1000 px проверены заголовки и кнопки трёх формул, доступность полей, типов и удаления, включая сочетание пяти типов. При 580 px поле типа занимает около 177 px. Русские подписи в селекторах хвата и дополнительных атак помещаются, значения вариантов сохранены. Вычисленный результат проверен с разметкой Little Helper и без неё |
| Заклинание и сводка | При 520 и 800 px проверены подписи и контрольные числа поправок в редакторе и диалоге броска, кнопка повышения, подтип класса и заголовок избранных навыков со стилями Little Helper. Для английского клиента подтверждены исходные подписи |
| Чат и проклятый предмет | На штатной карточке проверены «УЗ 4», «Круг 0», «Макс. дистанция: 5 фт.», сохранность произвольного текста и вывод без Little Helper. В двух штатных шаблонах проклятого предмета проверены отдельные СЛ |
| Регрессии 0.1.15 | Повторены стендовые сценарии формул урона, доспехов, длительности, времени сотворения и опознания из №68. Актуальный отчёт по ним хранится отдельно |
| Проект и сборка | `npm run check`, 118 автоматических тестов, сборка, `npm run check:release -- --tag v0.1.15`, повторный аудит и `git diff --check` прошли. В ZIP 39 файлов, отдельный манифест совпадает с архивным |

Ручной прогон в Foundry открыт. Статусы SYS-001–SYS-015 и других известных системных вопросов сохраняются. [Ручная проверка](../manual-testing.md#редактор-действия-карточки-и-сводка--задание-69).

[pf1-en]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/lang/en.json
[lh-en]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/lang/en.json
[action]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/item-action/action.hbs#L29
[extra-attacks]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/item-action/action.hbs#L140
[extra-config]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L2533
[activation]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/item-action/activation.hbs#L150
[action-data]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/component/action-sheet.mjs#L177
[damage]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/item-action/action.hbs#L250
[conditional]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/components/action.mjs#L1936
[offsets]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/spell.hbs#L347
[roll-offsets]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/attack-roll-dialog.hbs#L116
[lh-card]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/chat/card/header-enrichment.mjs#L13
[lh-hook]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/ancillary.mjs#L116
[pf1-cl]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/utils/internal.mjs#L148
[item-props]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-pf.mjs#L1614
[distance]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/utils/lib.mjs#L140
[lh-skills]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/actor/summary/quick-skills.mjs
[summary]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/actors/parts/actor-summary.hbs#L307
[class-config]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L145
[class-sheet]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/class.hbs#L97
[class-filter]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/compendium-browser/filters/class.mjs#L10
[class-create]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-create.mjs#L103
[class-props]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-class.mjs#L310
[level-form]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/level-up.mjs#L165
[aura]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-aura.hbs#L40
[sidebar]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-sidebar-aura.hbs#L10
[item-sheet]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-sheet.mjs#L253
