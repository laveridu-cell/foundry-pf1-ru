# Настройки книги заклинаний и редактор действия — задание №59

В задании №62 отдельный флажок получил подпись «Психическое сотворение». Результаты пользовательской проверки компонентов и следующие шаги описаны отдельно. Ниже сохранено первоначальное исследование №59. [Результаты №62](post-release-0114.md#флажок-psychic-и-sys-015).

Рабочая версия модуля 0.1.13, Foundry VTT 13 и PF1 11.11. Партия добавляет **37 утверждённых подписей**: 35 первых переводов и два исправления Phenomen. Поля, формулы, расчёты и технические ID сохранены. [Исследование задания №58](post-release-0113.md) · [Ручная проверка](../manual-testing.md#настройки-книги-и-редактор-действия--задание-59).

## Флажок Psychic и вид магии

| Элемент | Поле и ключ | Потребители в PF1 11.11 | Решение |
| --- | --- | --- | --- |
| Вид магии «Психическая» | `spellbook.kind` и `PF1.Spellcasting.Type.Psychic` | Справочник видов магии используется в настройках книги, у класса и у расходников. `getSpellComponents` отдельно читает `kind` для правил отображения компонентов, например связки с сакральным фокусом. В проверенном методе ветка `kind === "psychic"` закомментирована | «Психическая» добавлено |
| Отдельный флажок Psychic | `spellbook.psychic` и `PF1.Psychic` | `createSpellbook` инициализирует флажок из вида магии класса. Миграция `_migrateActorSpellbookKind` читает его как запасной признак для старой книги без `kind`. Шаблон редактирует самостоятельное булево поле | Подпись `Psychic` сохранена до проверки фактического поведения |

У штатного `ItemSpellPF` при добавлении заклинания на актёра `_preCreate` вызывает статический `_adjustNewItem`. В нём заложена замена словесного и жестового компонентов мысленным и эмоциональным. Условие обращается к `this.spellbook`, хотя геттер `spellbook` принадлежит экземпляру. Запись в той же ветке указывает на `components.*` в `_source`, тогда как форма хранит `system.components.*`. По коду нельзя подтвердить действие переключателя на компоненты при обычном добавлении. Формулировка «Психическое сотворение» могла бы обещать более широкое действие. В отдельном прогоне следует проверить добавление нового заклинания и переключение уже заполненной книги. Если подтвердится только преобразование при добавлении, возможная подпись — «Психические компоненты у новых заклинаний».

Вариант `prestige` по-прежнему выводится как «Ассасин Красного Богомола» из Phenomen. `kind`, `psychic`, `prestige`, значения прогрессии и два переключателя авторасчёта сохранены. R-01–R-03 и системные вопросы остаются открытыми.

[Настройки книги][settings] · [Создание книги][create-book] · [Миграция][migration] · [Добавление заклинания][new-spell] · [Геттер книги][spellbook-getter] · [Отображение компонентов][components].

## Контексты общих подписей

- `PF1.BonusFormula` используется в двух полях настроек книги. `concentrationFormula` даёт поправку к концентрации, `cl.formula` — к уровню заклинателя. Подсказки самих полей используют отдельные ключи. Ключ «Формула модификатора» подходит обоим употреблениям.
- `PF1.AbilityBonus` выводится в редакторе действия в разделе урона или лечения. Рядом находятся характеристика `ability.damage`, множитель `ability.damageMult` и предел `ability.max`. «Модификатор характеристики» обозначает вклад в результат. Бонус к значению самой характеристики и поле `PF1.SpellSlotAbilityBonus` сохраняют свои подписи. Это уточняет отложенное решение задания №30.
- `PF1.Ammunition` — заголовок группы действия и подпись селектора предмета. `PF1.AmmunitionType` подписывает поля действия, предмета и добычи. `PF1.AmmunitionAbbr`, реестр типов боеприпасов и `PF1.DefaultAmmo` сохранены.
- `PF1.BaseFormula` и `PF1.AddBaseInstance` относятся к базовым компонентам урона. Кнопка добавляет пустой `damage.parts` с отдельной формулой и типами. Формулы критического урона используют другие ключи.
- `PF1.Offsets` относится к поправкам УЗ и круга на листе заклинания. `PF1.QuickCombat` — флажок показа предмета на вкладке Бой в общей боковой панели. `PF1.CastsPerDayUsedFormula` подписывает формулу расхода в действии и на листе заклинания. Поля стоимости пунктов и ячеек используют собственные ключи.

[Редактор действия и урона][action] · [Дистанция, длительность и расход в действии][activation] · [Лист заклинания][spell] · [Общая боковая панель][sidebar] · [Расход действия][spend].

## Дистанция, длительность и единицы

| Ключи или справочник | Где применяются |
| --- | --- |
| `PF1.Distance.melee`, `PF1.Distance.reach` | Варианты дистанции в редакторе и подписи действия. Штатный формат выводит их как категории. `PF1.Melee`, `PF1.Reach` и `PF1.WeaponProperty.Reach` имеют собственные контексты |
| `PF1.Distance.ft`, `PF1.Distance.mi` | Полные названия в выборе дистанции и реестре единиц, рядом с числовой формулой действия. Полные `PF1.Distance.m` и `PF1.Distance.km` остались прежними |
| `PF1.Time.Period.*.Label` | Селектор длительности и форматирование времени действия, в том числе карточка и редактор заклинания. У дня, месяца и года в исходном справочнике нет отдельных коротких ключей. «Постоянная» относится к периоду, независимый `PF1.Permanent` сохранён |
| `PF1.Distance.ftShort`, `PF1.Distance.mShort` | Тактические скорости, сводка актёра, передвижение и транспорт. Метки чувств, редактор скорости, расстояние предметов и ловушек. Дистанция действий, подсказки книги, дальность в атаке и чате, обогащённые строки дистанции |
| `PF1.Distance.miShort`, `PF1.Distance.kmShort` | Путевые скорости и листы транспорта. Короткие подписи в `measureUnitsShort` доступны форматированию диапазона; применение конкретного индекса зависит от штатного пересчёта |
| `PF1.Lbs`, `PF1.Kgs` | Подписи из `weightUnitsShort` в инвентаре, листах предметов и контейнеров, в том числе у веса содержимого, и в обогащённых строках веса в чате |

`PF1.RangeFormat` и `PF1.Time.Format` сохраняют подстановки, в которые PF1 передаёт значения и готовые подписи. В словарях изменился только отображаемый текст. ID `ft`, `mi`, `m`, `km`, `lbs`, `kg`, формулы, вычисление длительности и коэффициенты пересчёта сохранены.

### Отложенные строки нагрузки и системных настроек

`PF1.CarryLabel` (`Carrying {lbs} lbs`) и `PF1.CarryLabelKg` (`Carrying {kg} kg`) форматируют общий вес нагрузки в сводке инвентаря. Они сами включают единицы и не вызывают `PF1.Lbs` или `PF1.Kgs`. Оба шаблона сохранены с исходными подстановками. На согласование предлагаются «Несёт {lbs} фнт.» и «Несёт {kg} кг».

Подписи и пояснения настроек `PF1.SETTINGS.Units.*`, `PF1.SETTINGS.OverlandVariantL` и `PF1.SETTINGS.Houserules.CoinDivisorHint` — отдельные строки. Например, `PF1.SETTINGS.Units.ImperialWeight` содержит своё `lbs`, а пояснение веса монет определяет число монет на фунт. Подстановки от кратких ключей там нет. Эти полные формулировки остаются за пределами партии. В уже сохранённых описаниях, формулах и строках особой длительности текст также остаётся прежним.

[Реестры расстояния, веса и длительности][units] · [Чувства][senses] · [Редактор скорости][speed] · [Вес и скорость на листе][actor] · [Строка нагрузки][carry] · [Вес контейнера][container] · [Карточка атаки][chat-attack] · [Обогащённые строки в чате][enrichers] · [Настройки системы][system-settings].

## Проверка вёрстки

На неизменённых стилях и штатных шаблонах PF1 11.11 в Chromium 156 проверены **144 сочетания** раскрываемых настроек и **96 сочетаний** списка заклинаний на листах персонажа и NPC. Ширины — **672, 800 и 1000 px**, гарнитуры — Liberation Sans и DejaVu Sans. В настройках проверены четыре режима подготовки, автоматический и ручной расчёт и режим пунктов. В списках проверены владелец, наблюдатель, счётчики, многоточия, типы действий, выравнивание и отсутствие обрезания «Неограниченно».

В редакторах действия и заклинания проверены все три ширины, два сценария расхода, дистанция и длительность, выбор боеприпасов, модификатор характеристики, добавление базового урона, поправки и флажок «Вкладка Бой». «Добавить компонент базового урона» занимает две строки в проверенной гарнитуре. Подпись формулы расхода помещается в одну строку. В формах проверены доступность элементов и исходные ID и значения контрольных полей. В шаблоне карточки и редакторе чувств сверены числовая длительность и сокращения дистанции. Прогон использовал штатные шаблоны с тестовыми данными. Проверка в запущенной Foundry предстоит.

## Статистика и проверка сборки

Повторный аудит закреплённых PF1 и Phenomen: **1105 из 2409** ключей с русским текстом, **1171** ожидает перевода, **123** требуют контекста и **10** относятся к техническим обозначениям. Четыре краткие единицы перешли из «уточнения контекста» (`ft`, `mi`) и «технических обозначений» (`m`, `km`) в переведённые. Два исправления Phenomen не меняют счётчик наличия русского текста. Собственных ключей **695**. Пройдено **99 автоматических тестов**, ZIP содержит **35 файлов**. [Сводка](summary.md) · [Инвентаризация](inventory.json).

## Полный перечень реализованных ключей

### Настройки книги

| Ключ | Русская подпись | Слой |
| --- | --- | --- |
| `PF1.BonusFormula` | Формула модификатора | Дополнение PF1 |
| `PF1.Spellcasting.Type.Label` | Вид магии | Дополнение PF1 |
| `PF1.Spellcasting.Type.Arcane` | Мистическая | Дополнение PF1 |
| `PF1.Spellcasting.Type.Divine` | Сакральная | Дополнение PF1 |
| `PF1.Spellcasting.Type.Psychic` | Психическая | Дополнение PF1 |
| `PF1.Spellcasting.Type.Alchemy` | Алхимическая | Дополнение PF1 |
| `PF1.SpellbookName` | Название книги заклинаний | Дополнение PF1 |
| `PF1.AutoSpellClassLevelOffset.Formula` | Поправка к уровню класса | Дополнение PF1 |
| `PF1.NoCastingAbilityLimit` | Игнорировать ограничение по характеристике | Дополнение PF1 |
| `PF1.Spellcasting.Progression.Label` | Прогрессия заклинаний | Дополнение PF1 |
| `PF1.AutoSpellClassLevelOffset.InfoBox` | Если престиж-класс изменяет уровень класса для расчёта заклинаний, укажите поправку здесь. Например, `@classes.mysticTheurge.level` | Дополнение PF1 |
| `PF1.RequiresAutoSlots` | Требуется включить авторасчёт ячеек заклинаний. | Дополнение PF1 |
| `PF1.AutoSlotIncompatible` | Требуется выключить авторасчёт ячеек заклинаний. | Дополнение PF1 |
| `PF1.Spellcasting.Progression.Hint` | Высокая — до 9-го круга.`<br>`Средняя — до 6-го круга.`<br>`Низкая — до 4-го круга. | Дополнение PF1 |

### Дистанция и длительность

| Ключ | Русская подпись | Слой |
| --- | --- | --- |
| `PF1.Distance.melee` | Ближний бой | Дополнение PF1 |
| `PF1.Distance.reach` | Зона досягаемости | Дополнение PF1 |
| `PF1.Distance.ft` | Футы | Дополнение PF1 |
| `PF1.Distance.mi` | Мили | Дополнение PF1 |
| `PF1.Time.Period.inst.Label` | Мгновенная | Дополнение PF1 |
| `PF1.Time.Period.day.Label` | Дн(ей) | Дополнение PF1 |
| `PF1.Time.Period.month.Label` | Месяц(ев) | Дополнение PF1 |
| `PF1.Time.Period.year.Label` | Год(лет) | Дополнение PF1 |
| `PF1.Time.Period.perm.Label` | Постоянная | Дополнение PF1 |

### Краткие единицы измерения

| Ключ | Русская подпись | Слой |
| --- | --- | --- |
| `PF1.Distance.ftShort` | фт. | Дополнение PF1 |
| `PF1.Distance.miShort` | ми. | Дополнение PF1 |
| `PF1.Distance.mShort` | м | Дополнение PF1 |
| `PF1.Distance.kmShort` | км | Дополнение PF1 |
| `PF1.Lbs` | фнт. | Исправление Phenomen |
| `PF1.Kgs` | кг | Исправление Phenomen |

### Редакторы действия и заклинания

| Ключ | Русская подпись | Слой |
| --- | --- | --- |
| `PF1.Ammunition` | Боеприпасы | Дополнение PF1 |
| `PF1.AmmunitionType` | Тип боеприпасов | Дополнение PF1 |
| `PF1.AbilityBonus` | Модификатор характеристики | Дополнение PF1 |
| `PF1.BaseFormula` | Базовая формула | Дополнение PF1 |
| `PF1.AddBaseInstance` | Добавить компонент базового урона | Дополнение PF1 |
| `PF1.Offsets` | Поправки | Дополнение PF1 |
| `PF1.QuickCombat` | Вкладка Бой | Дополнение PF1 |
| `PF1.CastsPerDayUsedFormula` | Формула расхода суточных применений | Дополнение PF1 |

[settings]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-spellbook.hbs#L50
[create-book]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L2654
[migration]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/migration.mjs#L1455
[new-spell]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/item/item-spell.mjs#L26
[spellbook-getter]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/item/item-spell.mjs#L372
[components]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/item/item-spell.mjs#L436
[action]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/item-action/action.hbs#L195
[activation]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/item-action/activation.hbs#L39
[spell]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/spell.hbs#L335
[sidebar]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/parts/item-sidebar-inputs.hbs#L63
[spend]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/components/action.mjs#L653
[units]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L1497
[senses]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/senses-selector.mjs#L92
[speed]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/speed-editor.mjs#L64
[actor]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/actor/actor-sheet.mjs#L172
[carry]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/actor/actor-sheet.mjs#L937
[container]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/item/container-sheet.mjs#L78
[chat-attack]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/action-use/chat-attack.mjs#L307
[enrichers]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/chat/text-enrichers.mjs#L1075
[system-settings]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/settings.mjs#L154
