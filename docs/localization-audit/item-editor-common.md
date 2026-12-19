# Общие элементы редакторов предметов и карточек инвентаря — задание №70

**Дополнение №75.6.** В [№364–375](classes-features.md#изменения-связи-метки-и-скрипты--756) переведены подсказка «Скрыто», создание и начальное имя вызова, пояснения use, postUse, toggle и changeLevel. Остальные пояснения и редактор скрипта остаются за пределами партии. Далее приведён исходный отчёт №70.

Реализованы 32 согласованные позиции. Включены 22 первых перевода PF1, одно исправление Phenomen, восемь штатных ключей Little Helper и две собственные контекстные подписи. «фт.» уже берётся из действующей локализации в метке дальности. Несколько позиций объединяют одинаковые подписи в разных местах, в том числе два сообщения об отсутствии эффектов. Исходники сверены по PF1 11.11, Phenomen 13.351.54 и Little Helper 0.13.9. [Закреплённые версии](sources.json) · [Словарь PF1][pf1-en] · [Словарь Little Helper][lh-en].

## Подписи и контексты

Совпадение English и Phenomen означает, что исходная строка осталась английской. У Little Helper собственные строки и шаблоны, Phenomen их не предоставляет.

| Позиция и исходный ключ | English | Phenomen или прежний вывод | Русский результат и реализация | Контексты |
| --- | --- | --- | --- | --- |
| 1. `PF1.Enhancement` | Enhancement | Enhancement | Усиление, слой PF1 | Боковая панель оружия, экипировки и лист атаки, разбор предмета Little Helper. Поля «Бонус усиления» и «Перезапись бонуса усиления» используют отдельные ключи. [Оружие][weapon] · [Экипировка][equipment] · [Атака][attack] · [Разбор Little Helper][lh-theory] |
| 2. `PF1.Resizing` | Resizing | Resizing | Изменение размера, слой PF1 | Общий редактор размера оружия, экипировки, импланта и добычи. Флажок скрыт у народа. [Шаблон размера][size] |
| 3. `PF1.Artifact` | Artifact | Artifact | Артефакт, слой PF1 | Флажок свойства в редакторах оружия, экипировки, атаки, расходника, добычи, импланта и контейнера. [Оружие][weapon] · [Расходник][consumable] · [Контейнер][container] |
| 4. `PF1.Timeworn` | Timeworn | Timeworn | Изношенный, слой PF1 | Флажок технологического износа в тех же типах предметов. Штатный флажок Broken остаётся самостоятельным. [Расходник][consumable] · [Расчёт цены][item-price] |
| 5. `PF1.ProficientAttack` | Proficient (Attack) | Proficient (Attack) | Умение обращаться (атака), слой PF1 | Экипировка, поле принудительного владения для её атак. Обычный Proficient в оружии и листе атаки использует другой ключ. [Экипировка][equipment] · [Проверка владения][proficiency] |
| 6. `PF1.Cursed` | Cursed | Cursed | Проклятый, слой PF1 | Флажок ведущего в разделе ауры. СЛ опознания и СЛ обнаружения проклятия показаны отдельными строками. [Аура][aura] |
| 7. `PF1.Identifier` | Identifier | Identifier | Идентификатор, слой PF1 | Общий редактор `system.tag` для предметов и эффектов. Идентификаторы и технические подписи формул остаются исходными. [Шаблон идентификатора][tag] |
| 8. `PF1.Aura.Single` | Aura | Aura | Аура, слой PF1 | Аура предмета, боковая панель, таблица магических предметов, аура на листе призрака. Множественная форма «Ауры» отдельная. [Аура][aura] · [Боковая панель][sidebar] · [Таблица][magic-table] · [Призрак][haunt] |
| 9. `PF1.Aura.Strength.faint` | Faint | Faint | Слабая, слой PF1 | Слабая сила ауры при УЗ 1–5. [Справочник][aura-config] |
| 10. `PF1.Aura.Strength.moderate` | Moderate | Moderate | Умеренная, слой PF1 | Умеренная сила ауры при УЗ 6–11. [Справочник][aura-config] |
| 11. `PF1.Aura.Strength.strong` | Strong | Strong | Сильная, слой PF1 | Сильная сила ауры при УЗ 12–20. [Справочник][aura-config] |
| 12. `PF1.Aura.Strength.overwhelming` | Overwhelming | Overwhelming | Подавляющая, слой PF1 | Подавляющая сила ауры при УЗ 21 и выше. Те же четыре значения используются в редакторе и боковой панели через `aura.strengthLabel`. [Справочник][aura-config] · [Расчёт][aura-roll] |
| 13. `PF1.ScriptCalls.Name` | Script Calls | Script Calls | Вызовы скриптов, слой PF1 | Раздел вкладки «Продвинутый». Доступные категории определяет штатный реестр. [Вкладка][advanced] · [Реестр][registry] |
| 14. `PF1.ScriptCalls.Use.Name` | Use | Use | Использование, слой PF1 | Заголовок события `use`. Общая кнопка `PF1.Use` сохраняет «Использовать». [Реестр][registry] |
| 15. `PF1.ScriptCalls.PostUse.Name` | Post-Use | Post-Use | После использования, слой PF1 | Заголовок события `postUse`. [Реестр][registry] |
| 16. `PF1.ScriptCalls.Equip.Name` | Equip | Equip | Экипировка, слой PF1 | Заголовок события `equip`. [Реестр][registry] |
| 17. `PF1.ScriptCalls.ChangeQuantity.Name` | Change Quantity | Change Quantity | Изменение количества, слой PF1 | Заголовок события `changeQuantity`. [Реестр][registry] |
| 18. `PF1.ScriptCalls.ChangeLevel.Name` | Change Level | Change Level | Изменение уровня, слой PF1 | Заголовок события `changeLevel`. [Реестр][registry] |
| 19. `PF1.ScriptCalls.Implant.Name` | Implant | Implant | Имплантация, слой PF1 | Заголовок события `implant`. Тип документа остаётся «Имплантат». [Реестр][registry] |
| 20. `PF1.ScriptCalls.Toggle.Name` | Toggle | Toggle | Переключение, слой PF1 | Заголовок события `toggle`. [Реестр][registry] |
| 21. `PF1.UnidentifiedDescription` | Superficial Details | Superficial Details | Описание, слой PF1 | Редактор описания и раскрываемая карточка. [Редактор][description] · [Раскрытая строка][summary] |
| 22. `PF1.IdentifiedDescription` | Identified Properties | Identified Properties | Опознанные свойства, слой PF1 | Заголовок опознанного блока там же. PF1 выводит заголовки при наличии соответствующего блока и условий для показа. [Редактор][description] · [Раскрытая строка][summary] |
| 23. `LittleHelper.Info.Value` и `PF1.Value` | Value: {gp} gp / Value | Value: {gp} gp / Стоимость | Стоимость: {gp} зм. в словаре Little Helper. Базовое «Стоимость» сохранено | Денежная метка раскрытой карточки, заголовки инвентаря и содержимого контейнера, стоимость на боковой панели и в подсказке библиотеки. [Карточка][lh-summary] · [Инвентарь][inventory] · [Контейнер][container-contents] · [Подсказка][lh-directory] |
| 24. `LittleHelper.Info.HP` и `PF1.HPShort` | HP: {current} / {max} / HP | HP: {current} / {max} / ПП | ПП: {current}/{max} в Little Helper. Штатное «ПП» сохранено | Раскрытая карточка и боковая панель физического предмета. Подстановки и значок состояния предмета сохраняются. [Карточка][lh-summary] · [Панель][item-fields] |
| 25. `LittleHelper.Info.Hardness` и `PF1.Hardness` | Hardness: {hardness} / Hardness | Hardness: {hardness} / Твердость | Твёрдость: {hardness} в Little Helper и «Твёрдость» в переопределении Phenomen | Боковая панель предмета, метка карточки, одноимённая защита у актёра и транспорта, а также её подпись в расчёте урона. [Карточка][lh-summary] · [Панель][item-fields] · [Транспорт][vehicle] · [Урон][apply-damage] |
| 26. `LittleHelper.Info.Critical` | {range}/×{mult} Critical | {range}/×{mult} Critical | {range}/×{mult} Крит. удар, словарь Little Helper | Карточка предмета с атакой. Ярлык броска PF1 использует иной ключ `PF1.Critical`. [Карточка][lh-summary] · [Бросок][attack-roll] |
| 27. `Koboldworks.Missing.PF1.Qualities` | Qualities | Qualities | Свойства, словарь Little Helper | Заголовок группы уже имеющихся свойств оружия в раскрытой карточке. Названия свойств используют отдельный справочник. [Карточка][lh-qualities] |
| 28. `PF1.Distance.ftShort` в `PF1.MaxRangeNote` | ft | ft у Phenomen, уже «фт.» в нашем слое | фт., сохранён форматтер задания №69 | Числовая дальность в штатной метке свойств и чате. Единица в данных остаётся `ft`. [Подстановки PF1][get-chat-data] · [Решение №69](action-editor-sheet-labels.md#подписи-и-контексты) |
| 29. `LittleHelper.Info.Value`, `LittleHelper.Info.Currency`, исходные шаблоны с `{gp}` | gp | gp | зм., в двух денежных шаблонах Little Helper | Цена предмета и сумма валют контейнера. Формулы цены, деление на 100 и технический `gp` сохранены. Штатное `PF1.Currency.Abbr.gp` уже переведено. [Вычисление и шаблоны][lh-summary] |
| 30. `PF1.Value` в словарных метках | Value | Стоимость | Значение только в таблице и селекторе через `PF1RU.DictionaryFlags.Value` | Заголовок на вкладке «Продвинутый» и в открываемом оттуда селекторе. Ключи и значения строк, имя `system.flags.dictionary` и общий денежный перевод сохранены. [Таблица][advanced] · [Контекст селектора][entry] |
| 31. `LittleHelper.Warning.NoAEs` и `LittleHelper.Details.NoActiveEffects` | No active effects found. | No active effects found. | Нет активных эффектов, два ключа в словаре Little Helper | Вкладки подробностей актёра и предмета при пустом списке активных эффектов. [Актёр][lh-actor-effects] · [Предмет][lh-item-effects] |
| 32. Литерал в шаблоне Little Helper | No options available for item of this type. | No options available for item of this type. | Для предметов этого типа нет доступных настроек, `PF1RU.LittleHelper.NoItemOptions` в слое Little Helper | Строка блока Little Helper на вкладке «Продвинутый» только при отсутствии действий. Обработка выполняется после синхронной вставки, по точному тексту и месту. [Шаблон][lh-options] · [Вставка][lh-config] |

## Проверенные механические контексты

### Прочность, доступ к описанию и ауры

В Pathfinder Family в правилах повреждения волшебных предметов используется «пункты прочности». У предметов штатное `system.hp.value` показывает текущую прочность, `system.hp.base` участвует в расчёте максимума, а `system.hardness` задаёт твёрдость. У существ `PF1.HitPoints` остаётся «Пункты здоровья» и ПЗ. Для транспорта `PF1.Hardness` обозначает ту же защиту от повреждения. В транспортных шаблонах ПП не вводились. [Pathfinder Family][family-item-damage] · [Поля предмета][item-fields] · [Расчёт прочности][item-toughness] · [Транспорт][vehicle].

Для физического неопознанного предмета PF1 устанавливает `showUnidentifiedData` игроку, а ведущему доступны оба описания. Редактор и раскрытая строка используют флаги из документа и исходные условия шаблонов. У уже опознанного предмета показ отдельного заголовка в раскрытой строке зависит также от наличия обоих описаний. В исследованном Little Helper некоторые технические метки добавляются по собственной логике, включая критические параметры при наличии атаки. Обнаруженное поведение относится к стороннему модулю. Русификатор локализует подписи уже существующих меток и не создаёт или раскрывает скрытый блок описания. [Видимость для игрока][item-visibility] · [Контекст редактора][item-context] · [Карточка][summary] · [Метаданные Little Helper][lh-summary].

PF1 рассчитывает силу ауры из УЗ. При УЗ ниже 1 она равна нулю. СЛ опознания остаётся 15 + УЗ, а СЛ обнаружения проклятия на 10 выше. Подпись проклятия видна ведущему в двух ранее подтверждённых местах. [Расчёт силы][aura-roll] · [СЛ и видимость][item-context].

### Размер, технологический износ и владение

- `system.resizing` подставляет размер актёра в данные броска предмета, когда этот размер доступен. Для оружия, доспехов и щитов размер также учитывается при выборе весового множителя. Этот флажок относится к расчётному размеру предмета и сохраняет исходный размер в документе. [Данные броска][roll-size] · [Множитель веса][weight].
- `system.timeworn` — признак технологического износа. Проверенные штатные шаблоны показывают флажок в свойствах предмета без дополнительного условия технологической категории. PF1 учитывает отдельный коэффициент цены и снижает цену ещё сильнее для исчерпанного предмета с конечными зарядами. Broken вычисляется отдельной логикой и имеет собственный коэффициент цены. [Флажки][equipment] · [Цена][item-price].
- `system.proficient` принудительно считает владельца умеющим обращаться с конкретным предметом при его атаке. В экипировке обычный расчёт владения доспехами и щитами идёт по другому пути. Оружие и атаки подписывают тот же флажок ключом `PF1.Proficient`. Штраф за отсутствие владения добавляется в формулу атаки в штатном расчёте. [Экипировка][proficiency] · [Проверки актёра][actor-proficiency] · [Штраф][attack-penalty].
- `PF1.Sense.darkvision` остаётся «Ночное зрение», `PF1.ChangeFlags.SeeInDarkness` — «Темновидение». Числовое чувство и булев флаг остаются самостоятельными.

### События скриптов

| Технический ID | Доступность из штатного реестра | Момент вызова |
| --- | --- | --- |
| `use` | Атака, эффект, особенность, добыча, экипировка, имплант, расходник, заклинание, оружие | В штатном действии после подготовки бросков и перед списанием ресурса и отправкой сообщения. Без действия вызывается перед списанием зарядов и карточкой. Отмена сохраняется |
| `postUse` | Те же типы | После списания ресурсов и завершения вывода карточки, если карточка предусмотрена. Событие работает и у предмета без действия |
| `equip` | Оружие, экипировка, добыча | При изменении `equipped`. Получает `equipped: true` при экипировке и `false` при снятии. Создание экипированного и удаление экипированного предмета также вызывают событие |
| `changeQuantity` | Добыча, экипировка, оружие, имплант, расходник, контейнер | При отличающихся старом и новом количестве, включая создание с ненулевым количеством и удаление. Передаёт `quantity.previous` и `quantity.new` |
| `changeLevel` | Эффект, класс | После обнаруженного изменения `system.level`, с прежним и новым уровнем |
| `implant` | Имплант | При установке, снятии и соответствующих сценариях создания или удаления, передаёт `implanted` |
| `toggle` | Эффект, особенность | При включении или отключении эффекта либо изменении выключенности особенности. Штатные сценарии создания и удаления также могут вызвать событие. Используются исходные `state` и, где задано, `startTime` |

PF1 передаёт категорию из `data-category` в запись скрипта. Вызов ищет скрипты по этому ID. Переведены только заголовки. Пользовательские имена, код, макросы, переменные и технические параметры сохранены. [Реестр][registry] · [Создание скрипта][script-create] · [Вызов действия][script-action] · [Вызов без действия][script-item] · [Экипировка и количество][script-physical] · [Уровень и переключение][script-level] · [Имплантация][script-implant].

## Очередь

Для отдельного согласования остаются заголовок создания скрипта `PF1.ScriptCalls.Create`, пояснения `PF1.ScriptCalls.*.Info`, заголовок и кнопки редактора скрипта. В карточках Little Helper найдены соседние метки `AC`, `MDexAC`, `ACP`, `ASF`, `ItemCount`, `Subcontainers` и `Comparison`, а во вкладке настроек — подписи и пояснения под переключателями автоатаки, критического диапазона, режима броска и показа диалога. Свойства оружия продолжают выводиться по штатному справочнику. `PF1.Value` в окне ручного ввода ПЗ при повышении уровня — отдельный технический контекст, оставленный для партии мастера повышения уровня. [Раскрываемая карточка][lh-summary] · [Шаблон настроек Little Helper][lh-options] · [Мастер повышения уровня][level-health].

## Проверки

| Проверка | Результат |
| --- | --- |
| Общие редакторы | Chromium со штатными шаблонами и стилями PF1 11.11. При 460, 600 и 800 px проверены восемь вариантов оружия, экипировки, расходника, добычи, контейнера, атаки и импланта с Little Helper и без него. Подписи флажков, степень ауры, заголовки таблицы и категорий скриптов, а также сообщение об отсутствии настроек поместились. Прежних стилей хватило для отображения |
| Описания и ауры | Проверены опознанный и неопознанный предмет у ведущего и игрока, четыре степени ауры, заголовки редактора и раскрытой строки. У неопознанного предмета на клиенте игрока строка опознанного описания отсутствовала |
| Метки и Little Helper | Проверены таблица и селектор словарных меток, сохранность значений и ID событий. В Chromium проверены ПП, стоимость, твёрдость, критический удар, свойства, валюта контейнера, футы и оба пустых списка активных эффектов. На английском клиенте подтверждены исходные подписи |
| Проект и сборка | `npm run check`, 123 автоматических теста, сборка, `npm run check:release -- --tag v0.1.15`, повторный аудит и `git diff --check` прошли. В ZIP 39 файлов, отдельный манифест совпадает с архивным. В аудите 1364 из 2409 исходных ключей PF1 с русским текстом и 979 собственных ключей во всех слоях |

Ручная проверка в работающем мире Foundry остаётся открытой. Статусы SYS-001–SYS-015 сохраняются. [Сценарии ручной проверки](../manual-testing.md#редакторы-предметов-и-карточки-инвентаря--задание-70).

[pf1-en]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/lang/en.json
[lh-en]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/lang/en.json
[weapon]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/weapon.hbs
[equipment]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/equipment.hbs
[attack]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/attack.hbs
[size]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-size.hbs
[consumable]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/consumable.hbs
[container]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/container.hbs
[item-price]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-physical.mjs#L417
[proficiency]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-equipment.mjs#L269
[actor-proficiency]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/actor/actor-pf.mjs#L585
[attack-penalty]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/components/action.mjs#L1582
[aura]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-aura.hbs
[sidebar]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-sidebar-aura.hbs
[tag]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-tag.hbs
[magic-table]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/internal/table_magic-items.hbs
[haunt]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/actors/haunt-sheet.hbs#L20
[aura-config]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L2262
[aura-roll]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-pf.mjs#L655
[advanced]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-advanced.hbs
[registry]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/registry/script-call.mjs#L32
[description]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-description.hbs
[summary]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/actors/parts/actor-item-summary.hbs
[inventory]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/actors/parts/actor-inventory.hbs#L47
[container-contents]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-contents.hbs#L13
[item-fields]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-sheet.mjs#L392
[item-context]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-sheet.mjs#L239
[item-toughness]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-physical.mjs#L280
[item-visibility]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-physical.mjs#L532
[vehicle]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/actors/vehicle-sheet.hbs#L150
[apply-damage]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/apply-damage-dialog.hbs#L150
[get-chat-data]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-pf.mjs#L1616
[attack-roll]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/action-use/chat-attack.mjs#L175
[entry]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-sheet.mjs#L2525
[roll-size]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-pf.mjs#L1992
[weight]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-physical.mjs#L368
[script-create]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-sheet.mjs#L1713
[script-action]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/action-use/action-use.mjs#L1683
[script-item]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-pf.mjs#L1787
[script-physical]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-physical.mjs#L97
[script-level]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-pf.mjs#L1273
[script-implant]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-implant.mjs
[level-health]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/level-up/health.hbs#L63
[lh-summary]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/actor/items/item-summary-enhancer.mjs#L97
[lh-qualities]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/actor/items/item-summary-enhancer.mjs#L274
[lh-actor-effects]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/actor/details-tab/providers/active-effects.mjs#L76
[lh-item-effects]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/item/details-tab/providers/active-effects.mjs#L58
[lh-options]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/templates/item-config.hbs#L74
[lh-config]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/config/item-config.mjs#L70
[lh-theory]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/info/item/theory-dialog.mjs#L222
[lh-directory]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/platform/items/item-directory-tooltip.mjs#L106
[family-item-damage]: https://pathfinder.family/magicItems/damagingMagicItems
