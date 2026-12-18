# Материалы оружия, доспехов и предметов

Исследование для согласования · Foundry VTT 13 · PF1 11.11 · Phenomen 13.351.54 · русификатор 0.1.15 · [main после PR №68](https://github.com/laveridu-cell/foundry-pf1-ru/commit/d24a141f04ca79f79067b514554edb6483133f89).

**В штатном реестре 55 записей.** Из них 10 базовых материалов, 36 замен основы и 9 дополнений. Словарь содержит **59** названий. Разницу дают короткое имя серебра и три названия без активной регистрации. В интерфейсе конкретного предмета список ещё короче из-за ограничений совместимости.

| Раздел | Строки | Уже в нашем слое | Что согласовать |
|---|---:|---:|---|
| [Названия](#1-названия) | 1–59 | 6 | «Мифрал» уже утверждён как термин. Для 22 других позиций есть русское основание, ещё 30 предложений редакторские, включая три неактивных ключа |
| [Поля](#2-поля-материалов) | 60–65 | 2 | Четыре подписи в форме. Обе замены действия сохранить |
| [Смежные подписи](#3-смежные-подписи) | 66–80 | 12 | Для контекста. Отдельно рассмотреть «Свой материал» и «Металл» |
| [Механика](#4-от-предмета-к-действию) · [СУ](#5-серебро-и-снижение-урона) · [Размещение](#6-проверка-длинных-названий) | | | [Решения для следующего этапа](#7-что-согласовать) |

В `PF1.Materials` всего **65 ключей**, все 65 в Phenomen совпадают с английским оригиналом. В нашем слое есть восемь. Для будущей партии остаются **54 ключа**, связанных с активными записями и формами, плюс три резервных (№1, 9, 28). Новых переводов нет. Покрытие осталось на уровне 1459 из 2409 ключей PF1 (60,6%).

### Как читать таблицы

- Нумерация названий повторяет [английский словарь PF1][en]. «Наш слой» показывает только явное значение русификатора. Прочерк означает отсутствие собственного значения или самостоятельного ID. Прописные буквы в ID значимы.
- **У** — решение пользователя или сохранённый [глоссарий][gl]. **К1–К4** — разделы русской книги. **Ф** — отдельный заголовок Pathfinder Family, **ФБ** — название существа, **ФС** — одноимённый волшебный предмет. **Р** — редакторское предложение, в том числе транслитерация, изменение написания или перенос слова в иной контекст. При сочетании «Р Ф» исходный вариант приведён рядом. Русские названия оформлены в регистре интерфейса. [Источники и страницы](#8-источники).
- Ссылка на англоязычную книгу в строке указывает происхождение понятия по [Archives of Nethys][aon]. Она не подтверждает русскую форму. Механический контекст получен из [реестра PF1][reg].
- **База** — исходный материал. **Осн.** — основной материал взамен базы. **Доп.** — дополнение. До стрелки перечислены допустимые базы при заполненном поле. После стрелки — группы, доступные хотя бы на одной совместимой базе в редакторе предмета.
- **О** — оружие (1 `light`, 2 `1h`, 3 `2h`, 4 `ranged`). **Щ** — щиты (1 `other` через `buckler`, 2 лёгкий, 3 тяжёлый, 4 башенный). **Д** — доспехи (1 лёгкие, 2 средние, 3 тяжёлые). Буква без цифр разрешает все варианты группы. Например, **О4 Щ23 Д** означает дистанционное оружие, лёгкие и тяжёлые щиты, любые доспехи. Для дополнений также действует проверка выбранного материала (§4).

## 1. Названия

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Предложение | Источник | Контекст |
|---:|---|---|---|---|---|---|---|---|
| 1 | `PF1.Materials.Types.abysium` | — | Abysium | Abysium | — | Абизиум | Р · Pathfinder #61: Shards of Sin с. 70 | Нет записи. Небесный металл, «лихорадочный камень». В штатном списке выбора отсутствует. |
| 2 | `PF1.Materials.Types.adamantine` | `adamantine` | Adamantine | Adamantine | Адамантин | Адамантин | У К1 Ф · Ultimate Equipment с. 48 | Осн. `steel` → О Д. Преодоление СУ и отдельная проверка твёрдости цели. |
| 3 | `PF1.Materials.Types.alchemicalSilver` | `alchemicalSilver` | Alchemical Silver | Alchemical Silver | Алхимическое серебро | Алхимическое серебро | У К1 Ф · Ultimate Equipment с. 48 | Доп. `steel` → О. Покрытие стального оружия. Короткое имя в СУ — №39. |
| 4 | `PF1.Materials.Types.angelSkin` | `angelSkin` | Angelskin | Angelskin | — | Кожа ангела | Ф · Ultimate Equipment с. 48 | Осн. `leather` → Д12. Кожа доброго потустороннего существа. |
| 5 | `PF1.Materials.Types.aszite` | `aszite` | Aszite | Aszite | — | Азит | Р · Distant Realms с. 43 | Доп. любая база → Д. Тёмно-синяя руда. Вариант «Асзит». |
| 6 | `PF1.Materials.Types.blackwood` | `blackwood` | Blackwood | Blackwood | — | Чёрное дерево | Р · Merchant's Manifest с. 9 | Осн. `wood` → О Щ Д. Особая древесина. Не смешивать с Darkwood. |
| 7 | `PF1.Materials.Types.blightQuartz` | `blightQuartz` | Blight Quartz | Blight Quartz | — | Гибельный кварц | Р · Planar Adventures с. 116 | Доп. любая база → О. Затвердевшая негативная энергия. Вариант «Кварц погибели». |
| 8 | `PF1.Materials.Types.bloodCrystal` | `bloodCrystal` | Blood Crystal | Blood Crystal | — | Кровавый кристалл | Ф · Ultimate Equipment с. 48 | Осн. `steel` → О. Кристалл, реагирующий на кровь. |
| 9 | `PF1.Materials.Types.buletteArmor` | — | Bulette Armor | Bulette Armor | — | Доспех из шкуры булея | Р ФБ · Dungeon Denizens Revisited с. 7 | Нет записи. Имя существа подтверждено. Вариант «Доспех из панциря булея». |
| 10 | `PF1.Materials.Types.caphorite` | `caphorite` | Caphorite | Caphorite | — | Кафорит | Р · Heroes of the Darklands с. 24 | Осн. `steel` → нет. Руда дроу. В коде отведена боеприпасам, все 11 флагов выключены. |
| 11 | `PF1.Materials.Types.cloth` | `cloth` | Cloth | Cloth | — | Ткань | К2 | База. Основа для одежды и гибких материалов. |
| 12 | `PF1.Materials.Types.coldIron` | `coldIron` | Cold Iron | Cold Iron | Холодное железо | Холодное железо | У К1 Ф · Ultimate Equipment с. 49 | Осн. `steel` → О Щ Д. Самостоятельное условие СУ. |
| 13 | `PF1.Materials.Types.cryptstone` | `cryptstone` | Cryptstone | Cryptstone | — | Склепный камень | Р · Pathfinder #139: The Dead Roads с. 63 | Осн. `stone`, `steel`, `wood` → О. Камень из мавзолеев. Вариант «Камень склепов». |
| 14 | `PF1.Materials.Types.darkleafCloth` | `darkleafCloth` | Darkleaf Cloth | Darkleaf Cloth | — | Ткань из тёмного листа | Р Ф · Ultimate Equipment с. 49 | Осн. `leather`, `cloth` → Д12. На сайте «Ткань Из Темно-листа». Вариант «Ткань из темнолиста». Листья и кора сумеречного дерева. |
| 15 | `PF1.Materials.Types.darkwood` | `darkwood` | Darkwood | Darkwood | — | Сумеречное дерево | К1 Ф · Ultimate Equipment с. 49 | Осн. `wood` → О Щ Д. Отдельный материал, отличается от Blackwood и Greenwood. |
| 16 | `PF1.Materials.Types.dragonhide` | `dragonhide` | Dragonhide | Dragonhide | — | Драконья шкура | К1 Ф · Ultimate Equipment с. 49 | Осн. `leather` → О4 Щ23 Д. В реестре разрешено в том числе для дистанционного оружия. |
| 17 | `PF1.Materials.Types.druchite` | `druchite` | Druchite | Druchite | — | Дручит | Р · Distant Realms с. 43 | Доп. любая база → О Д. Чёрно-фиолетовая руда Теневого Абсалома. Вариант «Друхит». |
| 18 | `PF1.Materials.Types.eelHide` | `eelHide` | Eel Hide | Eel Hide | — | Шкура угря | Ф · Ultimate Equipment с. 50 | Осн. `leather` → Д12. Доспех из обработанной шкуры. |
| 19 | `PF1.Materials.Types.elysianBronze` | `elysianBronze` | Elysian Bronze | Elysian Bronze | — | Небесная бронза | Ф · Ultimate Equipment с. 50 | Осн. `steel` → О Д. Вариант «Элизианская бронза» буквальнее передаёт происхождение. |
| 20 | `PF1.Materials.Types.fireForgedSteel` | `fireForgedSteel` | Fire-forged Steel | Fire-forged Steel | — | Жарокованая сталь | Р Ф · Ultimate Equipment с. 50 | Осн. `steel` → О Д. На сайте «Жаро-кованная Сталь». Редакторская орфография, пара к №21. |
| 21 | `PF1.Materials.Types.frostForgedSteel` | `frostForgedSteel` | Frost-forged Steel | Frost-forged Steel | — | Хладнокованая сталь | Р Ф · Ultimate Equipment с. 50 | Осн. `steel` → О Д. На сайте «Хладно-кованная Сталь». Пара к №20. |
| 22 | `PF1.Materials.Types.glaucite` | `glaucite` | Glaucite | Glaucite | — | Глауцит | Р · Pathfinder #85: Fires of Creation с. 18 | Осн. `steel` → О Щ234 Д. Сплав, известный как нумерийская сталь. |
| 23 | `PF1.Materials.Types.greenwood` | `greenwood` | Greenwood | Greenwood | — | Зелёное дерево | Ф · Ultimate Equipment с. 50 | Осн. `wood` → О Щ Д. Регенерирующая древесина, на сайте «Зеленое Дерево». |
| 24 | `PF1.Materials.Types.griffonMane` | `griffonMane` | Griffon Mane | Griffon Mane | — | Грива грифона | Ф · Ultimate Equipment с. 51 | Осн. `cloth` → Д1. Материал лёгкого доспеха. |
| 25 | `PF1.Materials.Types.heatstonePlating` | `heatstonePlating` | Heatstone Plating | Heatstone Plating | — | Обкладка из жар-камней | Р · Merchant's Manifest с. 17 | Доп. любая база → Д12. Теплоизолирующие вставки. Вариант «Пластины из теплового камня». |
| 26 | `PF1.Materials.Types.horacalcum` | `horacalcum` | Horacalcum | Horacalcum | — | Хоракалькум | Р · Pathfinder #61: Shards of Sin с. 71 | Осн. `steel` → О Д. Небесный металл, связанный со временем. Вариант «Оракалькум». |
| 27 | `PF1.Materials.Types.inubrix` | `inubrix` | Inubrix | Inubrix | — | Инубрикс | Р · Pathfinder #61: Shards of Sin с. 71 | Осн. `steel` → О. Небесный металл, проходящий сквозь железо и сталь. |
| 28 | `PF1.Materials.Types.irespanbasalt` | — | Irespan Basalt | Irespan Basalt | — | Базальт Айрспана | Р · Magnimar, City of Monuments с. 49 | Нет записи. Камень древнего моста в Магнимаре. Проверить русский топоним. Только языковой ключ. |
| 29 | `PF1.Materials.Types.lazurite` | `lazurite` | Lazurite | Lazurite | — | Лазурит | Р К3 · Heroes of the Darklands с. 24 | Доп. любая база → Д. В книге так назван самоцвет. Здесь продукт распада вещества из подземных глубин, тождество не установлено. |
| 30 | `PF1.Materials.Types.leather` | `leather` | Leather | Leather | — | Кожа | К2 | База. Основа предметов и материал транспорта. |
| 31 | `PF1.Materials.Types.liquidGlass` | `liquidGlass` | Liquid Glass | Liquid Glass | — | Жидкое стекло | Р · Merchant's Manifest с. 17 | Осн. `glass`, `steel`, `wood`, `stone` → О Щ Д. В PF1 замена основы, несмотря на способ нанесения. |
| 32 | `PF1.Materials.Types.livingSteel` | `livingSteel` | Living Steel | Living Steel | — | Живая сталь | Ф · Ultimate Equipment с. 51 | Осн. `steel` → О Щ Д. Самовосстанавливающийся металл. |
| 33 | `PF1.Materials.Types.mithral` | `mithral` | Mithral | Mithral | — | Мифрал | У К1 Ф · Ultimate Equipment с. 51 | Осн. `steel` → О Щ Д. Для СУ учитывается также как алхимическое серебро. «Мифральный доспех» — производная форма. |
| 34 | `PF1.Materials.Types.nexavaranSteel` | `nexavaranSteel` | Nexavaran Steel | Nexavaran Steel | — | Нексаварская сталь | Р · Faction Guide с. 55 | Осн. `steel` → О Щ Д. Сплав с минералом нексавар. Для СУ добавляет холодное железо. |
| 35 | `PF1.Materials.Types.noqual` | `noqual` | Noqual | Noqual | — | Ноквал | Р · Pathfinder #61: Shards of Sin с. 71 | Осн. `steel` → О Щ Д. Небесный металл, противодействующий магии. Вариант «Нокуал». |
| 36 | `PF1.Materials.Types.paueliel` | `paueliel` | Paueliel | Paueliel | — | Пауэлиэль | Р · Inner Sea World Guide с. 255 | Осн. `wood` → О Щ Д. Древесина высоких деревьев Голариона. |
| 37 | `PF1.Materials.Types.pyresteel` | `pyresteel` | Pyre Steel | Pyre Steel | — | Костровая сталь | Р · Pathfinder: Goblins #5 с. 27 | Осн. `steel` → О Щ234 Д. Содержит молотое стекло. Вариант «Сталь погребального костра». |
| 38 | `PF1.Materials.Types.siccatite` | `siccatite` | Siccatite | Siccatite | — | Сиккатит | Р · Pathfinder #61: Shards of Sin с. 71 | Осн. `steel` → О Д. Небесный металл с горячей и холодной разновидностями, один ID. |
| 39 | `PF1.Materials.Types.silver` | `alchemicalSilver.shortName` | Silver | Silver | Серебро | Серебро | У К1 Ф | Короткая подпись №3. Одноимённый ID из пользовательского мира проверяется отдельно. |
| 40 | `PF1.Materials.Types.silversheen` | `silversheen` | Silversheen | Silversheen | — | Серебряный блеск | Р ФС · Qadira, Gateway to the East с. 25 | Осн. `steel` → О. Специальный металл Кадиры. «Блеск серебра» у Family — одноимённый расходуемый предмет. |
| 41 | `PF1.Materials.Types.singingSteel` | `singingSteel` | Singing Steel | Singing Steel | — | Поющая сталь | Р · Adventurer's Armory 2 с. 28 | Осн. `steel` → О Щ Д. Звонкий сплав золота с мифралом. |
| 42 | `PF1.Materials.Types.spireSteel` | `spireSteel` | Spiresteel | Spiresteel | — | Сталь Шпиля | Р · Pathfinder #139: The Dead Roads с. 64 | Осн. `steel` → О Д. Металл, связанный со Шпилем. Уточнить топоним и регистр. |
| 43 | `PF1.Materials.Types.steel` | `steel` | Steel | Steel | — | Сталь | К2 | База. Обычная основа для металлических предметов. |
| 44 | `PF1.Materials.Types.sunsilk` | `sunsilk` | Sunsilk | Sunsilk | — | Солнечный шёлк | Р · Qadira, Jewel of the East с. 33 | Доп. любая база → Д. Дополнение доспеха из шёлка Келеша. |
| 45 | `PF1.Materials.Types.sunsilver` | `sunsilver` | Sunsilver | Sunsilver | — | Солнечное серебро | Р · Adventurer's Armory 2 с. 29 | Осн. `steel` → О Щ Д. Для СУ учитывается также как алхимическое серебро. |
| 46 | `PF1.Materials.Types.throneglass` | `throneglass` | Throneglass | Throneglass | — | Тронное стекло | Р · Pathfinder #126: Beyond the Veiled Past с. 49 | Осн. `glass`, `steel`, `wood`, `stone` → О123. Материал дворца в Азланте. В 11.11 основной материал. |
| 47 | `PF1.Materials.Types.viridium` | `viridium` | Viridium | Viridium | — | Виридий | Ф · Ultimate Equipment с. 52 | Осн. `steel` → О. Зелёный вулканический материал. |
| 48 | `PF1.Materials.Types.voidglass` | `voidglass` | Voidglass | Voidglass | — | Стекло пустоты | Ф · Armor Master's Handbook с. 31 | Осн. `glass`, `steel` → О Щ Д. У Family якорь voidGlass. ID PF1 полностью строчный. |
| 49 | `PF1.Materials.Types.whipwood` | `whipwood` | Whipwood | Whipwood | — | Кнутодрево | Р Ф · Ultimate Equipment с. 52 | Осн. `wood` → О. У Family «Кнуто-древо». Составной гибкий материал. |
| 50 | `PF1.Materials.Types.wyroot` | `wyroot` | Wyroot | Wyroot | — | Викорень | Ф · Ultimate Equipment с. 52 | Осн. `wood` → О123. Корень дерева вирвуд. |
| 51 | `PF1.Materials.Types.bone` | `bone` | Bone | Bone | — | Кость | Ф · Ultimate Equipment с. 52 | База. Примитивная основа. |
| 52 | `PF1.Materials.Types.bronze` | `bronze` | Bronze | Bronze | — | Бронза | Ф · Ultimate Equipment с. 53 | База. Примитивная основа. Отличать от №19. |
| 53 | `PF1.Materials.Types.glass` | `glass` | Glass | Glass | — | Стекло | К2 · Pathfinder #71: Rasputin Must Die! с. 89 | База. Примитивная основа. |
| 54 | `PF1.Materials.Types.gold` | `gold` | Gold | Gold | — | Золото | Ф · Ultimate Equipment с. 53 | База. Примитивная основа, отдельная от валюты. |
| 55 | `PF1.Materials.Types.obsidian` | `obsidian` | Obsidian | Obsidian | — | Обсидиан | Ф К3 · Ultimate Equipment с. 53 | База. Примитивная основа. |
| 56 | `PF1.Materials.Types.stone` | `stone` | Stone | Stone | — | Камень | К2 Ф · Ultimate Equipment с. 53 | База. Примитивная основа и материал транспорта. |
| 57 | `PF1.Materials.Types.wood` | `wood` | Wood | Wood | — | Дерево | К2 | База. Основа предметов и материал транспорта. |
| 58 | `PF1.Materials.Types.magic` | `magic` | Magic | Magic | Магия | Магия | У | Доп. любая база → О. Признак преодоления СУ, доступен также как дополнение. |
| 59 | `PF1.Materials.Types.epic` | `epic` | Epic | Epic | Эпическое оружие | Эпическое оружие | У | Доп. любая база → О. Признак преодоления СУ, отдельный флажок дополнения. |

## 2. Поля материалов

Для №61–63 указаны пути внутри объекта материала соответствующего предмета. В №64–65 путь отсчитывается от действия.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Предложение | Источник | Контекст |
|---:|---|---|---|---|---|---|---|---|
| 60 | `PF1.Materials.Label` | — | Materials | Materials | — | Материалы | Р · PF1 | Заголовок в оружии, атаке, доспехах и щитах. |
| 61 | `PF1.Materials.Base` | `base.value` | Base Material | Base Material | — | Базовый материал | Р · PF1 | Исходное сырьё для отбора допустимых замен. |
| 62 | `PF1.Materials.Normal` | `normal.value` | Material | Material | — | Материал | Р · PF1 | Выбранная замена. Та же подпись у транспорта для `system.material.base`. |
| 63 | `PF1.Materials.Addon` | `addon` | Add-on | Add-on | — | Дополнительные материалы | Р · PF1 | Несколько флажков. Множественное число по аналогии с №65. |
| 64 | `PF1.Materials.NormalOverride` | `material.normal.value` | Material Override | Material Override | Замена материала | Замена материала | У | Замена в действии. Пустое значение наследует предмет. |
| 65 | `PF1.Materials.AddonOverride` | `material.addon` | Add-on Overrides | Add-on Overrides | Замена дополнительных материалов | Замена дополнительных материалов | У | Замена всего списка в действии. В оригинале Overrides во множественном числе. |

## 3. Смежные подписи

Эти ключи не входят в 65 ключей материалов. В таблице зафиксированы подписи и соседние элементы формы, которые нужно учитывать при проверке.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Предложение | Источник | Контекст |
|---:|---|---|---|---|---|---|---|---|
| 66 | `PF1.None` | пустое значение | None | Нет | — | Нет | У · Phenomen | Пустой пункт. В действии может означать наследование. |
| 67 | `PF1.Custom` | `base.custom`, `normal.custom` | Custom | Пользовательские | — | Свой материал | Р · PF1 | Только контекстный вариант у поля ввода. Общий ключ оставить без изменения. |
| 68 | `PF1.DamageModifiers` | — | Damage Modifiers | Damage Modifiers | Модификаторы урона | Модификаторы урона | У | Секция действия с заменами материалов. |
| 69 | `PF1.AttackAlignmentOverride` | `alignments` | Alignment Traits Override | Alignment Traits Override | Замена свойств мировоззрения | Замена свойств мировоззрения | У | Соседнее условие обхода СУ, отдельно от материала. |
| 70 | `PF1.Vehicles.Metal` | `metal` | Metal | Metal | — | Металл | Р · PF1 | Транспорт. Не подменять значением steel. |
| 71 | `PF1.Application.DamageResistanceSelector.DRTitle` | `dr` | Damage Reduction Selection | Damage Reduction Selection | Настройка снижения урона | Настройка снижения урона | У | Название окна СУ. |
| 72 | `PF1.Application.DamageResistanceSelector.DamageAmount` | `amount` | Amount | Amount | Величина | Величина | У | Величина защиты. |
| 73 | `PF1.Application.DamageResistanceSelector.Bypassed` | `types0, types1` | Bypassed by | Bypassed by | Преодолевается | Преодолевается | У | Условия преодоления СУ. |
| 74 | `PF1.Application.DamageResistanceSelector.CombinationType` | `operator` | Operator | Operator | Оператор | Оператор | У | Соединение условий. |
| 75 | `PF1.Application.DamageResistanceSelector.CombinationOr` | `true` | or | or | или | или | У | Достаточно одного условия. |
| 76 | `PF1.Application.DamageResistanceSelector.CombinationAnd` | `false` | and | and | и | и | У | Нужны оба условия. |
| 77 | `PF1.Application.DamageResistanceSelector.CombinationFormattedOr` | `true` | {type1} or {type2} | {type1} or {type2} | {type1} или {type2} | {type1} или {type2} | У | Формат строки с альтернативами. |
| 78 | `PF1.Application.DamageResistanceSelector.CombinationFormattedAnd` | `false` | {type1} and {type2} | {type1} and {type2} | {type1} и {type2} | {type1} и {type2} | У | Формат строки с совместными требованиями. |
| 79 | `PF1.AddEntry` | `addEntry` | Add Entry | Add Entry | Добавить запись | Добавить запись | У | Новая строка в редакторе СУ. |
| 80 | `PF1.Special` | `custom` | Special | Особый | Особое | Особое | У | Ввод своего условия в редакторе СУ. |

## 4. От предмета к действию

### 4.1. Что и где выбирают

1. [Оружие][weapon] и [отдельная атака][attack] хранят поля в `system.material`. [Экипировка][equipment] показывает раздел только для доспехов и щитов и использует `system.armor.material`. При [создании атаки из оружия][create] копируется объект материала. Нельзя предполагать дальнейшую синхронизацию двух документов.
2. [Редактор предмета][itemform] сортирует записи по локализованному `name`. В первый [список][select] попадают записи с пустым `baseMaterial` и без `addon`. Для остальных вызывается [`isAllowed(item)`][allowed]. Пустая база пропускает проверку сырья. При указанной базе массив ограничений должен быть пустым или содержать её ID. Для оружия проверяется `weaponSubtype`, для атаки — `weapon.type`. Без типа атаки достаточно одного разрешённого типа оружия. Для щитов и доспехов используется `equipmentSubtype`. Тип владения и хват в отборе не участвуют.
3. У [предмета][getters] фактический материал берётся из `normal.value`, затем из `base.value`. В первую очередь читается ветка доспеха. Пример для стали и мифрала — `base.value = steel`, `normal.value = mithral`, результат `mithral`. Пустой второй список оставляет сталь. Флаг `custom` заменяет селектор текстовым полем. Пользовательский текст сохраняется как значение. Для сопоставления с реестром нужен точный ID. Переводить сохранённый текст нельзя.
4. [Дополнения][addons] задаются несколькими флажками. `isValidAddon` проверяет пару «дополнение — фактический материал», включая список несовместимости. При неизвестном материале проходят только `intrinsic` — `magic` и `epic`. Совместимость двух выбранных дополнений друг с другом этот метод не вычисляет. [Обработка формы][save] собирает ID отмеченных флажков. Проверка доступности в меню сама по себе не гарантирует очистку ранее сохранённой комбинации.
5. [Редактор действия][actionform] показывает поля замен при `hasDamage && !isHealing`. [Список][choices] ограничен материалами, разрешёнными хотя бы для одного типа оружия. Проверка конкретной базы и точного подтипа предмета здесь не повторяется. Для дополнений вызывается `isValidAddon(action.normalMaterial)`. Основы в список замены не включаются.
6. [Действие][action] наследует основной материал и дополнения **независимо**. Непустое `material.normal.value` приоритетнее материала предмета. Непустой набор `material.addon` заменяет весь список дополнений. Пустой набор возвращает дополнения предмета. [Форма][actionchecks] строит отметки по результату наследования. При ручной проверке нужно сверять также данные после сохранения и повторного открытия.

| Предмет | Сохранённая замена действия | Результат методов PF1 |
|---|---|---|
| Сталь и `alchemicalSilver` | Оба поля пусты | `steel` и `alchemicalSilver` |
| Тот же | `coldIron` и набор [`magic`] | `coldIron` и `magic`. Дополнение предмета не добавляется |
| Тот же | `adamantine` и пустой набор | `adamantine` и унаследованный `alchemicalSilver`. В меню действия серебро при этом скрыто |

Последнюю комбинацию удалось воспроизвести на тестовом объекте. В работающем мире ещё нужно проверить путь через форму. Это наблюдение о наследовании, без изменения механики и статуса системных вопросов.

### 4.2. Ограничения и автоматизация

- Пример с `steel` и `1h` даёт 24 варианта замены и пять дополнений, включая `blightQuartz` и `druchite`. Для `mithral` покрытие `alchemicalSilver` уже недоступно. У `caphorite` есть цена боеприпаса, но все 11 разрешений выключены. В штатной форме боеприпасов отдельного селектора материала не найдено.
- В [схеме материала][schema] определены стоимость, вес, прочность, ПЗ, мастерская работа, штрафы доспеха и щита, предел Ловкости и вероятность провала мистического заклинания. Например, у мифрала есть коэффициент веса и поправки доспеха. В проверенных путях PF1 11.11 не найдено автоматического переноса этих параметров из реестра в предмет при выборе названия. Нельзя обещать автоматическое уменьшение веса, пересчёт цены или КБ, выдачу СУ за адамантиновый доспех, штраф к урону за серебрение или особые эффекты редких материалов. Значения документа, его изменения и сторонние обработчики нужно проверять отдельно.
- Исключение со своим справочником — [транспорт][vehicle]. Поле `system.material.base` использует [четыре записи][vehicleconfig]. Кожа, дерево и камень разделяют подписи с предметами. `metal` имеет собственное название. У транспорта базовая твёрдость и ПЗ зависят от материала, размера в клетках и магического укрепления.
- [Фильтры библиотеки][filters] различают типы и подтипы, свойства и группы оружия. В коде и шаблонах штатного браузера 11.11 отдельного фильтра по материалу, привязки к `PF1.Materials` или поля для `material.addon` не обнаружено. Фильтр конкретного модуля потребует отдельной идентификации. `PF1.SpellComponents.Type.material.Label` относится к реагенту заклинания. Одноимённый английский текст не даёт основания менять его.
- [Карточка применения][chat] собирает текст отдельно. Она приводит ключ к нижнему регистру перед поиском, например `coldIron` становится `coldiron`. Для обычного поиска по точному ID возможен вывод запасной строки вместо локализованной. Ещё два отличия — чтение `system.material` без ветки `armor` и проверка `.length` у дополнений действия, хотя [схема][fieldset] задаёт `SetField`, а геттер проверяет `.size`. Сверить в чате имя и фактический набор в окне применения урона. Регистр сохранённых ID не менять.

## 5. Серебро и снижение урона

**Одна штатная запись, два ключа названия.** У [`alchemicalSilver`][silver] полное имя — «Алхимическое серебро», `shortName` — ключ `PF1.Materials.Types.silver` со значением «Серебро». Для покрытия нужна стальная база, если база задана, и подходящее оружие. В `incompatible` перечислены `adamantine`, `coldIron`, `mithral`, `nexavaranSteel`, `silversheen` и `sunsilver`.

[В мире пользователя](post-release-0112.md#два-условия-серебро) наблюдались **два самостоятельных значения** в обоих селекторах даже после отключения PF1 Automate Damage. Поставщик ID `silver` не установлен. [Регистрация расширений][hook] допускает внешние записи. [Русификатор][silverhook] в редакторе СУ подписывает уже существующие варианты `alchemicalSilver` и `silver` как «Алхимическое серебро» и «Серебро». Он меняет только текст двух вариантов, не создаёт ID, не меняет значения и не объявляет их взаимозаменяемыми. [Сводка актёра][parse] по-прежнему может показать краткое «Серебро».

[Селектор СУ][dr] объединяет подходящие типы урона, [мировоззрения][alignment] и материалы с `dr`, без `treatedAs`, допустимые для оружия. Из 55 записей этому соответствуют пять — `adamantine`, `alchemicalSilver`, `coldIron`, `magic`, `epic`. У `nexavaranSteel` тоже задано `dr`, но есть `treatedAs`. Два поля [формы][drform] используют один список.

| Источник атаки | Что учитывает [окно применения][apply] |
|---|---|
| Основной материал из реестра | Его ID и при наличии один дополнительный ID из `treatedAs` |
| Дополнение | Его ID и, если зарегистрировано, его `treatedAs` |
| Мифрал, серебряный блеск, солнечное серебро | К собственному ID добавляется `alchemicalSilver`. Самостоятельное условие `silver` этим не выполняется |
| Нексаварская сталь | К собственному ID добавляется `coldIron` |
| Бонус усиления | [Накопительно][enh] +1 даёт `magic`, +3 добавляет `coldIron` и `alchemicalSilver`, +4 — `adamantine`, +5 — четыре мировоззрения. Для +6 автоматического добавления `epic` в этом пути нет |
| Естественная атака существа с СУ/магия | Проверяется также наличие `magic` в условиях СУ самого атакующего |
| Настоящий адамантин | До обработки бонуса PF1 запоминает наличие `adamantine`. Только этот признак даёт [проверку твёрдости][hardness] цели. Для значений 1–20 включительно эффективная твёрдость становится нулевой, при 21 остаётся 21. Эквивалент +4 сам по себе этого не даёт |

[Проверка отдельной порции урона][match] для СУ относится к физическому урону. При «или» достаточно одного указанного ID, при «и» нужны все. Например, мифрал преодолевает СУ 5/алхимическое серебро, но не СУ 5/алхимическое серебро **и** холодное железо без дополнительного источника. При +3 выполняются оба условия. В окне остаются отдельные проверки видимости, выбора защиты и конкретных порций. Эти выводы не закрывают [системные вопросы](../system-issues.md).


## 6. Проверка длинных названий

Вне модуля подставлены кандидаты в шаблоны оружия, атаки, лёгкого доспеха и наносящего урон действия. Стенд Chromium использовал Handlebars, стили PF1 11.11 из LESS, текущие стили русификатора, шрифт DejaVu Sans и имитацию базовой раскладки Foundry. Варианты базовой раскладки нужны для оценки риска. **Ширина поля в живом мире не измерена.**

Измерено 64 комбинации — четыре формы, четыре ширины окна, соотношения ширины подписи и блока полей 1∶1 и 1∶2, гибкий или занимающий ширину текста флажок «Пользовательские». В таблице указана внутренняя ширина закрытого `select` для 1∶2 в пикселях. Первое число соответствует гибкому флажку, второе — флажку по содержимому.

| Форма | 580 | 672 | 800 | 1000 |
|---|---:|---:|---:|---:|
| Оружие, атака, доспех | 59 / 117 | 82 / 163 | 114 / 227 | 164 / 327 |
| Действие | 110 / 220 | 141 / 281 | 183 / 367 | 250 / 500 |

- При 12 px текст «Хладнокованая сталь» занимает 138 px, «Ткань из тёмного листа» — 152 px. Под стрелку для оценки оставлено 22 px. На [штатной ширине предмета 800 px][itemwidth] и [действия 580 px][actionwidth] в первом варианте видна обрезка, во втором обе строки поместились. При 1∶1 с флажком по содержимому остаётся 131 и 125 px соответственно.
- [Штатное правило][less] задаёт флажку дополнения предмета базовую ширину `12em`. Для длинных названий фактическая ширина может вырасти. На стенде «Обкладка из жар-камней» заняла 179 px вместе с флажком. В проверенных блоках дополнений наложений не обнаружено.
- На следующем этапе сначала измерить реальное поле со штатным шрифтом и модулями мира. При подтверждении обрезки рассмотреть сужение блока флажка до ширины содержимого и перенос его на следующую строку при нехватке места. Для этих двух подписей на стенде нужен список шириной примерно 175–180 px. Полные названия сохранить. CSS в этом исследовании не менялся.

### Ручная проверка в Foundry остаётся открытой

1. На копиях оружия, атаки, доспеха и щита открыть списки до выбора базы, после выбора стали, дерева или кожи и после перехода к своему значению. Сверить кириллицу, исходные ID, сортировку и результат повторного открытия. Проверить доступность длинных вариантов с клавиатуры и мышью.
2. На ширинах 580, 672, 800 и 1000 px проверить названия из замеров, «Алхимическое серебро», «Замена дополнительных материалов» и свой текст. Сравнить штатный мир и набор модулей пользователя. Проверить переключение опознания.
3. Сравнить исходное оружие и созданную атаку. Изменить только материал действия, затем только дополнения, сохранить и очистить. Сверить карточку чата, список дополнений и ID для СУ, включая `coldIron` и `alchemicalSilver`. Убедиться, что у лечения нет этого блока.
4. Проверить оба списка СУ с правами ведущего. Установить источник дополнительного `silver`, сравнить с чистым миром, проверить оба ID отдельно, сочетания «и»/«или», усиление +3, +4, +6 и твёрдость 19, 20, 21. Отдельно сверить стоимость, вес, защиту и штрафы до и после смены материала у копии доспеха.

## 7. Что согласовать

| Вопрос | Предложение |
|---|---|
| Подтверждённые формы | Сохранить №2, 3, 12, 33, 39, 58, 59, 64, 65. В №33 утверждён термин. Самого ключа в нашем слое ещё нет. Принять 22 строки с первым кодом К или Ф |
| Редакторские формы | Проверить №1, 5–7, 9–10, 13–14, 17, 20–22, 25–29, 31, 34–38, 40–42, 44–46, 49. Особо выделены названия с вариантами и нестандартным написанием у Family |
| Названия без регистрации | Отложить №1, 9 и 28 до подтверждения потребителя. У №28 [закомментированный прототип][basalt] называется `irespanBasalt`, суффикс языкового ключа — `irespanbasalt`. Автоматически исправлять регистр нельзя |
| Поля | №60–63 «Материалы», «Базовый материал», «Материал», «Дополнительные материалы». «Свой материал» (№67) допустим только при отдельном контекстном решении. №70 оставить для транспорта |

**Разночтения.** В русской книге и Family совпадают основные названия адамантина, алхимического серебра, драконьей шкуры, мифрала, сумеречного дерева и холодного железа. В книге встречаются также производные «мифралового» и «мифрильный» (К1, К4), в разделе Family — «Мифрал», «мифральные». Сохраняем утверждённые «Мифрал» и «Мифральный доспех». Для №14, 20, 21 и 49 предложено отдельно согласовать написание. Для №29 совпадение с названием камня и для №40 совпадение английского имени с волшебным предметом не подтверждают перевод особого материала.

## 8. Источники

- **У** — [глоссарий][gl], [согласования](../translation-review.md), решения пользователя для этого исследования. Сопоставлены все 65 ключей [PF1 11.11][en] с [Phenomen 13.351.54][ph] и обоими словарями проекта. Закреплённые версии и контрольные суммы — в [реестре аудита](sources.json).
- **К** — [«Сборник материалов по ролевой игре „Pathfinder“»][book], ознакомительный перевод, тираж не указан. [Сведения об экземпляре](../licensing/SOURCES.md#русская-книга-правил-пользователя). Страницы даны в порядке **печатная / PDF**. **К1** — «Особые материалы», адамантин 162–163 / 163–164, алхимическое серебро и драконья шкура 163 / 164, мифрал 163–164 / 164–165, сумеречное дерево и холодное железо 164 / 165. **К2** — таблица твёрдости и прочности веществ 184 / 185 («Бумага или ткань», «Кожа или шкура», «Железо или сталь»). **К3** — перечень камней 429 / 430. **К4** — волшебные доспехи и щиты 481 / 482 и 484 / 485.
- **Ф** — [Pathfinder Family, «Особые материалы»][family]. Сопоставлены 25 заголовков и контексты статей. **ФБ** — [Булей](https://pathfinder.family/bestiary/beast/bulette). **ФС** — [Блеск серебра](https://pathfinder.family/magicItem/silversheen). [Правила СУ](https://pathfinder.family/bestiary/appendix/universalMonsterRules?scroll=damageReduction).
- **Английские названия и назначение** — [Archives of Nethys, Pathfinder 1e, Special Materials][aon]. Для 52 совпадений в таблице приведены название издания и страница из поля Source первой указанной книги. Это библиографические указатели из справочника. Тиражи и страницы PDF дополнительных книг независимо не сверялись. Для №39 использована связь с Alchemical Silver. Другие материалы из английских книг, отсутствующие в словаре и активном реестре PF1, в перечень не добавлялись.
- **Пределы проверки** — методы PF1 запускались из исходников на тестовых объектах с подстановкой окружения. Для матрицы выбора проверены 55 записей, 10 баз и 11 вариантов оружия, доспехов и щитов. Отдельно проверены наследование, эквиваленты, СУ и порог твёрдости. Эти прогоны и замеры Chromium не подтверждают работу полного мира Foundry. Рабочие JSON, документы, таблицы механики и версия модуля сохранены.

[gl]: ../../terminology/glossary.json
[book]: https://drive.google.com/file/d/12bDq5ppWERwsM2xOppvLzT7VosCJET3T/view
[family]: https://pathfinder.family/specialMaterials
[aon]: https://aonprd.com/SpecialMaterials.aspx
[ph]: https://github.com/phenomen/foundry-vtt-ru/blob/7ca145a3bf952c52c93389856d0c8910dd1b9ef6/public/i18n/systems/pf1.json
[silverhook]: ../../scripts/actor-sheet-layout.mjs#L381-L391
[en]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/lang/en.json#L1586
[reg]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/registry/materials.mjs#L200
[schema]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/registry/materials.mjs#L10
[allowed]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/registry/materials.mjs#L101
[basalt]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/registry/materials.mjs#L746
[silver]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/registry/materials.mjs#L241
[hook]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/registry/base-registry.mjs#L57
[weapon]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/weapon.hbs#L186
[attack]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/attack.hbs#L156
[equipment]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/equipment.hbs#L231
[create]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/item/item-attack.mjs#L126
[itemform]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/item/item-sheet.mjs#L966
[select]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/parts/item-materials.hbs#L1
[getters]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/item/item-pf.mjs#L318
[addons]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/parts/item-materials-addon.hbs#L1
[save]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/item/item-sheet.mjs#L1258
[actionform]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/item-action/action.hbs#L327
[choices]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/component/action-sheet.mjs#L298
[action]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/components/action.mjs#L480
[actionchecks]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/component/action-sheet.mjs#L217
[vehicle]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-vehicle.mjs#L90
[vehicleconfig]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L712
[filters]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/compendium-browser/filters/item.mjs#L4
[chat]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/action-use/action-use.mjs#L1255
[fieldset]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/components/action.mjs#L199
[parse]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L3838
[dr]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/damage-resistance-selector.mjs#L54
[alignment]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L332
[drform]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/damage-resistance-selector.hbs#L23
[apply]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/apply-damage.mjs#L427
[enh]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L1028
[hardness]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/apply-damage.mjs#L793
[match]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/apply-damage.mjs#L700
[itemwidth]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/item/item-sheet.mjs#L63
[actionwidth]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/component/action-sheet.mjs#L8
[less]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/items/details-tab.less#L26
