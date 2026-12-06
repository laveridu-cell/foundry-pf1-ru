# Основные вкладки листа персонажа — задание №63

Партия подготовлена от объединённого [PR №54](https://github.com/laveridu-cell/foundry-pf1-ru/pull/54) для Foundry VTT 13 и PF1 11.11. Рабочая версия модуля 0.1.14. Типы существ утверждены по Pathfinder Family. Остальные подписи утверждены пользователем для указанных контекстов. [Типы существ Pathfinder Family][family] · [Закреплённый словарь PF1][upstream].

## Контексты

- «Ауры» относится к подписи списка на вкладке «Характеристики». Содержимое поля ауры зависит от документа. «Отрицательные уровни» также используется для пояснений штрафа к броскам и в подсказках. `common` и `varisian` берутся из общего справочника языков и используют те же подписи в селекторе. [Шаблон характеристик][traits] · [Реестры языков и типов][types] · [Пояснения штрафов][negative].
- Тринадцать ключей `PF1.CreatureTypes.*` заполняют `pf1.config.creatureTypes`. Плашки на полном листе получают подписи из черт актёра. Этот же реестр используется в редакторе типов предметов, селекторе и фильтре народов в справочнике. Подпись фильтра «Тип существа» и заголовок «Типы существ» уже локализованы. Булевы признаки актёра сверяются с ID `humanoid`, `undead` и `construct`. [Реестр][types] · [Плашки на листе][summary] · [Редактор][itemtype] · [Фильтр][racefilter] · [Подготовка значения][actor].
- «Бой», «Инвентарь» и «Особенности» передают в заголовок группы и кнопку фильтрации одну подпись `section.label`. `PF1.InventoryEquipment` также используется в «Бое» для быстрых действий экипировки. «Черты», «Классовые особенности» и «Особенности народа» отображаются и в группах «Боя», если соответствующие особенности вынесены на эту вкладку. Уже локализованный `PF1.Feats` подписывает штатный счётчик черт. «Разное» относится к трём конкретным семействам `attack`, `loot` и `feat`. [Конфигурация групп][sections] · [Общий шаблон фильтров][nav].
- «Доспехи и щиты» применяется также к разделу редактора доспехов и щитов. «Экипировка» используется и как подпись типа документа `TYPES.Item.equipment`. «Снаряжение» относится к группе и подтипу `loot.gear`. Отдельный `loot.ammo.Single` подписывает подтип и раздел боеприпасов в диалоге атаки. Остальные единственные формы подтипов остаются в очереди внутренних редакторов. [Редактор экипировки][equipment] · [Справочник предметов][lootfilter] · [Боеприпасы в диалоге атаки][ammo].
- «Валюта» используется также в контейнерах и окне передачи валюты. Сокращения `Currency.Abbr` подписывают графы, `Currency.Inline` выводит те же сокращения рядом с ценой, в том числе в окне передачи, подсказках цен, стартовом богатстве и стоимости компонента заклинания. `TotalItemValue` штатно форматирует только три суммы — `{gp}`, `{sp}`, `{cp}`. Платина есть отдельной графой. `CarryLabel` и `CarryLabelKg` получают числа, подготовленные системой для текущей единицы. [Подготовка стоимости][totals] · [Нагрузка][carry] · [Инвентарь][inventory].
- «Количество» перед числом берётся из контекстного `PF1RU.Features.Count` только у бейджа Little Helper в штатном заголовке «Особенностей». В PF1 этого бейджа нет. Переиспользован обработчик бейджа «Известно». Число, двоеточие и пробелы остаются значениями Little Helper. Без модуля бейдж не появляется. [Источник бейджа][helper].
- Типы способностей показываются в списке особенностей как сокращение, а в поле «Тип способности» редактора как полная форма с сокращением в скобках. В карточке и на боковой панели используются подписи того же типа. «Экстраординарная», «Сверхъестественная» и «Естественная» согласованы со словом «способность». «Псевдозаклинание» — самостоятельное существительное. [Подготовка списка][abilityrow] · [Поле редактора][feat] · [Подписи документа][featdoc].

Состав трёх групп проверен по `sheetSections.inventory`. Фильтры и значения создания документов использованы штатные. [Конфигурация инвентаря][inventoryconfig].

| Группа | Тип документа | Подтипы в группе |
| --- | --- | --- |
| Экипировка | `equipment` | `wondrous`, `other`, `clothing` |
| Снаряжение | `loot` | `gear`, `adventuring`, `tool`, `reagent`, `remedy`, `herb`, `animal`, `animalGear` |
| Вещи на продажу | `loot` | `tradeGoods`, `treasure` |

## Полный перечень изменённых ключей

58 первых переводов ключей PF1, одна редактура `TYPES.Item.equipment` («Снаряжение» → «Экипировка») и один контекстный ключ Little Helper. Для 58 исходных ключей английские подписи в закреплённой базе Phenomen совпадали с оригиналами.

### Характеристики и типы существ

| Ключ | Русская подпись |
| --- | --- |
| `PF1.Aura.Plural` | Ауры |
| `PF1.NegativeLevels` | Отрицательные уровни |
| `PF1.Language.common` | Всеобщий |
| `PF1.Language.varisian` | Варисийский |
| `PF1.CreatureTypes.aberration` | Аберрация |
| `PF1.CreatureTypes.animal` | Животное |
| `PF1.CreatureTypes.construct` | Конструкция |
| `PF1.CreatureTypes.dragon` | Дракон |
| `PF1.CreatureTypes.fey` | Фея |
| `PF1.CreatureTypes.humanoid` | Гуманоид |
| `PF1.CreatureTypes.magicalBeast` | Волшебный зверь |
| `PF1.CreatureTypes.monstrousHumanoid` | Гуманоидное чудовище |
| `PF1.CreatureTypes.ooze` | Жижа |
| `PF1.CreatureTypes.outsider` | Потустороннее существо |
| `PF1.CreatureTypes.plant` | Растение |
| `PF1.CreatureTypes.undead` | Нежить |
| `PF1.CreatureTypes.vermin` | Вредитель |

### Бой

| Ключ | Русская подпись |
| --- | --- |
| `PF1.Subtypes.Item.attack.weapon.Plural` | Атаки оружием |
| `PF1.Subtypes.Item.attack.natural.Plural` | Естественные атаки |
| `PF1.Subtypes.Item.attack.ability.Plural` | Классовые способности |
| `PF1.Subtypes.Item.attack.racialAbility.Plural` | Способности народа |
| `PF1.Subtypes.Item.attack.item.Plural` | Предметы |
| `PF1.Subtypes.Item.attack.misc.Plural` | Разное |

### Инвентарь, типы предметов и валюта

| Ключ | Русская подпись |
| --- | --- |
| `PF1.Currency.Label` | Валюта |
| `PF1.ArmorOrShield` | Доспехи и щиты |
| `PF1.InventoryEquipment` | Экипировка |
| `TYPES.Item.equipment` | Экипировка |
| `PF1.Subtypes.Item.loot.gear.Plural` | Снаряжение |
| `PF1.Subtypes.Item.loot.ammo.Plural` | Боеприпасы |
| `PF1.Subtypes.Item.loot.misc.Plural` | Разное |
| `PF1.Subtypes.Item.loot.tradeGoods.Plural` | Вещи на продажу |
| `PF1.Subtypes.Item.loot.gear.Single` | Снаряжение |
| `PF1.Subtypes.Item.loot.ammo.Single` | Боеприпасы |
| `PF1.BonusCarryMultiplier` | Дополнительный множитель грузоподъёмности |
| `PF1.CarryLabel` | Нагрузка: {lbs} фнт. |
| `PF1.CarryLabelKg` | Нагрузка: {kg} кг |
| `PF1.TotalItemValue` | Общая стоимость предметов: {gp} зм., {sp} см., {cp} мм. |
| `PF1.Currency.Abbr.pp` | пм. |
| `PF1.Currency.Inline.pp` | {value} пм. |
| `PF1.Currency.Abbr.gp` | зм. |
| `PF1.Currency.Inline.gp` | {value} зм. |
| `PF1.Currency.Abbr.sp` | см. |
| `PF1.Currency.Inline.sp` | {value} см. |
| `PF1.Currency.Abbr.cp` | мм. |
| `PF1.Currency.Inline.cp` | {value} мм. |

### Особенности и способности

| Ключ | Русская подпись |
| --- | --- |
| `PF1.Subtypes.Item.feat.classFeat.Plural` | Классовые особенности |
| `PF1.Subtypes.Item.feat.feat.Plural` | Черты |
| `PF1.Subtypes.Item.feat.trait.Plural` | Штрихи |
| `PF1.Subtypes.Item.feat.racial.Plural` | Особенности народа |
| `PF1.Subtypes.Item.feat.template.Plural` | Шаблоны |
| `PF1.Subtypes.Item.feat.misc.Plural` | Разное |
| `PF1.AbilityTypes.ex.Label` | Экстраординарная |
| `PF1.AbilityTypes.ex.Short` | Экс |
| `PF1.AbilityTypes.su.Label` | Сверхъестественная |
| `PF1.AbilityTypes.su.Short` | Св |
| `PF1.AbilityTypes.sp.Label` | Псевдозаклинание |
| `PF1.AbilityTypes.sp.Short` | Пс |
| `PF1.AbilityTypes.na.Label` | Естественная |
| `PF1.AbilityTypes.na.Short` | Ест |
| `PF1RU.Features.Count` | Количество |

## Проверка вёрстки

В русскоязычных штатных листах компактнее расположены фильтры и поле поиска. Длинные подписи полей грузоподъёмности могут переноситься по словам. «Количество» получает отдельную строку в заголовке группы при нехватке места. Правила применяются через действующую метку русской вёрстки полного листа. Разделы «Характеристики» и колонка типа способности используют штатную геометрию.

Стенд Chromium 156 использовал полные шаблоны PF1 11.11 и скомпилированный штатный Less. Проверены 48 сочетаний четырёх вкладок, персонажа и NPC, владельца и наблюдателя и трёх размеров. При замерах поле поиска занимало 182 px до правки и 145, 156 и 156 px после неё на ширинах 672, 800 и 1000 px. Текст фильтров остался целым, горизонтальной прокрутки у вкладок не появилось. На инвентаре проверены значения полей грузоподъёмности и контрольные строки «Нагрузка: 13.5 фнт.», «Нагрузка: 6.12 кг» и стоимость с тремя номиналами. Плашки всех 13 типов отрисованы на обоих листах, все ID и подписи сверены в шаблонах селектора и фильтра. Проверены колонки сокращений и бейджи с нулевым и ненулевым количеством. Отдельно проверены английский инвентарь и лист без Little Helper.

Стенд проверяет разметку и доступность элементов. Переключение штатных фильтров, сохранение данных и форматирование в действующем мире Foundry проверяются вручную.

## Статистика

После повторного аудита из 2409 исходных ключей русский текст есть у 1164. Ещё 1122 ожидают перевода, 113 требуют контекста и 10 являются техническими обозначениями. Из 58 первых переводов 10 раньше числились за уточнением контекста. Всего 758 собственных ключей, включая 748 из словаря PF1, два из ядра Foundry, один из Babele и семь контекстных. [Инвентаризация](inventory.json).

Стандартные проверки прошли, включая 104 теста и проверку сборки 0.1.14. ZIP содержит 36 файлов, внешний и архивный манифесты совпадают.

В отдельной очереди остаются полный справочник языков и подтипы существ, неподтверждённые подписи наподобие `Weightless Currency` и `Missing`, названия и описания документов и более широкая локализация внутренних редакторов. Ручная проверка в Foundry описана отдельно. [Сценарий проверки](../manual-testing.md#основные-вкладки-листа--задание-63).

[family]: https://pathfinder.family/bestiary/appendix/creatureTypes
[upstream]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/lang/en.json
[traits]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-traits.hbs
[types]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L2885
[negative]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/abstract/base-character.mjs#L518
[summary]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-summary.hbs#L56
[itemtype]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/parts/item-creature-type.hbs
[racefilter]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/compendium-browser/filters/race.mjs#L3
[actor]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L477
[sections]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L3336
[nav]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-item-nav-filters.hbs
[equipment]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/equipment.hbs#L160
[lootfilter]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/compendium-browser/filters/item.mjs#L113
[ammo]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/chat/attack-roll.hbs#L152
[totals]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/actor/actor-sheet.mjs#L269
[carry]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/actor/actor-sheet.mjs#L935
[inventory]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-inventory.hbs
[inventoryconfig]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L3433
[helper]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/actor/generic/item-counts.mjs#L9
[abilityrow]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/actor/actor-sheet.mjs#L3896
[feat]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/feat.hbs#L94
[featdoc]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/item/item-feat.mjs#L47
