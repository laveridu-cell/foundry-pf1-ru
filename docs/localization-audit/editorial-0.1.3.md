# Задание №16: редактура после пользовательской проверки 0.1.3

История №16 сохранена. Для текущей версии используйте [решение №75.2](classes-features.md) «КЗ народа» в строке Class.racial.

База — актуальная main `ab055c3d957a1cd1fda920b9b69c862ba17ce4ae`. Пользователь сообщил об успешном обновлении через Foundry до опубликованной **0.1.3** и визуально проверил четыре раздела. Его конкретные наблюдения приняты как результаты пользователя; они не заменяются утверждением о полном механическом прогоне.

Рабочая ветка также остаётся **0.1.3**. Эти редакторские изменения ещё не опубликованы и сами по себе не доставляются обновлением установленной 0.1.3. Старые тег/Release/assets не заменяются. Foundry 13 / PF1 11.11, зависимости, шаблоны, код интерфейса, загрузчик и механика сохранены. Новые партии и библиотеки не переводятся.

## Внесённые исправления

Все восемь исправлений прямо утверждены пользователем. Пять прежних подписей здоровья помечены заменёнными; в остальных 28 строках группы нет изменений. Три исправления существующего Phenomen добавлены в последний слой `lang/overrides/phenomen.json`.

| Ключ | English | Было | Стало | Слой / назначение |
| --- | --- | --- | --- | --- |
| `PF1.LearnedAt` | Learned At | Phenomen: Обучен | Классы и особенности | overrides; заголовок раздела и окон доступности заклинания |
| `PF1.SpellSlotCost` | Spell Slot Cost | Phenomen: Стоимость ячеек заклинаний | Количество расходуемых ячеек | overrides; число расходуемых/занимаемых ячеек |
| `PF1.HitPoints` | Hit Points | Phenomen: Очки здоровья | Пункты здоровья | overrides; полная форма общего термина ПЗ |
| `PF1.Application.Settings.Health.CanMaximize` | Can Maximize | Максимум на костях | Максимум | system; короткая подпись настройки |
| `PF1.Application.Settings.Health.Class.base` | Base | Прочие классы | КЗ класса | system; короткая подпись настройки |
| `PF1.Application.Settings.Health.Class.racial` | Racial | Видовые кости здоровья | КЗ вида | system; короткая подпись настройки |
| `PF1.Application.Settings.Health.Class.npc` | NPC | Классы персонажей ведущего | КЗ класса NPC | system; короткая подпись настройки |
| `PF1.Application.Settings.Health.MaximizedLimit` | Maximized HD Limit | Число костей здоровья с максимальным результатом | Число максимальных КЗ | system; короткая подпись настройки |

Не внесено глобальное `PF1.CasterLevel → Классы`. **«Классы» принято только для одного элемента Learned At**, реализация требует отдельного решения `UI-16-CL`. Сокращение NPC в «КЗ класса NPC» согласовано для этой подписи, ПВ не вводится. Типы актёров «Персонаж игрока/ведущего» и технические base/racial/npc не переименовываются.

## Проверка контекста ключей

Источники закреплены в [sources.json](sources.json): официальный **PF1 v11.11**, commit `418761d2e16a6037c0156bb4a241f7cea5a2986d`; Phenomen для Foundry 13 **13.351.54**, commit `7ca145a3bf952c52c93389856d0c8910dd1b9ef6`. Хеши словарей проверены аудитом. Новые формулировки — явные решения пользователя задания №16; источники терминологии не пересматриваются.

### Learned At

`PF1.LearnedAt` встречается **5 раз** в spell.hbs: заголовок раздела и четыре `data-title` окон для `system.learnedAt.class`, `.domain`, `.subDomain`, `.bloodline`. ItemSheetPF._onEntrySelector передаёт title в EntrySelector; конструктор локализует его, getter title включает в название отдельного окна вместе с именем предмета/актёра. Поэтому «Классы и особенности» подходит разделу и всем четырём окнам. Никакие колонки и поля не меняются.

`system.learnedAt.class` хранит соответствие ID класса **кругу заклинания для этого класса**. Это подтверждено `_adjustNewItem` (перенос в system.level с пределами 0–9) и `getMinimumCasterLevelBySpellData`, который отдельно выводит из этих значений минимальный уровень заклинателя. Это не поле текущего caster level. Числовая колонка остаётся прежней «Уровень»; её глобальный ключ не переводится заново как «Круг».

### CasterLevel — UI-16-CL, реализация ожидает согласования

