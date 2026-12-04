# Ширина колонок полного листа PF1

Дополнение к заданию №41. Целевые версии — Foundry VTT 13, PF1 11.11, русификатор 0.1.10. Пользователь подтвердил запас ширины в колонках названий. Приоритет — отдать часть этого места соседним подписям и сохранить их полностью. Измерения ниже получены из исходников и контрольного замера текста. Фактические размеры ячеек в Foundry зависят от шрифта, масштаба, ширины окна и набора модулей. [Пользовательская проверка](../manual-testing.md#результаты-пользовательской-проверки-0110--задание-41) · [Аудит редактора](effect-editor.md#12-обрезание-заголовков) · [Следующие партии](plan.md#видимые-элементы-полного-листа-после-редактора).

## Общая разметка и размеры

Полные листы `ActorSheetPFCharacter` и `ActorSheetPFNPC` используют разные корневые шаблоны, но одинаковые partial-файлы четырёх вкладок. Их окна открываются с шириной 800 px, штатный минимум оболочки `.pf1.sheet.actor` равен 672 px. Внутренний список уже окна из-за рамок, отступов и полос прокрутки. Видимость полей зависит от секции и прав, иногда состав заголовка отличается от состава строки. [Лист персонажа][pc] · [Лист NPC][npc] · [Ширина персонажа][pc-size] · [Ширина NPC][npc-size] · [Минимум окна][actor-css].

Столбцы находятся внутри отдельных flex-строк `li.item-list-header.flexrow` и `li.item.flexrow[data-item-id]`. Общая `.item-detail` имеет высоту 24 px, `flex: 0 0 80px`, `white-space: nowrap` и `overflow: hidden`. Во многих ячейках есть боковые отступы по 1 px и правая граница. Общая `.item-name` тоже использует `nowrap` и скрывает выход за границы. В строке имя делит ширину с иконкой 24 px, промежутком `0.3rem` и, на некоторых вкладках, дополнительными обозначениями. Однострочная длинная надпись может обрезаться до того, как на соседней ячейке появится видимое наложение. [Строки и границы][list-head] · [Колонка имени][list-name] · [Параметры ячеек][list-detail].

## Четыре вкладки

Селекторы ниже приведены относительно окна полного листа. Для будущего CSS префиксом будет `.pf1.sheet.actor[data-pf1-ru-layout]`.

| Вкладка | Штатный шаблон и к чему привязываться | Текущее ограничение и причина |
| --- | --- | --- |
| Эффекты — «Длительность», «Уровень» | `public/templates/actors/parts/actor-buffs.hbs`. `.tab.buffs .buffs-body .item-list`. В заголовке и строках отдельные `.item-duration` и `.item-level`. Текст заголовков берётся из `PF1.Duration` и `PF1.Level`. | Длительность наследует 80 px. Уровень переопределён до 40 px. Центрирование, одна строка и скрытие переполнения могут отсечь часть каждого заголовка независимо. В разметке нет одной строки «Длительность/ровень». Оба значения и заголовки надо расширять вместе. Штатный CSS подтверждает механизм обрезания, но по исходникам нельзя установить, было ли на конкретном кадре ещё и наложение из-за стороннего стиля. [Заголовок][buff-head] · [Строки][buff-data] · [Ширины][list-detail] · [Уровень][list-level] |
| Бой — «Дистанция» и название атаки | `public/templates/actors/parts/actor-combat.hbs`. `.tab.combat .combat-attacks .attacks-body .item-list`. Заголовок `.item-range > label` использует `PF1.Range`. В строке тот же класс содержит результат `actionRange`. Имя — `.item-name > h4`. | `.item-range` имеет `flex: 0 1 56px`, поэтому при нехватке места может стать ещё уже. Заголовок и числовое значение могут сжиматься по-разному. Дальность в подсказке — отдельный контекст. Колонки атак и урона занимают 80 и 100 px, необязательный тип — 42 px, кнопки — 68 px. [Заголовок][combat-head] · [Строки][combat-data] · [Flex и ограничения][list-range] · [Ширина кнопок][combat-css] · [Формат значения][action-range] |
| Особенности — «Стандартное действие» и название особенности | `public/templates/actors/parts/actor-features.hbs`. `.tab.features .feats-body .item-list`, `.item-usage` и `.item-name > h4`. В шапке употребление обозначено иконкой с подсказкой `PF1.Usage`, полный текст находится в строке `item.labels.activation`. | `.item-usage` фиксирована на 80 px и наследует однострочное обрезание. Одиночное стандартное действие приходит из `PF1.Activation.standard.Single`, а при расходе нескольких действий и альтернативной экономике длина подписи может изменяться. Состав секции меняют флаги типа, действий и уровня. [Заголовок][feat-head] · [Строки][feat-data] · [Ширина][list-usage] · [Формирование активации][activation] |
| Заклинания — «Стандартное действие», название, компоненты и школа | `public/templates/actors/parts/actor-spellbook-front.hbs` подключает `actor-spellbook.hbs`. `.tab.spellbook .spellbook-group .item-list[data-type="spell"]`, `.spell-activation`, `.spell-components`, `.spell-school` и `.item-name > h4`. Шапка трёх столбцов состоит из иконок. | Фиксированы соответственно 120, 80 и 96 px с запретом переноса и скрытием лишнего. В строке компоненты уже выводятся утверждёнными краткими обозначениями, которые `getSpellComponents({compact: true})` соединяет пробелом. Пользовательские компоненты могут увеличить длину. Школа выводится полным значением `spellSchools`, подшкола и дескрипторы идут в расширенную подсказку. 80 px хватает для типовых коротких комбинаций, но сочетания со смешанными фокусами и пользовательским текстом требуют запаса. 96 px нельзя считать достаточными для всех будущих русских названий школ. [Книга][spell-front] · [Заголовок][spell-head] · [Строки][spell-data] · [Ширины][spell-css] · [Подготовка подписей][spell-labels] · [Подшколы и дескрипторы][school-tooltip] |

В книге `.spell-uses` имеет 96 px. Ширина `.item-controls` на полном листе персонажа переопределена до 68 px. На штатном полном NPC такого переопределения для книги нет, применяется общее 120 px. При использовании пунктов заклинаний заголовок может пропустить `.spell-uses`, хотя строки сохраняют эту ячейку. На листе без прав владельца заголовок книги сохраняет `.item-controls`, а строки её пропускают. У особенностей условная `.item-feat-level` есть в заголовке, в строке одноимённой ячейки нет. Эти различия структуры следует проверять отдельно от ширины текста. [Книга, заголовок][spell-head] · [Книга, строки][spell-data] · [Ширина кнопок персонажа][pc-spells] · [Общая ширина кнопок][list-controls] · [Особенности][feat-head].

### Контрольный замер текста

Ниже ширина глифов при 12 px в Liberation Sans и DejaVu Sans по замеру Pillow. Это диапазон на двух шрифтах, без отступов и границ ячейки. Он показывает, почему английская подпись может помещаться в штатной колонке, а русская — уже выходить за неё. Школа в примере служит для оценки ширины и не утверждает её будущий перевод. Смешанные обозначения компонентов соответствуют словарю. [Компоненты](spell-components.md#утверждённые-сокращения).

| Текст | Английский, px | Русский, px | Штатная база, px |
| --- | ---: | ---: | ---: |
| Duration / Длительность | 45–52 | 78–90 | 80 |
| Level / Уровень | 29–32 | 46–52 | 40 |
| Range / Дистанция | 35–38 | 60–69 | 56, может сжиматься |
| Standard Action / Стандартное действие | 85–96 | 128–147 | 80 в особенностях, 120 в книге |
| Типовая комбинация `С Ж Р Ф СФ` | — | 68–73 | 80 |
| Длинная комбинация `С Ж М Э Р/СФ` | — | 81–85 | 80 |
| Образец названия школы «Преобразование» | — | 94–105 | 96 |

### Ширина, остающаяся под имя

Расчёт для **640 px внутренней ширины** одной секции. Учитываются номинальные flex-базы видимых столбцов в примере с владельцем. Границы, отступы, полосы прокрутки и 24 px на иконку входят в дальнейшую проверку: под текст имени остаётся меньше указанного бюджета. Секции без дополнительных колонок получают больше места.

| Секция | Штатный остаток под имя, px | Остаток с предложенными базами для узкого списка, px |
| --- | ---: | ---: |
| Эффекты, с действиями и зарядами | 296 | 264 |
| Бой, со столбцом типа | 198 | 178 |
| Особенности, с типом и действиями | 354 | 282 |
| Книга, слоты и полный лист персонажа | 148 | 156 |
| Книга, слоты и полный лист NPC | 96 | 104 |

У заголовка особенностей с колонкой уровня остаток ещё на 60 px меньше штатной строки. В книге одновременное увеличение активации до 152 px, компонентов до 88 px и школы до 112 px на том же узком списке оставило бы 92 px в строке персонажа и 40 px в строке NPC. Поэтому широкие размеры здесь следует использовать только при наличии места; при небольшой ширине лучше включать перенос.

## Предлагаемое изменение CSS

Оставить текущую flex-разметку. Для фиксированных колонок задавать одинаковую адаптивную базу заголовку и строкам внутри одной секции. Измерять внутреннюю ширину списка, а не всего браузера. Каждый документ сохраняет полное имя «Русское название (English Name)». У колонки имени остаётся `flex: 1 1 0` и `min-inline-size: 0`, у её `h4` можно разрешить перенос по словам с разбиением длинного слова только в крайнем случае. Иконка, счётчики, заряды, поля ввода и кнопки сохраняют штатные размеры и доступность.

| Секция | Начальные значения для согласования | Поведение на узком листе |
| --- | --- | --- |
| Эффекты | Длительность 96–112 px, уровень 56–64 px. Расширить обе колонки одинаково в шапке и строках. | Оставить обе подписи в одну строку при штатном шрифте. Длинное значение длительности может переноситься внутри своей ячейки. |
| Бой | Дистанция 76–92 px с одинаковой базой в шапке и строках. Имя остаётся гибким. | Убрать независимое сжатие дистанции. Разрешить перенос длинного имени и числового значения внутри колонки. Сохранить доступ к значкам действия и подсказкам с источниками. |
| Особенности | Активация 152–176 px, имя остаётся гибким. | Если несколько действий или другой шрифт требуют больше, переносить текст внутри ячейки и увеличить высоту строки. Заголовки секций с уровнем проверить отдельно. |
| Книга | На широком списке — 152–176 px для активации, 88–100 px для компонентов, 112–128 px для школы. Точку переключения измерить отдельно у персонажа и NPC. | Начать с 112 / 80 / 96 px и переноса для значений активации, компонентов, школы и длинного имени. Столбцы получают широкую базу только при достаточном остатке под имя. |

Схема для будущего CSS, на примере вкладки «Эффекты». Остальные вкладки используют такой же подход с собственными селекторами и ширинами. В строках с переносом `block-size: auto` должен заменить штатные 24 px у растягиваемых ячеек. `min-block-size: 24px` удержит высоту обычной строки. Перенос в ячейке можно разрешить для текста, сохраняя ограничения самого ряда и не выпуская текст в соседнюю колонку.

```css
.pf1.sheet.actor[data-pf1-ru-layout] .tab.buffs .buffs-body .item-list {
  container: pf1-ru-buffs / inline-size;
}

.pf1.sheet.actor[data-pf1-ru-layout] .tab.buffs .buffs-body .item-list
  > :is(.item-list-header, .item[data-item-id]) {
  --pf1-ru-duration: clamp(96px, 13cqi, 112px);
  --pf1-ru-level: clamp(56px, 8cqi, 64px);
}

.pf1.sheet.actor[data-pf1-ru-layout] .tab.buffs .buffs-body .item-list
  > :is(.item-list-header, .item[data-item-id]) > .item-duration {
  flex: 0 0 var(--pf1-ru-duration);
}

.pf1.sheet.actor[data-pf1-ru-layout] .tab.buffs .buffs-body .item-list
  > :is(.item-list-header, .item[data-item-id]) > .item-level {
  flex: 0 0 var(--pf1-ru-level);
}
```

- При различии состава заголовка и строки сначала проверить штатный случай с теми же правами и настройками. Если он проявляется, отдельное предложение — зарезервировать одинаковый пустой трек на стороне, где ячейки нет, либо убрать пустой трек заголовка при отсутствии столбца у всех строк. Действующие кнопки и поля должны остаться доступны. Изменения ширин стоит включать сначала для секций с симметричным DOM.
- Если переноса и перераспределения места недостаточно, проверить локальную горизонтальную прокрутку списка как крайний вариант. Шапка и строки должны прокручиваться вместе. Минимальную ширину окна Foundry оставляем штатной. Вопрос о сокращениях обсуждается отдельно и только после сравнения с этими вариантами.
- Ограничиться прямыми дочерними ячейками видимых строк документов. Вложенное раскрытое описание и подсказки используют похожие классы, как и другие листы. Проверить, что переносы не закрывают кнопки и значки, не увеличивают лишний раз вертикальную прокрутку и не мешают перетаскиванию. Контейнерные единицы надо проверить в Electron Foundry 13 и поддерживаемых клиентских браузерах. При отсутствии поддержки использовать согласованные фиксированные минимумы с переносом.

### Ограничение русским PF1 и упаковка

Предлагается отдельный файл модуля `styles/actor-sheet-ru.css`. Одного селектора `.pf1` недостаточно для проверки языка. В отдельной части входного скрипта можно загрузить стиль один раз в клиенте при `game.system.id === "pf1"`, активном `foundry-pf1-ru` и фактическом `game.i18n.lang === "ru"`, когда локаль уже установлена. Для пути использовать штатную маршрутизацию Foundry с `routePrefix`. Маркер `data-pf1-ru-layout` ставить только на корневой элемент приложения штатного полного листа персонажа или NPC при рендере. Для проверки класса использовать зарегистрированные классы PF1 и фактический шаблон полного листа. Облегчённый, ограниченный и сторонние листы должны оставаться вне охвата. Если клиент меняет локаль без перезагрузки, удалить маркер с уже открытых листов и снять стиль, затем повторно применять правило при возвращении к русскому. Проверка языка относится к локали конкретного клиента в мире. При штатном переключении и отключении модуля проверить после перезагрузки отсутствие маркера и таблицы стилей.

Языковые JSON, порядок наложения словарей и правила актора этой схеме не нужны. Текущий упаковщик перечисляет разрешённые папки, поэтому при будущей реализации `styles/` нужно включить в общий список `distribution_files()` и проверить наличие именно нужного CSS в ZIP. Файл стилей, подключение и упаковка — предмет отдельного согласования. [Точка входа](../../scripts/module.mjs) · [Действующая проверка языка](../../scripts/localization.mjs) · [Состав ZIP](../../tools/check_release.py).

## Соседние вкладки

| Вкладка | Штатный участок и риск | Что проверить |
| --- | --- | --- |
| Инвентарь | `actor-inventory.hbs`, `.inventory-body .item-list`. Общая колонка названия скрывает переполнение и включает иконку и количество. `.item-slot` имеет 64 px и многоточие в `span`. Цена и вес — 72 и 56 px. Колонки ГМа и экипировки условны. | Длинные названия, широкие слоты, валюта и вес с единицами, ширина кнопок идентификации и экипировки. |
| Сводка | `actor-summary.hbs`, `.tab.summary .attributes .speed-details`, `.fly-details`, `.maneuverability-details`. Ширина делится между скоростями и соседними блоками. | Будущие русские подписи движения и манёвренности на узком листе с включённым полётом. Вариант «Раны и энергия» меняет доступное пространство сводки. |
| Характеристики и защиты | `actor-traits.hbs`, `.tab.attributes .traits`, `.traits label` занимает 150 px и соседствует с тегами и значком редактора. Блоки КБ и защиты внутри «Бой» отделены от списка атак. | Длинные названия иммунитетов при узком листе, открытие редактора, соседние признаки досягаемости, аур и типов. |
| Навыки | `actor-skills-front.hbs` и `actor-skills.hbs`, `.tab.skills .skill-ranks .transferred h5` запрещает перенос в заголовке, элементы обычных и фоновых навыков делят пространство. | Заголовки бюджетов, длинные имена навыков и кнопки «Об»/«Штр». [Прежние проверки](skills-abilities.md) |
| Верхняя навигация, Биография, Заметки и Настройки | У полного листа есть условная вкладка «Заклинания». В целевых правилах нет селекторов для навигации, редакторов или настроек. | Визуальный регресс при минимальной ширине. Эти вкладки остаются вне первого изменения CSS. |

[Инвентарь][inventory] · [Ограничения слота и веса][list-usage] · [Сводка и скорости][summary] · [Стили сводки][summary-css] · [Характеристики][traits] · [Ширина заголовков свойств][traits-css] · [Навыки][skills] · [Стили навыков][skills-css].

## Цели и флаги — наблюдения задания №43

Риски ниже следуют из размеров и правил PF1 11.11. Переносы и обрезку предстоит воспроизвести на штатном интерфейсе. Длинные подписи сохраняют согласованную форму. [Таблица №43](effect-editor.md#реализация-задания-43).

| Место | Штатное ограничение | Что проверить при адаптации |
| --- | --- | --- |
| Категоризованные селекторы целей и примечаний | Окно 480 px с изменяемым размером. В `.pf1-v2.categorized-item-picker` категории и цели имеют `flex: 4` и `flex: 6`. У списка целей отступ `1rem` и прокрутка, у пунктов размер текста 14 px и внутренние отступы. [Окно][task43-picker-size] · [Шаблон][task43-picker-view] · [Стили][task43-picker-css] | «Природная зона досягаемости», «Атака заклинанием в ближнем бою» и «Дистанционная атака заклинанием». Проверить перенос внутри пункта, значок недоступной цели и возможность выбрать каждую строку. |
| Редактор изменения и строка изменения на предмете | Окно редактора 460 px с изменяемым размером. Кнопка `.change-target` имеет высоту поля, `white-space: nowrap` и `overflow: hidden`. В списке предмета строка `.changes-list .change` использует `min-content 1fr 1.5rem`. В `.details` цель делит строку с типом и приоритетом без переноса. [Окно][task43-editor-size] · [Стили редактора][task43-editor-css] · [Стили строк][task43-item-css] | Проверить длинные цели вместе с типом, видимым приоритетом и меню строки. Если ограничение воспроизводится, рассмотреть перенос в кнопке с адаптивной высотой и распределение места в `.details`. |
| Строки ситуативных примечаний | В `.item-target` выделено 160 px, дочерняя `.context-note-target` занимает 156 px. Заголовок использует ту же колонку. [Шаблон][task43-item-view] · [Ширины][task43-note-css] | Для обеих атак заклинаниями сравнить перенос и ширину колонки. При перераспределении сохранять выравнивание заголовка, доступ к тексту примечания и кнопку удаления. |
| Селектор и список флагов | Селектор флагов наследует окно выбора свойств шириной 320 px без изменения размера. У `.trait-list` есть прокрутка. Выбранные подписи выводятся как `.changeflags-list .flag-name` на листе предмета. [Наследование][task43-flag-picker] · [Окно][task43-trait-size] · [Стили][task43-trait-css] · [Список][task43-item-view] | Проверить «Иммунитет к эффектам боевого духа», «Полная скорость при тяжёлой нагрузке», вторую подпись нагрузки и обе подписи брони. Длинный текст может переноситься, сохраняя место для флажка. |

Начать проверку с минимальной доступной, штатной и расширенной ширины при одинаковом масштабе русского клиента PF1. Для окон с фиксированной шириной проверить штатный размер и разные масштабы. Сравнить предметы на полном листе персонажа и NPC. Для возможного CSS использовать ограничение русским PF1, описанное выше, и целевые селекторы окон. Изменения ширин и сокращения проходят отдельное согласование. [Ручная проверка №43](../manual-testing.md#цели-изменений-флаги-и-ситуативные-примечания--задание-43).

## Сценарий визуальной проверки

1. В копии мира Foundry VTT 13 / PF1 11.11 с русским языком открыть **штатный полный лист персонажа и NPC** на 0.1.10. Записать тему, масштаб, ширину окна и ширину проверяемого списка. Снять исходное состояние при штатной ширине 800 px, минимальной 672 px и на расширенном листе. Повторить на английском с теми же данными, масштабом и правами для сравнения исходной вёрстки.
2. **Эффекты.** Открыть несколько категорий с эффектом большого уровня, длинной длительностью и именем «Русское название (English Name)». Сверить два заголовка и их вертикальные границы со строками. Проверить включение и снятие, клики по значкам, заряды и раскрытое описание. Записать, какая именно ячейка обрезает текст, если пограничное состояние воспроизводится.
3. **Бой.** Сравнить ближнюю, дистанционную и естественную атаку. Использовать узкую секцию с дополнительным типом, длинным именем, несколькими атаками и длинным числом дистанции. Проверить заголовок, числовое значение, расширенную подсказку, кнопки броска и редактирования и сохранность формул.
4. **Особенности.** Сравнить пассивную запись, «Стандартное действие», стоимость нескольких действий, секцию с уровнем и длинное имя. Проверить подпись, совпадение колонок, доступность «Использовать» и счётчика зарядов.
5. **Заклинания.** На обоих листах сравнить подготовленную и спонтанную книги, режим пунктов, секции с ячейками и без них, обычную и длинную активацию, короткую и сложную комбинации компонентов, длинную школьную подпись, подшколу и дескрипторы в подсказке. Длинные будущие подписи можно имитировать локальной подменой текста в DevTools с перезагрузкой после измерения. Сверить «Русское название (English Name)», счётчики, отметку сферы, иконку применения и заголовки. Повторить с правами владельца и наблюдателя.
6. При отдельном согласовании повторить шаги после применения CSS. Для пограничных строк измерить `clientWidth`, `scrollWidth` и границы через `getBoundingClientRect()`. Убедиться, что ни один текст не выходит на кнопки соседних ячеек, а изменения ширины окна, масштаба и темы не разрывают выравнивание. Пройти проверки соседних вкладок из таблицы.
7. Проверить изоляцию на английском PF1, русском клиенте другой системы и в PF1 с выключенным русификатором. После каждой перезагрузки сверить отсутствие маркера адаптации и штатные ширины. Отдельно повторить с используемыми модулями листа по одному. Состояние механики сверять с исходным прогоном на тех же документах.

[pc]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/character-sheet.hbs#L32-61
[npc]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/npc-sheet.hbs#L30-59
[pc-size]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/actor/character-sheet.mjs#L15-30
[npc-size]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/actor/npc-sheet.mjs#L15-30
[actor-css]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/actors.less#L1-3
[list-head]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/common/item-list.less#L19-55
[list-name]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/common/item-list.less#L136-165
[list-detail]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/common/item-list.less#L186-219
[list-level]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/common/item-list.less#L312-327
[list-range]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/common/item-list.less#L262-285
[list-usage]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/common/item-list.less#L221-244
[list-controls]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/common/item-list.less#L329-347
[buff-head]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-buffs.hbs#L38-78
[buff-data]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-buffs.hbs#L80-123
[combat-head]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-combat.hbs#L54-91
[combat-data]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-combat.hbs#L93-155
[combat-css]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/actors/parts/combat-tab.less#L39-43
[action-range]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/utils/handlebars/helpers.mjs#L40-55
[feat-head]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-features.hbs#L3-37
[feat-data]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-features.hbs#L39-87
[activation]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/components/action.mjs#L1194-1216
[spell-front]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-spellbook-front.hbs#L13-23
[spell-head]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-spellbook.hbs#L326-384
[spell-data]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-spellbook.hbs#L386-452
[spell-css]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/actors/parts/spells-tab.less#L151-224
[spell-labels]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/item/item-spell.mjs#L114-124
[school-tooltip]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/actor/actor-sheet.mjs#L2326-2353
[pc-spells]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/actors/character.less#L13-17
[inventory]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-inventory.hbs#L33-126
[summary]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-summary.hbs#L155-201
[summary-css]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/actors.less#L156-197
[traits]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-traits.hbs
[traits-css]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/actors.less#L377-431
[skills]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-skills-front.hbs
[skills-css]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/actors/parts/skills.less#L16-33
[task43-picker-size]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/categorized-item-picker.mjs#L20-38
[task43-picker-view]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/widgets/categorized-item-picker.hbs
[task43-picker-css]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/widgets/categorized-item-picker.less#L6-62
[task43-editor-size]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/change-editor.mjs#L12-34
[task43-editor-css]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/apps/change-editor.less#L43-53
[task43-item-css]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/items/parts/changes.less#L41-103
[task43-item-view]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/parts/item-changes.hbs
[task43-note-css]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/sheets/common/item-list.less#L95-101
[task43-flag-picker]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/flag-selector.mjs#L9-20
[task43-trait-size]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/trait-selector.mjs#L22-34
[task43-trait-css]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/less/apps/trait-selector.less#L13-19
