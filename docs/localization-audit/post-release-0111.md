# Исправления и терминологическая сверка после 0.1.11 — задание №49

Рабочая сборка использует Foundry VTT 13, PF1 11.11 и Phenomen 13.351.54. Пользователь предварительно подтвердил основную форму эффекта, операторы, проверенные режимы формул, приоритеты (в том числе «Низкий» при −1), деревья целей, девять флагов, подписи атак, урона и примечаний, редакторы СУ и устойчивости к энергии и числовые изменения над токенами. На скриншотах подтверждены колонки «Эффектов», «Боя» и «Особенностей». В очереди остаются проверка заполненных строк эффектов, повторная проверка книги заклинаний после №48, альтернативные «Раны и энергия» и механическая регрессия. [Наблюдения и сценарий](../manual-testing.md#результаты-проверки-0111--задание-49).

## Реализованные подписи

| Ключ | Русская подпись | Контекст |
| --- | --- | --- |
| `PF1.Infinite` | Бессрочно | Пустой период длительности эффекта |
| `PF1.Time.Period.turn.Short` | Ход | Краткие единицы длительности, в том числе выпадающий список эффекта |
| `PF1.Time.Period.round.Short` | Раунд(ов) | Там же |
| `PF1.Time.Period.minute.Short` | Минут | Там же |
| `PF1.Time.Period.hour.Short` | Часов | Там же |
| `PF1.AddEntry` | Добавить запись | Подсказка кнопки добавления в обоих редакторах защит и общем редакторе записей |
| `PF1.CasterLevelAbbr` | УЗ | Префикс строки `УЗ (название школы)` для `cl.school.<id>` в обоих деревьях. Полная подпись для книги заклинаний и технические переменные используют другие ключи |
| `PF1.ContentSource.Missing` | Нет сведений об источнике | Пустое поле источника в общем блоке предметов |
| `PF1.Movement.Speed` | Скорость | Заголовок сводки и одноимённая категория в обоих деревьях |
| `PF1.Movement.Mode.land` | Наземная | Подпись значения скорости |
| `PF1.Movement.Mode.climb` | Лазание | Скорость лазания и подпись соответствующего броска |
| `PF1.Movement.Mode.swim` | Плавание | Скорость плавания и подпись соответствующего броска |
| `PF1.Movement.Mode.burrow` | Рытьё | Скорость рытья |
| `PF1.Movement.Mode.fly` | Полёт | Скорость полёта |
| `PF1.Sense.darkvision` | Ночное зрение | Чувства актёра, цель изменения и тип зрения ловушки |
| `PF1.BuffTarSpecificSkill` | Навык | Категория конкретных навыков `skill` в двух деревьях |
| `PF1.ACP` | Штраф | Счётчик и строки навыков, характеристики и лист доспеха |
| `PF1RU.LimitedUses.Unlimited` | Неограниченно | Пустое значение периода у предмета и действия, подсказка поля числового предела у предмета |
| `PF1RU.ChangeTargets.SkillGroup` | Группа навыков | Подпись категории `skills` в двух деревьях |

15 первых переводов добавлены в системный слой. Два исправления Phenomen включают новый перехват `ACP` и обновление существующего переопределения `BuffTarSpecificSkill`. Две собственные подписи `PF1RU.*` адресуются только из кода модуля и проверяются по соответствующим штатным ключам. [Английские ключи][pf1-lang] · [Источники проекта][source-ledger].

В PF1 `PF1.Unlimited` используется в пяти местах. Формы меняют подпись пустой опции `value=""` в `system.uses.per` и `uses.self.per`. Отдельно меняется подсказка `system.uses.maxFormula`, где исходный шаблон использует `PF1.Infinite`. Дистанция заклинания, предельная Ловкость в характеристиках и поле максимума Ловкости в доспехе продолжают получать «Неограниченная» из Phenomen. Единицы `.Label` сверены раздельно: `round.Label` уже даёт «Раунд(ов)», `turn.Label`, `minute.Label` и `hour.Label` по-прежнему выводят Turn, Minutes и Hours в своих полных контекстах. Задание утверждает четыре варианта `.Short`. [Форма предмета][item-actions] · [Форма действия][action-activation] · [Длительность эффекта][buff-template] · [Штатные единицы][pf1-lang].

Для «Группы навыков» используется отображаемая подпись возвращённой категории штатного `getBuffTargetDictionary`. Оба дерева используют этот метод. Сохраняются `skills`, `skill`, `skill.<id>[.<subid>]`, списки, порядок и признаки допустимости целей. Вкладка и остальные общие заголовки получают штатное `PF1.Skills` — «Навыки». В обоих деревьях остаётся «Все скорости» (`PF1.BuffTarAllSpeeds`). [Сборка деревьев][targets] · [Конфигурация групп][target-config].

`LittleHelper.Missing.Actions` выводит **No Actions** на листе предмета. `LittleHelper.Warning.NoActions` выводит ту же строку в подсказках заклинания и быстрого действия. Вариант «Нет действий» сохранён для очереди Little Helper. **Global Damage Settings** принадлежит PF1 Automate Damage, ключ `PF1.AutomateDamage.Buttons.GlobalSettings`. Штатная подпись **Add Entry** использует `PF1.AddEntry`; кнопка редактирования источников имеет свой `PF1.ContentSource.AddEntry`. [Little Helper 0.13.9][helper-no-actions] · [PF1 Automate Damage][automate] · [Блок источника][content-source].

## Скорости и манёвренность

Подписи способов передвижения общие для сводки актёра, редактора скоростей предмета, строк предмета и двух деревьев. Код бросков также использует «Лазание» и «Плавание» для подписи вклада соответствующей скорости. «Наземная» читается под заголовком скорости или рядом с единицей расстояния. Книга использует «наземная скорость», «скорость лазания», «скорость плавания» и «полёт». Для `burrow` сохранена утверждённая основа «Рытьё» из подписи способа перемещения, в редакторе это числовое расстояние за перемещение. Состояния движения и числовые скорости имеют разные ключи. Ключ `PF1.Movement.Label` заголовка окна отложен. [Лист актёра][actor-summary] · [Редактор скоростей][speed-editor] · [Книга, печ. 92, 107, 111–112, 200 / PDF 93, 108, 112–113, 201][ru-book] · [Family: скорость и дистанция][family-move].

| ID под `PF1.Movement.FlyManeuverability.Quality` | English | Кандидат по книге | Поправка к проверке Полёта |
| --- | --- | --- | ---: |
| `clumsy` | Clumsy | Скверная | −8 |
| `poor` | Poor | Плохая | −4 |
| `average` | Average | Средняя | 0 |
| `good` | Good | Хорошая | +4 |
| `perfect` | Perfect | Безупречная | +8 |

Вслед за значениями нужно согласовать полное и короткое название свойства `.Label` и `.Abbr`. Кандидат для полной подписи — «Манёвренность полёта». У качества своя колонка на листе, свой выбор в редакторе и вклад в бросок. «Полёт» продолжает обозначать сам способ передвижения. [Книга, навык «Полёт», печ. 112 / PDF 113][ru-book] · [Значения PF1][maneuver] · [Английские правила][en-fly].

## Чувства

В редакторе эти семь полей задаются дистанциями. В целях изменений им соответствуют `sensedv`, `sensets`, `sensebse`, `sensebs`, `sensels`, `sensesc`, `sensetr`. Флаги сумеречного зрения, видения невидимого и темновидения хранят отдельные булевы значения. Штатный PF1 учитывает дистанции при настройке зрения токена при включённом системном зрении, с исключением для токенов с собственными правилами. Закреплённое «Ночное зрение» проверено также для ловушки, которая использует тот же ключ. Остальные шесть строк ниже подлежат согласованию. [Редактор чувств][senses-editor] · [Цели и зрение ловушки][pf1-config] · [Параметры зрения токена][token-vision].

| Ключ | English | Русская книга | Pathfinder Family | Кандидат и смысл |
| --- | --- | --- | --- | --- |
| `PF1.Sense.darkvision` | Darkvision | Ночное зрение, печ. 587 / PDF 588 | [Ночное зрение][family-dark] | **Ночное зрение**, реализовано. Зрение в темноте заданной дальности, без различения цветов |
| `PF1.Sense.tremorsense` | Tremorsense | Виброчувствительность, печ. 307 / PDF 308 | [Виброчувствительность][family-tremor] | Виброчувствительность. Определение положения по колебаниям в пределах дистанции, обычно через соприкасающуюся поверхность |
| `PF1.Sense.blindsense` | Blindsense | Слепое чутье, печ. 585 / PDF 586 | [Слепое чутьё][family-blindsense] | Слепое чутьё. Позволяет определить положение, сохраняет обычные последствия полной маскировки |
| `PF1.Sense.blindsight` | Blindsight | Слепозрение, печ. 585 / PDF 586 | [Слепозрение][family-blindsight] | Слепозрение. В пределах действия заменяет зрение для обнаружения и взаимодействия, игнорирует обычные штрафы из-за невидимости и темноты |
| `PF1.Sense.lifesense` | Lifesense | Отдельная статья в основной книге не подтверждена | [Чутьё на жизнь][family-life] | Чутьё на жизнь. Обнаружение живых существ в указанном радиусе |
| `PF1.Sense.scent` | Scent | Нюх, печ. 589 / PDF 590 | [Нюх][family-scent] | Нюх. Обнаружение по запаху, правила различают наличие, направление и точное положение |
| `PF1.Sense.trueseeing` | True seeing | Истинное зрение, статья одноимённого заклинания, печ. 294 / PDF 295 | [Истинное зрение][family-true] | Истинное зрение. Зрение, раскрывающее невидимость, иллюзии и подмену облика в пределах действия |

## Возраст, размеры, нагрузка и зона досягаемости

`PF1.AgeCategory.Base` подписывает выбор базовой возрастной ступени. `PF1.AgeCategory.Physical` и `PF1.AgeCategory.Mental` подписывают отдельно рассчитанные физическую и ментальную ступени. Изменения могут сдвигать их раздельно. При вычислении итоговой ступени PF1 ограничивает индекс диапазоном таблицы. Для физических модификаторов берутся Сила, Ловкость и Выносливость, для ментальных — Интеллект, Мудрость и Харизма. Кандидаты интерфейса — «Возрастная категория», «Физическая возрастная категория», «Ментальная возрастная категория». [Лист и вывод][actor-traits] · [Ступени и поправки][age-config] · [Вычисление PF1][age-actor].

| Ключ под `PF1.AgeCategories` | English | Русская книга | Pathfinder Family | Кандидат |
| --- | --- | --- | --- | --- |
| `young` | Young | Юность | В основной таблице Family эта ступень не выделена | Юность |
| `adult` | Adult | Зрелость в ряду ступеней Маскировки, возраст совершеннолетия в общей таблице | Совершеннолетие | Зрелость |
| `middleAge` | Middle Age | Средний возраст | Зрелость в таблице возрастных поправок | Средний возраст |
| `old` | Old | Пожилой возраст в таблице, старость в ряду Маскировки | Пожилой возраст | Пожилой возраст |
| `venerable` | Venerable | Старость в таблице, почтенный возраст в ряду Маскировки | Старость | Старость |

Кандидаты разводят две ступени, в источниках называемые «Зрелость». Для трёх ступеней с накопительными штрафами приоритет в таблице кандидатов отдан русской таблице возрастных поправок. Последовательность и источники нужно согласовать целиком. [Книга, печ. 109 и 177 / PDF 110 и 178][ru-book] · [Family: возраст][family-age].

| Ключ под `PF1.ActorSize` | English | Книга и Family, кандидат |
| --- | --- | --- |
| `fine` | Fine | Крошечный |
| `dim` | Diminutive | Миниатюрный |
| `tiny` | Tiny | Маленький |
| `sm` | Small | Небольшой |
| `med` | Medium | Средний |
| `lg` | Large | Крупный |
| `huge` | Huge | Огромный |
| `grg` | Gargantuan | Гигантский |
| `col` | Colossal | Колоссальный |

Сверять по порядку размеров и боевым поправкам. Ключи также используются в выборе размера актёра, оружия и в контекстных списках. [Книга, печ. 205–206 / PDF 206–207][ru-book] · [Family: параметры боя][family-combat] · [Карта PF1][size-config].

| Ключ | Кандидат | Механика |
| --- | --- | --- |
| `PF1.CarryStrength` | Сила для расчёта нагрузки | Цель `carryStr` меняет прибавку к итоговой Силе только для индекса таблицы переносимого веса. Поле Силы актёра сохраняет своё значение |
| `PF1.CarryMultiplier` | Множитель грузоподъёмности | Цель `carryMult` меняет множитель результата таблицы. Он умножается на коэффициент размера и телосложения (обычное или четвероногое) |
| `PF1.Reach` | Зона досягаемости | Лист выводит рассчитанное `system.traits.reach.total.melee`. Цель `reach` с сохранённой подписью «Природная зона досягаемости» действует и на это значение, и на `system.traits.reach.total.reach` для оружия с досягаемостью |

При Силе 10 у среднего двуногого существа штатная тяжёлая нагрузка 100 фунтов. При `carryStr` +2 таблица берёт строку 12, то есть 130 фунтов. При итоговом `carryMult` ×2 получается 260 фунтов, с лёгким и средним пределами 86 и 173 фунта после округления вниз. Другие размеры и четвероногое телосложение меняют коэффициент. Два названия нагрузки — интерфейсные варианты по механике и книжной таблице, где используется «Переносимый вес». В проверенных правилах Family есть общее употребление «нагрузка» при движении. Прямые соответствия двум целям PF1 там не установлены. [Книга, печ. 179 и 205 / PDF 180 и 206][ru-book] · [Family: движение][family-move] · [Расчёт нагрузки][carry-actor] · [Действие целей][apply-targets] · [Зона досягаемости на листе][actor-traits].

## Школы магии

Один справочник `pf1.config.spellSchools` используется для строк книги, свойств редактируемого заклинания, карточек и заголовков, подсказок к ауре, фильтра компендия и целей `cl.school.<id>` и `dc.school.<id>` обоих деревьев. У Превращения ID `trs`, при этом ключ заканчивается на `.tra`. Дополнительная категория `misc` берётся из общего `PF1.Misc`. [Карта ключей][school-config] · [Данные заклинания][spell-data] · [Книга][spellbook] · [Форма заклинания][spell-form] · [Карточка][spell-header] · [Школьные примечания в чате][spell-notes] · [Цели][targets].

| ID | Ключ | English | Русская книга и Pathfinder Family, кандидат |
| --- | --- | --- | --- |
| `abj` | `PF1.SpellSchools.abj` | Abjuration | Преграждение |
| `con` | `PF1.SpellSchools.con` | Conjuration | Воплощение |
| `div` | `PF1.SpellSchools.div` | Divination | Прорицание |
| `enc` | `PF1.SpellSchools.enc` | Enchantment | Очарование |
| `evo` | `PF1.SpellSchools.evo` | Evocation | Разрушение |
| `ill` | `PF1.SpellSchools.ill` | Illusion | Иллюзия |
| `nec` | `PF1.SpellSchools.nec` | Necromancy | Некромантия |
| `trs` | `PF1.SpellSchools.tra` | Transmutation | Превращение |
| `uni` | `PF1.SpellSchools.uni` | Universal | Универсализм |

«Универсализм» есть в списках и описаниях заклинаний. В правилах это категория общих заклинаний вне восьми специализированных школ, при том что интерфейс помещает её в тот же список. Для остальных восьми названий сверены названия школ. Согласовать общие подписи до работ с подшколами и дескрипторами. [Книга, печ. 39, 215–218, 241 / PDF 40, 216–219, 242][ru-book] · [Family: школы заклинаний][family-schools] · [Family: школы волшебника][family-wizard].

## Условия преодоления СУ

Штатное окно объединяет подходящие типы урона, четыре признака мировоззрения и допущенные материалы. У материала приоритет у короткого имени. Два поля первого и второго условия используют один справочник. В расчёте участвуют ID, выбранная связка «и»/«или» и свойства атаки. Связь между усилением и условиями обхода ниже описана в пределах конфигурации PF1. Поведение совместно с автоматизацией остаётся отдельной проверкой. [Сборка списка][damage-selector] · [Поля первого и второго условий][damage-form] · [Правила усиления][enhancement-config].

| Технический ID | Ключ | English | Механический смысл | Русская книга | Pathfinder Family | Кандидат |
| --- | --- | --- | --- | --- | --- | --- |
| `lawful` | `PF1.Alignments.l` | Lawful | Признак принципиальности атаки, один из четырёх вариантов эквивалента усиления +5 | Принципиальный | Принципиальный | Принципиальность |
| `chaotic` | `PF1.Alignments.c` | Chaotic | Признак хаоса, также входит в эквивалент +5 | Хаотичный | Хаотичный | Хаос |
| `good` | `PF1.Alignments.g` | Good | Признак добра, также входит в эквивалент +5 | Добро | Добро | Добро |
| `evil` | `PF1.Alignments.e` | Evil | Признак зла, также входит в эквивалент +5 | Зло | Зло | Зло |
| `adamantine` | `PF1.Materials.Types.adamantine` | Adamantine | Адамантиновое оружие или эквивалент +4 | Адамантин | Адамантин | Адамантин |
| `alchemicalSilver` | `PF1.Materials.Types.silver` | Silver | Короткое имя алхимического серебра. Обход также с эквивалентом +3 или подходящим материалом, считающимся серебром | Серебро, алхимическое серебро | Серебро, алхимическое серебро | Серебро |
| `coldIron` | `PF1.Materials.Types.coldIron` | Cold Iron | Оружие из холодного железа или эквивалент +3 | Холодное железо | Холодное железо | Холодное железо |
| `epic` | `PF1.Materials.Types.epic` | Epic | Зарегистрировано отдельное условие «эпическое оружие». По правилам требуется бонус усиления не ниже +6. Таблица эквивалентов PF1 обрывается на +5, автоматическое прохождение для +6 по ней не подтверждается | В разделе СУ основной книги отдельная формулировка порога +6 не подтверждена | Эпическое оружие в статье «Снижение урона» | Эпическое оружие |
| `magic` | `PF1.Materials.Types.magic` | Magic | Магическое оружие. Эквивалент из таблицы усиления начинается с +1 | Магия | Магическое оружие | Магия |
| Не установлен | Не установлен | Второй Silver | В штатном реестре одно доступное условие с этим именем. Требуется значение конкретной опции из мира пользователя | — | — | Отложить до подтверждения ID |

Названия мировоззрений сравнивались как общие ключи. Для формата `5/условие` в таблице предложены существительные. Формы этих общих ключей нужно сверить также за пределами редактора СУ до реализации. [Книга, печ. 174–175 и 586 / PDF 175–176 и 587][ru-book] · [Family: мировоззрение][family-alignment] · [Family: снижение урона][family-dr] · [Английское описание эпического условия][en-dr].

Полное имя `PF1.Materials.Types.alchemicalSilver` — Alchemical Silver. Мифрил, `silversheen` и `sunsilver` в реестре PF1 помечены `treatedAs: "alchemicalSilver"`, поэтому этот селектор их отфильтровывает. Отдельный штатный ID `silver` в реестре материалов не найден. PF1 Automate Damage отдельно предупреждает, что запись пользовательского материала Silver не совпадает с системным типом обхода. Это объясняет возможное происхождение второй записи, точный владелец второго варианта на пользовательском скриншоте пока не установлен. Для уточнения открыть селектор СУ и прочитать значения его опций командой ниже в DevTools. По полученному `value` можно сверить реестр и сравнить с копией мира без модулей. [Реестр PF1][materials] · [Фильтр селектора][damage-selector] · [Ограничение Automate Damage][automate].

```js
[...document.querySelectorAll(".damage-resistance-selector select option")]
  .filter(option => option.textContent.trim() === "Silver")
  .map(option => ({ field: option.closest("select").name, id: option.value }))
```

Команда читает текст и ID. Две строки с одинаковым ID из `types0` и `types1` — одно условие в двух списках. Два разных ID в одном `field` требуют сверки реестров установленного мира.

## Вопросы к следующей партии

1. Утвердить шесть названий чувств и отдельно полную, краткую и пять качественных подписей манёвренности.
2. Утвердить последовательность возрастных ступеней с учётом разночтения «Зрелость», девять размеров, два поля нагрузки и «Зона досягаемости».
3. Утвердить девять названий школ. Отдельно исследовать подшколы, дескрипторы и прочие подписи книги заклинаний.
4. Уточнить второй Silver и выбрать формы общих ключей мировоззрения для условий СУ. Механический прогон SYS-014 ведётся отдельно. [Реестр](../system-issues.md#sys-014--конфликт-koboldworks-little-helper-и-pf1-automate-damage-при-лечении).

[source-ledger]: ../licensing/SOURCES.md
[ru-book]: https://drive.google.com/file/d/12bDq5ppWERwsM2xOppvLzT7VosCJET3T/view
[family-move]: https://pathfinder.family/movementAndDistance
[family-dark]: https://pathfinder.family/bestiary/appendix/universalMonsterRules?scroll=darkvision
[family-tremor]: https://pathfinder.family/bestiary/appendix/universalMonsterRules?scroll=tremorsense
[family-blindsense]: https://pathfinder.family/bestiary/appendix/universalMonsterRules?scroll=blindsense
[family-blindsight]: https://pathfinder.family/bestiary/appendix/universalMonsterRules?scroll=blindsight
[family-life]: https://pathfinder.family/bestiary/appendix/universalMonsterRules?scroll=lifesense
[family-scent]: https://pathfinder.family/bestiary/appendix/universalMonsterRules?scroll=scent
[family-true]: https://pathfinder.family/spell/trueSeeing
[family-age]: https://pathfinder.family/vitalStatistics
[family-combat]: https://pathfinder.family/combatStatistics
[family-schools]: https://pathfinder.family/rules/spell/schools
[family-wizard]: https://pathfinder.family/spell/school
[family-alignment]: https://pathfinder.family/alignment
[family-dr]: https://pathfinder.family/bestiary/appendix/universalMonsterRules?scroll=damageReduction
[en-fly]: https://legacy.aonprd.com/coreRulebook/skills/fly.html
[en-dr]: https://legacy.aonprd.com/bestiary/universalMonsterRules.html#damage-reduction
[helper-no-actions]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/item/no-actions.mjs
[automate]: https://foundryvtt.com/packages/pf1-automate-damage
[pf1-lang]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/lang/en.json
[item-actions]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/parts/item-actions.hbs#L60
[action-activation]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/item-action/activation.hbs#L171
[buff-template]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/buff.hbs#L83
[targets]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/utils/internal.mjs#L127
[target-config]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L2785
[content-source]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/internal/content-source-view.hbs#L19
[actor-summary]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-summary.hbs#L157
[speed-editor]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/speed-editor.hbs
[maneuver]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L879
[senses-editor]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/senses-selector.mjs#L39
[pf1-config]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs
[token-vision]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/token.mjs#L179
[actor-traits]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-traits.hbs
[age-config]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L503
[age-actor]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L4746
[size-config]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L488
[carry-actor]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L4558
[apply-targets]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/utils/apply-changes.mjs
[school-config]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L2386
[spell-data]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/item/item-spell.mjs#L121
[spellbook]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-spellbook.hbs#L442
[spell-form]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/spell.hbs#L136
[spell-header]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/headers/spell-header.hbs#L3
[spell-notes]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/action-use/action-use.mjs#L1070
[damage-selector]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/damage-resistance-selector.mjs#L54
[damage-form]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/damage-resistance-selector.hbs#L28
[enhancement-config]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L1028
[materials]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/registry/materials.mjs#L241
