# Редактор и настройки книги заклинаний — исследование №54

В задании №59 реализованы согласованные подписи настроек книги, дистанции, длительности и основных полей редактора действия. Результаты исследования флажка Psychic и точные формулировки вынесены в отдельный отчёт. [Задание №59](spellbook-action.md).

Целевая конфигурация — Foundry VTT 13, PF1 11.11 и Phenomen 13.351.54. Таблицы показывают ключи и текущее покрытие после задания №54. «—» в столбце собственного слоя означает, что интерфейс получает значение из установленной базы. Формулировки для дальнейшей локализации приведены как кандидаты.

Источники — [русский «Сборник материалов по ролевой игре „Pathfinder“»][book], [Pathfinder Family, «Описание заклинаний»][family], [«Мистические заклинания»][arcane], [«Сакральные заклинания»][divine]. Сборник обозначает себя как ознакомительный перевод. В ссылках на страницы сначала идёт печатная, затем страница PDF. Разделы «Школа» и «Дескриптор» сверены по печ. 217–218 / PDF 218–219. Разделы «Наведение», «Длительность», «Испытания» и «Устойчивость к магии» находятся в разделе о магии, печ. 219–223 / PDF 220–224. При расширенных терминах отсутствие подтверждения указано в конкретной строке. [Происхождение источников](../licensing/SOURCES.md).


