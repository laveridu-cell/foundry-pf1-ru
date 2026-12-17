# Оружие, доспехи и боеприпасы · №71.1

Исследование для Foundry VTT 13, Pathfinder 1e 11.11 и русификатора 0.1.15 после PR №64. Изменены только этот отчёт, [план](plan.md) и [журнал согласований](../translation-review.md). Ничего из предложений ниже в интерфейс не внесено.

## Что согласовать

| Справочник | Ключей | Утверждено | На согласование | Доисследовать |
| --- | ---: | ---: | ---: | ---: |
| [Категории оружия](#категории-оружия-7) | 7 | 0 | 7 | 0 |
| [Типы оружия](#типы-оружия-9) | 9 | 3 | 6 | 0 |
| [Доспехи и щиты](#доспехи-и-щиты-10) | 10 | 0 | 10 | 0 |
| [Смежная экипировка](#смежные-категории-экипировки-3) | 3 | 0 | 3 | 0 |
| [Владение](#владение-оружием-и-доспехами-14) | 14 | 3 | 11 | 0 |
| [Боеприпасы](#типы-боеприпасов-8) | 8 | 0 | 8 | 0 |
| [Дополнительные подписи](#дополнительные-подписи-46) | 46 | 20 | 25 | 1 |
| **Всего разных ключей** | **97** | **26** | **70** | **1** |

В основных шести таблицах 51 ключ. Остальные 46 показывают, как те же термины используются в интерфейсе. Из 97 ключей 23 уже есть в нашем слое и ещё три утверждены для будущего внедрения. В десяти строках предложено сохранить русский текст Phenomen без дублирования. Поэтому число строк не задаёт размер следующего изменения словаря.

| Решение | Основание и варианты |
| --- | --- |
| **Особое** для Martial | Согласуется с утверждённой чертой «Обращение с особым оружием». Для Exotic остаётся самостоятельное «Экзотическое». |
| **Штурмовое**, **Прямой наводки**, **Навесного огня** | Три вида осадного оружия. Более буквальный вариант последнего — «Непрямой наводки». Русская книга подтверждает примеры машин, формулировки трёх пунктов предложены редактором. |
| **Доспех** и **Доспехи**, ниже **Лёгкая / Средняя / Тяжёлая броня** | Сочетает «Доспехи и щиты» с названиями классов брони из книжной таблицы и подписью «Ношение брони». Для полей вида возможны «Лёгкий / Средний / Тяжёлый доспех». Желательно выбрать одну систему сразу для редактора и владения. |
| **Волшебная вещица** | Единственное число от книжного «Волшебные вещицы». В постановке упомянуты «чудесные предметы», возможный вариант «Чудесный предмет». |
| **Пуля для драгунского оружия** | Ближе к подписи селектора Bullet. «Драгунский патрон» точнее называет объект Dragoon Cartridge. Утверждённого русского названия этого расходника в проверенных материалах не установлено. |
| **Прочее**, **Категория оружия / Тип оружия**, **Тип экипировки / Категория экипировки** | Предлагается согласовать общую подпись и фильтры с порядком полей в самих редакторах. Другой вариант для фильтров — последовательно использовать «Тип / Подтип» независимо от листа. |
| **Возврат боеприпасов** | В чате возвращается часть ранее потраченного запаса. Можно сохранить «Восполнить» из Phenomen, если выбрать этот же глагол для шанса, обеих кнопок и уведомления. |

## Как читать источники

Проверены [английский словарь PF1](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/lang/en.json), [Phenomen 13.351.54](https://github.com/phenomen/foundry-vtt-ru/blob/7ca145a3bf952c52c93389856d0c8910dd1b9ef6/public/i18n/systems/pf1.json) и собственные слои [PF1](../../lang/system/pf1.json) и [исправлений](../../lang/overrides/phenomen.json). [Контрольные суммы исходников](sources.json). «—» в нашем слое означает отсутствие переопределения. Если Phenomen совпадает с English, строка в базе английская.

- **У** — точная подпись утверждена пользователем. **Г** — подтверждён родственный термин в [глоссарии](../../terminology/glossary.json) или [правилах проекта](../../AGENTS.md). Согласование нового контекста отмечено отдельно.
- **К1–К5** — термин или его грамматическая основа подтверждены в [«Сборнике материалов по ролевой игре „Pathfinder“»](https://drive.google.com/file/d/12bDq5ppWERwsM2xOppvLzT7VosCJET3T/view). Это ознакомительный перевод, издание и тираж не установлены. Ниже указаны проверенные пары «печатная страница / лист PDF». Буква «ё» восстановлена в соответствии с оформлением проекта.
- **Ф** — подтверждение термина или основы в Pathfinder Family. См. [оружие](https://pathfinder.family/weapons), [правила оружия](https://pathfinder.family/weapons/description), [доспехи](https://pathfinder.family/armors) и [волшебные вещицы](https://pathfinder.family/magicItems/wondrousItems).
- **П** — существующая русская подпись Phenomen подходит по контексту. **Р** — редакторский кандидат по назначению поля, включая сокращённые и составные подписи. **О** и **Д** подтверждают английский смысл по источникам ниже. Русский вариант с пометкой Р требует решения пользователя.

| Код | Раздел русской книги | Печатная / PDF |
| --- | --- | --- |
| К1 | «Снаряжение», оружие, таблица оружия, боеприпасы и описание многозарядного арбалета | 147 / 148, 148 / 149, 150 / 151, 151 / 152, 152 / 153, 153 / 154, 156 / 157 |
| К2 | «Снаряжение», таблица «Доспехи и щиты» и описание щитов. Для владений также «Черты» | 159 / 160, 160 / 161, 161 / 162. Черты 136 / 137 и 137 / 138 |
| К3 | «Снаряжение», одежда | 170 / 171 |
| К4 | «Осадные машины», таблица машин и упоминание осадного оружия в правилах ветра | 456 / 457, 457 / 458, 460 / 461 |
| К5 | «Волшебные вещицы» | 518 / 519 |

**О.** [Ultimate Combat, Siege Engines](https://legacy.aonprd.com/ultimateCombat/combat/siegeEngines.html), Paizo, 2011. [Деление по способу стрельбы](https://aonprd.com/EquipmentWeapons.aspx?Proficiency=Siege). В [библиотеке PF1](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/tree/v11.11/packs/weapons-and-ammo) для баллисты, катапульты и тарана указаны PZO1118, печ. с. 160, 162 и 166 соответственно. Тираж и страницы PDF не подтверждены.

**Д.** [Villain Codex, Dragoon Cartridge](https://aonprd.com/EquipmentWeaponsDisplay.aspx?ItemName=Dragoon%20cartridge), Paizo, 2016. Для патрона, мушкета и пистолета PF1 указывает PZO1136, печ. с. 57. Тираж и страница PDF не подтверждены. [Реестр книг PF1](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/registry/sources.mjs).

## Категории оружия (7)

Полный набор `PF1.Subtypes.Item.weapon.*`. Для каждой категории есть только `Single`. Краткие формы читаются под заголовком «Оружие». В колонке «Контекст» указаны допустимые ID второго списка.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Предложение | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `PF1.Subtypes.Item.weapon.simple.Single` | `simple` | Simple | Simple | — | Простое | Г, К1 | light, 1h, 2h, ranged | требует согласования |
| 2 | `PF1.Subtypes.Item.weapon.martial.Single` | `martial` | Martial | Martial | — | Особое | Г, К1 | light, 1h, 2h, ranged. В глоссарии «Обращение с особым оружием» | требует согласования |
| 3 | `PF1.Subtypes.Item.weapon.exotic.Single` | `exotic` | Exotic | Exotic | — | Экзотическое | Г, К1 | light, 1h, 2h, ranged. Общего владения exotic нет | требует согласования |
| 4 | `PF1.Subtypes.Item.weapon.firearm.Single` | `firearm` | Firearm | Firearm | — | Огнестрельное | Ф, Р | Только ranged. Категория сама не назначает пулю | требует согласования |
| 5 | `PF1.Subtypes.Item.weapon.siege.Single` | `siege` | Siege | Siege | — | Осадное | К4, Р | assault, indirect, direct. Снаряд выбирается отдельно | требует согласования |
| 6 | `PF1.Subtypes.Item.weapon.heavy.Single` | `heavy` | Heavy | Heavy | — | Тяжёлое | Р | Только ranged. Самостоятельная категория, без привязки к весу | требует согласования |
| 7 | `PF1.Subtypes.Item.weapon.misc.Single` | `misc` | Miscellaneous | Miscellaneous | — | Разное | Г, Р | splash и other. По аналогии с группами инвентаря | требует согласования |

## Типы оружия (9)

Семь значений `PF1.WeaponSubtype…` и ещё два значения из ветви `misc`. Сам ключ `PF1.WeaponSubtype` служит заголовком фильтра и учтён в дополнительных подписях. Общий `PF1.Other` посчитан один раз.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Предложение | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 8 | `PF1.WeaponSubtypeLight` | `light` | Light | Light | — | Одноручное | У, К1 | Одноручное оружие. Отдельно от лёгкой брони | утверждено |
| 9 | `PF1.WeaponSubtypeOneHanded` | `1h` | One-handed | One-handed | — | Полуторное | У, К1 | Полуторное оружие. Хват 1h означает «Одной рукой» | утверждено |
| 10 | `PF1.WeaponSubtypeTwoHanded` | `2h` | Two-handed | Two-handed | — | Двуручное | У, К1 | Двуручное оружие. Хват 2h означает «Двумя руками» | утверждено |
| 11 | `PF1.WeaponSubtypeRanged` | `ranged` | Ranged | Дистанционное | — | Дистанционное | К1, Г | Пять категорий, включая firearm и heavy. Сохранить Phenomen | требует согласования |
| 12 | `PF1.WeaponSubtypeAssault` | `assault` | Assault | Assault | — | Штурмовое | О, Р | siege, для непосредственного штурма укреплений | требует согласования |
| 13 | `PF1.WeaponSubtypeDirect` | `direct` | Direct-fire | Direct-fire | — | Прямой наводки | О, Р | siege, выстрел по цели, например из баллисты | требует согласования |
| 14 | `PF1.WeaponSubtypeIndirect` | `indirect` | Indirect-fire | Indirect-fire | — | Навесного огня | О, Р | siege, наведение на клетку, например у катапульты | требует согласования |
| 15 | `PF1.WeaponTypeSplash` | `splash` | Splash | Жидкостное | — | Жидкостное | К1 | misc, сохранить Phenomen. Отдельный флажок действия PF1.Splash означает «Урон брызгами» | требует согласования |
| 16 | `PF1.Other` | `other` | Other | Другой | — | Прочее | Р | misc → other, экипировка other и его слот. Не путать с прочим щитом | требует согласования |

## Доспехи и щиты (10)

Все пять ключей `armor` и пять ключей `shield`. Для щитов нет `shield.Plural`. Множественная форма «Щиты» есть в другом справочнике владений. У конкретных видов отдельные формы множественного числа отсутствуют.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Предложение | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 17 | `PF1.Subtypes.Item.equipment.armor.Single` | `armor` | Armor | Armor | — | Доспех | К2, Г | Один предмет, создание и выбор типа экипировки | требует согласования |
| 18 | `PF1.Subtypes.Item.equipment.armor.Plural` | `armor` | Armor | Armor | — | Доспехи | К2, Г | Групповая форма словаря. Заголовок инвентаря использует ArmorOrShield | требует согласования |
| 19 | `PF1.Subtypes.Item.equipment.armor.Types.light` | `lightArmor` | Light Armor | Light Armor | — | Лёгкая броня | К2 | Вид доспеха, владение lgt | требует согласования |
| 20 | `PF1.Subtypes.Item.equipment.armor.Types.medium` | `mediumArmor` | Medium Armor | Medium Armor | — | Средняя броня | К2 | Вид доспеха, med. Также источник ограничения скорости | требует согласования |
| 21 | `PF1.Subtypes.Item.equipment.armor.Types.heavy` | `heavyArmor` | Heavy Armor | Heavy Armor | — | Тяжёлая броня | К2 | Вид доспеха, hvy. Также источник ограничения скорости | требует согласования |
| 22 | `PF1.Subtypes.Item.equipment.shield.Single` | `shield` | Shield | Shield | — | Щит | К2, Г | Создание и выбор типа экипировки | требует согласования |
| 23 | `PF1.Subtypes.Item.equipment.shield.Types.light` | `lightShield` | Light Shield | Light Shield | — | Лёгкий щит | К1, К2 | Вид щита, shl | требует согласования |
| 24 | `PF1.Subtypes.Item.equipment.shield.Types.heavy` | `heavyShield` | Heavy Shield | Heavy Shield | — | Тяжёлый щит | К1, К2 | Вид щита, shl | требует согласования |
| 25 | `PF1.Subtypes.Item.equipment.shield.Types.tower` | `towerShield` | Tower Shield | Tower Shield | — | Башенный щит | К2, Г | Отдельное владение twr | требует согласования |
| 26 | `PF1.Subtypes.Item.equipment.shield.Types.misc` | `other` | Miscellaneous Shield | Miscellaneous Shield | — | Прочий щит | Р | В том числе баклер. Поле equipmentSubtype, владение shl | требует согласования |

## Смежные категории экипировки (3)

Оставшиеся три ключа `PF1.Subtypes.Item.equipment`. Ветка `other` берёт общий ключ из таблицы типов оружия. У `wondrous` нет `Plural`.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Предложение | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 27 | `PF1.Subtypes.Item.equipment.wondrous.Single` | `wondrous` | Wondrous | Wondrous | — | Волшебная вещица | К5, Ф | Категория в редакторе, создании и фильтре. У неопознанной вещи возможна маскировка под other | требует согласования |
| 28 | `PF1.Subtypes.Item.equipment.clothing.Single` | `clothing` | Clothing | Clothing | — | Одежда | К3, Г | Тип предмета, отдельный от одноимённого слота | требует согласования |
| 29 | `PF1.Subtypes.Item.equipment.clothing.Plural` | `clothing` | Clothing | Clothing | — | Одежда | К3, Г | Собирательная форма. Отдельная группа одежды в инвентаре не задана | требует согласования |

## Владение оружием и доспехами (14)

По шесть ключей в `PF1.Proficiency.Weapon` и `PF1.Proficiency.Armor`, включая по одному заголовку. Ещё два родительских ключа. У заголовков указано поле или блок вместо ID варианта. Плашки обозначают предмет владения, полные названия черт сюда не подставляются.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Предложение | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 30 | `PF1.Proficiency.Granted` | `weaponProf / armorProf` | Granted Proficiencies | Granted Proficiencies | Ношение брони и обращение с оружием | Ношение брони и обращение с оружием | У | Заголовок предоставляемых владений предмета | утверждено |
| 31 | `PF1.Proficiency.Weapon.LabelPlural` | `weaponProf` | Weapon Proficiencies | Weapon Proficiencies | Обращение с оружием | Обращение с оружием | У | Заголовок плашек и селектора оружия | утверждено |
| 32 | `PF1.Proficiency.Weapon.simple` | `simple` | Simple Weapons | Simple Weapons | — | Простое оружие | Г, К1 | Категория simple | требует согласования |
| 33 | `PF1.Proficiency.Weapon.martial` | `martial` | Martial Weapons | Martial Weapons | — | Особое оружие | Г, К1 | Категория martial | требует согласования |
| 34 | `PF1.Proficiency.Weapon.firearm` | `firearm` | Firearms | Firearms | — | Огнестрельное оружие | Ф | Категория firearm | требует согласования |
| 35 | `PF1.Proficiency.Weapon.siege` | `siege` | Siege Weaponry | Siege Weaponry | — | Осадное оружие | К4 | Категория siege | требует согласования |
| 36 | `PF1.Proficiency.Weapon.heavy` | `heavy` | Heavy Weaponry | Heavy Weaponry | — | Тяжёлое оружие | Р | Категория heavy, без связи с hvy | требует согласования |
| 37 | `PF1.Proficiency.Armor.LabelPlural` | `armorProf` | Armor Proficiencies | Armor Proficiencies | Ношение брони | Ношение брони | У | Общий заголовок доспехов и щитов | утверждено |
| 38 | `PF1.Proficiency.Armor.light` | `lgt` | Light Armor | Light Armor | — | Лёгкая броня | К2, Г | lightArmor | требует согласования |
| 39 | `PF1.Proficiency.Armor.medium` | `med` | Medium Armor | Medium Armor | — | Средняя броня | К2 | mediumArmor | требует согласования |
| 40 | `PF1.Proficiency.Armor.heavy` | `hvy` | Heavy Armor | Heavy Armor | — | Тяжёлая броня | К2 | heavyArmor | требует согласования |
| 41 | `PF1.Proficiency.Armor.shield` | `shl` | Shields | Shields | — | Щиты | К2, Г | lightShield, heavyShield, other | требует согласования |
| 42 | `PF1.Proficiency.Armor.tower` | `twr` | Tower Shields | Tower Shields | — | Башенные щиты | К2, Г | towerShield | требует согласования |
| 43 | `PF1.Proficiency.Penalty` | `@item.proficiencyPenalty` | Proficiency Penalty | Proficiency Penalty | — | Штраф за отсутствие владения | Р | Разбор броска атаки и источника штрафа за неумение обращаться с оружием | требует согласования |

## Типы боеприпасов (8)

Полный `pf1.config.ammoTypes`. В колонке «Контекст» приведены примеры уже заданных пар из штатной библиотеки. Это примеры совместимости, а не указание менять существующие связи.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Предложение | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 44 | `PF1.AmmoType.arrow` | `arrow` | Arrow | Arrow | — | Стрела | К1 | Луки, например Shortbow | требует согласования |
| 45 | `PF1.AmmoType.bolt` | `bolt` | Bolt | Bolt | — | Болт | К1 | Обычные арбалетные болты, например Hand Crossbow | требует согласования |
| 46 | `PF1.AmmoType.repeatingBolt` | `repeatingBolt` | Bolt (Repeating) | Bolt (Repeating) | — | Болт для многозарядного арбалета | К1, Ф | Repeating Crossbow Bolt и многозарядные арбалеты, включая ручной | требует согласования |
| 47 | `PF1.AmmoType.slingBullet` | `slingBullet` | Bullet (Sling) | Bullet (Sling) | — | Пращное ядро | К1, Ф | Пращи и Stonebow. Книжное «пращные ядра» | требует согласования |
| 48 | `PF1.AmmoType.gunBullet` | `gunBullet` | Bullet (Firearm) | Bullet (Firearm) | — | Пуля для огнестрельного оружия | Ф, Р | В том числе Revolver и некоторые алхимические патроны | требует согласования |
| 49 | `PF1.AmmoType.dragoonBullet` | `dragoonBullet` | Bullet (Dragoon Firearm) | Bullet (Dragoon Firearm) | — | Пуля для драгунского оружия | Д, Р | Dragoon Musket и Dragoon Pistol. Альтернатива «Драгунский патрон» | требует согласования |
| 50 | `PF1.AmmoType.dart` | `dart` | Dart | Dart | — | Дротик | К1 | В том числе Blowgun и Atlatl. Тип расходуемого боеприпаса | требует согласования |
| 51 | `PF1.AmmoType.siege` | `siege` | Siege | Siege | — | Осадный снаряд | К4, Р | Например, Standard Catapult. Включает и специальные боеприпасы | требует согласования |

## Дополнительные подписи (46)

Заголовки, смежные элементы владения и хвата, подписи расхода и возврата боеприпасов. Включены текущие переводы для контроля. ID в этой таблице может быть полем, действием кнопки или именем фильтра. Знак «—» в колонке ID означает отсутствие отдельного значения справочника.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Предложение | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 52 | `PF1.AmmunitionPerAttack` | `ammo.cost` | Ammunition Cost (Per Attack) | Ammunition Cost (Per Attack) | — | Расход боеприпасов за атаку | Р | Редактор действия, количество на одну атаку | требует согласования |
| 53 | `PF1.WeaponType` | `system.subType` | Weapon Type | Тип Оружия | — | Категория оружия | Р | Верхний фильтр оружия, соответствует Category | требует согласования |
| 54 | `PF1.WeaponSubtype` | `system.weaponSubtype` | Weapon Subtype | Подтип оружия | — | Тип оружия | Р | Вложенный фильтр оружия, соответствует Type | требует согласования |
| 55 | `PF1.EquipmentType` | `system.subType` | Equipment Type | Тип Снаряжения | — | Тип экипировки | Г, Р | Верхний фильтр экипировки | требует согласования |
| 56 | `PF1.EquipmentSubtype` | `system.equipmentSubtype` | Equipment Subtype | Подтип Снаряжения | — | Категория экипировки | Г, Р | Вложенный фильтр доспехов и щитов | требует согласования |
| 57 | `PF1.Category` | — | Category | Категория | — | Категория | П | Верхний список оружия и нижний у экипировки | требует согласования |
| 58 | `PF1.Type` | — | Type | Тип | — | Тип | П | Нижний список оружия и верхний у экипировки | требует согласования |
| 59 | `PF1.Subtype` | `system.subType` | Subtype | Subtype | — | Подтип | Р | Общее окно создания разных типов предметов | требует согласования |
| 60 | `TYPES.Item.weapon` | `weapon` | Weapon | Weapon | Оружие | Оружие | У | Тип документа, в том числе в фильтре библиотеки | утверждено |
| 61 | `TYPES.Item.equipment` | `equipment` | Equipment | Equipment | Экипировка | Экипировка | У | Тип документа, не смешивать с Gear | утверждено |
| 62 | `PF1.InventoryWeapons` | `weapon` | Weapons | Оружие | — | Оружие | П | Заголовок группы и фильтр оружия | требует согласования |
| 63 | `PF1.ArmorOrShield` | `armor / shield` | Armor/Shield | Armor/Shield | Доспехи и щиты | Доспехи и щиты | У | Общая группа в инвентаре и раздел редактора | утверждено |
| 64 | `PF1.InventoryEquipment` | `equipment` | Equipment | Equipment | Экипировка | Экипировка | У | Группа инвентаря вне раздела доспехов и щитов | утверждено |
| 65 | `PF1.EquipSlots.armor` | `armor` | Armor | Armor | Броня | Броня | У | Слот брони, не подтип | утверждено |
| 66 | `PF1.EquipSlots.shield` | `shield` | Shield | Shield | Щит | Щит | У | Слот щита | утверждено |
| 67 | `PF1.EquipSlots.clothing` | `clothing` | Clothing | Clothing | Одежда | Одежда | У | Слот одежды | утверждено |
| 68 | `PF1.Proficient` | `system.proficient` | Proficient | Умение обращаться | — | Умение обращаться | П | Флажок предметов weapon и attack | требует согласования |
| 69 | `PF1.ProficientAttack` | `system.proficient` | Proficient (Attack) | Proficient (Attack) | Умение обращаться (атака) | Умение обращаться (атака) | У | Флажок атаки экипировкой, отдельный от ношения брони | утверждено |
| 70 | `PF1.Held` | `system.held` | Held | Хват | — | Хват | П | Выбор хвата, не оружейный подтип | требует согласования |
| 71 | `PF1.WeaponHoldTypeOneHanded` | `1h` | One-handed | One-handed | Одной рукой | Одной рукой | У | Хват оружия или атаки | утверждено |
| 72 | `PF1.WeaponHoldTypeTwoHanded` | `2h` | Two-handed | Двуручное | Двумя руками | Двумя руками | У | Хват оружия или атаки | утверждено |
| 73 | `PF1.WeaponHoldTypeOffhand` | `oh` | Off-hand | Неведущая рука | Неведущей рукой | Неведущей рукой | У | Хват неведущей рукой | утверждено |
| 74 | `PF1.HeldMult` | пустое значение | Held (×{mult}) | Held (×{mult}) | Авто (×{mult}) | Авто (×{mult}) | У | Автоматический множитель в действии и диалоге атаки | утверждено |
| 75 | `PF1.Subtypes.Item.loot.ammo.Single` | `ammo` | Ammunition | Ammunition | Боеприпасы | Боеприпасы | У | Подтип добычи и заголовок блока в чате | утверждено |
| 76 | `PF1.Subtypes.Item.loot.ammo.Plural` | `ammo` | Ammunition | Ammunition | Боеприпасы | Боеприпасы | У | Группа и фильтр инвентаря, выбор подтипа loot | утверждено |
| 77 | `PF1.Ammunition` | `ammo` | Ammunition | Ammunition | Боеприпасы | Боеприпасы | У | Раздел действия и объект выбора боеприпасов | утверждено |
| 78 | `PF1.AmmunitionType` | `ammo.type / extraType` | Ammunition Type | Ammunition Type | Тип боеприпасов | Тип боеприпасов | У | Предмет, действие и боеприпас | утверждено |
| 79 | `PF1.AmmunitionAbbr` | — | Ammo | Ammo | Боеприпас | Боеприпас | У | Столбец выбора в диалоге атаки | утверждено |
| 80 | `PF1.InheritAs` | пустая строка | Inherit ({inherited}) | Inherit ({inherited}) | Наследуется ({inherited}) | Наследуется ({inherited}) | У | Унаследованный тип боеприпасов или хват | утверждено |
| 81 | `PF1.None` | `none / пустая строка` | None | Нет | — | Нет | П | Явное отключение у действия или пустой выбор у оружия | требует согласования |
| 82 | `PF1.DefaultAmmo` | `system.ammo.default` | Default Ammunition | Default Ammunition | — | Боеприпасы по умолчанию | Г, Р | Ссылка на конкретный запас у актёра | требует согласования |
| 83 | `PF1.InvalidAmmoType` | `invalidDefaultAmmo` | Invalid Ammunition Type | Invalid Ammunition Type | — | Неверный тип боеприпасов | Р | Предупреждение рядом с выбранным запасом | требует согласования |
| 84 | `PF1.SelectSpecific` | `{specifier}` | Select {specifier} | Select {specifier} | — | Выбор — {specifier} | Р | Заголовок селектора, также классы и другие документы | требует дополнительного исследования |
| 85 | `PF1.PerAttack` | `uses.perAttack` | Per Attack | Per Attack | За каждую атаку | За каждую атаку | У | Флажок расхода ресурса предмета, отдельный от ammo.cost | утверждено |
| 86 | `PF1.Capacity` | `system.ammo.capacity` | Capacity | Capacity | — | Вместимость | Р | Поле оружия и атаки, в шаблоне помечено nonfunctional | требует согласования |
| 87 | `PF1.Misfire` | `ammo.misfire` | Misfire | Misfire | — | Осечка | Р | Порог у предмета и действия, отметка в чате | требует согласования |
| 88 | `PF1.Radius` | `system.ammo.explode` | Radius | Radius | — | Радиус | Р | Соседнее числовое поле, единица отдельно | требует согласования |
| 89 | `PF1.Abundant` | `system.abundant` | Abundant | Abundant | — | Неисчерпаемые | Р | Флажок у запаса боеприпасов | требует согласования |
| 90 | `PF1.AbundantDesc` | `system.abundant` | Never remove this ammunition when used. | Never remove this ammunition when used. | — | Эти боеприпасы не расходуются при использовании. | Р | Подсказка флажка | требует согласования |
| 91 | `PF1.RecoverChancePercentage` | `system.recoverChance` | Recover Chance % | Шанс восполнения % | — | Шанс возврата, % | Р | Вероятность для каждой из потраченных единиц | требует согласования |
| 92 | `PF1.AmmoRemaining` | `{quantity}` | Ammunition Remaining: {quantity} | Ammunition Remaining: {quantity} | Боеприпасов осталось: {quantity} | Боеприпасов осталось: {quantity} | У | Подсказка остатка в чате | утверждено |
| 93 | `PF1.AmmoDepleted` | — | Out of Ammunition! | Нет боеприпасов! | — | Нет боеприпасов! | П | Предупреждение при выполнении атаки | требует согласования |
| 94 | `PF1.RecoverAmmunition` | `recoverAmmo` | Recover Ammunition | Восполнить боеприпасы | — | Вернуть боеприпасы | Р | Кнопка возврата с проверкой шанса | требует согласования |
| 95 | `PF1.ForceRecover` | `forceRecoverAmmo` | Recover (Force) | Восполнение (принудительно) | — | Вернуть принудительно | Р | Кнопка возврата с вероятностью 100% | требует согласования |
| 96 | `PF1.RecoveredAmmo` | `{count}` | Recovered {count} ammunition | Recovered {count} ammunition | — | Возвращено боеприпасов: {count} | Р | Итоговое уведомление, включая нулевой результат | требует согласования |
| 97 | `PF1.Misc` | `loot / misc` | Miscellaneous | Разное | — | Разное | П | Общий заголовок и вариант loot в фильтре предметов, также разделы редакторов и consumable.misc. Не заменяет weapon.misc.Single | требует согласования |

## Как справочники работают в PF1 11.11

### Оружие, атака и хват

[Конфигурация оружия](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L2274) содержит 19 пар «категория + тип», девять разных ID второго уровня. В [окне создания](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-create.mjs#L110) выбирают верхний уровень. [Редактор предмета](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-sheet.mjs#L557) строит нижний список только из выбранной ветви. При смене категории [ItemWeaponPF](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-weapon.mjs#L20) заменяет недопустимый ID первым допустимым. Порядок конфигурации важен.

| Контекст | Верхний уровень | Второй уровень | Где видны подписи |
| --- | --- | --- | --- |
| [Оружие](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/weapon.hbs#L87) | `system.subType`, «Категория» | `system.weaponSubtype`, «Тип» | Оба списка и две строки боковой панели |
| [Предмет «Атака»](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/attack.hbs#L86) | `system.weapon.category` | `system.weapon.type` | При `system.subType = weapon` в списках и на боковой панели. [Создание атаки из оружия](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-attack.mjs#L105) переносит ID |
| [Экипировка](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/equipment.hbs#L108) | `system.subType`, «Тип» | `system.equipmentSubtype`, «Категория» | Второй список только у доспехов и щитов. На боковой панели вместо общего класса виден конкретный вид |
| [Действие предмета](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/item-action/action.hbs#L53) | Отдельный выбор хвата `held` | Боеприпасы в разделе активации | Пары оружейных списков здесь нет. Тип атаки задаёт `actionType` |

Утверждённая тройка относится к классификации. Например, у полуторного оружия `weaponSubtype = 1h` можно отдельно выбрать хват «Двумя руками» (`held = 2h`). [Справочник хвата](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L1101) не задаёт массу предмета. В [проверке допустимости материала](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/registry/materials.mjs#L119) также используются исходные ID типов. Ключей свойств, групп и материалов в предложение не добавлено.

### Три вида осадного оружия

| ID | Назначение по Ultimate Combat | Пример в weapons-and-ammo | Штатный лист оружия |
| --- | --- | --- | --- |
| `assault` | Подход к стене, преодоление препятствия или удар в непосредственной близости. Включает лестницы и башни без обязательного выстрела | Large Ram, действие `mwak` | `isRanged = false`, поле хвата доступно |
| `direct` | Стрельба по конкретной цели с броском атаки | Gate Breaker Ballista, `rwak` | `isRanged = true`, хват скрыт |
| `indirect` | Наведение на клетку с учётом возможности отклонения снаряда по настольным правилам | Standard Catapult, `rwak` | `isRanged = true`, хват скрыт |

Проверено 37 записей с явно заданным `subType: siege` в этом наборе PF1, из них 24 штурмовые, 4 прямой наводки и 9 навесного огня. Оба стреляющих вида проходят одну ветвь [подготовки формы](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-sheet.mjs#L568). [Шаблон оружия](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/weapon.hbs#L119) скрывает хват также для категорий heavy и firearm. В отдельном листе атаки условие другое — хват скрыт у естественной атаки. [ItemAction.isRanged](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/components/action.mjs#L947) читает `actionType`. Выбор indirect сам по себе не запускает расчёт отклонения, а выбор siege не присваивает `ammo.type`.

### Экипировка и владение

[Справочник экипировки](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L1151) даёт пять верхних ID и семь нижних. [Эффекты надетых вещей](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-equipment.mjs#L155) учитывают самый высокий активный вид по числам `armorTypes` (0–3) и `shieldTypes` (0–4). Средняя и тяжёлая броня дополнительно дают [подпись источника ограничения скорости](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/actor/actor-pf.mjs#L1573). У щита `other` занимает ступень 1. В [наборе щитов](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/tree/v11.11/packs/armors-and-shields) так обозначены Buckler, Poisoner’s Buckler и Dwarven War-Shield. Подпись «Баклер» сузила бы этот список.

[Владения](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L344) представлены плашками и селекторами [на листе актёра](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/actors/parts/actor-traits.hbs#L137) и [на предоставляющем их предмете](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-proficiencies.hbs). Общий фрагмент подключают класс, народ, особенность, эффект, экипировка и имплант. Пути у актёра начинаются с `system.traits`, у предмета — с `system`.

- [Проверка оружия](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/actor/actor-pf.mjs#L619) учитывает принудительное владение, категорию в `weaponProf.standard` и совпадение `baseTypes` с `weaponProf.custom`. Для exotic и misc общей галочки в штатном словаре нет. Черта «Обращение с экзотическим оружием» не создаёт шестой штатный ID.
- [Проверка ношения](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/actor/actor-pf.mjs#L590) использует [сопоставление видов](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-equipment.mjs#L231) с `armorProf.total` и отдельную проверку пользовательских владений. «Умение обращаться (атака)» относится к атаке экипировкой. Штраф −4 в [разборе атаки](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-pf.mjs#L2541) подписан `PF1.Proficiency.Penalty`.

### Карточки, создание и библиотеки

- [Разделы инвентаря](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L3433) раздельно показывают оружие, доспехи со щитами, остальную экипировку и боеприпасы. В [раскрываемой строке](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/actors/parts/actor-item-summary.hbs#L27) выводятся метки из [getChatData](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-pf.mjs#L1608). Оружие даёт две метки. Доспех и щит с `childTypeDistinct` дают только вид. Для `chatcard = true` общий блок этих меток пропускается.
- [ItemEquipmentPF](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-equipment.mjs#L66) подставляет для скрытого wondrous общий other. Это учитывается при выборе нейтрального перевода. [Генератор имени](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-base.mjs#L110) пробует `Single` у классов с `subtypeName`, включая экипировку. Для уже сохранённых имён замены не нужны.
- [Обозреватель предметов](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/compendium-browser/item-browser.mjs#L7) подключает [четыре профильных фильтра](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/compendium-browser/filters/item.mjs#L24). Верхний уровень выбирается по `system.subType`, внутренние уровни по `system.weaponSubtype` и `system.equipmentSubtype`. [Сборщик](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/compendium-browser/filters/checkbox.mjs#L77) объединяет одинаковые вложенные ID, поэтому ranged доступен одним пунктом. Для добычи есть фильтр `loot → ammo`. Отдельных фильтров восьми значений `extraType` и владений в этом браузере нет.

### Путь боеприпаса от предмета до чата

1. [Восемь ID](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L1267) используются в [добыче](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/loot.hbs#L67) с `subType = ammo` в поле `system.extraType`. [Оружие и атака](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-ammo.hbs) задают `system.ammo.type` и ссылку `system.ammo.default`. [Выбор запаса по умолчанию](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-sheet.mjs#L2564) проверяет точное совпадение ID.
2. В [разделе активации](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/item-action/activation.hbs#L105) естественная атака исключена [при подготовке формы](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/component/action-sheet.mjs#L168). Когда предмет задаёт тип, пустая строка даёт «Наследуется ({inherited})», а `none` отключает боеприпасы. Эти служебные варианты не входят в восемь типов. [При подготовке действия](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/components/action.mjs#L413) расход без заданного числа при наличии типа равен 1, без типа равен 0. Поэтому Cost здесь означает количество, отдельное от цены и флажка расхода ресурса `uses.perAttack`.
3. [Доступность действия](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/components/action.mjs#L584) проверяет наличие положительного запаса совпадающего типа у актёра. При поиске нового запаса [автовыбор](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/action-use/action-use.mjs#L354) учитывает тип, количество, опознание и цену. В самом диалоге `_filterAmmo` допускает также пустой `extraType` при достаточном количестве. Считать пустое значение универсальным на каждом этапе нельзя.
4. [Диалог броска](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/attack-roll-dialog.hbs#L147) выбирает запас для отдельных атак. [Списание](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/action-use/action-use.mjs#L423) суммирует расход по ID предмета, пропуская `system.abundant`. [Карточка атаки](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/chat/attack-roll.hbs#L151) показывает имя документа, количество и остаток. [Возврат](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/utils/chat.mjs#L490) использует шанс для каждой единицы, по умолчанию 50%, либо принудительно 100%. Правила расхода, возврата и ограничения кнопок остаются штатными.

**Два частых смешения.** В библиотеке Repeating Hand Crossbow, Repeating Light Crossbow и Repeating Heavy Crossbow используют `repeatingBolt`, а Hand Crossbow — `bolt`. Буквальный «повторяющийся болт» здесь не подходит. У Dragoon Musket и Dragoon Pistol записаны `exotic`, `ranged` и `dragoonBullet`. Единственная соответствующая запись запаса в weapons-and-ammo называется Dragoon Cartridge. По описанию из Villain Codex она содержит три пули. Это не основание назначать расход 3 или переводить название сохранённого документа.

## Общие ключи и границы будущей локализации

- `PF1.Other` требует одновременной проверки оружия, экипировки, скрытого предмета и слота. [Слот other](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L1204) и `equipmentSubtype = other` у щита используют разные подписи. «Прочее» предложено как нейтральная форма для общего ключа.
- `PF1.Type`, `PF1.Category` и `PF1.Subtype` встречаются вне оружия. Сохранить первые два общими, у третьего проверить [создание предмета](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/widgets/item-create.hbs#L20). Согласовать подписи фильтров отдельно. Не заменять во всём интерфейсе Light, Heavy, One-handed, Splash, Siege или Armor по английскому тексту.
- `PF1.SelectSpecific` принимает произвольный `{specifier}`. Для боеприпасов естественно «Выбрать боеприпасы», но встречаются [классы](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/actor/actor-sheet.mjs#L4447) и [другие типы](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/utils/dialog.mjs#L39). До проверки склонения и заголовков в мире отложить общий ключ. Для выбора одной пачки возможна отдельная подпись.
- `PF1.InheritAs`, `PF1.None`, `PF1.Proficient`, `PF1.Misfire` и `PF1.AmmunitionType` обслуживают несколько форм. Сохранить подстановки, регистр ID и отличие явного отказа от наследования. `PF1.Misfire` также используется [в результате атаки](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/action-use/chat-attack.mjs#L302).

## Проверки и следующий шаг

Сверка выполнена по коду, штатным шаблонам и записям библиотек. Отдельно проверены все ключи из шести основных таблиц, обе языковые базы, собственные значения, технические ID и подстановки. Исходный аудит не изменился. У 1364 из 2409 исходных ключей есть русский текст, во всех слоях 979 собственных ключей. Проверки проекта, 123 теста, сборка, проверка ZIP для v0.1.15 и проверка пробелов пройдены. В ZIP 39 файлов, каталог `docs/localization-audit` исключён.

После согласования проверить в копии мира Foundry следующие сценарии. В этой задаче визуального прогона и изменения данных не было.

1. В оружии и созданной из него атаке сверить обе ступени, боковую панель и хват. Сравнить полуторное оружие в двух хватах, три вида осадных машин и ветвь misc. В библиотеке проверить оба уровня фильтров.
2. На персонаже и NPC сравнить классы брони, четыре вида щитов, владения, подпись ограничения скорости, карточку и скрытую волшебную вещицу у игрока и ведущего. Проверить вкладку предоставляемых владений и пользовательские значения.
3. Сопоставить восемь типов с запасами, проверить несовпадающий и пустой ID, наследование, явное отключение, одну и несколько атак, остаток, возврат, осечку и неисчерпаемый запас. Сверить длинные названия в узком окне и на английском клиенте.
4. Перед внедрением проверить, что переводы не изменяют выбранные ID, названия документов, фильтрацию, доступ к неопознанным свойствам и числовые результаты. Отдельно оставить свойства, группы, материалы и базовые типы экипировки.