Точная подпись первого элемента — `PF1.CasterLevel` в spell.hbs, рядом с `data-for="system.learnedAt.class"`. Тот же ключ встречается **13 раз в 11 файлах**: он обозначает настоящий уровень заклинателя в книгах магии, аурах, параметрах видений, фильтрах магических предметов, целях изменений и расчётных источниках. Его глобальное значение **«Уровень заклинателя» сохраняется**.

Существующий слой сливает JSON по ключу без информации о вызывающем элементе. Для одного PF1.CasterLevel нельзя вернуть две разные подписи, сохранив только эту архитектуру. Babele переводит записи библиотек, а не эту подпись интерфейса, и не решает различие контекстов. Не добавлялся неиспользуемый новый ключ.

Варианты для отдельного согласования:

1. Предложить разработчикам PF1 заменить **одно** обращение шаблона на существующий `PF1.ClassPlural` («Классы») или отдельный ключ этого элемента. Остальные обращения CasterLevel сохранят смысл. Это предпочтительный устойчивый вариант, но требует изменения/принятия исходной системы; в этой задаче другие репозитории не изменялись.
2. С разрешения добавить узкую обработку отображения после renderItemSheet: только карточка spell, элемент `a.entry-selector[data-for="system.learnedAt.class"]` и его соседняя подпись. Локализовать через PF1.ClassPlural, без подмены PF1.CasterLevel. Это новый код интерфейса/регистрация обработчика, требует отдельного согласования и проверки жизненного цикла Foundry 13. Сейчас не реализовано.

Копирование всего spell.hbs в модуль увеличит стоимость сопровождения и не входит в задачу. Глобальная замена CasterLevel недопустима. Вопрос не касается R-01–R-03 и не закрывает их.

### SpellSlotCost

`PF1.SpellSlotCost` встречается **один раз**: подпись `system.slotCost` на вкладке Подробности, в разделе Offsets карточки заклинания. Поле скрывается при `usesSpellpoints`; исходный input имеет `data-dtype="Number"`, placeholder=1. В public/template.json default=1; getter ItemSpellPF.slotCost возвращает **0 для atWill**, иначе заданное значение или **1 при его отсутствии**.

ActorPF учитывает этот getter при подсчёте занятых/доступных ячеек: в частности, `slotCost × число подготовленных экземпляров`, отдельно для сфер и обычных ячеек. Это число ячеек, не денежная стоимость, не круг и не сам caster level. Название «Количество расходуемых ячеек» изменяет только подпись: default, числа, поля подготовки, формулы и правила сотворения не тронуты. Из этой редакторской задачи не делается новое заключение о терминологии варианта Spell Points (R-03 остаётся открытым).

### HitPoints

`PF1.HitPoints` найден **9 раз в 8 файлах**: листы и сводка персонажа, компактный NPC, транспортное средство, видение, настройка характеристики ПЗ, поле класса (если не используются раны/энергия), обе ветки сводки повышения и цель изменения mhp. Во всех случаях это полное название Hit Points, поэтому точечное глобальное исправление «Пункты здоровья» соответствует назначению. Другие ключи, включая сокращения ПЗ и отдельные максимальные/текущие/временные значения, не заменяются автоматически.

### Полный перечень статических употреблений

Сканировались `pf1.mjs`, module, public/templates, public/tours и help, то есть те же технические области, что в повторяемом аудите. Перечень ниже полный для точных ключей; динамическая передача LearnedAt в EntrySelector дополнительно проверена по коду. Полные чужие словари не включены в репозиторий.