Исследовательские таблицы ниже показывают значения и кандидатов задания №54. Применённые решения, источники расширенных терминов и отложенные вопросы приведены в [реализации задания №55](#реализация-задания-55).

## Поля редактора и действия

| Ключ PF1 | English | Phenomen | Наш слой | Поле и потребитель | Решение или вариант для согласования |
| --- | --- | --- | --- | --- | --- |
| `PF1.SpellSchool` | Spell School | Школа заклинания | — | Справочник для `system.school`; также фильтр библиотеки и подсказка колонки книги | Школы утверждены в №50. Маркер `trs` по-прежнему связан с ключом `SpellSchools.tra` |
| `PF1.Subschool` | Subschool | Subschool | — | Список `system.subschool` ограничен текущей школой через `spellSubschoolsMap`, из него строятся теги | «Подшкола» по обоим источникам |
| `PF1.DescriptorPlural` | Descriptors | Descriptors | — | Селектор `system.descriptors`, теги в редакторе и набор фильтров библиотеки | «Дескрипторы», варианты ниже |
| `PF1.SpellLevel` | Spell Level | Круг заклинания | — | Редактор `system.level`, фильтр библиотеки, диалог создания расходника | «Круг заклинания» сохранён |
| `PF1.LearnedAt` | Learned At | Обучен | — | Набор `system.learnedAt.class/domain/subDomain/bloodline` и заголовки таблиц чисел | «Классы и особенности» сохранено. «Круг» для числового столбца. UI-16-CL для подписи класса остаётся открыт |
| `PF1.Domain` | Domain | Сфера | — | Сфера заклинания и доменная ячейка; также справочник классов | Сохранить «Сфера» |
| `PF1.SubDomain` | Subdomain | Подсфера | — | Подсфера в редакторе и фильтре библиотеки | «Подсфера» по принятому различию сферы и подсферы |
| `PF1.Bloodline` | Bloodline | Наследие | — | Кровная линия в поле доступности и заголовке описания | Сверять отдельно с принятой русской терминологией классов |
| `PF1.SpellResistance` | Spell Resistance | Устойчивость к магии | — | Флажок применимости УМ у заклинания и строка карточки; испытания отдельны | Сохранить «Устойчивость к магии» |
| `PF1.SavingThrow` | Saving Throw | Испытание | — | Заголовок блока испытания в действии и карточке | Сохранить «Испытание» |
| `PF1.SavingThrowEffect` | Saving Throw Effect | Эффект испытания | — | Текст эффекта при испытании в редакторе действия | Сохранить различие типа испытания, результата, эффекта и СЛ |
| `PF1.SpellDC` | Spell DC | Spell DC | СЛ заклинаний | СЛ заклинаний и контекст подсказок актёра | Сохранять СЛ и разные формулы действия и книги |
| `PF1.Harmless` | Harmless | Harmless | Безвредно | Штатный флажок в блоке испытания; влияет на отметку в заголовке | Согласовать грамматику метки отдельно от результата испытания |
| `PF1.SpellComponents.Label` | Spell Components | Spell Components | — | Заголовок флажков компонентов | «Компоненты заклинаний» |
| `PF1.SpellComponents.Misc` | Misc Components | Misc Components | — | Пользовательские компоненты в `components.value` | «Прочие компоненты». Значения пользователей сохранены |
| `PF1.SpellComponents.Type.material.Desc` | Material description | Material description | Описание реагента | Текст реагента `materials.value` | Сохранить «Описание реагента» |
| `PF1.SpellComponents.Type.material.Value` | Material value | Material value | Стоимость реагента | Число стоимости реагента и подсказка о нём | Сохранить «Стоимость реагента» |
| `PF1.Area` | Area | Область | — | Строка области `action.area` в редакторе и карточке | Сопоставить «Область» с разделом «Наведение» |
| `PF1.Targets` | Targets | Цели | — | Строка `action.target.value` в заголовке; тип и число целей задаются отдельно | «Цели». Не путать с областью и создаваемым эффектом |
| `PF1.Effect` | Effect | Эффект | — | Отдельное поле воздействия и заголовок эффекта | Сохранить «Эффект» |
| `PF1.Duration` | Duration | Длительность | — | Единица и формула длительности доступны в действии. Подпись попадает в карточку | Сохранить формы `PF1.Time.Period` |
| `PF1.Dismissable` | Dismissable | Dismissable | — | Флажок `duration.dismiss` добавляет помету к длительности вне особого режима | «Можно прекратить». Произвольное прекращение заклинателем и развеивание другого заклинания имеют разные правила |
| `PF1.DismissableMark` | (D) | (D) | — | Отдельный маркер длительности из `getLabels()` | Согласовать русскую краткую помету после сверки раздела «Длительность» |

Подшколы и дескрипторы участвуют в фильтрах и выводятся рядом со школой. `learnedAt` хранит соответствия «ID источника → круг» и участвует в совместной фильтрации круга и класса. Специализации книг и сферные ячейки используют те же данные разными способами. Компоненты С, Ж, Р, Ф, СФ, М, Э и сочетания Р/СФ, Ф/СФ действуют в прежнем виде. Для развеивания отдельного флажка в форме `duration` нет: действие «рассеять магию» и снятие эффекта надо рассматривать по их правилу и контексту. [Редактор][spell] · [Карточка][header] · [Активация][activation] · [Испытание][save] · [Фильтры][filter] · [Компоненты](spell-components.md).

## Настройки книги, ячейки и отдых

| Ключ PF1 | English | Phenomen | Наш слой | Поле и потребитель | Решение или вариант для согласования |
| --- | --- | --- | --- | --- | --- |
| `PF1.Preparation` | Preparation | Preparation | Подготовка | Подпись выпадающего списка `spellPreparationMode` | «Подготовка» уже реализовано |
| `PF1.SpellPrepPrepared` | Prepared | Подготовлено | — | Вариант `prepared` и подпись подготовки конкретной копии | У Phenomen «Подготовлено». Для списка режимов рассмотреть «Подготовленные» или «Подготовка» в отдельном контексте |
| `PF1.SpellPrepSpontaneous` | Spontaneous | Спонтанно | — | Вариант `spontaneous`; общий расход применений соответствующего круга | «Спонтанное сотворение» или краткое «Спонтанно» после проверки выбора |
| `PF1.Arcanist` | Arcanist | Арканист | — | Название класса и режим `hybrid`: выбор подготовленных и общий пул применений | Сохранить «Арканист» в классе. Для режима возможна отдельная подпись «Подготовка и спонтанное сотворение» |
| `PF1.SpellSlotCost` | Spell Slot Cost | Стоимость ячеек заклинаний | — | Числовое поле `system.slotCost` | «Количество расходуемых ячеек» уже утверждено |
| `PF1.AutoCalculateSpellSlots` | Auto Calculate Spell Slots | Авторасчёт ячеек заклинаний | — | Флажок `autoSpellLevelCalculation`, вычисление по классовой прогрессии | Сохранить «Ячейки заклинаний» и проверить подпись авторасчёта |
| `PF1.AutomaticSpellSlots` | Ability Score Bonus Slots | Автоматические ячейки заклинаний | — | `autoSpellLevels`, доступность зависит от автоматического расчёта | Книжный термин «Дополнительные заклинания в день» подтверждён, назначение флажка остаётся R-02 |
| `PF1.SpellSlotAbilityBonus` | Spell Slot Ability Bonus | Характеристика бонусных ячеек заклинаний | — | Формула бонусной характеристики; отдельно от переключателя `autoSpellLevels` | Связь с бонусными ячейками записать рядом с формулой, до выбора подписи сверить R-02 |
| `PF1.PreparePerDay` | Prepare Per Day | Подготовлено в день | Подготовка в день | Шапка смещений подготовок; ввод «все круги» и поле по кругам | «Подготовка в день» реализовано |
| `PF1.SpellsKnown` | Spells Known | Заклинаний известно | — | Альтернативная шапка для спонтанного/престижного режима | «Заклинаний известно» из Phenomen |
| `PF1.CastPerDay` | Cast Per Day | Сотворение в день | Применений в день | Шапка смещений числа применений отдельно от подготовок | «Применений в день» реализовано |
| `PF1.DomainSlotValue` | Domain/School Slots | Domain/School Slots | — | Формула/значение сферных ячеек книги, отдельный ресурс сводки | Использовать «сферные ячейки» в данном контексте |
| `PF1.DomainSlotValueDesc` | Number of bonus spell slots Domain/School spells have for each spell level. | Number of bonus spell slots Domain/School spells have for each spell level. | — | Подсказка поля сферных ячеек | Сверить ручной и автоматический режим |
| `PF1.SpellPoints` | Spell Points | Очки заклинаний | Пункты заклинаний | Название ресурса в форме и счётчике текущих пунктов | «Пункты заклинаний» реализовано |
| `PF1.UseSpellPoints` | Use Spell Points | Использовать очки магии | — | Флаг системы пунктов в книге | Открытая часть R-03 |
| `PF1.SpellPointsMax` | Maximum Spell Points | Максимум очков магии | — | Подпись или плейсхолдер максимума | Открытая часть R-03 |
| `PF1.SpellPointsCost` | Spell Point Cost | Стоимость очков магии | — | Стоимость единичного заклинания в пунктах | Открытая часть R-03 |
| `PF1.RestoredOnRest` | Restored on Rest | Восполнено во время отдыха | — | Формула восстановления пунктов `restoreFormula` | Согласовать «Восстанавливается при отдыхе» в поле формулы |
| `PF1.RestoreDailyUses` | Restore Daily Uses | Восстановить ежедневный запас | — | Флажок формы отдыха для суточных применений | Отдельный контекст восстановления |

Формулы `preparedAllOffsetFormula` и `castPerDayAllOffsetFormula` действуют на все круги. `spellN.preparedOffsetFormula` и `spellN.castPerDayOffsetFormula` действуют на один круг. В расчёт передаются `@sl` и `@ablMod`. Системные ячейки подготовленных и спонтанных книг, сферные ячейки и пункты — раздельные величины. При отдыхе `resetSpellbookUsage()` восстанавливает значение ячеек до максимума или пункты по `restoreFormula` с ограничением максимумом. «Особенности сотворения» сохраняется как утверждённый термин для соответствующего контекста. Конкретный потребитель требует отдельной сверки. R-01, R-02 и оставшиеся подписи R-03 остаются открыты. [Форма книги][ui-book] · [Подготовка в системе][actor] · [Восстановление][rest] · [Разбор R-02/R-03](review.md).

## ASF и подсказка

| Ключ PF1 | English | Phenomen | Наш слой | Поле и потребитель | Решение или вариант для согласования |
| --- | --- | --- | --- | --- | --- |
| `PF1.ArcaneSpellFailure` | Arcane Spell Failure | Провал мистич. заклинания | — | Полное имя флажка книги, поля доспеха и строки броска в чате | «Вероятность провала мистического заклинания» для настройки/экипировки. Проверить длину в заголовке результата броска |
| `PF1.ArcaneSpellFailureAbbr` | ASF | ASF | — | Короткая подпись над процентом в книге, характеристиках и экипировке | «ПМЗ» или «Провал МЗ». Нужен выбор пользователя |

В русской книге это «вероятность провала мистического заклинания» в главе «Снаряжение», печ. 160 / PDF 161. Pathfinder Family употребляет ту же формулу в разделе о ношении доспехов. Процент на листе суммирует `system.spellFailure` активной экипировки. Расширенная подсказка `asf` показывает отдельные активные вещи с положительной долей. У самой подсказки отдельного ключа для названия не найдено. Код показывает блок книги, если у актёра есть книга с включённым ASF. Фактический бросок 1d100 выполняется у заклинания с жестовым компонентом, когда это включено именно у используемой книги. Результат выше процента означает успех. Кандидат текста подсказки для согласования — «Суммарная вероятность провала мистического заклинания с жестовым компонентом. Ниже указаны доспехи и щиты, которые дают этот процент». [Русская книга][book] · [Family][arcane] · [Лист и подсказка][asf] · [Расчёт броска][roll-asf].

## Дескрипторы

Точные ключи приведены вместе со значениями соответствующих источников. Правило пользователя для итоговых подписей — существительные. «—» в колонке источника означает, что в проверенном общем перечне нет прямого соответствия. Для отсутствующих расширенных дескрипторов сначала нужно установить первоисточник и примеры использования. Все формы ниже остаются материалом для согласования. [Справочник PF1][descriptor] · [Pathfinder Family, «Дескриптор»][family].

| Ключ | EN | Phenomen | Русская книга, печ. 218 / PDF 219 | Family | Кандидат |
| --- | --- | --- | --- | --- | --- |
| `PF1.SpellDescriptors.acid` | acid | acid | кислота | Кислота | Кислота |
| `PF1.SpellDescriptors.air` | air | air | воздух | Воздух | Воздух |
| `PF1.SpellDescriptors.chaotic` | chaotic | chaotic | хаос | Хаос | Хаос |
| `PF1.SpellDescriptors.cold` | cold | cold | холод | Холод | Холод |
| `PF1.SpellDescriptors.curse` | curse | curse | — | Проклятие | Проклятие |
| `PF1.SpellDescriptors.darkness` | darkness | darkness | тьма | Тьма | Тьма |
| `PF1.SpellDescriptors.death` | death | death | смерть | Смерть | Смерть |
| `PF1.SpellDescriptors.disease` | disease | disease | — | Болезнь | Болезнь |
| `PF1.SpellDescriptors.draconic` | draconic | draconic | — | — | Драконы (предварительно) |
| `PF1.SpellDescriptors.earth` | earth | earth | земля | Земля | Земля |
| `PF1.SpellDescriptors.electricity` | electricity | electricity | электричество | Электричество | Электричество |
| `PF1.SpellDescriptors.emotion` | emotion | emotion | — | Эмоции | Эмоции |
| `PF1.SpellDescriptors.evil` | evil | evil | зло | Зло | Зло |
| `PF1.SpellDescriptors.fear` | fear | fear | страх | Страх | Ужас (утверждённый термин) |
| `PF1.SpellDescriptors.fire` | fire | fire | огонь | Огонь | Огонь |
| `PF1.SpellDescriptors.force` | force | force | сила | Сила | Сила |
| `PF1.SpellDescriptors.good` | good | good | добро | Добро | Добро |
| `PF1.SpellDescriptors.languageDependent` | language-dependent | language-dependent | язык | Языкозависимый | Языковая зависимость |
| `PF1.SpellDescriptors.lawful` | lawful | lawful | принципиальность | Принципиальный | Принципиальность |
| `PF1.SpellDescriptors.light` | light | light | свет | Свет | Свет |
| `PF1.SpellDescriptors.meditative` | meditative | meditative | — | — | Медитация (предварительно) |
| `PF1.SpellDescriptors.mindAffecting` | mind-affecting | mind-affecting | разум | Влияющий на разум | Воздействие на разум |
| `PF1.SpellDescriptors.pain` | pain | pain | — | Боль | Боль |
| `PF1.SpellDescriptors.poison` | poison | poison | — | Яд | Яд |
| `PF1.SpellDescriptors.ruse` | ruse | ruse | — | — | Уловка (предварительно) |
| `PF1.SpellDescriptors.shadow` | shadow | shadow | — | Тень | Тень |
| `PF1.SpellDescriptors.sonic` | sonic | sonic | звук | Звук | Звук |
| `PF1.SpellDescriptors.water` | water | water | вода | Вода | Вода |

## Подшколы

Штатная связь перечислена для редактора. В «Разном» допустим общий набор. Перед следующей партией сверить парные термины Illusion, особенно Figment/Glamer/Phantasm, и отдельный источник Haunted. Текущие подписи системы и Phenomen приведены для планирования. [Код связей][subschool] · [Школы и подшколы в правилах][book].

| Ключ | EN | Phenomen | Школа |
| --- | --- | --- | --- |
| `PF1.SpellSubschools.calling` | Calling | Calling | Воплощение |
| `PF1.SpellSubschools.creation` | Creation | Creation | Воплощение |
| `PF1.SpellSubschools.healing` | Healing | Healing | Воплощение |
| `PF1.SpellSubschools.summoning` | Summoning | Summoning | Воплощение |
| `PF1.SpellSubschools.teleportation` | Teleportation | Teleportation | Воплощение |
| `PF1.SpellSubschools.scrying` | Scrying | Scrying | Прорицание |
| `PF1.SpellSubschools.charm` | Charm | Charm | Очарование |
| `PF1.SpellSubschools.compulsion` | Compulsion | Compulsion | Очарование |
| `PF1.SpellSubschools.figment` | Figment | Figment | Иллюзия |
| `PF1.SpellSubschools.glamer` | Glamer | Glamer | Иллюзия |
| `PF1.SpellSubschools.pattern` | Pattern | Pattern | Иллюзия |
| `PF1.SpellSubschools.phantasm` | Phantasm | Phantasm | Иллюзия |
| `PF1.SpellSubschools.shadow` | Shadow | Shadow | Иллюзия |
| `PF1.SpellSubschools.haunted` | Haunted | Haunted | Некромантия |
| `PF1.SpellSubschools.polymorph` | Polymorph | Polymorph | Превращение |

## Вопросы для следующего согласования

1. Выбрать краткую подпись ASF и грамматику полного названия в настройке, снаряжении и результате броска.
2. Утвердить существительные для дескрипторов с расхождениями. Для Draconic, Meditative и Ruse сначала сверить расширенные источники. Отдельно согласовать набор подшкол.
3. Развести подписи режима книги и отдельной подготовленной копии. Проверить сферные ячейки, бонусные формулы и расход при отдыхе в подготовленной, спонтанной и гибридной книгах.
4. Согласовать помету прекращаемой длительности и проверить контекст подписи особых компонентов. Сохранить уже утверждённые подписи и сокращения.

[book]: https://drive.google.com/file/d/12bDq5ppWERwsM2xOppvLzT7VosCJET3T/view
[family]: https://pathfinder.family/rules/spell/spellDescriptions
[arcane]: https://pathfinder.family/rules/spell/arcaneSpells
[divine]: https://pathfinder.family/rules/spell/divineSpells
[spell]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/spell.hbs#L132
[header]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/headers/spell-header.hbs
[activation]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/item-action/activation.hbs
[save]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/item-action/action.hbs#L342
[filter]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/compendium-browser/filters/spell.mjs
[ui-book]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-spellbook.hbs
[actor]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L900
[rest]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L5043
[asf]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/actor/actor-sheet.mjs#L1725
[roll-asf]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/action-use/action-use.mjs#L1143
[descriptor]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L2216
[subschool]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L2402

## Реализация задания №55

Полностью применены 28 дескрипторов и 15 подшкол. Строки `LearnedAt`, `Bloodline`, `Arcanist`, `SpellSlotCost`, `AutoCalculateSpellSlots`, `Preparation` и `SpellPoints` уже имели утверждённые подписи. «Подготовлено» из `PF1.Prepared` применяется в двух местах редактора отдельного заклинания, а `SpellPrepPrepared` подписывает выбор режима книги и класса «Подготовка». Коды режимов `prepared`, `spontaneous`, `hybrid` сохранены. [Подписи формы][spell] · [Настройки книги][ui-book].

| Штатный ключ | До №55 | Итог | Категория |
| --- | --- | --- | --- |
| `PF1.SpellDescriptors.acid` | acid | Кислота | первый перевод |
| `PF1.SpellDescriptors.air` | air | Воздух | первый перевод |
| `PF1.SpellDescriptors.chaotic` | chaotic | Хаос | первый перевод |
| `PF1.SpellDescriptors.cold` | cold | Холод | первый перевод |
| `PF1.SpellDescriptors.curse` | curse | Проклятие | первый перевод |
| `PF1.SpellDescriptors.darkness` | darkness | Тьма | первый перевод |
| `PF1.SpellDescriptors.death` | death | Смерть | первый перевод |
| `PF1.SpellDescriptors.disease` | disease | Болезнь | первый перевод |
| `PF1.SpellDescriptors.draconic` | draconic | Дракон | первый перевод |
| `PF1.SpellDescriptors.earth` | earth | Земля | первый перевод |
| `PF1.SpellDescriptors.electricity` | electricity | Электричество | первый перевод |
| `PF1.SpellDescriptors.emotion` | emotion | Эмоции | первый перевод |
| `PF1.SpellDescriptors.evil` | evil | Зло | первый перевод |
| `PF1.SpellDescriptors.fear` | fear | Ужас | первый перевод |
| `PF1.SpellDescriptors.fire` | fire | Огонь | первый перевод |
| `PF1.SpellDescriptors.force` | force | Сила | первый перевод |
| `PF1.SpellDescriptors.good` | good | Добро | первый перевод |
| `PF1.SpellDescriptors.languageDependent` | language-dependent | Язык | первый перевод |
| `PF1.SpellDescriptors.lawful` | lawful | Принципиальность | первый перевод |
| `PF1.SpellDescriptors.light` | light | Свет | первый перевод |
| `PF1.SpellDescriptors.meditative` | meditative | Медитация | первый перевод |
| `PF1.SpellDescriptors.mindAffecting` | mind-affecting | Воздействие на разум | первый перевод |
| `PF1.SpellDescriptors.pain` | pain | Боль | первый перевод |
| `PF1.SpellDescriptors.poison` | poison | Яд | первый перевод |
| `PF1.SpellDescriptors.ruse` | ruse | Уловка | первый перевод |
| `PF1.SpellDescriptors.shadow` | shadow | Тень | первый перевод |
| `PF1.SpellDescriptors.sonic` | sonic | Звук | первый перевод |
| `PF1.SpellDescriptors.water` | water | Вода | первый перевод |
| `PF1.SpellSubschools.calling` | Calling | Воззвание | первый перевод |
| `PF1.SpellSubschools.creation` | Creation | Созидание | первый перевод |
| `PF1.SpellSubschools.healing` | Healing | Исцеление | первый перевод |
| `PF1.SpellSubschools.summoning` | Summoning | Призывание | первый перевод |
| `PF1.SpellSubschools.teleportation` | Teleportation | Телепортация | первый перевод |
| `PF1.SpellSubschools.scrying` | Scrying | Тайновидение | первый перевод |
| `PF1.SpellSubschools.charm` | Charm | Обольщение | первый перевод |
| `PF1.SpellSubschools.compulsion` | Compulsion | Принуждение | первый перевод |
| `PF1.SpellSubschools.figment` | Figment | Фикция | первый перевод |
| `PF1.SpellSubschools.glamer` | Glamer | Морок | первый перевод |
| `PF1.SpellSubschools.pattern` | Pattern | Узор | первый перевод |
| `PF1.SpellSubschools.phantasm` | Phantasm | Фантазм | первый перевод |
| `PF1.SpellSubschools.shadow` | Shadow | Тень | первый перевод |
| `PF1.SpellSubschools.haunted` | Haunted | Видения | первый перевод |
| `PF1.SpellSubschools.polymorph` | Polymorph | Полиморфизм | первый перевод |
| `PF1.Subschool` | Subschool | Подшкола | первый перевод |
| `PF1.DescriptorPlural` | Descriptors | Дескрипторы | первый перевод |
| `PF1.SpellComponents.Label` | Spell Components | Компоненты заклинаний | первый перевод |
| `PF1.SpellComponents.Misc` | Misc Components | Прочие компоненты | первый перевод |
| `PF1.Dismissable` | Dismissable | Прекращаемое | первый перевод |
| `PF1.DismissableMark` | (D) | (П) | первый перевод |
| `PF1.ArcaneSpellFailure` | Провал мистич. заклинания | Вероятность провала мистического заклинания | исправление Phenomen |
| `PF1.ArcaneSpellFailureAbbr` | ASF | ПМЗ | первый перевод |
| `PF1.SpellPrepPrepared` | Подготовлено | Подготовка | исправление Phenomen |
| `PF1.SpellPrepSpontaneous` | Спонтанно | Спонтанное сотворение | исправление Phenomen |
| `PF1.SpellSlotAbilityBonus` | Характеристика бонусных ячеек заклинаний | Бонус характеристики к ячейкам заклинаний | исправление Phenomen |
| `PF1.DomainSlotValue` | Domain/School Slots | Ячейки сферы/школы | первый перевод |
| `PF1.DomainSlotValueDesc` | Number of bonus spell slots Domain/School spells have for each spell level. | Количество дополнительных ячеек заклинаний сферы или школы для каждого круга заклинаний | первый перевод |
| `PF1.UseSpellPoints` | Использовать очки магии | Использовать пункты заклинаний | исправление Phenomen |
| `PF1.SpellPointsMax` | Максимум очков магии | Максимум пунктов заклинаний | исправление Phenomen |
| `PF1.SpellPointsCost` | Стоимость очков магии | Стоимость в пунктах заклинаний | исправление Phenomen |
| `PF1.RestoredOnRest` | Восполнено во время отдыха | Восстанавливается при отдыхе | исправление Phenomen |
| `PF1.RestoreDailyUses` | Восстановить ежедневный запас | Восстановить суточные применения | исправление Phenomen |
| `PF1.Activation.immediate.Single` | Immediate | Прерывающее действие | первый перевод |

### Источники и потребители

Основные дескрипторы и подшколы сверены с разделами «Дескриптор», «Школы и подшколы» Pathfinder Family. В таблице — окончательные формулировки пользователя. В частности, `languageDependent` → «Язык», `lawful` → «Принципиальность», `fear` → «Ужас». Пользовательские решения применены и к тем дескрипторам, для которых источники используют прилагательное. Сопоставление `spellSubschoolsMap` исходное. При смене школы PF1 объединяет её варианты с уже сохранёнными подшколами. Это позволяет прочесть, проверить или удалить ранее выбранный тег. [Школы Pathfinder Family](https://pathfinder.family/rules/spell/schools) · [Дескрипторы][family] · [Реестр подшкол][subschool] · [Селектор и сохранённые значения][item-selector].

| Подпись | Первичный источник | Краткий контекст |
| --- | --- | --- |
| Дракон | [Legacy of Dragons, PZO9470](https://aonprd.com/SpellDefinitions.aspx?ID=33) | Дескриптор определяет доступность отдельных заклинаний существам типа дракон с нужным числом расовых КЗ |
| Уловка | [Ultimate Intrigue, PZO1134, стр. 192](https://aonprd.com/SpellDefinitions.aspx?ID=49) | Дескриптор обозначает заклинание, скрывающее свой действительный облик при опознании |
| Медитация | [Divine Anthology](https://aonprd.com/SpellDefinitions.aspx?ID=45) | Заклинание с особым временем применения в ходе подготовки |
| Видения | [Haunted Heroes Handbook](https://aonprd.com/SpellDefinitions.aspx?ID=53) | Подшкола некромантии с проявлениями, сходными с призрачными явлениями |

Общие подписи подшколы и дескрипторов используются в редакторе и селекторах. Те же значения справочников попадают в теги, описание и его карточку, фильтры библиотек и расширенную подсказку школы. Формат `learnedAt` и контекстный «Круг» из №54 сохранены. [Карточка][header] · [Фильтры][filter] · [Подготовка названий][spell-data].

Раскрываемая шестерёнкой форма адаптирована отдельно. Оставшиеся английские заголовки, варианты, флажки и подсказки перечислены с ключами и предложениями в отчёте о вёрстке. Словари этой правкой не изменены. [Замеры и оставшиеся подписи](actor-sheet-layout.md#раскрываемые-настройки-книги--дополнение-к-заданию-55).

### ПМЗ, ячейки и прекращение

Полное название «Вероятность провала мистического заклинания» действует в настройке книги, поле экипировки и результате в чате. «ПМЗ» используется в книге, характеристиках и сводке предмета. Штатный `data-tooltip-extended="asf"` по-прежнему ведёт к списку активных источников. Процент и бросок 1d100 сохранены. Провал зависит от жестового компонента и флага используемой книги. Визуальный статус сокращения предварительный до прогона в Foundry. [Подсказка][asf] · [Бросок][roll-asf].

Поле `domainSlotValue` задаёт число дополнительных ячеек сферы или школы. В зависимости от режима они учитываются как отдельная подготовка, известные доменные заклинания или применения. Конструктор `SpellbookSlots` обнуляет доменные ячейки нулевого круга. Формула величины бонуса `spellSlotAbilityBonusFormula` самостоятельна. В автоматической ветви у PF1 бонус прибавляется без чтения `autoSpellLevels`. Флаг проверяется в ручной ветви, хотя при выключенном авторасчёте он принудительно сбрасывается, а интерфейс его блокирует. Это существенное расхождение, поэтому «Дополнительные заклинания в день» остаётся утверждённым термином, подпись флажка сохранена и R-02 открыт. [Расчёт][actor] · [Ограничение нулевого круга][slot-model] · [R-02](review.md#r-02-источник-подтверждён-контекст-переключателя-не-закрыт).

«Пункты заклинаний» и связанные подписи используют одну терминологию. Сохраняются формула максимума, стоимость и восстановление по `restoreFormula`. Соседние счётчики ячеек и применений самостоятельны. R-03 открыт до проверки механики. Флаг `duration.dismiss` добавляет «(П)» к обычной длительности, когда помета предусмотрена исходным формированием подписи. Это возможность досрочного прекращения своей магии. Техническое поле и правила развеивания остались прежними. [Форма отдыха][rest] · [Активация][activation] · [Формирование срока][action-duration].

[item-selector]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/item/item-sheet.mjs#L2079
[spell-data]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/item/item-spell.mjs#L845
[slot-model]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/utils/spellbook.mjs#L79
[action-duration]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/components/action.mjs#L1291
