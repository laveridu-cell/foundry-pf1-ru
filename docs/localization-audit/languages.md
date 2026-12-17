# Справочник языков PF1 — задания №64.1–64.2

В PF1 11.11 определены **68** ключей `PF1.Language.*`. Это строки из английского словаря, сверенные с техническими ID в `pf1.config.languages`. В закреплённом Phenomen 13.351.54 у всех 68 ключей английские значения. [Реестр PF1][config] · [Английские строки][en] · [Закреплённая база аудита][baseline].

## Внедрение №64.2

Пользователь утвердил все 68 названий. В системный словарь добавлены **66** подписей из таблиц. «Всеобщий» (`common`) и «Варисийский» (`varisian`) уже были в русификаторе. Для `kelish` и `osiriani` приняты «Келишитский» и «Осириани». Пользователь указал русское издание «Путеводителя по Внутреннему морю» от Hobby World. Экземпляр и страницы нами не сверены. Подписи «Текританинский», «Талдорский», «Полиглот» и «Древний осирианский» утверждены в формах из исследования. [Глоссарий][glossary] · [Реестр источников](../licensing/SOURCES.md).

В колонке «Русская подпись» приведён полный внедрённый справочник. Две ранее переведённые строки отмечены отдельно. Колонка «Подтверждение» описывает качество источника, а не статус пользовательского решения.

## Основания и степень подтверждения

Подписи сопоставлены с утверждёнными решениями, Pathfinder Family и «Сборником материалов по ролевой игре „Pathfinder“». В таблицах ссылка «Книга» указывает на раздел «Языкознание», печатная стр. 116 / PDF 117. Английский параллельный раздел *Linguistics* — печатная стр. 101 / PDF 102, *Pathfinder Roleplaying Game Core Rulebook*, шестой тираж июля 2013 года. Для редких названий использованы языковые строки народов и существ, приключения и материалы сеттинга. Указатель Pathfinder Society используется для установления английского контекста и поиска издания. [Книга][core-ru] · [Карточка издания][core-ru-note] · [Английская книга][core-en] · [Указатель Pathfinder Society 1e][pfs].

Сначала учитывалась русская подпись именно языка. Например, у «Снежного человека» в строке языка стоит «сасквотч», а у древня «язык древней» отличается от особой способности «древесный язык». Подписи из других редакций и русский топоним могут служить основанием кандидата. В соответствующих строках указан предел такого подтверждения. Варианты в колонке «Разночтения и контекст» различают форму языка, близкие понятия и редакторские предложения.


## Подтверждённые русскими источниками (44)

