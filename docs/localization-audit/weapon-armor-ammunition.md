# Оружие, доспехи и боеприпасы · №71.1 и №71.2

Для Foundry VTT 13 и PF1 11.11 проверены 97 позиций. Пользователь утвердил 96. Из них 63 добавлены в собственные словари, а 33 уже работали. №84 остаётся на английском до проверки общего заголовка. Версия модуля 0.1.15.

| Справочник | Ключей | Новых | Исправлено | Сохранено своих | Сохранено из Phenomen | Отложено |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Категории оружия](#категории-оружия-7) | 7 | 7 | 0 | 0 | 0 | 0 |
| [Типы оружия](#типы-оружия-9) | 9 | 6 | 1 | 0 | 2 | 0 |
| [Доспехи и щиты](#доспехи-и-щиты-10) | 10 | 10 | 0 | 0 | 0 | 0 |
| [Смежная экипировка](#смежные-категории-экипировки-3) | 3 | 3 | 0 | 0 | 0 | 0 |
| [Владение](#владение-оружием-и-доспехами-14) | 14 | 11 | 0 | 3 | 0 | 0 |
| [Боеприпасы](#типы-боеприпасов-8) | 8 | 8 | 0 | 0 | 0 | 0 |
| [Дополнительные подписи](#дополнительные-подписи-46) | 46 | 10 | 7 | 20 | 8 | 1 |
| **Всего разных ключей** | 97 | 55 | 8 | 23 | 10 | 1 |

## Окончательные решения №71.2

- **Оружие.** Martial — «Особое», Exotic — «Экзотическое». «Одноручное», «Полуторное» и «Двуручное» описывают классификацию. Хват по-прежнему задаётся отдельно. У осадного оружия утверждены «Штурмовое», «Прямой наводки» и «Навесного огня». Это редакторские названия по назначению машин. В ветви misc «Жидкостное» сохранено из Phenomen. Для урона остаётся «Урон брызгами».
- **Экипировка.** Утверждены «Доспех» и «Доспехи», классы «Лёгкая / Средняя / Тяжёлая броня» в редакторе и владениях, а также «Волшебная вещица». «Прочий щит» охватывает в том числе баклеры. Пользователь подтвердил штатное отсутствие общей галочки для экзотического оружия. Владение обычно относится к конкретному виду оружия. Новая категория и запись в реестре проблем не требуются.
- **№49.** Первоначальное предложение «Пуля для драгунского оружия» заменено на **«Драгунский патрон»** по назначению Dragoon Cartridge. Это утверждённое название проекта. Русское книжное название не подтверждено. ID `dragoonBullet` и расход сохранены.
- **№53–59.** Порядок уровней в редакторах и фильтрах совпадает. Для оружия это «Категория → Тип», для экипировки «Тип → Категория». По сверке пользователя обязательного книжного разграничения нет. В общей форме создания остаётся самостоятельное поле «Подтип». Контекстные подмены не нужны.
- **Возврат.** Для сбора потраченных боеприпасов утверждены «Шанс возврата, %», «Вернуть боеприпасы», «Вернуть принудительно» и «Возвращено боеприпасов: {count}». Термин «Восполнение» в этих полях заменён.

## Как читать источники

Проверены [английский словарь PF1](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/lang/en.json), [Phenomen 13.351.54](https://github.com/phenomen/foundry-vtt-ru/blob/7ca145a3bf952c52c93389856d0c8910dd1b9ef6/public/i18n/systems/pf1.json) и собственные слои [PF1](../../lang/system/pf1.json) и [исправлений](../../lang/overrides/phenomen.json). [Контрольные суммы исходников](sources.json). «—» в нашем слое означает отсутствие переопределения. Если Phenomen совпадает с English, строка в базе английская.

- **У** — точная подпись утверждена пользователем. **Г** — подтверждён родственный термин в [глоссарии](../../terminology/glossary.json) или [правилах проекта](../../AGENTS.md). Коды описывают происхождение терминов на этапе №71.1. Итоговое решение указано в последней колонке.
- **К1–К5** — термин или его грамматическая основа подтверждены в [«Сборнике материалов по ролевой игре „Pathfinder“»](https://drive.google.com/file/d/12bDq5ppWERwsM2xOppvLzT7VosCJET3T/view). Это ознакомительный перевод, издание и тираж не установлены. Ниже указаны проверенные пары «печатная страница / лист PDF». Буква «ё» восстановлена в соответствии с оформлением проекта.
- **Ф** — подтверждение термина или основы в Pathfinder Family. См. [оружие](https://pathfinder.family/weapons), [правила оружия](https://pathfinder.family/weapons/description), [доспехи](https://pathfinder.family/armors) и [волшебные вещицы](https://pathfinder.family/magicItems/wondrousItems).
- **П** — существующая русская подпись Phenomen подходит по контексту. **Р** — редакторский кандидат по назначению поля, включая сокращённые и составные подписи. **О** и **Д** подтверждают английский смысл по источникам ниже. Согласование редакторского варианта не означает подтверждения русским изданием.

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

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Итоговый текст | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `PF1.Subtypes.Item.weapon.simple.Single` | `simple` | Simple | Simple | Простое | Простое | Г, К1 | light, 1h, 2h, ranged | Новый перевод внедрён |
| 2 | `PF1.Subtypes.Item.weapon.martial.Single` | `martial` | Martial | Martial | Особое | Особое | Г, К1 | light, 1h, 2h, ranged. В глоссарии «Обращение с особым оружием» | Новый перевод внедрён |
| 3 | `PF1.Subtypes.Item.weapon.exotic.Single` | `exotic` | Exotic | Exotic | Экзотическое | Экзотическое | Г, К1 | light, 1h, 2h, ranged. Общего владения exotic нет | Новый перевод внедрён |
| 4 | `PF1.Subtypes.Item.weapon.firearm.Single` | `firearm` | Firearm | Firearm | Огнестрельное | Огнестрельное | Ф, Р | Только ranged. Категория сама не назначает пулю | Новый перевод внедрён |
| 5 | `PF1.Subtypes.Item.weapon.siege.Single` | `siege` | Siege | Siege | Осадное | Осадное | К4, Р | assault, indirect, direct. Снаряд выбирается отдельно | Новый перевод внедрён |
| 6 | `PF1.Subtypes.Item.weapon.heavy.Single` | `heavy` | Heavy | Heavy | Тяжёлое | Тяжёлое | Р | Только ranged. Самостоятельная категория, без привязки к весу | Новый перевод внедрён |
| 7 | `PF1.Subtypes.Item.weapon.misc.Single` | `misc` | Miscellaneous | Miscellaneous | Разное | Разное | Г, Р | splash и other. По аналогии с группами инвентаря | Новый перевод внедрён |

## Типы оружия (9)

Семь значений `PF1.WeaponSubtype…` и ещё два значения из ветви `misc`. Сам ключ `PF1.WeaponSubtype` служит заголовком фильтра и учтён в дополнительных подписях. Общий `PF1.Other` посчитан один раз.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Итоговый текст | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 8 | `PF1.WeaponSubtypeLight` | `light` | Light | Light | Одноручное | Одноручное | У, К1 | Одноручное оружие. Отдельно от лёгкой брони | Новый перевод внедрён |
| 9 | `PF1.WeaponSubtypeOneHanded` | `1h` | One-handed | One-handed | Полуторное | Полуторное | У, К1 | Полуторное оружие. Хват 1h означает «Одной рукой» | Новый перевод внедрён |
| 10 | `PF1.WeaponSubtypeTwoHanded` | `2h` | Two-handed | Two-handed | Двуручное | Двуручное | У, К1 | Двуручное оружие. Хват 2h означает «Двумя руками» | Новый перевод внедрён |
| 11 | `PF1.WeaponSubtypeRanged` | `ranged` | Ranged | Дистанционное | — | Дистанционное | К1, Г | Пять категорий, включая firearm и heavy. Сохранить Phenomen | Подходящий перевод Phenomen сохранён |
| 12 | `PF1.WeaponSubtypeAssault` | `assault` | Assault | Assault | Штурмовое | Штурмовое | О, Р | siege, для непосредственного штурма укреплений | Новый перевод внедрён |
| 13 | `PF1.WeaponSubtypeDirect` | `direct` | Direct-fire | Direct-fire | Прямой наводки | Прямой наводки | О, Р | siege, выстрел по цели, например из баллисты | Новый перевод внедрён |
| 14 | `PF1.WeaponSubtypeIndirect` | `indirect` | Indirect-fire | Indirect-fire | Навесного огня | Навесного огня | О, Р | siege, наведение на клетку, например у катапульты | Новый перевод внедрён |
| 15 | `PF1.WeaponTypeSplash` | `splash` | Splash | Жидкостное | — | Жидкостное | К1 | misc, сохранить Phenomen. Отдельный флажок действия PF1.Splash означает «Урон брызгами» | Подходящий перевод Phenomen сохранён |
| 16 | `PF1.Other` | `other` | Other | Другой | Прочее | Прочее | Р | misc → other, экипировка other и его слот. Не путать с прочим щитом | Существующий перевод исправлен |

## Доспехи и щиты (10)

Все пять ключей `armor` и пять ключей `shield`. Для щитов нет `shield.Plural`. Множественная форма «Щиты» есть в другом справочнике владений. У конкретных видов отдельные формы множественного числа отсутствуют.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Итоговый текст | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 17 | `PF1.Subtypes.Item.equipment.armor.Single` | `armor` | Armor | Armor | Доспех | Доспех | К2, Г | Один предмет, создание и выбор типа экипировки | Новый перевод внедрён |
| 18 | `PF1.Subtypes.Item.equipment.armor.Plural` | `armor` | Armor | Armor | Доспехи | Доспехи | К2, Г | Групповая форма словаря. Заголовок инвентаря использует ArmorOrShield | Новый перевод внедрён |
| 19 | `PF1.Subtypes.Item.equipment.armor.Types.light` | `lightArmor` | Light Armor | Light Armor | Лёгкая броня | Лёгкая броня | К2 | Вид доспеха, владение lgt | Новый перевод внедрён |
| 20 | `PF1.Subtypes.Item.equipment.armor.Types.medium` | `mediumArmor` | Medium Armor | Medium Armor | Средняя броня | Средняя броня | К2 | Вид доспеха, med. Также источник ограничения скорости | Новый перевод внедрён |
| 21 | `PF1.Subtypes.Item.equipment.armor.Types.heavy` | `heavyArmor` | Heavy Armor | Heavy Armor | Тяжёлая броня | Тяжёлая броня | К2 | Вид доспеха, hvy. Также источник ограничения скорости | Новый перевод внедрён |
| 22 | `PF1.Subtypes.Item.equipment.shield.Single` | `shield` | Shield | Shield | Щит | Щит | К2, Г | Создание и выбор типа экипировки | Новый перевод внедрён |
| 23 | `PF1.Subtypes.Item.equipment.shield.Types.light` | `lightShield` | Light Shield | Light Shield | Лёгкий щит | Лёгкий щит | К1, К2 | Вид щита, shl | Новый перевод внедрён |
| 24 | `PF1.Subtypes.Item.equipment.shield.Types.heavy` | `heavyShield` | Heavy Shield | Heavy Shield | Тяжёлый щит | Тяжёлый щит | К1, К2 | Вид щита, shl | Новый перевод внедрён |
| 25 | `PF1.Subtypes.Item.equipment.shield.Types.tower` | `towerShield` | Tower Shield | Tower Shield | Башенный щит | Башенный щит | К2, Г | Отдельное владение twr | Новый перевод внедрён |
| 26 | `PF1.Subtypes.Item.equipment.shield.Types.misc` | `other` | Miscellaneous Shield | Miscellaneous Shield | Прочий щит | Прочий щит | Р | В том числе баклер. Поле equipmentSubtype, владение shl | Новый перевод внедрён |

## Смежные категории экипировки (3)

Оставшиеся три ключа `PF1.Subtypes.Item.equipment`. Ветка `other` берёт общий ключ из таблицы типов оружия. У `wondrous` нет `Plural`.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Итоговый текст | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 27 | `PF1.Subtypes.Item.equipment.wondrous.Single` | `wondrous` | Wondrous | Wondrous | Волшебная вещица | Волшебная вещица | К5, Ф | Категория в редакторе, создании и фильтре. У неопознанной вещи возможна маскировка под other | Новый перевод внедрён |
| 28 | `PF1.Subtypes.Item.equipment.clothing.Single` | `clothing` | Clothing | Clothing | Одежда | Одежда | К3, Г | Тип предмета, отдельный от одноимённого слота | Новый перевод внедрён |
| 29 | `PF1.Subtypes.Item.equipment.clothing.Plural` | `clothing` | Clothing | Clothing | Одежда | Одежда | К3, Г | Собирательная форма. Отдельная группа одежды в инвентаре не задана | Новый перевод внедрён |

## Владение оружием и доспехами (14)

По шесть ключей в `PF1.Proficiency.Weapon` и `PF1.Proficiency.Armor`, включая по одному заголовку. Ещё два родительских ключа. У заголовков указано поле или блок вместо ID варианта. Плашки обозначают предмет владения, полные названия черт сюда не подставляются.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Итоговый текст | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 30 | `PF1.Proficiency.Granted` | `weaponProf / armorProf` | Granted Proficiencies | Granted Proficiencies | Ношение брони и обращение с оружием | Ношение брони и обращение с оружием | У | Заголовок предоставляемых владений предмета | Ранее утверждённый перевод сохранён |
| 31 | `PF1.Proficiency.Weapon.LabelPlural` | `weaponProf` | Weapon Proficiencies | Weapon Proficiencies | Обращение с оружием | Обращение с оружием | У | Заголовок плашек и селектора оружия | Ранее утверждённый перевод сохранён |
| 32 | `PF1.Proficiency.Weapon.simple` | `simple` | Simple Weapons | Simple Weapons | Простое оружие | Простое оружие | Г, К1 | Категория simple | Новый перевод внедрён |
| 33 | `PF1.Proficiency.Weapon.martial` | `martial` | Martial Weapons | Martial Weapons | Особое оружие | Особое оружие | Г, К1 | Категория martial | Новый перевод внедрён |
| 34 | `PF1.Proficiency.Weapon.firearm` | `firearm` | Firearms | Firearms | Огнестрельное оружие | Огнестрельное оружие | Ф | Категория firearm | Новый перевод внедрён |
| 35 | `PF1.Proficiency.Weapon.siege` | `siege` | Siege Weaponry | Siege Weaponry | Осадное оружие | Осадное оружие | К4 | Категория siege | Новый перевод внедрён |
| 36 | `PF1.Proficiency.Weapon.heavy` | `heavy` | Heavy Weaponry | Heavy Weaponry | Тяжёлое оружие | Тяжёлое оружие | Р | Категория heavy, без связи с hvy | Новый перевод внедрён |
| 37 | `PF1.Proficiency.Armor.LabelPlural` | `armorProf` | Armor Proficiencies | Armor Proficiencies | Ношение брони | Ношение брони | У | Общий заголовок доспехов и щитов | Ранее утверждённый перевод сохранён |
| 38 | `PF1.Proficiency.Armor.light` | `lgt` | Light Armor | Light Armor | Лёгкая броня | Лёгкая броня | К2, Г | lightArmor | Новый перевод внедрён |
| 39 | `PF1.Proficiency.Armor.medium` | `med` | Medium Armor | Medium Armor | Средняя броня | Средняя броня | К2 | mediumArmor | Новый перевод внедрён |
| 40 | `PF1.Proficiency.Armor.heavy` | `hvy` | Heavy Armor | Heavy Armor | Тяжёлая броня | Тяжёлая броня | К2 | heavyArmor | Новый перевод внедрён |
| 41 | `PF1.Proficiency.Armor.shield` | `shl` | Shields | Shields | Щиты | Щиты | К2, Г | lightShield, heavyShield, other | Новый перевод внедрён |
| 42 | `PF1.Proficiency.Armor.tower` | `twr` | Tower Shields | Tower Shields | Башенные щиты | Башенные щиты | К2, Г | towerShield | Новый перевод внедрён |
| 43 | `PF1.Proficiency.Penalty` | `@item.proficiencyPenalty` | Proficiency Penalty | Proficiency Penalty | Штраф за отсутствие владения | Штраф за отсутствие владения | Р | Разбор броска атаки и источника штрафа за неумение обращаться с оружием | Новый перевод внедрён |

## Типы боеприпасов (8)

Полный `pf1.config.ammoTypes`. В колонке «Контекст» приведены примеры уже заданных пар из штатной библиотеки. Это примеры совместимости, а не указание менять существующие связи.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Итоговый текст | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 44 | `PF1.AmmoType.arrow` | `arrow` | Arrow | Arrow | Стрела | Стрела | К1 | Луки, например Shortbow | Новый перевод внедрён |
| 45 | `PF1.AmmoType.bolt` | `bolt` | Bolt | Bolt | Болт | Болт | К1 | Обычные арбалетные болты, например Hand Crossbow | Новый перевод внедрён |
| 46 | `PF1.AmmoType.repeatingBolt` | `repeatingBolt` | Bolt (Repeating) | Bolt (Repeating) | Болт для многозарядного арбалета | Болт для многозарядного арбалета | К1, Ф | Repeating Crossbow Bolt и многозарядные арбалеты, включая ручной | Новый перевод внедрён |
| 47 | `PF1.AmmoType.slingBullet` | `slingBullet` | Bullet (Sling) | Bullet (Sling) | Пращное ядро | Пращное ядро | К1, Ф | Пращи и Stonebow. Книжное «пращные ядра» | Новый перевод внедрён |
| 48 | `PF1.AmmoType.gunBullet` | `gunBullet` | Bullet (Firearm) | Bullet (Firearm) | Пуля для огнестрельного оружия | Пуля для огнестрельного оружия | Ф, Р | В том числе Revolver и некоторые алхимические патроны | Новый перевод внедрён |
| 49 | `PF1.AmmoType.dragoonBullet` | `dragoonBullet` | Bullet (Dragoon Firearm) | Bullet (Dragoon Firearm) | Драгунский патрон | Драгунский патрон | Д, Р | Dragoon Musket и Dragoon Pistol. Термин проекта по Dragoon Cartridge | Новый перевод внедрён |
| 50 | `PF1.AmmoType.dart` | `dart` | Dart | Dart | Дротик | Дротик | К1 | В том числе Blowgun и Atlatl. Тип расходуемого боеприпаса | Новый перевод внедрён |
| 51 | `PF1.AmmoType.siege` | `siege` | Siege | Siege | Осадный снаряд | Осадный снаряд | К4, Р | Например, Standard Catapult. Включает и специальные боеприпасы | Новый перевод внедрён |

## Дополнительные подписи (46)

Заголовки, смежные элементы владения и хвата, подписи расхода и возврата боеприпасов. Включены текущие переводы для контроля. ID в этой таблице может быть полем, действием кнопки или именем фильтра. Знак «—» в колонке ID означает отсутствие отдельного значения справочника.

| № | Ключ | ID или поле | English | Phenomen | Наш слой | Итоговый текст | Источник | Контекст | Статус |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 52 | `PF1.AmmunitionPerAttack` | `ammo.cost` | Ammunition Cost (Per Attack) | Ammunition Cost (Per Attack) | Расход боеприпасов за атаку | Расход боеприпасов за атаку | Р | Редактор действия, количество на одну атаку | Новый перевод внедрён |
| 53 | `PF1.WeaponType` | `system.subType` | Weapon Type | Тип Оружия | Категория оружия | Категория оружия | Р | Верхний фильтр оружия, соответствует Category | Существующий перевод исправлен |
| 54 | `PF1.WeaponSubtype` | `system.weaponSubtype` | Weapon Subtype | Подтип оружия | Тип оружия | Тип оружия | Р | Вложенный фильтр оружия, соответствует Type | Существующий перевод исправлен |
| 55 | `PF1.EquipmentType` | `system.subType` | Equipment Type | Тип Снаряжения | Тип экипировки | Тип экипировки | Г, Р | Верхний фильтр экипировки | Существующий перевод исправлен |
| 56 | `PF1.EquipmentSubtype` | `system.equipmentSubtype` | Equipment Subtype | Подтип Снаряжения | Категория экипировки | Категория экипировки | Г, Р | Вложенный фильтр доспехов и щитов | Существующий перевод исправлен |
| 57 | `PF1.Category` | — | Category | Категория | — | Категория | П | Верхний список оружия и нижний у экипировки | Подходящий перевод Phenomen сохранён |
| 58 | `PF1.Type` | — | Type | Тип | — | Тип | П | Нижний список оружия и верхний у экипировки | Подходящий перевод Phenomen сохранён |
| 59 | `PF1.Subtype` | `system.subType` | Subtype | Subtype | Подтип | Подтип | Р | Общее окно создания разных типов предметов | Новый перевод внедрён |
| 60 | `TYPES.Item.weapon` | `weapon` | Weapon | Weapon | Оружие | Оружие | У | Тип документа, в том числе в фильтре библиотеки | Ранее утверждённый перевод сохранён |
| 61 | `TYPES.Item.equipment` | `equipment` | Equipment | Equipment | Экипировка | Экипировка | У | Тип документа, не смешивать с Gear | Ранее утверждённый перевод сохранён |
| 62 | `PF1.InventoryWeapons` | `weapon` | Weapons | Оружие | — | Оружие | П | Заголовок группы и фильтр оружия | Подходящий перевод Phenomen сохранён |
| 63 | `PF1.ArmorOrShield` | `armor / shield` | Armor/Shield | Armor/Shield | Доспехи и щиты | Доспехи и щиты | У | Общая группа в инвентаре и раздел редактора | Ранее утверждённый перевод сохранён |
| 64 | `PF1.InventoryEquipment` | `equipment` | Equipment | Equipment | Экипировка | Экипировка | У | Группа инвентаря вне раздела доспехов и щитов | Ранее утверждённый перевод сохранён |
| 65 | `PF1.EquipSlots.armor` | `armor` | Armor | Armor | Броня | Броня | У | Слот брони, не подтип | Ранее утверждённый перевод сохранён |
| 66 | `PF1.EquipSlots.shield` | `shield` | Shield | Shield | Щит | Щит | У | Слот щита | Ранее утверждённый перевод сохранён |
| 67 | `PF1.EquipSlots.clothing` | `clothing` | Clothing | Clothing | Одежда | Одежда | У | Слот одежды | Ранее утверждённый перевод сохранён |
| 68 | `PF1.Proficient` | `system.proficient` | Proficient | Умение обращаться | — | Умение обращаться | П | Флажок предметов weapon и attack | Подходящий перевод Phenomen сохранён |
| 69 | `PF1.ProficientAttack` | `system.proficient` | Proficient (Attack) | Proficient (Attack) | Умение обращаться (атака) | Умение обращаться (атака) | У | Флажок атаки экипировкой, отдельный от ношения брони | Ранее утверждённый перевод сохранён |
| 70 | `PF1.Held` | `system.held` | Held | Хват | — | Хват | П | Выбор хвата, не оружейный подтип | Подходящий перевод Phenomen сохранён |
| 71 | `PF1.WeaponHoldTypeOneHanded` | `1h` | One-handed | One-handed | Одной рукой | Одной рукой | У | Хват оружия или атаки | Ранее утверждённый перевод сохранён |
| 72 | `PF1.WeaponHoldTypeTwoHanded` | `2h` | Two-handed | Двуручное | Двумя руками | Двумя руками | У | Хват оружия или атаки | Ранее утверждённый перевод сохранён |
| 73 | `PF1.WeaponHoldTypeOffhand` | `oh` | Off-hand | Неведущая рука | Неведущей рукой | Неведущей рукой | У | Хват неведущей рукой | Ранее утверждённый перевод сохранён |
| 74 | `PF1.HeldMult` | пустое значение | Held (×{mult}) | Held (×{mult}) | Авто (×{mult}) | Авто (×{mult}) | У | Автоматический множитель в действии и диалоге атаки | Ранее утверждённый перевод сохранён |
| 75 | `PF1.Subtypes.Item.loot.ammo.Single` | `ammo` | Ammunition | Ammunition | Боеприпасы | Боеприпасы | У | Подтип добычи и заголовок блока в чате | Ранее утверждённый перевод сохранён |
| 76 | `PF1.Subtypes.Item.loot.ammo.Plural` | `ammo` | Ammunition | Ammunition | Боеприпасы | Боеприпасы | У | Группа и фильтр инвентаря, выбор подтипа loot | Ранее утверждённый перевод сохранён |
| 77 | `PF1.Ammunition` | `ammo` | Ammunition | Ammunition | Боеприпасы | Боеприпасы | У | Раздел действия и объект выбора боеприпасов | Ранее утверждённый перевод сохранён |
| 78 | `PF1.AmmunitionType` | `ammo.type / extraType` | Ammunition Type | Ammunition Type | Тип боеприпасов | Тип боеприпасов | У | Предмет, действие и боеприпас | Ранее утверждённый перевод сохранён |
| 79 | `PF1.AmmunitionAbbr` | — | Ammo | Ammo | Боеприпас | Боеприпас | У | Столбец выбора в диалоге атаки | Ранее утверждённый перевод сохранён |
| 80 | `PF1.InheritAs` | пустая строка | Inherit ({inherited}) | Inherit ({inherited}) | Наследуется ({inherited}) | Наследуется ({inherited}) | У | Унаследованный тип боеприпасов или хват | Ранее утверждённый перевод сохранён |
| 81 | `PF1.None` | `none / пустая строка` | None | Нет | — | Нет | П | Явное отключение у действия или пустой выбор у оружия | Подходящий перевод Phenomen сохранён |
| 82 | `PF1.DefaultAmmo` | `system.ammo.default` | Default Ammunition | Default Ammunition | Боеприпасы по умолчанию | Боеприпасы по умолчанию | Г, Р | Ссылка на конкретный запас у актёра | Новый перевод внедрён |
| 83 | `PF1.InvalidAmmoType` | `invalidDefaultAmmo` | Invalid Ammunition Type | Invalid Ammunition Type | Неверный тип боеприпасов | Неверный тип боеприпасов | Р | Предупреждение рядом с выбранным запасом | Новый перевод внедрён |
| 84 | `PF1.SelectSpecific` | `{specifier}` | Select {specifier} | Select {specifier} | — | Select {specifier} | Р | Заголовок селектора, также классы и другие документы | Отложено |
| 85 | `PF1.PerAttack` | `uses.perAttack` | Per Attack | Per Attack | За каждую атаку | За каждую атаку | У | Флажок расхода ресурса предмета, отдельный от ammo.cost | Ранее утверждённый перевод сохранён |
| 86 | `PF1.Capacity` | `system.ammo.capacity` | Capacity | Capacity | Вместимость | Вместимость | Р | Поле оружия и атаки, в шаблоне помечено nonfunctional | Новый перевод внедрён |
| 87 | `PF1.Misfire` | `ammo.misfire` | Misfire | Misfire | Осечка | Осечка | Р | Порог у предмета и действия, отметка в чате | Новый перевод внедрён |
| 88 | `PF1.Radius` | `system.ammo.explode` | Radius | Radius | Радиус | Радиус | Р | Соседнее числовое поле, единица отдельно | Новый перевод внедрён |
| 89 | `PF1.Abundant` | `system.abundant` | Abundant | Abundant | Неисчерпаемые | Неисчерпаемые | Р | Флажок у запаса боеприпасов | Новый перевод внедрён |
| 90 | `PF1.AbundantDesc` | `system.abundant` | Never remove this ammunition when used. | Never remove this ammunition when used. | Эти боеприпасы не расходуются при использовании. | Эти боеприпасы не расходуются при использовании. | Р | Подсказка флажка | Новый перевод внедрён |
| 91 | `PF1.RecoverChancePercentage` | `system.recoverChance` | Recover Chance % | Шанс восполнения % | Шанс возврата, % | Шанс возврата, % | Р | Вероятность для каждой из потраченных единиц | Существующий перевод исправлен |
| 92 | `PF1.AmmoRemaining` | `{quantity}` | Ammunition Remaining: {quantity} | Ammunition Remaining: {quantity} | Боеприпасов осталось: {quantity} | Боеприпасов осталось: {quantity} | У | Подсказка остатка в чате | Ранее утверждённый перевод сохранён |
| 93 | `PF1.AmmoDepleted` | — | Out of Ammunition! | Нет боеприпасов! | — | Нет боеприпасов! | П | Предупреждение при выполнении атаки | Подходящий перевод Phenomen сохранён |
| 94 | `PF1.RecoverAmmunition` | `recoverAmmo` | Recover Ammunition | Восполнить боеприпасы | Вернуть боеприпасы | Вернуть боеприпасы | Р | Кнопка возврата с проверкой шанса | Существующий перевод исправлен |
| 95 | `PF1.ForceRecover` | `forceRecoverAmmo` | Recover (Force) | Восполнение (принудительно) | Вернуть принудительно | Вернуть принудительно | Р | Кнопка возврата с вероятностью 100% | Существующий перевод исправлен |
| 96 | `PF1.RecoveredAmmo` | `{count}` | Recovered {count} ammunition | Recovered {count} ammunition | Возвращено боеприпасов: {count} | Возвращено боеприпасов: {count} | Р | Итоговое уведомление, включая нулевой результат | Новый перевод внедрён |
| 97 | `PF1.Misc` | `loot / misc` | Miscellaneous | Разное | — | Разное | П | Общий заголовок и вариант loot в фильтре предметов, также разделы редакторов и consumable.misc. Не заменяет weapon.misc.Single | Подходящий перевод Phenomen сохранён |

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

- `PF1.Other` проверен во всех трёх штатных привязках PF1 11.11. «Прочее» подходит для `weaponTypes.misc.other`, `equipmentTypes.other._label` (включая скрытый тип) и `equipmentSlots.other.other`. [Слот other](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L1204) и `equipmentSubtype = other` у щита используют разные подписи. Отдельного потребителя в проверенной версии Little Helper не найдено.
- `PF1.Type`, `PF1.Category` и `PF1.Subtype` встречаются вне оружия. Первые два сохранены из Phenomen. Третий используется в форме [создания предмета](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/widgets/item-create.hbs#L20). Не заменять во всём интерфейсе Light, Heavy, One-handed, Splash, Siege или Armor по английскому тексту.
- `PF1.SelectSpecific` принимает произвольный `{specifier}`. Для боеприпасов естественно «Выбрать боеприпасы», но встречаются [классы](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/actor/actor-sheet.mjs#L4447) и [другие типы](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/utils/dialog.mjs#L39). До проверки склонения и заголовков в мире отложить общий ключ. Для выбора одной пачки возможна отдельная подпись. В [№74.1](equipment-base-types.md#где-появляется-selectspecific) проверены обе штатные подстановки и недостижимая при обычном вызове резервная ветка. Предложение «Выбор — {specifier}» ожидает согласования.
- `PF1.InheritAs`, `PF1.None`, `PF1.Proficient`, `PF1.Misfire` и `PF1.AmmunitionType` обслуживают несколько форм. Сохранить подстановки, регистр ID и отличие явного отказа от наследования. `PF1.Misfire` также используется [в результате атаки](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/action-use/chat-attack.mjs#L302).

## Что проверено в №71.2

Сопоставлены английский словарь, закреплённый Phenomen и итоговые значения всех 97 строк. Восемь исправлений относятся к `PF1.Other`, четырём заголовкам фильтров №53–56 и трём подписям возврата. Ни один прежний ключ нашего слоя не удалён и не изменён.

На тестовых объектах вызваны отдельные методы PF1 11.11. Проверены фильтры и связи для 19 пар оружия и семи пар доспехов и щитов, штатное и пользовательское владение, штраф −4, все восемь типов боеприпасов, запас по умолчанию, наследование и `none`. Проверены списание одной единицы, три атаки с расходом по две, неисчерпаемый запас, осечка при пороге 2, возврат при 0% и 100%, принудительный и повторный возврат. Для NPC [лист](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/actor/actor-sheet.mjs#L202) показывает владения при включённом `npcProficiencies`. При выключенной настройке [NPC считается владеющим экипировкой](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/actor/actor-npc.mjs#L72).

### Замеры в Chromium

Стенд использовал шаблоны и стили PF1 11.11, тестовые данные и имитацию окружения Foundry. Для каждой ширины проверены русский и английский варианты с оформлением Little Helper и без него. В русском варианте для «Болт для многозарядного арбалета» требуется около 253 px, с «Наследуется (…)» — 348 px при DejaVu Sans 14 px и запасе 25 px на оформление поля. Ширины селекторов округлены до пикселя.

| Ширина окна, px | Предмет до → после, px | Действие до → после, px |
| ---: | ---: | ---: |
| 420 | 205 → 271 | 202 → 408 |
| 460 | 205 → 271 | 222 → 448 |
| 520 | 205 → 271 | 252 → 364 |
| 600 | 212 → 281 | 292 → 417 |
| 800 | 287 → 381 | 392 → 551 |

В русских формах у `system.ammo.type`, `system.extraType` и `ammo.type` подпись и поле могут занимать разные строки. Поэтому при переходе обратно к одной строке в окне 520 px поле действия уже, чем при 460 px, но вмещает подпись. Проверены оружие, отдельная атака, доспехи, щиты, боеприпасы, боковые панели, предоставляемые владения и активация. Дополнительно проверены фрагменты листов персонажа и NPC (672 и 800 px), селекторы владений (320 px), фильтры библиотеки (800 px), диалог атаки (440 px) и карточка чата (340 px). Обрезания проверенных длинных подписей после правки не выявлено. Повторены стендовые проверки №68–70.

В работающем мире не проверялись сохранение документов, права, интеграция с активным Little Helper и полный цикл броска. [Сценарий для Foundry](../manual-testing.md#оружие-доспехи-и-боеприпасы--задание-712).

## Дополнительные строки для отдельного согласования

За пределами 97 позиций остались следующие английские подписи. Показаны смысл и место, переводы не внедрены.

| Ключ PF1 | Текст или назначение | Где виден |
| --- | --- | --- |
| `PF1.Hands` | Hands Needed | Требуемое число рук у оружия и экипировки |
| `PF1.FilterNoChoices` | No matching choices found. | Пустой результат поиска варианта фильтра |
| `PF1.FilterBooleanOperatorHint` | Переключение между совпадением всех и любого из фильтров | Подсказка переключателя логики фильтров |
| `PF1.CompendiumBrowser.ActiveFilters` | Active Filters, Click to clear | Заголовок активных фильтров с HTML-переносами |
| `PF1.TotalItems` | {count} Total Items | Общий счётчик библиотеки |
| `PF1.FilteredItems` | {count} Filtered Items | Число результатов после фильтрации |
| `PF1.SETTINGS.Houserules.NPCProficiencies` | NPC proficiencies | Настройка владений NPC |
| `PF1.SETTINGS.Houserules.NPCProficienciesHint` | Условия применения владений у NPC | Пояснение к настройке |
