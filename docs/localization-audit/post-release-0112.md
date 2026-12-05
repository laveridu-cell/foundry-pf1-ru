# Проверка 0.1.12 и исправления — задание №53

Целевая конфигурация — Foundry VTT 13, PF1 11.11, русификатор 0.1.12 и закреплённый Phenomen. Основа — опубликованная v0.1.12. [Версии источников](sources.json).

## Что подтвердил пользователь

0.1.12 установлена и визуально проверена. Подтверждены скорости и все пять степеней манёвренности, девять мировоззрений и их сокращения, пять возрастных ступеней, девять размеров, зона досягаемости, колонка «Штраф» в навыках, семь числовых чувств, школы магии, условия преодоления СУ, длинные названия целей ситуативных примечаний, «Навык» и «Группа навыков», группы целей изменений «Заклинания», «Скорость», «Разное» и «Чувства», «Неограниченно» в согласованных контекстах и переводы длительности. Книга заклинаний выглядела корректно при обычной ширине. На минимальной ширине заголовки кругов и названия отдельных заклинаний разрывались вплоть до переноса по буквам.

Сохранение всех настроек и игровые последствия пользователь отдельно не проверял. Проверка исправленной книги в Foundry остаётся в очереди. [Ручная проверка](../manual-testing.md#результаты-проверки-0112--задание-53) · [Замеры книги](actor-sheet-layout.md#книга-заклинаний-после-проверки-0112--задание-53).

## Длительность и чувства

| Ключ | Английский | Phenomen | Согласованный вариант |
| --- | --- | --- | --- |
| `PF1.Time.Period.turn.Short` | turn | turn | Ход(ов) |
| `PF1.Time.Period.turn.Label` | Turn | Turn | Ход(ов) |
| `PF1.Time.Period.round.Short` | rnds | rnds | Раунд(ов) |
| `PF1.Time.Period.round.Label` | Rounds | Rounds | Раунд(ов) |
| `PF1.Time.Period.minute.Short` | mins | mins | Минут(а) |
| `PF1.Time.Period.minute.Label` | Minutes | Minutes | Минут(а) |
| `PF1.Time.Period.hour.Short` | hrs | hrs | Час(ов) |
| `PF1.Time.Period.hour.Label` | Hours | Hours | Час(ов) |
| `TOKEN.VisionLowLightMultiplier` | Low-light Multiplier | Low-light Multiplier | Множитель сумеречного зрения |
| `PF1.Sense.seeInvis` | See Invisibility | See Invisibility | Видение невидимого |
| `PF1.Sense.seeInDark` | See in darkness | See in darkness | Темновидение |
| `PF1.Info.NotFunctioning` | The system (currently) doesn't use this feature | The system (currently) doesn't use this feature | В настоящее время система не использует эту возможность |

Восемь подписей сверены. Обе формы раунда уже были согласованы в опубликованной версии. Полные ключи `timePeriods` используются для длительности действия, ловушки и восстановления призрака. Отдельные вызовы тех же ключей есть в форме отдыха, в подсказке раунда листа и в обогащённом тексте. Краткие ключи `timePeriodsShort` используются в листе и подписи длительности эффекта. Расчёт времени по-прежнему получает ID `turn`, `round`, `minute` или `hour`. Окончания в скобках отображаются буквально. «Бессрочно» сохраняется для длительности, «Неограниченно» для использования, «Неограниченная» для дистанции. Множественные подписи типа действия `PF1.Activation.*` независимы. [Справочники времени][time] · [Редактор действия][duration-action] · [Штатный отдых][rest] · [Обогащение времени][enrichment].

Семь числовых чувств сохраняют прежние подписи. `TOKEN.VisionLowLightMultiplier` определён в английском словаре PF1 и переиспользован в редакторе чувств и конфигурации токена. Светлая и тусклая области получают отдельные множители. `PF1.Sense.seeInvis` используется также именем режима обнаружения. Флаг `si` включает этот режим при обновлении производных режимов токена. `PF1.Sense.seeInDark` также встречается среди вариантов восприятия ловушек. Звёздочки буквально встроены в шаблон рядом с «Нюх» и «Темновидение», а `PF1.Info.NotFunctioning` формирует сноску. У нюха сохраняется числовое значение, на него может воздействовать изменение. Для нюха и флага `sid` штатная инициализация обнаружения токена PF1 11.11 не добавляет отдельные режимы. Темновидение `sid` и числовое ночное зрение `dv` имеют раздельные настройки. [Редактор чувств][senses] · [Настройка токена][token-config] · [Режимы обнаружения][senses-detection] · [Множители][low-light] · [Изменения чувств][apply-senses] · [Инициализация токена][token-senses] · [Настройки ловушек][traps].

### Единицы для следующего исследования

| Строка | Ключ и значения | Потребители и следующая проверка |
| --- | --- | --- |
| `ft` | `PF1.Distance.ftShort` — `ft` в EN и Phenomen. `PF1.Distance.ft` — полное `Feet`. | `measureUnitsShort.ft`, преобразование дистанции, скорости и чувства на листе, дистанции атак и заклинаний. Отдельно проверить потребителей ядра и модулей. |
| `lbs.` | `PF1.Lbs` в EN равно `lbs` без точки, в Phenomen «Фунты». Литерал `lbs.` есть внутри `PF1.Settings.CoinDivisorHint`. | Вес инвентаря, контейнеров и обогащение текста с весом используют справочник. Для точного источника пользовательской подписи с точкой требуется её место в DOM или полный контекст строки. |

Ключи интерфейса и технические ID единиц исследуются раздельно. Массовой замены `ft` или `lbs.` в проекте нет. [Словарь PF1][english] · [Справочники дистанции и веса][units] · [Вес в обогащённом тексте][weight].

## Два условия «Серебро»

**Из работающей Foundry.** В обоих полях `0-types0` и `0-types1` пользователь нашёл отдельные значения `alchemicalSilver` и `silver` с одинаковой подписью. Обе записи остались после отключения PF1 Automate Damage. Источник дополнительной записи в установленном мире пока неизвестен.

**Что показали исходники.** Штатный реестр материалов регистрирует `alchemicalSilver`. Его полное имя локализуется как «Алхимическое серебро», короткое имя берётся из `PF1.Materials.Types.silver` и отображается как «Серебро». Оба селектора используют единый список. В него входят подходящие типы урона, статические условия и материалы, у которых разрешено применение к оружию и установлен признак `dr` без `treatedAs`. Штатная регистрация материала, типа урона или статического условия с точным ID `silver` в PF1 11.11 не обнаружена. Публичный реестр поддерживает внешнюю регистрацию, поэтому отличить добавленный модулем тип урона, материал или влияние мира на список можно по фактической записи в установленной Foundry. Отключение Automate Damage не связывает появление записи с этим модулем. [Материал][silver] · [Два списка редактора][dr] · [Реестр типов урона][damage-registry] · [Внешняя регистрация и namespace][registry].

**Обход СУ.** `_evaluateAttack()` собирает точные ID материала, присадки, `treatedAs` и эффектов усиления. `getResistances()` переносит из записи сопротивления сохранённые ID. `_isReducedBy()` сопоставляет точные значения, в том числе в условиях И/ИЛИ. Мифрал наследует `alchemicalSilver`, а усиление от +3 добавляет `alchemicalSilver` и `coldIron`. В таблице — результат изолированного прогона оригинальных методов PF1 11.11 с исходным справочником усилений, выдержками реестра материалов и синтетическими атаками. Обход оценивался для одного условия СУ против физического урона. Игровая проверка четырёх вариантов в мире ещё предстоит. [Подготовка атаки][attack] · [Совпадение ID][match] · [Пороги усиления][enhancement].

| Оружие или тег атаки | Обходит `alchemicalSilver` | Обходит `silver` |
| --- | --- | --- |
| Обычное стальное | Нет | Нет |
| С алхимическим серебром | Да | Нет |
| Мифриловое | Да | Нет |
| С усилением +3 | Да | Нет |
| С внешней присадкой с точным ID `silver` | Нет | Да |

**Документы и миграции.** Штатная миграция старого написания материала отображает `alchemicalsilver` в `alchemicalSilver`. Отображения `silver` нет. Старая строка СУ переезжает в `custom`. Текстовое `5/silver` в описании или в пользовательской записи не равнозначно структурированному ID. В штатных YAML-библиотеках найдены текстовые упоминания серебра и отдельный реагент Silver, но не найдена структурированная запись условия СУ с ID `silver`. Внешняя библиотека и сохранённый актёр могут содержать такой ID в `system.traits.dr.value[].types`. При отсутствии реестровой записи разборщик использует ID как запасное название и сохраняет его для сопоставления. [Миграции материала][material-migration] · [Миграция текста СУ][dr-migration] · [Разбор сохранённой записи][parse] · [Реагент Silver][silver-item].

**Решение.** В интерфейсе оставлены обе записи. Штатные пути обхода используют `alchemicalSilver`, а `silver` остаётся отдельным сопоставимым ID. Чтобы установить владельца второй записи, проверить `pf1.registry.materials.get("silver")?.namespace`, `pf1.registry.damageTypes.get("silver")?.namespace` и `pf1.config.damageResistances.silver` в копии мира. Если ни одной записи нет, проверить происхождение HTML-опции в открытом редакторе. [Сценарий проверки](../manual-testing.md#повторная-проверка-исправлений-53).

## Следующая партия и очередь

Круги, дистанции, ячейки, время сотворения и состав компонентов исследованы отдельно. Переводы-кандидаты и общие ключи вынесены на согласование. [Книга заклинаний](spellbook.md).

| Очередь | Строки |
| --- | --- |
| Полный лист и общие справочники | Base Class, Humanoid, Shapechanger, Kitsune, Auras, Negative Levels, Common, Varisian, «Макс. Лвк». |
| Единицы | `ft`, `lbs.` и их контексты в PF1, ядре и модулях. |
| Little Helper | Quick Skills — согласовано «Избранные навыки». No Actions — «Нет действий» в отдельной партии модуля. |
| PF1 Automate Damage | Global Damage Settings — очередь интерфейса стороннего модуля. |

Статусы SYS-001–SYS-014 сохранены. [Реестр](https://github.com/laveridu-cell/foundry-pf1-ru/blob/main/docs/system-issues.md).

[time]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L1544
[duration-action]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/item-action/activation.hbs#L86
[rest]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/actor-rest.hbs#L19
[enrichment]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/chat/text-enrichers.mjs#L151
[senses]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/apps/senses-selector.hbs
[token-config]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/internal/token-config_vision.hbs#L7
[senses-detection]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/canvas/detection-modes.mjs
[low-light]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/canvas/low-light-vision.mjs
[apply-senses]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/utils/apply-changes.mjs#L627
[token-senses]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/token.mjs#L179
[traps]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L852
[english]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/lang/en.json
[units]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L1400
[weight]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/chat/text-enrichers.mjs#L1076
[silver]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/registry/materials.mjs#L241
[dr]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/damage-resistance-selector.mjs#L55
[damage-registry]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/registry/damage-types.mjs#L63
[registry]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/registry/base-registry.mjs#L53
[attack]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/apply-damage.mjs#L427
[match]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/apply-damage.mjs#L605
[enhancement]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L1028
[material-migration]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/migration.mjs#L51
[dr-migration]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/migration.mjs#L3135
[parse]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L3808
[silver-item]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/packs/items/silver.plpoakvampchcvld.yaml#L7

## Временное разграничение серебра в задании №54

По последующему решению пользователя штатный редактор СУ показывает «Алхимическое серебро» для `alchemicalSilver`, а «Серебро» для `silver`. Подписи опций выбираются по техническим значениям в обоих полях `types0` и `types1`. При отсутствии второй записи опция сама не добавляется. Вне редактора остаётся обычное отображение коротких названий. Реестры и разбор СУ остаются прежними.

На исходном шаблоне в Chromium проверены сохранённые пары ID в обоих порядках, составные условия «или» и «и» и неизменность выбранных значений и `FormData` после обновления подписей. Для английского языка и редактора устойчивости к энергии обработчик бездействует. Реальное сохранение в Foundry и поиск источника `silver` отдельно ожидают пользовательской проверки. [Сценарий](../manual-testing.md#книга-заклинаний-и-типы-действий--задание-54).