| Точный ключ | Технический ID | English | Phenomen 13.351.54 | Русская подпись | Источник | Подтверждение | Разночтения и контекст |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PF1.Language.aklo` | `aklo` | Aklo | Aklo | **Акло** | [Книга][core-ru], [Family: Аразни][arazni] | Прямое | — |
| `PF1.Language.aquan` | `aquan` | Aquan | Aquan | **Акван** | [Книга][core-ru], [Family: мерфолки][merfolk] | Прямое | — |
| `PF1.Language.auran` | `auran` | Auran | Auran | **Ауран** | [Книга][core-ru], [Family: стриксы][strix] | Прямое | — |
| `PF1.Language.boggard` | `boggard` | Boggard | Boggard | **Боггардский** | [Family: боггард][boggard], [гриппли][grippli] | Прямое | — |
| `PF1.Language.catfolk` | `catfolk` | Catfolk | Catfolk | **Котолюдский** | Решение пользователя №68, производное от «Котолюд» | Утверждено | В [Pathfinder Family][catfolk] встречается прежде использованная форма «на кошколюдском». [Уточнение №68](post-release-0115.md#терминология). |
| `PF1.Language.celestial` | `celestial` | Celestial | Celestial | **Небесный** | [Книга][core-ru], [Family: Аразни][arazni] | Прямое | — |
| `PF1.Language.common` | `common` | Common | Common | **Всеобщий** | [Глоссарий][glossary], [Книга][core-ru] | Ранее утверждено | «Общий» встречается у [гриппли][grippli]. Утверждённая подпись — «Всеобщий». |
| `PF1.Language.dark` | `dark` | Dark Folk | Dark Folk | **Язык тёмного народа** | [Family: тёмный сталкер][darkstalker] | Прямое | Орфография с «ё». Отдельный сеттинговый язык, в отличие от `undercommon`. |
| `PF1.Language.draconic` | `draconic` | Draconic | Draconic | **Драконий** | [Книга][core-ru], [Family: Аразни][arazni] | Прямое | — |
| `PF1.Language.drowsign` | `drowsign` | Drow Sign Language | Drow Sign Language | **Язык жестов дроу** | [Family: высокородные дроу][drow] | Прямое | Жестовый язык, самостоятельная запись относительно `undercommon`. |
| `PF1.Language.druidic` | `druidic` | Druidic | Druidic | **Друидический** | [Книга][core-ru], [Family: друид][druid] | Прямое | — |
| `PF1.Language.dwarven` | `dwarven` | Dwarven | Dwarven | **Дварфийский** | [Книга][core-ru], [Family: Аразни][arazni] | Прямое | — |
| `PF1.Language.dziriak` | `dziriak` | D'ziriak | D'ziriak | **Д'зириак** | [Family: д'зириак][dziriak], [кайалин][fetchling] | Прямое | Апостроф подтверждён в статблоке у языка. |
| `PF1.Language.elven` | `elven` | Elven | Elven | **Эльфийский** | [Книга][core-ru], [Family: Аразни][arazni] | Прямое | — |
| `PF1.Language.giant` | `giant` | Giant | Giant | **Великаний** | [Книга][core-ru], [Family: Аразни][arazni] | Прямое | Отдельный ID `giant`; носители включают и других великанов помимо циклопов. |
| `PF1.Language.gnome` | `gnome` | Gnome | Gnome | **Гномий** | [Книга][core-ru], [Family: Аразни][arazni] | Прямое | — |
| `PF1.Language.goblin` | `goblin` | Goblin | Goblin | **Гоблинский** | [Книга][core-ru], [Family: Аразни][arazni] | Прямое | — |
| `PF1.Language.grippli` | `grippli` | Grippli | Grippli | **Гриппли** | [Family: гриппли][grippli], [статблок][grippli-beast] | Прямое | — |
| `PF1.Language.halfling` | `halfling` | Halfling | Halfling | **Полуросличий** | [Книга][core-ru], [Family: Аразни][arazni] | Прямое | — |
| `PF1.Language.hallit` | `hallit` | Hallit | Hallit | **Халлит** | [Family: Рамоска Аркминос][ramoska], [Белый всадник][whiterider] | Прямое | Региональный язык, в частности в Нумерии. [Paizo][iron]. |
| `PF1.Language.ignan` | `ignan` | Ignan | Ignan | **Игнан** | [Книга][core-ru], [Family: Аразни][arazni] | Прямое | — |
| `PF1.Language.jistka` | `jistka` | Jistka | Jistka | **Джистканский** | [Family: «Древний историк»][historian] | Прямое | Древний язык Джистки. |
| `PF1.Language.kasatha` | `kasatha` | Kasatha | Kasatha | **Касатх** | [Family: касатхи][kasatha] | Прямое | «Касатх» приводится как язык. «Касатхи» — название народа во множественном числе. |
| `PF1.Language.lashunta` | `lashunta` | Lashunta | Lashunta | **Лашунта** | [Family: лашунта][lashunta], [Inner Sea Bestiary][lashunta-en] | Прямое | В строке языков указан отдельно от ограниченной телепатии. |
| `PF1.Language.munavri` | `munavri` | Munavri | Munavri | **Мунаври** | [Family: мунаври][munavri], [Archives of Nethys][munavri-en] | Прямое | Подтверждён в правиле о начальном языке народа. |
| `PF1.Language.necril` | `necril` | Necril | Necril | **Некрил** | [Family: Кайзарлу Зеррен][kaisarlu], [Рамоска Аркминос][ramoska] | Прямое | — |
| `PF1.Language.orc` | `orc` | Orc | Orc | **Орочий** | [Книга][core-ru], [Family: Аразни][arazni] | Прямое | — |
| `PF1.Language.orvian` | `orvian` | Orvian | Orvian | **Орвийский** | [Family: Вестник конца][ends], [грибная королева][fungus] | Прямое | Язык Орва, глубинной области Тёмных земель. |
| `PF1.Language.protean` | `protean` | Protean | Protean | **Протеанский** | [Family: не-тальггу][neh] | Прямое | Подтверждён в строке языков. |
| `PF1.Language.samsaran` | `samsaran` | Samsaran | Samsaran | **Самсаранский** | [Family: самсараны][samsaran], [статблок][samsaran-beast] | Прямое | — |
| `PF1.Language.sasquatch` | `sasquatch` | Sasquatch | Sasquatch | **Сасквотч** | [Family: снежный человек][sasquatch], [Bestiary 3][sasquatch-en] | Прямое | Имя существа «Снежный человек». В строке языков стоит «сасквотч». |
| `PF1.Language.shoanti` | `shoanti` | Shoanti | Shoanti | **Шоанти** | [Family: Кайзарлу Зеррен][kaisarlu], [Paizo: No Hablo Shoanti][shoanti-en] | Прямое | — |
| `PF1.Language.skald` | `skald` | Skald | Skald | **Скальд** | [Family: Белый всадник][whiterider], [Irrisen: Land of Eternal Winter][whiterider-en] | Прямое | Строка языков подтверждает значение отдельно от названия класса. |
| `PF1.Language.sphinx` | `sphinx` | Sphinx | Sphinx | **Язык сфинксов** | [Family: Сивит][sivit], [криосфинкс][crio] | Прямое | В короткой строке криосфинкса используется «сфинксов». |
| `PF1.Language.strix` | `strix` | Strix | Strix | **Язык стриксов** | [Family: стриксы][strix] | Прямое | Родительная форма «языка стриксов» в правиле народа. |
| `PF1.Language.taldane` | `taldane` | Taldane | Taldane | **Талдорский** | [Русский справочник PF2][pf2ru], [указатель Pathfinder Society 1e][pfs] | Подтверждено в PF2 | Русская форма подтверждена в другой редакции, русская строка PF1 не найдена. Талдорский связан со Всеобщим региона Внутреннего моря; в Foundry это разные ID. |
| `PF1.Language.terran` | `terran` | Terran | Terran | **Терран** | [Книга][core-ru], [Family: Аразни][arazni] | Прямое | — |
| `PF1.Language.thassilonian` | `thassilonian` | Thassilonian | Thassilonian | **Тассилонский** | [Family: «Древний историк»][historian], [Кайзарлу Зеррен][kaisarlu] | Прямое | — |
| `PF1.Language.treant` | `treant` | Treant | Treant | **Язык древней** | [Family: древень][treant] | Прямое | Подтверждён в строке «Языки». «Древесный язык» в той же карточке — особая способность Treespeech. |
| `PF1.Language.undercommon` | `undercommon` | Undercommon | Undercommon | **Подземный** | [Книга][core-ru], [Family: высокородные дроу][drow] | Прямое | — |
| `PF1.Language.vanaran` | `vanaran` | Vanaran | Vanaran | **Ванарский** | [Family: ванара][vanara] | Прямое | В источнике форма «ванарским». |
| `PF1.Language.varisian` | `varisian` | Varisian | Varisian | **Варисийский** | [Глоссарий][glossary], [Family: Кайзарлу Зеррен][kaisarlu] | Ранее утверждено | — |
| `PF1.Language.vegepygmy` | `vegepygmy` | Vegepygmy | Vegepygmy | **Растепигмейский** | [Family: растепигмей][vegepygmy], [Archives of Nethys][vegepygmy-en] | Прямое | Подтверждён в строке «Языки». У носителей ритмическая, невербальная коммуникация. |
| `PF1.Language.vishkanya` | `vishkanya` | Vishkanya | Vishkanya | **Вишканья** | [Family: вишканья][vishkanya] | Прямое | — |

## Имеющие несколько вариантов перевода (15)

| Точный ключ | Технический ID | English | Phenomen 13.351.54 | Русская подпись | Источник | Подтверждение | Разночтения и контекст |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PF1.Language.aboleth` | `aboleth` | Aboleth | Aboleth | **Аболетский** | [Family: Аболет][aboleth], [мерфолки][merfolk] | Варианты засвидетельствованы | «Аболет» в списке языков [мунаври][munavri]. |
| `PF1.Language.abyssal` | `abyssal` | Abyssal | Abyssal | **Демонический** | [Книга][core-ru], [Family: высокородные дроу][drow] | Варианты засвидетельствованы | «Абиссал» у [ваянгов][wayang]. |
| `PF1.Language.ancientosiriani` | `ancientosiriani` | Ancient Osiriani | Ancient Osiriani | **Древний осирианский** | [Family: Аразни][arazni], [«Древний историк»][historian], [Рамоска Аркминос][ramoska] | Варианты засвидетельствованы | «Древнеосирийский» у [Вестника конца][ends], «древнеосирионский» у [Мандрейвуса][mandraivus], «древний осириани» у [Пентоша][pentosh]. |
| `PF1.Language.azlanti` | `azlanti` | Azlanti | Azlanti | **Ацланти** | [Family: «Древний историк»][historian], [Вестник конца][ends] | Варианты засвидетельствованы | «Азланти» у [Аразни][arazni]. |
| `PF1.Language.cyclops` | `cyclops` | Cyclops | Cyclops | **Циклопский** | [Family: Вестник конца][ends] | Варианты засвидетельствованы | «Язык циклопов» у [«Древнего историка»][historian]. Отличается от языка великанов `giant`. |
| `PF1.Language.gnoll` | `gnoll` | Gnoll | Gnoll | **Гнолльский** | [Книга][core-ru], [Family: крысолюды][ratfolk] | Варианты засвидетельствованы | Графический вариант «гноллский» у [кошколюдов][catfolk]. |
| `PF1.Language.infernal` | `infernal` | Infernal | Infernal | **Дьявольский** | [Книга][core-ru], [Family: Аразни][arazni] | Варианты засвидетельствованы | «Адский» у [нагаджи][nagaji], «инфернал» у [ваянгов][wayang], «инфернальный» у [ангела-хорала][choral]. |
| `PF1.Language.kelish` | `kelish` | Kelish | Kelish | **Келишитский** | Русский «Путеводитель по Внутреннему морю», Hobby World | Издание указано пользователем | «Келиш» у [Аразни][arazni] и «Келешитский» в [русском справочнике PF2][pf2ru]. |
| `PF1.Language.osiriani` | `osiriani` | Osiriani | Osiriani | **Осириани** | Русский «Путеводитель по Внутреннему морю», Hobby World. Та же форма у [Лири Акенджи][lyrie] и [Пентоша][pentosh] | Издание указано пользователем. Форма засвидетельствована в Family | «Осирианский» у [Аразни][arazni]. Для древнего языка используется другой ID. |
| `PF1.Language.shadowtongue` | `shadowtongue` | Shadow Tongue | Shadow Tongue | **Язык теней** | [Family: Лаори Ваус][laori] | Варианты засвидетельствованы | «Теневой язык» у [Кордаитры Дестейд][kordaitra]. |
| `PF1.Language.sylvan` | `sylvan` | Sylvan | Sylvan | **Сильван** | [Книга][core-ru], [Family: Аразни][arazni] | Варианты засвидетельствованы | «Лесной» у [Белого всадника][whiterider], сверено с [английской карточкой][whiterider-en]. В описании [тендрикулоса][tend] также есть форма «сильванский». |
| `PF1.Language.tekritanin` | `tekritanin` | Tekritanin | Tekritanin | **Текританинский** | [Family: арбитр текританинов][tekritanin] | Варианты засвидетельствованы | «Текританский» у [«Древнего историка»][historian]. Утверждена форма из описания арбитра. |
| `PF1.Language.tengu` | `tengu` | Tengu | Tengu | **Тенгу** | [Family: кицунэ][kitsune] | Варианты засвидетельствованы | «Тэнгу» в [статблоке народа][tengu]. |
| `PF1.Language.tien` | `tien` | Tien | Tien | **Тяньский** | [Family: Евнух Хок Фонг][hok] | Варианты засвидетельствованы | «Тянь» у [Руана Мируковы][ruan]. |
| `PF1.Language.vudrani` | `vudrani` | Vudrani | Vudrani | **Вудрани** | [Family: Сивит][sivit], [Ишани Дхатри][ishani] | Варианты засвидетельствованы | «Вудранский» у [Ганьявеши][ganya]. |