- **PF1.LearnedAt (5)**: [public/templates/items/spell.hbs:173](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/spell.hbs#L173), [public/templates/items/spell.hbs:177](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/spell.hbs#L177), [public/templates/items/spell.hbs:182](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/spell.hbs#L182), [public/templates/items/spell.hbs:187](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/spell.hbs#L187), [public/templates/items/spell.hbs:192](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/spell.hbs#L192).
- **PF1.CasterLevel (13)**: [module/applications/compendium-browser/filters/item.mjs:130](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/compendium-browser/filters/item.mjs#L130), [module/config.mjs:2760](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L2760), [module/config.mjs:2827](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L2827), [module/documents/actor/actor-pf.mjs:849](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L849), [module/documents/item/item-spell.mjs:167](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/item/item-spell.mjs#L167), [module/utils/internal.mjs:147](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/utils/internal.mjs#L147), [public/templates/actors/haunt-sheet.hbs:40](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/haunt-sheet.hbs#L40), [public/templates/actors/parts/actor-spellbook.hbs:11](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-spellbook.hbs#L11), [public/templates/actors/parts/actor-spellbook.hbs:53](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-spellbook.hbs#L53), [public/templates/internal/create-consumable.hbs:6](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/internal/create-consumable.hbs#L6), [public/templates/internal/table_magic-items.hbs:9](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/internal/table_magic-items.hbs#L9), [public/templates/items/parts/item-aura.hbs:6](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/parts/item-aura.hbs#L6), [public/templates/items/spell.hbs:178](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/spell.hbs#L178).
- **PF1.SpellSlotCost (1)**: [public/templates/items/spell.hbs:368](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/spell.hbs#L368).
- **PF1.HitPoints (9)**: [module/config.mjs:2742](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L2742), [public/templates/actors/haunt-sheet.hbs:93](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/haunt-sheet.hbs#L93), [public/templates/actors/npc-sheet-lite.hbs:28](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/npc-sheet-lite.hbs#L28), [public/templates/actors/parts/actor-settings-ability-scores.hbs:11](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-settings-ability-scores.hbs#L11), [public/templates/actors/parts/actor-summary.hbs:85](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-summary.hbs#L85), [public/templates/actors/vehicle-sheet.hbs:78](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/vehicle-sheet.hbs#L78), [public/templates/apps/level-up/summary.hbs:50](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/level-up/summary.hbs#L50), [public/templates/apps/level-up/summary.hbs:55](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/level-up/summary.hbs#L55), [public/templates/items/class.hbs:129](https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/class.hbs#L129).

Дополнительные потребители данных: ItemSheetPF._onEntrySelector / EntrySelector.title; ItemSpellPF._adjustNewItem / getMinimumCasterLevelBySpellData / slotCost; ActorPF._updateSpellBook и обработка доступных ячеек (actor-pf.mjs:1077–1086,1148–1150). Это ссылки на реализацию, а не новые изменения механики.

## Исследование повторов компонентов

В левой панели spell.hbs исходная система выводит два разных представления:

1. Список `ul.property-list.components`: отдельные теги признаков Material/Focus, если они присутствуют в отфильтрованном `context.components`.
2. Ниже — блоки подробностей: Focus с текстом `system.materials.focus`, Material с `system.materials.value` и при ненулевой стоимости gpValue. Их подписи используют **те же самые ключи** Type.focus.Label / Type.material.Label, что и теги.

Для Focus блок подробностей проверяет `system.components.focus`, для тега — `components.focus`; для Material оба места проверяют `components.material`. Условия не требуют непустого описания. Поэтому при обоих флажках и обычном контексте подписи встречаются по два раза даже с пустыми полями; при заполнении остаётся тот же повтор, но второе место сопровождается деталями и ценой. Это **не** две случайно одинаковые русские строки разных компонентов: «Реагент» и «Фокусирующий предмет» различаются, а каждый ключ повторно используется в двух ролях.

`getSpellComponents({compact})` отдельно формирует строку сокращений для заголовка/описания/чата; в обычном случае он возвращает по одной записи Р/Ф, а не дублирует обе. Комбинации с сакральным фокусом и типом книги имеют свои исходные условия: ItemSheetPF принудительно включает материальный/фокусирующий компонент для вариантов MDF/FDF, затем скрывает соответствующий **тег** у сакральной книги. При FDF подробности Focus по raw-полю могут остаться. Поэтому повтор не обязан выглядеть одинаково во всех книгах; эта разница тоже исходная, без исправления в рамках задачи.

Проверен **неизменённый фрагмент настоящего шаблона** компилятором Handlebars 4.7.8, с реальной подготовкой components из ItemSheetPF и словарями закреплённого PF1/Phenomen/нашего модуля:

| Условия | English: Material / Focus | Phenomen: Material / Focus | Наш модуль: Реагент / Фокусирующий предмет |
| --- | --- | --- | --- |
| Флажки выключены | 0 / 0 | 0 / 0 | 0 / 0 |
| Оба включены, описания пустые, цена 0 | 2 / 2 | 2 / 2 | 2 / 2 |
| Оба включены, описания и цена заполнены | 2 / 2 | 2 / 2 | 2 / 2 |
| MDF, сакральная книга | 0 / 0 | 0 / 0 | 0 / 0 |
| FDF, сакральная книга | 0 / 1 | 0 / 1 | 0 / 1 |

Следовательно, повтор воспроизводится и на английском, и у Phenomen без нашего модуля. Причина — исходная структура PF1, не русификатор. Это воспроизведение шаблона вне Foundry: оно не является новым живым ручным прогоном, не проверяет CSS/раскладку окон и не отменяет наблюдений пользователя.

Варианты решения для отдельного обсуждения: сохранить структуру и заполнять описания; либо развести подписи тегов и подробностей в исходном шаблоне/отдельной обработке отображения (для реагента уже есть material.Desc, для фокуса понадобится отдельная согласованная подпись). Можно визуально группировать сведения, сохранив оба назначения. Все технические варианты требуют отдельного согласования. **Не удалять и не скрывать** теги, пояснения, цену или поля ради устранения повтора; не менять глобальные названия компонентов и не пытаться различать два контекста одним JSON-значением. Сейчас ни один технический вариант не применён.

## Терминология и результаты пользователя

В словаре обновлены три утверждённые подписи Class.* и добавлены две утверждённые короткие CanMaximize/MaximizedLimit. У всех пяти старое значение сохранено в history со статусом superseded; у двух прежних предварительных формулировок указан их прошлый статус. Полная форма Hit Points → «Пункты здоровья» и сокращение ПЗ представлены **одним понятием**, а не двумя конкурирующими терминами. Hit Dice / HD → «Кости здоровья» / КЗ зафиксировано по явному решению пользователя. Новые LearnedAt/SpellSlotCost — подписи элементов, не замена игровых механик. «Классы» хранится как принятое контекстное решение с незавершённой реализацией UI-16-CL, без активного глобального перевода CasterLevel.

Подтверждены пользователем только: обновление до 0.1.3 и отображение новых строк; визуальный прогон 13 слотов карточки и 16 слотов браузера, наличие двух «Одежда», отображение выбранного слота и работа фильтра «Пояс»; полные имена компонентов/варианты СФ,Р/СФ,Ф/СФ/русские дополнительные поля и достаточная длина; визуальный просмотр здоровья с пятью замечаниями длины; блок здоровья обычного класса с Бросок/Вручную. [Точный реестр и непроверенные сценарии](../manual-testing.md#результаты-пользовательской-проверки-013-задание-16).

Не подтверждены независимая фильтрация двух «Одежда», полный прогон экипировки, все сокращения в описаниях/чате, сохранение компонентов, расчёты/переключатели/правила/сохранение здоровья, другие способы повышения, мифический случай и реально сохранённые ПЗ. Новые восемь исправлений также требуют перепроверки. Исторические таблицы опубликованной 0.1.3 не переписываются задним числом; над ними добавлены актуальные ссылки/статусы.

## Покрытие и проверки

Изменилось ровно **8** записей нашего слоя: 5 существующих подписей и 3 добавленных точечных исправления Phenomen. Число собственных ключей PF1 **129 → 132** (всего 133 с Babele). Полнота покрытия не выросла: **611** строк с русским текстом, **1637** требуют перевода, **149** проверки контекста, **12** обозначений, всего 2409. Три добавленных ключа уже содержали русский текст у Phenomen, поэтому это редактура, а не три новых непереведённых строки. Ни оригинал, ни Phenomen не менялись; исходные ключи не добавлялись/удалялись.

Флаг mixed_script у «КЗ класса NPC» — ожидаемая эвристика аудита: NPC явно разрешено пользователем. Как и разрешённое Pathfinder Society в Instructions, это не новый запрос согласования термина; правила аудита не ослаблялись.

Проверки: `npm run check`; `npm test` — **43 теста (25 Node + 18 Python)**; `npm run build`; `npm run check:release -- --tag v0.1.3`; повторная генерация/проверка/сравнение аудита; `git diff --check`. Регрессии проверяют короткие подписи, полное имя/сокращение ПЗ, историю замен, неизменность CasterLevel, остальных настроек и компонентов. Шаблоны/загрузчик/механика не менялись.

Дополнительная проверка `node tools/verify_spell_editorial_context.mjs /path/to/pf1-v11.11 /path/to/ru-ru /path/to/handlebars.cjs`: точные commit/хеши и чистые upstream-файлы; настоящий фрагмент шаблона, подготовка components и getSpellComponents; реальный getter slotCost с default=1/заданными числами/atWill=0. Компилятор предоставляется отдельно (при проверке использован официальный handlebars@4.7.8), не добавляется как зависимость проекта и не входит в ZIP. Обычные npm-проверки работают без него и без приватных источников.

ZIP сохраняет module.json 0.1.3 в корне, совпадение манифестов и runtime-файлов. Приватные материалы, PDF, поисковые базы, аудит и инструменты исключены. Автообновление опубликованной 0.1.3 не заменяется этим PR; подготовка новой версии/тега/релиза не выполняется. R-01–R-03 остаются открытыми.
