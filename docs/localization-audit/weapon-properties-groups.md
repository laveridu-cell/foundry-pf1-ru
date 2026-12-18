# Свойства и группы оружия · №72.1 и №72.2

Foundry VTT 13 · PF1 11.11 · Phenomen 13.351.54 · Little Helper 0.13.9 · русификатор 0.1.15 после PR №66.

Переведены 22 свойства, 17 групп и два заголовка. В словарь PF1 добавлено 40 переводов. В слое исправлений Phenomen заголовок «Свойства оружия» приведён к множественному числу. Таблица отражает текущий слой в колонке «Наш слой». Предложения №72.1 сохранены для сравнения. Позиции 42–63 приведены только для контекста. [Проверки реализации](#8-проверка-реализации-722).

| Раздел | Позиции | Что важно |
| --- | --- | --- |
| [Свойства](#1-свойства-оружия) | 1–22 | Один флажок непосредственно влияет на результат урона, один на форму, остальные 20 служат метками |
| [Группы](#2-группы-оружия) | 23–39 | Одно оружие может состоять в нескольких группах |
| [Заголовки и подсказки](#3-заголовки-подсказки-и-фильтры) | 40–63 | Заголовки №40–41 общие для редакторов и фильтров |
| [Замеры](#5-размещение-в-карточке) | 580–1000 px | Штатный перенос целых флажков на стенде сохранил полные названия |
| [Источники](#6-источники-и-границы-проверки) · [Решения](#7-варианты-на-этапе-721) | | Отдельно выделены редакторские предложения |

**Обозначения.** К — русская книга, Ф — Pathfinder Family, Г — утверждённая терминология проекта, Б — подходящая подпись Phenomen, П — интерфейс PF1, Л — Little Helper. А, У, Т, Д и В обозначают английские правила. **Р** означает, что точная русская подпись в данном контексте не подтверждена. Источники после Р обосновывают смысл или основу слова. «—» означает отсутствие значения в слое. В таблицах сохранены регистр ID и написание ключей. «Ё» в русских названиях восстановлена.

## 1. Свойства оружия

[Справочник PF1][config] задаёт ключи для флажков `system.properties.<ID>`. В столбце «Записей» указано число документов с включённым флагом из 457 штатных записей типа `weapon`. В столбце «px» приведена ширина флажка вместе с первоначальным вариантом подписи №72.1 на стенде (§5), округлённая вверх. **Метка** означает, что PF1 выводит и фильтрует значение, но отдельной автоматизации описанного правила по этому флагу не найдено. Связанные поля действий и эффекты предмета могут работать независимо.

| № | Ключ | ID / поле | English | Phenomen | Наш слой | Предложение | Источник | Влияние | Записей | px | Контекст |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `PF1.WeaponProperty.Automatic` | `ato` | Automatic | Automatic | Автоматическое | Автоматическое | Р · Т | Метка | 14 | 121 | Полуавтоматический режим или очередь по линии. Флажок не строит линию и не списывает очередь. |
| 2 | `PF1.WeaponProperty.Blocking` | `blc` | Blocking | Blocking | Блокирующее | Блокирующее | Ф1 · У | Метка | 11 | 109 | В бою с упором на защиту даёт +1 к КБ как щит. |
| 3 | `PF1.WeaponProperty.Brace` | `brc` | Brace | Brace | Упираемое | Упираемое | К3, Ф1 · А | Метка | 23 | 88 | При подготовленной встрече атаки с разбега успешное попадание наносит двойной урон. |
| 4 | `PF1.WeaponProperty.Deadly` | `dea` | Deadly | Deadly | Смертельное | Смертельное | Ф1 · У | Метка | 3 | 101 | При добивающем ударе +4 к урону только для расчёта СЛ испытания Стойкости против смерти. |
| 5 | `PF1.WeaponProperty.Distracting` | `dst` | Distracting | Distracting | Отвлекающее | Отвлекающее | Ф1 · У | Метка | 6 | 108 | +2 к Блефу для финта в бою. |
| 6 | `PF1.WeaponProperty.Double` | `dbl` | Double | Double | Двустороннее | Двустороннее | К2, К3, Ф1 · А | Метка | 17 | 107 | Можно сражаться двумя концами с правилами боя двумя оружиями. Не задаёт хват и не создаёт вторую атаку. |
| 7 | `PF1.WeaponProperty.Disarm` | `dis` | Disarm | Disarm | Разоружающее | Разоружающее | К3, Ф1 · А | Метка | 34 | 118 | +2 к проверке боевого манёвра разоружения. |
| 8 | `PF1.WeaponProperty.Finesse` | `fin` | Finesse | Finesse | Фехтовальное | Для фехтования | Р · К4, Ф3, А | Метка | 99 | 122 | Допускает черту «Фехтование» при её условиях. Например, рапира. Флаг не подменяет Силу Ловкостью. |
| 9 | `PF1.WeaponProperty.Fragile` | `frg` | Fragile | Fragile | Хрупкое | Хрупкое | Ф1 · У | Метка | 10 | 71 | Натуральная 1 обычно ломает оружие, уже сломанное уничтожается. Исключения для качественного и магического оружия. |
| 10 | `PF1.WeaponProperty.Grapple` | `grp` | Grapple | Grapple | Захватывающее | Захватывающее | Ф1 · У | Метка | 9 | 123 | После подтверждённого критического попадания возможна попытка захвата свободным действием с особыми ограничениями. |
| 11 | `PF1.WeaponProperty.Improvised` | `imp` | Improvised | Improvised | Импровизированное | Импровизированное | К2, Ф1 · А | Метка | 1 | 147 | Предмет используют как оружие. Обычный штраф −4 за отсутствие владения не выводится из imp. Есть миграция старых данных. |
| 12 | `PF1.WeaponProperty.Monk` | `mnk` | Monk | Monk | Монашеское | Монашеское | К3, Ф1 · А | Метка | 37 | 99 | Подходит для града ударов монаха. Выбор группы monk независим. |
| 13 | `PF1.WeaponProperty.NonLethal` | `nnl` | Non-lethal | Non-lethal | Несмертельное | Несмертельное | К3, Ф1 · А | Урон | 8 | 116 | Оружие наносит нелетальный урон. Прямое чтение при обработке урона и передаче признака в чат. Вариант «Нелетальное» см. §7. |
| 14 | `PF1.WeaponProperty.Performance` | `prf` | Performance | Performance | Постановочное | Постановочное | Ф1 · У | Метка | 13 | 114 | +2 к проверке боевого выступления, вызванной атакой или манёвром этим оружием. |
| 15 | `PF1.WeaponProperty.Reach` | `rch` | Reach | Reach | Длинное | Длинное | К2, К3, Ф1 · А | Метка | 41 | 73 | Меняет доступные для атаки клетки, обычно исключая соседние. Сам флажок не меняет зону досягаемости. |
| 16 | `PF1.WeaponProperty.Scatter` | `sct` | Scatter | Scatter | Рассеивающее | Рассеивающее | Ф1 · У | Метка | 9 | 113 | Для огнестрельного оружия возможна стрельба дробью по конусу. У конкретной модели сверять описание. Отдельно от Splash. |
| 17 | `PF1.WeaponProperty.SemiAutomatic` | `sma` | Semi-automatic | Semi-automatic | Полуавтоматическое | Полуавтоматическое | Р · Т | Метка | 7 | 152 | Обычный выстрел либо дополнительный выстрел при полной атаке по правилам Rapid Shot, со штрафом и ограничениями. |
| 18 | `PF1.WeaponProperty.SlowFiring` | `slf` | Slow-firing | Slow-firing | Низкая скорострельность | Медленно стреляющее | Р · Т | Метка | 13 | 168 | На применение уходит полный раунд. Нельзя выполнять последовательные атаки от высокой БМА. |
| 19 | `PF1.WeaponProperty.Sunder` | `snd` | Sunder | Sunder | Разрушающее | Для разрушения | Р · К4, Д | Метка | 1 | 124 | Метка манёвра разрушения. У Flambard при владении +4 против оружия с деревянной рукоятью или древком. Не универсальный бонус. |
| 20 | `PF1.WeaponProperty.Special` | `spc` | Special | Special | Особое | Особое | Р · Г, П | Метка | 73 | 63 | Особое правило смотреть в описании конкретного оружия. Отдельное поле от категории Martial. |
| 21 | `PF1.WeaponProperty.Thrown` | `thr` | Thrown | Thrown | Метательное | Метательное | К2, Ф1, Г · А | Форма | 0 | 101 | Оружие можно метать. Участвует в выборе видимости хвата. Не задаёт тип действия, дистанцию или группу thrown. |
| 22 | `PF1.WeaponProperty.Trip` | `trp` | Trip | Trip | Сбивающее | Сбивающее | К3, Ф1 · А | Метка | 48 | 93 | Для сбивания с ног. В случае ответного сбивания можно выронить оружие и остаться на ногах. |

### Проверка действия флажков

В [справке PF1][help] свойства в целом описаны как информационные. По коду есть два уточнения.

1. **№13, `nnl`.** В [ChatAttack.addDamage][damage] достаточно флага предмета либо параметра действия `nonlethal`. Меняются признак и подпись результата. [Кнопка в чате][card] передаёт тег `nonlethal`, который учитывается при [применении урона][apply]. Отдельно действует правило минимального урона. В изолированном вызове с исходным уроном 6, без флага действия, поочерёдно проверены все 22 флага. Только `nnl` переключил признак, число осталось 6. Пример — Sap. При [создании отдельной атаки][copy] PF1 копирует действия и группы, но в списке копируемых полей нет объекта `properties`. Нельзя обещать перенос `nnl` с исходного оружия на новую атаку.
2. **№21, `thr`.** В [подготовке редактора][ranged] в обычной ветви достаточно `weaponSubtype === "ranged"` либо включённого `thr`, чтобы [скрыть выбор хвата][held]. Для `firearm` и `heavy` результат всегда положительный, для `siege` он зависит от `direct` / `indirect`. Проверено на семи сочетаниях с флагом и без него. В самой форме отдельной атаки видимость хвата [зависит от естественной атаки][attack]. Переключение метки не заменяет настройку броска.
3. **№11, `imp`.** [Миграция][migration] помечает старое `weaponType = improv` как импровизированное. Это запись флага при преобразовании старых данных. В [проверке владения][prof] по нему штраф не начисляется.
4. Отдельных `Hint`, `Description` или `data-tooltip` у самих 22 флажков нет. Их короткие пояснения в таблице — пересказ правил для согласования. [Редактор][form] перебирает названия из конфигурации. Блок скрывается при `showUnidentifiedData`. [Боковая панель][side] получает включённые названия из [getLabels][labels]. Неизвестный ID в этом методе остаётся текстом ID. Не переводить содержимое описаний, пользовательские записи или названия документов.

## 2. Группы оружия

[Справочник групп][groups] задаёт варианты массива `system.weaponGroups`. Они не определяют категорию владения, подтип оружия или хват из [№71](weapon-armor-ammunition.md). Столбец «Записей» считает вхождения ID в те же 457 документов. Числа по строкам не суммируются до числа предметов.

| № | Ключ | ID / поле | English | Phenomen | Наш слой | Предложение | Источник | Записей | Контекст |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 23 | `PF1.WeaponGroup.axes` | `axes` | Axes | Axes | Топоры | Топоры | К1, Ф2 | 25 | Включает, например, Handaxe. |
| 24 | `PF1.WeaponGroup.bladesHeavy` | `bladesHeavy` | Blades, Heavy | Blades, Heavy | Тяжёлые клинки | Тяжёлые клинки | К1, Ф2 | 37 | Longsword и Flambard. Слово «тяжёлые» не задаёт массу. |
| 25 | `PF1.WeaponGroup.bladesLight` | `bladesLight` | Blades, Light | Blades, Light | Лёгкие клинки | Лёгкие клинки | К1, Ф2 | 41 | Rapier и Dagger. Слово «лёгкие» не обозначает подтип light. |
| 26 | `PF1.WeaponGroup.bows` | `bows` | Bows | Bows | Луки | Луки | К1, Ф2 | 6 | Включая составные луки. |
| 27 | `PF1.WeaponGroup.close` | `close` | Close | Close | Тычковое | Тычковое | К1, Ф2 | 32 | Например, Sap и Fighting Fan. Не общее название всего оружия ближнего боя. |
| 28 | `PF1.WeaponGroup.crossbows` | `crossbows` | Crossbows | Crossbows | Арбалеты | Арбалеты | К1, Ф2 | 19 | В том числе ручные и многозарядные. |
| 29 | `PF1.WeaponGroup.double` | `double` | Double | Double | Двустороннее | Двустороннее | К1, Ф2 | 20 | Quarterstaff. Группа double и свойство dbl могут различаться. |
| 30 | `PF1.WeaponGroup.firearms` | `firearms` | Firearms | Firearms | Огнестрельное оружие | Огнестрельное оружие | Ф1, Г · В | 72 | Ручное и осадное огнестрельное оружие. Название подтверждено, состав группы сверяется по В. |
| 31 | `PF1.WeaponGroup.flails` | `flails` | Flails | Flails | Гибкое | Гибкое | К1, Ф2 | 28 | Цепы и родственное оружие, например Heavy Flail. Книжное «Гибкое» шире буквального «Цепы». |
| 32 | `PF1.WeaponGroup.hammers` | `hammers` | Hammers | Hammers | Молоты | Молоты | К1, Ф2 | 25 | Включает также булавы, например Heavy Mace. |
| 33 | `PF1.WeaponGroup.monk` | `monk` | Monk | Monk | Монашеское | Монашеское | К1, Ф2 | 37 | Kama и Quarterstaff. Не даёт классовую особенность. |
| 34 | `PF1.WeaponGroup.natural` | `natural` | Natural | Natural | Естественное | Естественное | К1, Ф2 | 0 | Укусы, когти и другие естественные атаки. В выборке только документы weapon. |
| 35 | `PF1.WeaponGroup.polearms` | `polearms` | Polearms | Polearms | Древковое | Древковое | К1, Ф2 | 23 | В том числе Guisarme. Группа самостоятельна относительно копий. |
| 36 | `PF1.WeaponGroup.siegeEngines` | `siegeEngines` | Siege Engines | Siege Engines | Осадные машины | Осадные машины | К5 · В | 0 | Название машин подтверждено книгой. Фильтр ищет ID группы, а не категорию siege. |
| 37 | `PF1.WeaponGroup.spears` | `spears` | Spears | Spears | Копья | Копья | К1, Ф2 | 28 | Spear и Trident. Одно оружие может входить сразу в несколько групп. |
| 38 | `PF1.WeaponGroup.thrown` | `thrown` | Thrown | Thrown | Метательное | Метательное | К1, Ф2, Г | 56 | Dagger и Trident. Не требуется наличие свойства thr. |
| 39 | `PF1.WeaponGroup.tribal` | `tribal` | Tribal | Tribal | Племенное оружие | Племенное оружие | Р · В | 7 | Например, дубинка, кинжал, копьё и ручной топор. Краткий вариант «Племенное». |

### Воин и документы PF1

- По К1 и А, с 5-го уровня «Мастерство владения оружием» даёт воину +1 к атакам и урону выбранной группы. На 9-м, 13-м и 17-м уровнях добавляется группа и растут прежние бонусы. При пересечении берётся наибольший. Правило также охватывает манёвры этим оружием и ЗБМ против разоружения и разрушения такого оружия.
- В К1 и Ф2 перечислены одни и те же 14 базовых групп. [Запись Weapon Training][training] содержит **16** названий, включая Siege engines и Tribal. Отдельной строки Firearms там нет. Конфигурация PF1 и расширенный список В содержат **17**. Текст классовой особенности не является источником списка формы. У записи нет готового изменения или скрипта для вычисления бонуса. Автоматического начисления за сам выбор группы в проверенной версии PF1 не найдено.
- [Подготовка данных][traits] разделяет стандартные ID и пользовательские строки, сохраняет исходный массив и строит наборы и имена. [Общая форма][groupform] нужна оружию и отдельной атаке. [Селектор][open] получает заголовок из `PF1.WeaponGroups` и дополняет его именем документа. Для 17 вариантов доступен поиск по названию и ID, в том числе `bladesLight`. Действуют [пользовательские записи][custom] и штатная кнопка сохранения.
- У Quarterstaff есть свойство `dbl` и группа `double`. В целом их частоты различаются, 17 и 20. Dagger состоит в `bladesLight`, `thrown` и `tribal`, но из свойств имеет только `fin`. У 56 предметов есть группа `thrown`, флагов `thr` в выборке нет. Нулевые результаты `natural` и `siegeEngines` не исключают их из справочника. Выборка документов оружия не включает отдельные атаки и машины других типов.

## 3. Заголовки, подсказки и фильтры

Позиции 40–41 входят в основную партию. Остальные строки приведены для проверки границ. У вариантов групп нет индивидуальных всплывающих пояснений. Общие подсказки фильтра, селектора и поле пользовательского ввода перечислены отдельно. В №53 два HTML-переноса сохранены буквально.

| № | Ключ | ID / поле | English | Phenomen | Наш слой | Предложение | Источник | Контекст |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 40 | `PF1.WeaponProperties` | `system.properties` | Weapon Properties | Свойство оружия | Свойства оружия | Свойства оружия | Г, П | Заголовок флажков и фильтра. Предлагается множественное число. |
| 41 | `PF1.WeaponGroups` | `system.weaponGroups` | Weapon Groups | Weapon Groups | Группы оружия | Группы оружия | К1, Ф2, П | Поле, боковая панель, заголовок селектора и фильтр. |
| 42 | `PF1.Properties` | `labels.properties` | Properties | Properties | Свойства | Свойства | Г | Боковой список отмеченных свойств и соседний общий раздел предмета. |
| 43 | `PF1.Artifact` | `system.artifact` | Artifact | Artifact | Артефакт | Артефакт | Г | Отдельный признак предмета. |
| 44 | `PF1.Timeworn` | `system.timeworn` | Timeworn | Timeworn | Изношенный | Изношенный | Г | Отдельный признак предмета. |
| 45 | `PF1.Misc` | `misc` | Miscellaneous | Разное | — | Разное | Б | Следующий заголовок редактора. |
| 46 | `PF1.Proficient` | `system.proficient` | Proficient | Умение обращаться | — | Умение обращаться | Б | Владение, вне 22 свойств. |
| 47 | `Koboldworks.Missing.PF1.Qualities` | `weapon-qualities` | Qualities | — | Свойства | Свойства | Г, Л | Раздел в раскрытой карточке Little Helper. |
| 48 | `PF1.SearchFilterPlaceholder` | `choice-query / search / filter` | Search filter… | Search filter… | Поиск… | Поиск… | Г | Поиск варианта, группы в селекторе или документа. |
| 49 | `PF1.All` | `AND` | All | Все | — | Все | Б | Все выбранные условия. Общий ключ. |
| 50 | `PF1.Any` | `OR` | Any | Any | — | Любой | Р · П | Любой из выбранных вариантов. В class.hbs то же слово должно согласовываться с «мировоззрение». Только контекстный кандидат. |
| 51 | `PF1.FilterBooleanOperatorHint` | `boolean` | Switch between requiring an item to match all filters, or any single one. | Switch between requiring an item to match all filters, or any single one. | — | Переключить режим поиска по всем выбранным условиям или по любому из них. | Р · П | Подсказка кнопки «Все / Любой» для всей библиотеки. |
| 52 | `PF1.FilterNoChoices` | `no-choices` | No matching choices found. | No matching choices found. | — | Нет подходящих вариантов. | Р · П | Поиск внутри списка вариантов. |
| 53 | `PF1.CompendiumBrowser.ActiveFilters` | `clear-filter` | `Active Filters<br><br>Click to clear` | `Active Filters<br><br>Click to clear` | — | `Активные фильтры<br><br>Нажмите, чтобы сбросить` | Р · П | Подсказка счётчика активных условий раздела. Сохранить HTML. |
| 54 | `PF1.CompendiumBrowser.ClearFilters` | `reset` | Clear Filters | Clear Filters | — | Сбросить фильтры | Р · П | Общая кнопка браузера. |
| 55 | `PF1.CompendiumBrowser.ReloadPacks` | `reload` | Reload Packs | Reload Packs | — | Перезагрузить библиотеки | Р · П | Общая кнопка браузера. |
| 56 | `PF1.TotalItems` | `itemCount` | {count} Total Items | {count} Total Items | — | Всего предметов: {count} | Р · П | Общий счётчик. Проверить другие типы документов. |
| 57 | `PF1.FilteredItems` | `filteredItemCount` | {count} Filtered Items | {count} Filtered Items | — | После фильтрации: {count} | Р · П | Число результатов. |
| 58 | `PF1.LoadingItemsFromIndexes` | `loadingInfo` | Loading {items} items from {indexes} indexes… | Loading {items} items from {indexes} indexes… | — | Загрузка предметов из индексов… Предметов: {items}, индексов: {indexes} | Р · П | Индикатор загрузки. Сохранить обе подстановки, проверить соседние браузеры. |
| 59 | `PF1.Custom` | `custom` | Custom | Пользовательские | — | Пользовательские | Б | Заголовок своих групп. |
| 60 | `PF1.Application.TraitSelector.NoCustomEntries` | `custom-tag-list` | No custom entries. | No custom entries. | Нет пользовательских записей. | Нет пользовательских записей. | Г | Нет своих групп. |
| 61 | `PF1.Application.TraitSelector.CustomPlaceholder` | `custom` | Enter custom entry | Enter custom entry | Добавить свою запись | Добавить свою запись | Г | Ввод своей группы. |
| 62 | `PF1.Application.TraitSelector.CustomHint` | `custom` | Add new entries with enter or semicolon (;). Hitting backspace twice when input is empty removes last item. | Add new entries with enter or semicolon (;). Hitting backspace twice when input is empty removes last item. | Добавляйте записи клавишей Enter или точкой с запятой (;). Двойное нажатие Backspace в пустом поле удаляет последнюю запись. | Добавляйте записи клавишей Enter или точкой с запятой (;). Двойное нажатие Backspace в пустом поле удаляет последнюю запись. | Г | Инструкция общего селектора. |
| 63 | `PF1.UpdateItem` | `submit` | Update Item | Обновить предмет | — | Обновить предмет | Б | Кнопка подтверждения в редактируемом селекторе. |

## 4. Библиотеки и Little Helper

1. [Браузер предметов][browser] регистрирует [WeaponPropertyFilter и WeaponGroupFilter][filters] для типа `weapon`. Первый проверяет ключ объекта `system.properties` и исключает явное `false`. Второй проверяет вхождение в массив `system.weaponGroups`. Оба строят списки из конфигурации, поэтому доступны даже значения без примеров. Поле групп отдельной атаки не делает её результатом этих фильтров.
2. [Фильтр][checkbox] сортирует варианты по локализованным подписям. Внутренний поиск сравнивает `label`. Поиск по ID предусмотрен в [селекторе групп][search], в фильтре библиотеки полагаться на него нельзя. При данных в виде массива или объекта исходный режим — все выбранные варианты (AND), переключение — любой (OR). [Общие элементы][filterform] и [счётчики][browserform] не требуют новых ключей для каждого свойства.
3. В исходных YAML просмотрены все 457 документов `type: weapon` из [weapons-and-ammo][pack] (391), [technology][techpack] (43) и [items][items] (23). Для каждого ID из двух справочников вызван штатный `applyFilter` на тестовом представлении каждого документа, всего 17 823 сочетания. Результаты совпали с прямой проверкой данных. Контрольный тип `attack` исключён. Отдельно проверены AND, OR и выключенный флаг. Это проверка метода, без запуска индексатора мира.
4. [Little Helper 0.13.9][lh] в раскрытой карточке оружия берёт истинные свойства из документа и находит названия по тем же ID в `pf1.config.weaponProperties`. Заголовок №47 уже переведён. [Оформление меток][lhstyle] сохраняет каждую плашку целиком. Самих флажков модуль не добавляет. После локализации важно проверить видимость у игрока без опознания отдельно от ведущего. Не расширять доступ к сведениям предмета.

## 5. Размещение в карточке

Исходные замеры №72.1 относятся к предложениям в таблице. Проверка словарей №72.2 приведена в §8.

**Семь колонок — возможное расположение, а не фиксированная сетка PF1 11.11.** [Штатная ширина][width] равна 800 px, [минимальная][min] — 580 px. [Основная форма][grid] делит место в отношении 2:6. Внутри `.tab.details[data-tab="details"] .form-group.stacked.weapon-properties` каждый `label.checkbox` содержит флажок и текст. [Правило PF1][basis] задаёт `flex: 0 98px` (вычислено `0 1 98px`), [общая форма][nowrap] оставляет текст без переноса, [стек флажков][stack] задаёт размер шрифта. При автоматической минимальной ширине длинная подпись расширяет элемент, а следующий флажок может целиком перейти ниже.

### Измерения

Использованы Chromium, штатный Handlebars-шаблон оружия, скомпилированные LESS PF1, текущие стили русификатора и тестовый каркас Foundry. На стенде шрифт DejaVu Sans 11 px, насыщенность 700, горизонтальный интервал 3 px. Порядок свойств по локализованным названиям воспроизводит [сортировку PF1][sort]. Сопоставлены границы текста через Range, размеры подписи, флажка и контейнера. В русской пробе подставлены только 41 предложение в памяти стенда. Файлы модуля не менялись.

| Окно, px | Блок, px | Флажков по рядам EN | Флажков по рядам RU | Высота RU, px | Выходы за границу в штатном RU | При принудительных 7 колонках RU |
| ---: | ---: | --- | --- | ---: | ---: | ---: |
| 580 | 416 | 4 / 4 / 4 / 4 / 3 / 3 | 3 / 3 / 2 / 3 / 3 / 3 / 3 / 2 | 148 | 0 | 22 |
| 672 | 485 | 4 / 4 / 4 / 4 / 4 / 2 | 4 / 3 / 3 / 4 / 3 / 4 / 1 | 130 | 0 | 21 |
| 800 | 581 | 5 / 5 / 5 / 5 / 2 | 5 / 4 / 5 / 4 / 4 | 93 | 0 | 19 |
| 1000 | 731 | 7 / 7 / 7 / 1 | 6 / 5 / 6 / 5 | 74 | 0 | 14 |

При 800 px у **17 из 22** подписей ширина с флажком больше базовых 98 px. Самые длинные — «Медленно стреляющее» (168), «Полуавтоматическое» (152) и «Импровизированное» (147). В искусственном варианте с семью равными колонками по 80,4 px полностью помещаются только «Длинное», «Особое» и «Хрупкое». Это проверка риска при фиксации ширины. В штатной раскладке обрезания этих флажков не обнаружено.

С оформлением Little Helper и без него распределение по рядам совпало. На стенде проверены 39 вариантов двух фильтров, селектор 17 групп (320 px), боковые списки, плашки выбранных групп и 22 плашки в тестовой сводке предмета (600 px) с вызовом обработчика Little Helper. Горизонтальное переполнение проверенных элементов не обнаружено. Полная сессия Foundry, реальные шрифты и хуки других модулей не воспроизводились.

### Решение для №72.2

Сначала сохранить штатную раскладку и полные термины. Если в мире конкретная тема сжимает подписи, ограничить исправление селектором `.pf1.sheet.item[data-pf1-ru-item-layout] .tab.details[data-tab="details"] .form-group.weapon-properties` только в русском интерфейсе. Не применять правила к `.weapon-groups`, другим блокам `.stacked`, фильтрам и плашкам Little Helper.

В запасной пробе на стенде использована адаптивная сетка с минимальной шириной ячейки 156 px, горизонтальным промежутком 6 px, флажком без сжатия и переносом текста по словам. При 800 px она даёт три колонки без выхода за края, но увеличивает высоту с 93 до 153 px. Поэтому принудительное выравнивание сейчас не рекомендуется. Сокращать термины или уменьшать шрифт не требуется.

## 6. Источники и границы проверки

- **Г, Б, П, Л.** [Глоссарий](../../terminology/glossary.json), [согласования](../translation-review.md), [закреплённые PF1 и Phenomen](sources.json), [Little Helper][lh]. №47 относится к модулю, отдельного значения в проверенной базе PF1 нет.
- **К.** [«Сборник материалов по ролевой игре „Pathfinder“»][ru]. Ознакомительный перевод, издание и тираж не установлены. Проверены печатные страницы и соответствующие листы PDF по экземпляру из [реестра](../licensing/SOURCES.md).

| Код | Раздел | Печатная с. / лист PDF |
| --- | --- | --- |
| К1 | Классы, Воин, «Мастерство владения оружием» | 36 / 37, 37 / 38 |
| К2 | Снаряжение, двустороннее, длинное, метательное и импровизированное оружие | 147 / 148, 148 / 149, 149 / 150 |
| К3 | Снаряжение, свойства оружия | 150 / 151, 151 / 152 |
| К4 | Черты «Фехтование» и «Разрушение+», бой, манёвр «Разрушение» | 145 / 146, 140 / 141, 207 / 208 |
| К5 | Осадные машины | 456 / 457, 457 / 458 |

- **Ф1** — [Pathfinder Family, оружие и его свойства](https://pathfinder.family/weapons/description), включая раздел о рассеивающем оружии. **Ф2** — [Воин](https://pathfinder.family/class/fighter), «Мастерство владения оружием». **Ф3** — [Рапира](https://pathfinder.family/weapons?scroll=rapier), название черты «Фехтование». На веб-страницах нет пагинации. В совпадающей части К и Ф совпадают семь названий специальных свойств и 14 названий групп с учётом «ё». В Ф1 дополнительно есть ещё шесть названных свойств и отдельное «Рассеивающее». В тексте Ф1 также встречается оборот «оружие с разбросом». В таблицу взят заголовок.
- **А.** [Pathfinder RPG Core Rulebook][core], Paizo, шестой тираж, июль 2013. [Fighter, Weapon Training](https://legacy.aonprd.com/coreRulebook/classes/fighter.html), печ. с. 56. Weapon Finesse, с. 136. [Equipment, Weapons](https://legacy.aonprd.com/coreRulebook/equipment.html), с. 141–145. Combat, Sunder, с. 201. Проверено по тексту книги, нумерация листов PDF не подтверждена.
- **У.** [Ultimate Equipment, Arms and Armor, Weapons](https://legacy.aonprd.com/ultimateEquipment/armsAndArmor/weapons.html), Paizo, 2012. Описания свойств и Scatter. **Т.** [Technology Guide, Weapons](https://legacy.aonprd.com/technologyGuide/weapons.html), Paizo, 2014. Режимы стрельбы. В открытом PRD для обоих разделов тираж, печатная страница и лист PDF не подтверждены.
- **Д.** [Adventurer’s Armory, Flambard](https://aonprd.com/EquipmentWeaponsDisplay.aspx?ItemName=Flambard), Paizo, 2010, печ. с. 3 по карточке. Тираж и лист PDF не подтверждены. **В.** [Archives of Nethys, Fighter Weapon Groups](https://aonprd.com/FighterWeapons.aspx), сводный перечень без пагинации. Названия всех 17 групп сверены с конфигурацией PF1. Для дополнительных групп нельзя автоматически приписывать весь состав списку из Core Rulebook.

## 7. Варианты на этапе №72.1

Варианты приведены для истории согласования. Действующие формулировки указаны в колонке «Наш слой» и §8.

1. **№1, 17, 18.** «Автоматическое», «Полуавтоматическое», «Медленно стреляющее». Для Slow-firing возможен вариант «С низкой скорострельностью». Правило требует полного раунда, отдельного указания на перезарядку нет.
2. **№8, 19, 20.** «Для фехтования» либо «Фехтовальное», «Для разрушения» либо «Разрушающее», «Особое» либо «Особые правила». Книга подтверждает название черты и манёвра, точные короткие подписи для этих трёх флажков не подтверждены. «Особое» уже используется для Martial в другом списке.
3. **№13 и 15.** Предлагаются книжные «Несмертельное» и «Длинное» для свойств оружия. В проекте остаются «Нелетальный» для урона и «Зона досягаемости» для параметра Reach. Для единообразия с уроном возможен вариант свойства «Нелетальное». Пользователь утвердил «Несмертельное» для свойства оружия.
4. **№30, 36, 39.** «Огнестрельное оружие» и «Осадные машины» засвидетельствованы как названия видов оружия и машин. В двух русских списках групп воина их нет. Для Tribal предлагается «Племенное оружие», точного русского заголовка группы не найдено.
5. **№40–41.** «Свойства оружия» и «Группы оружия». Полный объём основной партии даст 40 первых переводов и одно исправление Phenomen. Общие элементы браузера №50–58 требуют отдельной проверки, особенно `PF1.Any` в [редакторе класса][class]. Одобренные подписи не менять.

**Ручной сценарий.** На копии мира пройти в RU и EN с Little Helper и без него карточки Sap, Rapier, Dagger, Quarterstaff и Flambard. Проверить опознание, все флажки при ширинах из §5, повторное открытие, исходные ID и имена, штатные и пользовательскую группы, поиск, режимы AND/OR, отдельную атаку и плашки инвентаря. На положительном уроне отдельно сравнить `nnl` предмета и признак действия, при `thr` — видимость хвата. Не переносить бонусы воина, свойства или группы между документами вручную ради проверки. Материалы и базовые виды предметов остаются отдельными заданиями.

## 8. Проверка реализации №72.2

Переведены 22 свойства, 17 групп и два заголовка. В словарь PF1 добавлено 40 переводов. В слое исправлений Phenomen заголовок «Свойства оружия» приведён к множественному числу.

Пользователь утвердил окончательные варианты. №8 Finesse — «Фехтовальное». №13 Non-lethal — «Несмертельное». №18 Slow-firing — «Низкая скорострельность». №19 Sunder — «Разрушающее». №20 Special — «Особое». №39 Tribal — «Племенное оружие».

«Несмертельное» относится только к свойству оружия `nnl`. Термин «Нелетальный урон» и краткая подпись «Нелетальный» (`PF1.Nonlethal`) сохранены.

Обновлены только языковые подписи двух справочников и их заголовков. Ключи №42–63, шаблоны, CSS, механика, версии и библиотеки не менялись. В исходной таблице «Р» обозначает редакторское происхождение варианта. Согласование не делает его книжным термином.

### Повторный стенд

В Chromium использованы текущие словари, шаблоны и стили PF1 11.11. Проверены оружие и отдельная атака, их боковые панели и плашки, 17 групп в селекторе, 39 вариантов двух фильтров и раскрытая сводка с обработчиком Little Helper 0.13.9. Проверка включала русский и английский клиенты с оформлением Little Helper и без него. Распределение флажков в обоих режимах модуля совпало. Выходов текста за границы проверенных элементов не обнаружено.

При ширине окна 800 px «Низкая скорострельность» с флажком занимает 182 px против 168 px у первоначального варианта «Медленно стреляющее». «Фехтовальное» занимает 109 px, «Разрушающее» — 111 px. Штатный перенос целых флажков позволил сохранить полные названия без изменения CSS.

| Окно, px | Ряды RU | Ряды EN | Высота блока RU, px |
| ---: | --- | --- | ---: |
| 580 | 3 / 3 / 3 / 3 / 3 / 3 / 4 | 4 / 4 / 4 / 4 / 3 / 3 | 130 |
| 672 | 4 / 4 / 3 / 3 / 4 / 4 | 4 / 4 / 4 / 4 / 4 / 2 | 111 |
| 800 | 5 / 4 / 4 / 5 / 4 | 5 / 5 / 5 / 5 / 2 | 93 |
| 1000 | 6 / 6 / 6 / 4 | 7 / 7 / 7 / 1 | 74 |

- Вызовы методов PF1 на тестовых данных подтвердили совпадение результатов фильтрации для 39 вариантов × 457 документов оружия. Проверены AND/OR, ложное значение флага и исключение документа типа `attack`. Селектор возвращает 17 исходных ID и три пользовательские строки без подмены названиями для оружия и атаки.
- Для урона 6 последовательно проверены 22 флага. Только `nnl` переключил признак нелетального урона. Влияние `thr` на видимость хвата соответствует §1 для семи сочетаний категории и типа. Проверялся код PF1 на тестовых объектах без сохранения документов в мире.
- Для игрока [неопознанное оружие][unid] не показывает блок флажков. После опознания и у ведущего отображаются все 22. При передаче заполненного объекта в шаблон боковая панель и обработчик Little Helper выводят метки даже при скрытом блоке. Это воспроизведено и в EN. В действующем мире нужно проверить фактически переданные игроку данные и права. Штатные условия видимости сохранены.

[Открытая проверка в Foundry](../manual-testing.md#свойства-и-группы-оружия--задание-722). Стенд не заменяет проверку с двумя пользователями и активными модулями.

[unid]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-physical.mjs#L532
[config]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L2345
[groups]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L2320
[help]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/help/en/Items/Weapons.md#L39
[damage]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/action-use/chat-attack.mjs#L213
[card]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/chat/attack-roll.hbs#L79
[apply]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/utils/chat.mjs#L436
[copy]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-attack.mjs#L102
[ranged]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-sheet.mjs#L564
[held]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/weapon.hbs#L119
[attack]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/attack.hbs#L109
[migration]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/migration.mjs#L1595
[prof]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/actor/actor-pf.mjs#L619
[form]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/weapon.hbs#L165
[side]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/weapon.hbs#L36
[labels]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-weapon.mjs#L48
[training]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/packs/class-abilities/weapon-training.RzEzudurxQFirFoF.yaml
[traits]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-pf.mjs#L917
[groupform]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-weapon-groups.hbs
[open]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-sheet.mjs#L2080
[browser]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/compendium-browser/item-browser.mjs#L12
[filters]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/compendium-browser/filters/item.mjs#L46
[checkbox]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/compendium-browser/filters/checkbox.mjs#L207
[search]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/trait-selector.mjs#L328
[filterform]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/compendium-browser/checkbox-filter.hbs
[browserform]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/compendium-browser/compendium-browser.hbs
[pack]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/tree/v11.11/packs/weapons-and-ammo
[techpack]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/tree/v11.11/packs/technology
[items]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/tree/v11.11/packs/items
[width]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-sheet.mjs#L63
[min]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/less/items.less#L2
[grid]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/less/sheets/items/common-item.less#L4
[basis]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/less/items.less#L219
[nowrap]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/less/apps.less#L125
[stack]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/less/misc.less#L7
[sort]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/pf1.mjs#L448
[class]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/class.hbs#L162
[custom]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/trait-selector.hbs#L17
[lh]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/actor/items/item-summary-enhancer.mjs#L274
[lhstyle]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/css/actor/actor-sheet-generic.css#L91
[ru]: https://drive.google.com/file/d/12bDq5ppWERwsM2xOppvLzT7VosCJET3T/view
[core]: https://drive.google.com/file/d/1Fvp1p2SgLgPX4ITgpi8M29Mh8sz2aNsf/view?usp=drive_link