## Утверждённые редакторские формы (9)

| Точный ключ | Технический ID | English | Phenomen 13.351.54 | Русская подпись | Источник | Подтверждение | Разночтения и контекст |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PF1.Language.androffan` | `androffan` | Androffan | Androffan | **Андроффан** | [Paizo: Iron Gods Player’s Guide][iron] | Редакторское решение | Транслитерация. Язык исходного экипажа корабля, его знают и некоторые роботы Нумерии. |
| `PF1.Language.ib` | `ib` | Ib | Ib | **Иб** | [PF1: Being of Ib][ib] | Редакторское решение | Транслитерация названия жестово-мимического языка. Прямой русский термин не подтверждён. |
| `PF1.Language.kuru` | `kuru` | Kuru | Kuru | **Куру** | [PF1: Kuru][kuru] | Редакторское решение | Транслитерация собственного языка народа. Прямой русский термин не подтверждён. |
| `PF1.Language.polyglot` | `polyglot` | Polyglot | Polyglot | **Полиглот** | [PF1: Kuru][kuru], [указатель Pathfinder Society 1e][pfs] | Редакторское решение | Редакторский вариант для языков Мванги. Одноимённое заклинание *Tongues* у [Family][tongues] подтверждает лишь омоним. В исследовании также рассматривалось «Языки Мванги». Утверждено «Полиглот». |
| `PF1.Language.reptoid` | `reptoid` | Reptoid | Reptoid | **Рептоидский** | [Bestiary 5: Reptoid][reptoid] | Редакторское решение | Редакторская форма из названия народа. Русское название именно языка не подтверждено. |
| `PF1.Language.rougarou` | `rougarou` | Rougarou | Rougarou | **Ругару** | [Archives of Nethys: Rougarou][rougarou] | Редакторское решение | Транслитерация. В оригинале отдельный язык народа; русский термин не подтверждён. |
| `PF1.Language.syrinx` | `syrinx` | Syrinx | Syrinx | **Сиринкс** | [Archives of Nethys: Syrinx][syrinx], [PF1: Syrinx][syrinx-pack] | Редакторское решение | Транслитерация одноимённого языка народа Аркадии. Русский термин не подтверждён. |
| `PF1.Language.triaxian` | `triaxian` | Triaxian | Triaxian | **Триаксианский** | [Archives of Nethys: Triaxian][triaxian] | Редакторское решение | Редакторская форма от английского названия жителей Триаксуса. Русское название языка PF1 не подтверждено. |
| `PF1.Language.yaddithian` | `yaddithian` | Yaddithian | Yaddithian | **Йаддитианский** | [Archives of Nethys: Yaddithian][yaddithian], [«Врата серебряного ключа»][yaddith-root] | Редакторское решение | Авторская форма от топонима «Йаддит». Русский литературный источник подтверждает написание топонима, прямое свидетельство о названии языка в русском PF1 отсутствует. |

## Контексты использования PF1 11.11

| Контекст | Как используются язык и его ID |
| --- | --- |
| Полные листы персонажа и NPC | Общая вкладка «Характеристики» выводит плашки из `system.traits.languages.selected`. Подготовка плашек разрешает ID через `pf1.config.languages` и оставляет пользовательские строки. Подсказка показывает источники языка, например активный класс или народ. [Персонаж][char] · [NPC][npc] · [Шаблон][trait-display] · [Подготовка подписей][actorlabels] · [Подсказка][trait-tip]. |
| Редактор языков | Лист передаёт `data-options="languages"` штатному `ActorTraitSelector`. На стороне актёра редактируется `system.traits.languages`, на стороне предмета — `system.languages`. Поиск работает по отображаемому названию и техническому ID. Выбор сохраняет ID; пользовательская запись хранится своим текстом. [Вызов с листа][actorselector] · [Вызов с предмета][itemselector] · [Выбор и поиск][selector] · [Правила поиска][search]. |
| Редакторы народа и класса | Навыки владения используют общий блок и общие подписи. Лист народа также выводит языки в собственной сводке. Активные документы с `system.languages` могут предоставлять актёру стандартные ID и пользовательские значения. [Общий блок][item-form] · [Народ][race-form] · [Класс][class-form] · [Подготовка свойств предмета][itemtraits] · [Добавление языков актёру][grants]. |
| Особенности и требования | «Особенности» также могут предоставлять языки через общий блок владений. Отдельный штатный селектор языковых требований для черт в проверенном коде не найден. Условия в тексте описания принадлежат конкретному документу. Например, способность *Charming Smile* описывает языковое условие в своём тексте, а черта *Signature Skill (Linguistics)* описывает требование в HTML. Названия из реестра сами по себе не переводят эти условия. [Редактор особенности][feat-form] · [Способность][charming] · [Черта][prereq]. |
| Справочники и фильтры | Отдельный фильтр по `PF1.Language.*` в проверенных штатных справочниках народов, классов и особенностей отсутствует. Поиск по списку языков выполняется внутри селектора. Карточка народа, открытая из справочника, использует тот же лист и его подписи. [Народы][race-filters] · [Классы][class-filters] · [Особенности][feat-filters]. |
| Другие формы | Общий блок владений присутствует также у эффектов, экипировки и имплантатов. Редактор берёт подписи из того же реестра везде, где есть поле `system.languages`. [Общий блок][item-form] · [Подготовка подписей][itemlabels]. |

При инициализации PF1 локализует и сортирует реестр. Справочник сохраняет отдельные ID `common` и `taldane`, `ancientosiriani` и `osiriani`, `cyclops` и `giant`, а также `dark`, `undercommon` и `drowsign`. Пользовательские строки, требования в описаниях и условия игровой механики остаются за пределами перевода справочника. [Инициализация PF1][startup] · [Реестр][config].

## Дополнительные языки в работающем мире

- **Polyglot 2.8.3** совместим с Foundry VTT 13. Провайдер PF1 считывает стандартные и пользовательские языки актёра. Настройка Custom Languages может добавлять записи прямо в `CONFIG.PF1.languages`. В PF1 11.11 `CONFIG.PF1` и `pf1.config` указывают на один объект, поэтому записи могут появиться и в штатном селекторе. Таблица шрифтов провайдера также упоминает, например, `algollthu`, `caligni`, `daemonic`, `mwangi` и `requian`. Это само по себе не подтверждает регистрацию этих ID в конкретном мире. Состав таблицы выше взят из исходников PF1. [Выпуск][poly-release] · [Провайдер][poly-provider] · [Настройки][poly-custom] · [Запись в CONFIG][poly-config] · [Объект PF1][config-alias].
- **Little Helper** группирует уже имеющиеся пункты и добавляет к ним плашки или значки. В списках групп упоминаются отсутствующие в штатных 68, например `caligni`, `migo`, `mwangi` и `yithian`. Исследованный обработчик не регистрирует языки. Его подписи групп относятся к `LittleHelper.Languages.*`. [Обработчик селектора][lh].
- **Пользовательские языки актёра или предмета** принимает сам PF1. В реестровую таблицу они не входят. Для перечисленных модульных сценариев проверены исходники. Фактический набор модулей и языков конкретного мира проверяется отдельно. [Подготовка свойств][itemtraits] · [Селектор][selector].

## Проверки №64.2

На стенде Chromium 156 использованы штатные шаблоны и стили PF1 11.11 и обработчик расширенного селектора Little Helper. На полных листах персонажа и NPC при ширинах 672, 800 и 1000 px плашки 14 контрольных языков заняли 3, 2 и 2 строки соответственно. Плашки поместились в блок, кнопка редактора оставалась доступной. Проверены формы народа, класса, особенности, эффекта, экипировки и имплантата на ширинах 580, 800 и 1000 px. Отдельно проверена подготовка языков из шести активных источников на актёре и отображение подписей в сведениях об источниках.

Штатный селектор шириной 320 px показал все 68 строк в русском алфавитном порядке. В Liberation Sans и DejaVu Sans шесть длинных подписей — «Древний осирианский», «Язык тёмного народа», «Язык жестов дроу», «Текританинский», «Растепигмейский» и «Йаддитианский» — поместились в одну строку с Little Helper и без него. Проверены поиск по русской подписи и ID, доступность флажков, запись исходных ID и сохранность пользовательского языка в модельной форме. Замеры не потребовали правок CSS. В работающем мире Foundry проверка выполняется по отдельному сценарию. [Ручная проверка](../manual-testing.md#справочник-языков--задание-642).

В повторном аудите 1230 из 2409 исходных ключей PF1 содержат русский текст. Ещё 1122 ожидают перевода, 47 требуют контекста и 10 являются техническими обозначениями. Из очереди контекстной проверки переведены все 66 новых подписей. В модуле 824 собственных ключа. [Инвентаризация](inventory.json).

Стандартные проверки проекта прошли, включая 105 тестов, сборку и проверку версии `v0.1.14`. В ZIP 36 файлов, внешний и архивный манифесты совпадают.

[glossary]: ../../terminology/glossary.json
[baseline]: sources.json
[config]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L2872
[en]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/lang/en.json#L1294
[startup]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/pf1.mjs#L427
[config-alias]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/pf1.mjs#L98
[core-ru]: https://drive.google.com/file/d/12bDq5ppWERwsM2xOppvLzT7VosCJET3T/view
[core-en]: https://drive.google.com/file/d/1Fvp1p2SgLgPX4ITgpi8M29Mh8sz2aNsf/view
[core-ru-note]: ../licensing/SOURCES.md#русская-книга-правил-пользователя
[historian]: https://pathfinder.family/traits?scroll=ancientHistorian
[druid]: https://pathfinder.family/class/druid
[tongues]: https://pathfinder.family/spell/tongues
[tekritanin]: https://pathfinder.family/class/archetype/investigator/tekritaninArbiter
[pf2ru]: https://pf2.ru/setting?tab=planes
[iron]: https://downloads.paizo.com/IronGods_PlayersGuide.pdf#page=11
[pfs]: https://pittsburghpfs.com/resources/pathfinder-society-languages/
[shoanti-en]: https://paizo.com/blog/no-hablo-shoanti
[sasquatch-en]: https://legacy.aonprd.com/bestiary3/sasquatch.html
[reptoid]: https://legacy.aonprd.com/bestiary5/reptoid.html
[yaddith-root]: https://lib.ru/INOFANT/LAWKRAFT/vrata_serebryanogo_klyucha.txt
[char]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/character-sheet.hbs
[npc]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/npc-sheet.hbs
[trait-display]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-traits.hbs#L124
[actorlabels]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/actor/actor-sheet.mjs#L629
[actorselector]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/actor/actor-sheet.mjs#L4162
[selector]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/trait-selector.mjs#L78
[search]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/trait-selector.mjs#L327
[itemselector]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/item/item-sheet.mjs#L2079
[itemlabels]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/item/item-sheet.mjs#L738
[itemtraits]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/item/item-pf.mjs#L918
[item-form]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/parts/item-proficiencies.hbs#L27
[class-form]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/class.hbs#L287
[race-form]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/race.hbs#L49
[feat-form]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/feat.hbs#L179
[grants]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/abstract/base-character.mjs#L1263
[trait-tip]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/actor/actor-sheet.mjs#L1832
[prereq]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/packs/feats/signature-skill-linguistics.4Z5VmbdMnFWyBLwf.yaml#L9
[charming]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/packs/class-abilities/charming-smile.1qz9sHHlXkyJDCxo.yaml#L26
[race-filters]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/compendium-browser/race-browser.mjs
[class-filters]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/compendium-browser/class-browser.mjs
[feat-filters]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/compendium-browser/feat-browser.mjs
[lh]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/actor/language-selection.mjs
[poly-release]: https://github.com/mclemente/fvtt-module-polyglot/releases/tag/2.8.3
[poly-provider]: https://github.com/mclemente/fvtt-module-polyglot/blob/2.8.3/src/module/providers/pf1.js
[poly-custom]: https://github.com/mclemente/fvtt-module-polyglot/blob/2.8.3/src/module/providers/templates/Base.js#L410
[poly-config]: https://github.com/mclemente/fvtt-module-polyglot/blob/2.8.3/src/module/providers/templates/Base.js#L588
[arazni]: https://pathfinder.family/bestiary/beast/arazni
[aboleth]: https://pathfinder.family/bestiary/beast/aboleth
[ends]: https://pathfinder.family/bestiary/beast/endsVoice
[ramoska]: https://pathfinder.family/bestiary/beast/ramoskaArkminos
[mandraivus]: https://pathfinder.family/bestiary/beast/mandraivusTheLost
[pentosh]: https://pathfinder.family/bestiary/beast/pentosh
[boggard]: https://pathfinder.family/bestiary/beast/boggard
[darkstalker]: https://pathfinder.family/bestiary/beast/darkStalker
[dziriak]: https://pathfinder.family/bestiary/beast/dziriak
[grippli-beast]: https://pathfinder.family/bestiary/beast/grippli
[whiterider]: https://pathfinder.family/bestiary/beast/whiteRider
[choral]: https://pathfinder.family/bestiary/beast/choral
[lashunta]: https://pathfinder.family/bestiary/beast/lashunta
[kaisarlu]: https://pathfinder.family/bestiary/beast/kaisarluZerren
[fungus]: https://pathfinder.family/bestiary/beast/fungusQueen
[lyrie]: https://pathfinder.family/bestiary/beast/lyrieAkenja
[neh]: https://pathfinder.family/bestiary/beast/nehThalggu
[samsaran-beast]: https://pathfinder.family/bestiary/beast/samsaran
[sasquatch]: https://pathfinder.family/bestiary/beast/sasquatch
[laori]: https://pathfinder.family/bestiary/beast/laoriVaus
[kordaitra]: https://pathfinder.family/bestiary/beast/kordaitraDestaid
[sivit]: https://pathfinder.family/bestiary/beast/sivitLadyOfTheLabyrinth
[crio]: https://pathfinder.family/bestiary/beast/criosphinx
[tend]: https://pathfinder.family/bestiary/beast/tendriculos
[tengu]: https://pathfinder.family/bestiary/beast/tengu
[hok]: https://pathfinder.family/bestiary/beast/hokFongTheEunuch
[ruan]: https://pathfinder.family/bestiary/beast/ruanMirukova
[treant]: https://pathfinder.family/bestiary/beast/treant
[vegepygmy]: https://pathfinder.family/bestiary/beast/vegepygmy
[ishani]: https://pathfinder.family/bestiary/beast/ishaniDhatri
[ganya]: https://pathfinder.family/bestiary/beast/ganyavesha
[merfolk]: https://pathfinder.family/race/merfolk
[munavri]: https://pathfinder.family/race/munavri
[wayang]: https://pathfinder.family/race/wayang
[strix]: https://pathfinder.family/race/strix
[grippli]: https://pathfinder.family/race/grippli
[catfolk]: https://pathfinder.family/race/catfolk
[drow]: https://pathfinder.family/race/drowNoble
[fetchling]: https://pathfinder.family/race/fetchling
[ratfolk]: https://pathfinder.family/race/ratfolk
[nagaji]: https://pathfinder.family/race/nagaji
[kasatha]: https://pathfinder.family/race/kasatha
[samsaran]: https://pathfinder.family/race/samsaran
[kitsune]: https://pathfinder.family/race/kitsune
[vanara]: https://pathfinder.family/race/vanara
[vishkanya]: https://pathfinder.family/race/vishkanya
[lashunta-en]: https://aonprd.com/MonsterDisplay.aspx?ItemName=Lashunta
[munavri-en]: https://aonprd.com/MonsterDisplay.aspx?ItemName=Munavri
[rougarou]: https://aonprd.com/MonsterDisplay.aspx?ItemName=Rougarou
[whiterider-en]: https://aonprd.com/MonsterDisplay.aspx?ItemName=White%20Rider
[syrinx]: https://aonprd.com/MonsterDisplay.aspx?ItemName=Syrinx
[triaxian]: https://aonprd.com/MonsterDisplay.aspx?ItemName=Triaxian
[vegepygmy-en]: https://aonprd.com/MonsterDisplay.aspx?ItemName=Vegepygmy
[yaddithian]: https://aonprd.com/MonsterDisplay.aspx?ItemName=Yaddithian
[ib]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/packs/races/being-of-ib.ZYWZL5BWLfZyMif9.yaml
[kuru]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/packs/races/kuru.Mb6NAx0BJsoKbvt6.yaml
[syrinx-pack]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/packs/races/syrinx.ryBQiQNP6ZrkwZCy.yaml
