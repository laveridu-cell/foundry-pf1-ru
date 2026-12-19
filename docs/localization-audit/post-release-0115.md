# Проверка 0.1.15 и исправления задания №68

Пользователь визуально проверил опубликованную v0.1.15 в Foundry. Техническая сверка опирается на PF1 11.11, Phenomen 13.351.54 и Little Helper 0.13.9. [Выпуск 0.1.15](https://github.com/laveridu-cell/foundry-pf1-ru/releases/tag/v0.1.15) · [Закреплённые версии](sources.json).

## Что подтвердил пользователь

| Область | Визуально подтверждено |
| --- | --- |
| Основные вкладки персонажа | Основные вкладки, вёрстка инвентаря и особенностей |
| Справочники | Селекторы типов, подтипов и языков |
| Заклинания | Прогрессия, «Психическое сотворение», длительность в чате и расширенной подсказке Little Helper, например «40 минут(а)» |
| Редактор действия | Ключевая характеристика и значение по умолчанию, замена материалов и свойств мировоззрения, вкладки «Разное» и «Ситуационные модификаторы» |
| Инвентарь и Little Helper | Подсказки базового веса и стоимости, предупреждение «Нет действий» |
| PF1 Automate Damage | Кнопки и заголовки окон применения урона для предмета и действия |

Пользователь заметил обрезание типа урона, короткие поля доспехов, отсутствие ожидаемой иконки «Макс. Лвк» и время сотворения «10 Минут(а)» в основной строке «Починки». Первоначально последнее наблюдение ошибочно отнесли к длительности. Для исправлений ниже предусмотрен повторный прогон в Foundry. Компоненты при переключении `psychic`, конфликт совместного лечения, наследование настроек и расчёты применения урона и защит остаются в механической очереди. SYS-001–SYS-015, в том числе SYS-015, R-01–R-03 и ST-06 сохраняют статусы. [Системный реестр](../system-issues.md) · [Ручная проверка](../manual-testing.md#повторная-проверка-после-0115--задание-68).

## Вёрстка и длительность

### Формулы урона

Штатная строка содержит поле формулы, кнопку выбора типов и кнопку удаления. Исходный селектор `.damage-type-visual` скрывает переполнение и держит текст в одну строку. Little Helper вставляет `output.lil-resolved-formula` рядом с полем формулы. В русской штатной форме типы получают 31% ширины строки в диапазоне 145–240 px. Поле формулы делит оставшееся место с вычисленным результатом. Длинный результат может переноситься, а кнопка удаления остаётся доступной. Адаптация применяется к `damage.parts`, `damage.critParts` и `damage.nonCritParts`. При одном выбранном типе видна подпись, при нескольких работают штатные значки и их подсказки. [Шаблон действия](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/item-action/action.hbs#L228) · [Штатные стили](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/less/apps.less#L566) · [Вычисленный результат Little Helper][helper-formulas].

### Доспехи и щиты

У КБ, усиления, Макс. Лвк, штрафа за доспехи и ПМЗ общая сетка. Числа получают 33% ширины строки в диапазоне 120–240 px. Подпись ПМЗ переносится по словам. Штатный шаблон PF1 11.11 задаёт числовые поля и заполнители, включая `PF1.Unlimited` у Макс. Лвк. Отдельных иконок и подсказок для этих пяти полей в нём нет. Проверенный Little Helper добавляет иконки к КБ, усилению и штрафу. CSS включает их в поток текста подписи, сохраняя исходные элементы и их обработку. Источник ожидаемой пользователем иконки Макс. Лвк и возможной иконки ПМЗ нужно сверить с его набором дополнений. [Шаблон доспеха](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/equipment.hbs#L160) · [Иконки Little Helper][helper-icons].

### Время сотворения в основной строке книги

У «Починки» в PF1 11.11 задано `activation.type: minute` и `activation.cost: 10` для обеих экономик действий. Длительность задана отдельно как `duration.units: inst` («Мгновенная»). При подготовке основной строки `ActorSheetPF._prepareItem` получает подписи через `ItemPF.getLabels`. Шаблон выводит `labels.activation` в колонке `.spell-activation`. `ItemAction.getLabels` объединяет число с единицей из справочника активаций. Так возникло «10 Минут(а)». [Данные «Починки»](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/packs/spells/mending.24zg8a05hqum3e6j.yaml#L10) · [Подготовка строки](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/actor/actor-sheet.mjs#L471) · [Колонка активации](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/actors/parts/actor-spellbook.hbs#L436) · [Формирование подписи](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/components/action.mjs#L1191).

В русском интерфейсе первая буква единицы становится строчной рядом с числом. В штатной экономике это минуты, часы и раунды. Альтернативный справочник включает минуты и часы. Единственный раунд PF1 показывает без числа как «Раунд». Этот же результат используют заголовок заклинания, свойства в раскрытой строке и карточке чата, а также колонка активации особенностей. Редактор действия использует самостоятельные подписи из справочника, например «Минута». Названия действий, числовая стоимость, формулы и запись заклинания сохраняются. [Справочники активаций](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L368) · [Заголовок заклинания](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/headers/spell-header.hbs#L14) · [Свойства карточки](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-pf.mjs#L1613) · [Особенности](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/actors/parts/actor-features.hbs#L75) · [Селектор редактора](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/apps/item-action/activation.hbs#L12).

### Длительность в раскрытой строке

Раскрытая строка книги выводит длительность как метку среди свойств из `ItemPF.getChatData`. PF1 соединяет число с названием единицы из `pf1.config.timePeriods`, где первая буква заглавная. Этот путь обходит `PF1.Time.Format`. Прежнее форматирование метки зависело от одного обычного пробела. Исправление обрабатывает и неразрывный пробел и приводит первую букву к строчной в последней числовой метке того же периода. Это применяется к данным и к готовой метке после раскрытия книги. У добавляемой позже подписи `.tag.duration.scaling` меняется только числовой текст с уже русской единицей. Значок, формула, рассчитанное число, особые длительности, описания и самостоятельные подписи редактора сохраняются. [Подготовка длительности](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/documents/item/item-pf.mjs#L1634) · [Раскрытие строки](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/actor/actor-sheet.mjs#L3059) · [Шаблон свойств](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/actors/parts/actor-item-summary.hbs).

На стенде проверены числовая метка длительности в штатном шаблоне и добавленная позже метка с русской единицей. Эти исправления сохранены, а замечание по «Починке» относится к колонке активации, описанной выше. Проверенный Little Helper формирует также подписи со своими единицами, например `minute(s)`. Это остаётся в очереди модуля. [Разметка Little Helper][helper-summary] · [Единицы Little Helper][helper-units].

## Терминология

| Ключ | В опубликованной 0.1.15 | Решение | Слой |
| --- | --- | --- | --- |
| `PF1.CreatureSubTypes.catfolk` | Кошколюд | Котолюд | PF1 |
| `PF1.Language.catfolk` | Кошколюдский | Котолюдский | PF1 |
| `PF1.IdentifyDC` | Определить КБ (Phenomen) | СЛ опознания | Переопределения Phenomen |

Пользователь указал для «Котолюд» русское издание «Расколотая звезда» от Hobby World. Издание самостоятельно не сверялось. «Котолюдский» образовано от утверждённого названия. Оба ID `catfolk` сохранены. [Подтипы](creature-subtypes.md) · [Языки](languages.md) · [Журнал решений](../translation-review.md).

Обычная СЛ отображается в разделе ауры для ведущего, в боковой панели при видимых опознанных данных и наличии ауры и в колонке таблицы магических предметов для ведущего. Отдельный `PF1.IdentifyCurseDC` появляется только для ведущего у проклятого предмета в разделе ауры и боковой панели. PF1 вычисляет для него отдельную СЛ — обычная СЛ плюс 10. В №68 перевод отложили до согласования. В №69 реализовано «СЛ обнаружения проклятия». [Решение №69](action-editor-sheet-labels.md#подписи-и-контексты) · [Раздел ауры](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-aura.hbs#L40) · [Боковая панель](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/items/parts/item-sidebar-aura.hbs) · [Таблица магических предметов](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/public/templates/internal/table_magic-items.hbs#L11) · [Расчёт СЛ](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/applications/item/item-sheet.mjs#L253).

### Классификация оружия

| Категория | Ключ PF1 / ID | Полная подпись | Краткая подпись |
| --- | --- | --- | --- |
| Light weapon | `PF1.WeaponSubtypeLight` / `light` | Одноручное оружие | Одноручное |
| One-handed weapon | `PF1.WeaponSubtypeOneHanded` / `1h` | Полуторное оружие | Полуторное |
| Two-handed weapon | `PF1.WeaponSubtypeTwoHanded` / `2h` | Двуручное оружие | Двуручное |

В собственных слоях, словаре и переводах библиотек конфликтующих переводов трёх оружейных категорий не найдено. На этапе №68 эти подписи оставались английскими. В [№71.2](weapon-armor-ammunition.md) внедрены все три краткие формы. Поле хвата использует ключи `PF1.WeaponHoldType*` с уже утверждёнными «Одной рукой», «Двумя руками» и «Неведущей рукой». Английский One-handed и «Двуручное» для хвата двумя руками из Phenomen уже покрыты нашим слоем. Вес и категории доспехов имеют собственные ключи. [ID категорий PF1](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/v11.11/module/config.mjs#L2274) · [Правило проекта](../../AGENTS.md#опознание-котолюды-и-категории-оружия--решения-68) · [Глоссарий](../../terminology/glossary.json).

## Дальнейшая очередь

| Этап | Наблюдения из пользовательской проверки |
| --- | --- |
| Листы персонажей | Quick Skills, Base Class, Level Up. [Реализованы в №69](action-editor-sheet-labels.md#подписи-и-контексты) |
| Классы, особенности и народы | [Исследование №75.1](classes-features.md). Согласовать подписи в двух направлениях связи и полях класса, затем подтипы, повышение уровня и общие формы. Открыты [проверки в мире](classes-features.md#открытые-проверки-в-foundry), включая выдачу и удаление копий. Отдельно проверить Babele и ссылку Spiritualist на уровне 5 |
| Редактор действия и карточки заклинаний | BAB Override, Extra Attacks, Iteratives, Per Attack, Enhancement Bonus Override, Inherit, On-critical Bonus Formula, Add On-critical Instance, Non-multiplying Bonus Formula, Add Non-multiplying Instance. Подписи CL, SL и ft в карточках, поправки к УЗ и кругу. [Реализованы в №69](action-editor-sheet-labels.md#подписи-и-контексты) |
| Общие редакторы предметов | Enhancement, Resizing, Artifact, Timeworn, Proficient (Attack), Aura, Faint, Cursed, Identifier, Script Calls, Use, Post-Use, Equip, Change Quantity и Value в словарных метках локализованы. Различие «Темновидение» и «Ночное зрение» подтверждено. [Решения №70](item-editor-common.md) |
| Раскрываемые карточки инвентаря | Superficial Details, Identified Properties, Value, HP, Hardness, Critical, Qualities, ft и gp проверены и локализованы. [Решения №70](item-editor-common.md) |
| Оружие и доспехи | Категории, типы и боеприпасы реализованы в №71.2. [Свойства и группы №72.2](weapon-properties-groups.md) — 41 из 41. Штатный перенос флажков проверен на стенде. Проверка в мире открыта. [Базовые виды экипировки и SelectSpecific](equipment-base-types.md) реализованы в №74.2. [Сценарии в Foundry](../manual-testing.md#базовые-виды-экипировки--задание-742) открыты. Данные о владениях и перевод библиотек рассматриваются отдельно |
| Материалы и мировоззрение | [№73.2 завершено](materials.md). Переведены 55 зарегистрированных материалов и поля редактора. Проверка в мире открыта. Alignment Traits остаётся отдельным вопросом |
| Little Helper | Monster/NPC, Elemental, Racial, Dead, Regional и Common в селекторе языков. Сверить единицы в дополнительной подписи длительности. Сообщение No options available for item of this type локализовано в №70. [Решение](item-editor-common.md#подписи-и-контексты) |
| PF1 Automate Damage | Оба окна применения урона, настройки отдельных атак, наследование, обход защит, подсказки и кнопки. Проверить адаптацию трёх колонок выбора защит |
| Активные эффекты | No active effects found. В №70 локализованы оба подтверждённых контекста Little Helper. `LittleHelper.Warning.NoAEs` выводится на вкладке подробностей актёра, `LittleHelper.Details.NoActiveEffects` — на вкладке подробностей предмета |

[Сообщение на листе актёра][helper-actor-effects] · [Сообщение на листе предмета][helper-item-effects].

## Проверки

Стенд Chromium использует штатные шаблоны и стили PF1 11.11, тестовые данные и стили Little Helper. Повторный прогон в мире Foundry с набором модулей пользователя остаётся открытым. [Сценарий проверки](../manual-testing.md#повторная-проверка-после-0115--задание-68).

| Область | Измерения и проверенные варианты |
| --- | --- |
| Урон | 520, 580, 672, 800 и 1000 px, два шрифта, с Little Helper и без него. Все три блока, оба вида энергии, три физических типа по одному и пять типов одновременно. При 580 px колонка типа выросла примерно со 115 до 177 px для измеренной строки с Little Helper. Подпись помещается, результат и кнопка удаления доступны. При изменении ширины колонка заняла 158–240 px |
| Доспехи | 480, 580, 800 и 1000 px, доспех и щит с дополнением и без него. При штатных 800 px поля выросли со 112 до 192 px, на стенде диапазон составил 137–240 px. Проверены выравнивание, исходные значения и заполнители, перенос подписи ПМЗ на узком окне и три иконки Little Helper |
| Время сотворения | Регрессионный тест проверяет основную строку «Починки» с «10 минут(а)» и отдельную мгновенную длительность. На стенде в Chromium проверены шаблоны списка, заголовка заклинания и редактора PF1 11.11 для обеих экономик действий и английского клиента. Сверены числовые минуты, часы и раунды, одиночный раунд, стандартное действие, особая активация и подписи редактора |
| Длительность и опознание | Проверены исходный шаблон раскрытой строки, неразрывный пробел и поздняя метка со значком. «СЛ опознания» проверена в трёх найденных шаблонах |

Успешно прошли `npm run check`, 114 автоматических тестов, сборка, `npm run check:release -- --tag v0.1.15`, повторный аудит и `git diff --check`. Сборка содержит 39 файлов, отдельный манифест совпадает с архивным. Аудит подтвердил 1329 русских значений из 2409 и 930 собственных ключей по всем слоям. [Сводка](summary.md) · [Инвентаризация](inventory.json).

[helper-formulas]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/generic/resolve-formulas.mjs#L345
[helper-icons]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/item/extra-icons.mjs
[helper-summary]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/actor/items/item-summary-enhancer.mjs#L180
[helper-units]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/lib/time.mjs#L30
[helper-actor-effects]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/actor/details-tab/providers/active-effects.mjs#L76
[helper-item-effects]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/item/details-tab/providers/active-effects.mjs#L58
