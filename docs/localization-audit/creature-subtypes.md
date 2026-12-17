# Подтипы существ PF1 11.11

Исследование №65.1 для Foundry VTT 13 и русификатора 0.1.14. В `pf1.config.creatureSubtypes` зарегистрировано **85 подтипов**. Для каждого существует одноимённый ключ `PF1.CreatureSubTypes.<ID>`. Ещё два ключа в семействе служат подписями. Phenomen 13.351.54 сохраняет английские значения во всех 87 строках. В задании №65.2 все 87 ключей добавлены в системный слой русификатора. [Реестр PF1][config] · [Английские строки][en] · [Закреплённая база аудита][baseline].

## Внедрение №65.2

Пользователь утвердил все подписи. Итоговый перечень приведён в колонке «Русская подпись». Разделы отражают происхождение вариантов на этапе исследования №65.1.

| ID | Утверждённая подпись | Основание |
| --- | --- | --- |
| `qlippoth` | Клипот | Пользователь указал русское издание «Расколотая звезда», часть 4 (Hobby World). Эта форма есть также в заголовке статьи Pathfinder Family. |
| `agathion` | Агатион | Пользователь выбрал эту форму. Она встречается в тексте черты и перечне эйдолонов Pathfinder Family. [Черта][expanded-summon] · [Эйдолоны][eidolons]. |
| `swarm` | Стая | Пользователь указал русское издание «Бестиарий 1» (Hobby World). Эта форма есть также в заголовке статьи Pathfinder Family. |
| `water` | Водяной | Пользователь указал русское издание «Бестиарий 1» (Hobby World). Эта форма есть также в заголовке статьи Pathfinder Family. |
| `spawnOfRovagug` | Отродье Ровагуга | Утверждённый пользователем редакторский вариант. |

Экземпляры и страницы изданий Hobby World самостоятельно не сверялись. Остальные подписи утверждены по кандидатам №65.1. Для всех семи редакторских форм оригинал PF1 подтверждает значение подтипа, а русская форма принята по решению пользователя. [Глоссарий][glossary] · [Реестр источников](../licensing/SOURCES.md).

## Основания и степень подтверждения

Глоссарий сохраняет приоритет для утверждённых терминов. Основной источник названий подтипов — одноимённые статьи приложения к бестиарию Pathfinder Family. Из 85 записей 75 имеют точное соответствие там по ID и английскому названию. Для трёх оставшихся названий есть русское употребление того же понятия в смежных правилах или описаниях, а английский первоисточник подтверждает сам подтип. Для семи русские названия предложены редакторски. Печатные страницы русской книги приведены вместе со страницами PDF. Русские издания Hobby World отдельно не сверены. [Глоссарий][glossary] · [Pathfinder Family][family] · [Русская книга][core-ru] · [Карточка источника][core-ru-note] · [Английские дополнительные правила][aon].

Колонка «Подтверждение» описывает качество источника. Разночтения сохранены в таблице для справки. Для справочника использовано единственное число. Согласованные названия типов существ, языков, состояний и типов урона относятся к своим ключам и контекстам. [Типы существ](actor-sheet-main-tabs.md) · [Справочник языков](languages.md) · [Глоссарий][glossary].

## Служебные подписи (2)

| Ключ | ID | English | Phenomen | Русская подпись | Источник и подтверждение | Контекст |
| --- | --- | --- | --- | --- | --- | --- |
| `PF1.CreatureSubTypes.Single` | — | Creature Subtype | Creature Subtype | Подтип существа | Английский ключ PF1, прямой перевод. [Строки][en]. | В закреплённой ревизии прямой потребитель ключа не найден. |
| `PF1.CreatureSubTypes.Plural` | — | Creature Subtypes | Creature Subtypes | Подтипы существ | Английский ключ PF1, прямой перевод. [Строки][en]. | Заголовок группы, заголовок селектора и блок сводки на листах предметов. [Форма][item-form] · [Сводка][item-sidebar]. |

В собственной сводке народа и браузере народов используется отдельный ключ `PF1.RaceSubtypePlural`. Закреплённое значение Phenomen — «Подтипы». [Сводка народа][race-form] · [Фильтр][filter].

## Подтверждённые русскими источниками (74)

| Ключ | ID | English | Phenomen | Русская подпись | Подтверждение | Источник | Разночтения и контекст |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PF1.CreatureSubTypes.adlet` | `adlet` | Adlet | Adlet | Адлет | Название подтипа | [Family: Адлет](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=adlet) | Волкоподобные гуманоиды холодных областей. |
| `PF1.CreatureSubTypes.aeon` | `aeon` | Aeon | Aeon | Вечный | Название подтипа | [Family: Вечный](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=aeon) | Потусторонние существа, поддерживающие равновесие. |
| `PF1.CreatureSubTypes.aether` | `aether` | Aether | Aether | Эфирный | Название подтипа | [Family: Эфирный](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=aether) | Связь со стихией Эфира. У типа урона `force` отдельная утверждённая подпись «Сила». |
| `PF1.CreatureSubTypes.air` | `air` | Air | Air | Воздушный | Название подтипа | [Family: Воздушный](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=air) | — |
| `PF1.CreatureSubTypes.android` | `android` | Android | Android | Андроид | Название подтипа | [Family: Андроид](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=android) | — |
| `PF1.CreatureSubTypes.angel` | `angel` | Angel | Angel | Ангел | Название подтипа | [Family: Ангел](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=angel) | — |
| `PF1.CreatureSubTypes.aquatic` | `aquatic` | Aquatic | Aquatic | Подводный | Название подтипа | [Family: Подводный](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=aquatic) | Существа, обычно дышащие под водой. Для `water` предусмотрен отдельный пункт. |
| `PF1.CreatureSubTypes.archon` | `archon` | Archon | Archon | Архон | Название подтипа | [Family: Архон](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=archon) | Принципиальные добрые потусторонние существа Небес. |
| `PF1.CreatureSubTypes.astomoi` | `astomoi` | Astomoi | Astomoi | Астомой | Название подтипа | [Family: Астомой](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=astomoi) | Гуманоиды без рта. Название подтипа дано в единственном числе. [Народ][astomoi]. |
| `PF1.CreatureSubTypes.asura` | `asura` | Asura | Asura | Асура | Название подтипа | [Family: Асура](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=asura) | Потусторонние существа, враждебные богам. [Английские правила][asura]. |
| `PF1.CreatureSubTypes.augmented` | `augmented` | Augmented | Augmented | Изменённый | Название подтипа | [Family: Изменённый](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=augmented) | Дополняет новый тип после изменения исходного типа, например шаблоном. Обычно указывается вместе с исходным типом. |
| `PF1.CreatureSubTypes.azata` | `azata` | Azata | Azata | Азата | Название подтипа | [Family: Азата](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=azata) | Хаотичные добрые потусторонние существа Элизиума. |
| `PF1.CreatureSubTypes.behemoth` | `behemoth` | Behemoth | Behemoth | Бегемот | Название подтипа | [Family: Бегемот](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=behemoth) | Колоссальные волшебные звери огромной силы. |
| `PF1.CreatureSubTypes.catfolk` | `catfolk` | Catfolk | Catfolk | Котолюд | Решение пользователя №68 | Русское издание «Расколотая звезда» (Hobby World), указано пользователем | Прежний вариант — [Кошколюд](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=catfolk). [Уточнение №68](post-release-0115.md#терминология). |
| `PF1.CreatureSubTypes.changeling` | `changeling` | Changeling | Changeling | Подмёныш | Название подтипа | [Family: Подмёныш](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=changeling) | — |
| `PF1.CreatureSubTypes.chaotic` | `chaotic` | Chaotic | Chaotic | Хаотичный | Название подтипа | [Family: Хаотичный](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=chaotic) | Согласуется с терминами мировоззрения. Для свойств атак используется «Хаос». |
| `PF1.CreatureSubTypes.clockwork` | `clockwork` | Clockwork | Clockwork | Механический | Название подтипа | [Family: Механический](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=clockwork) | Конструкции с заводным механизмом. Отдельный подтип от `robot`. |
| `PF1.CreatureSubTypes.cold` | `cold` | Cold | Cold | Холодный | Название подтипа | [Family: Холодный](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=cold) | Книжные признаки включают иммунитет к холоду и уязвимость к огню. Тип урона имеет отдельную подпись «Холод». |
| `PF1.CreatureSubTypes.daemon` | `daemon` | Daemon | Daemon | Даймон | Название подтипа | [Family: Даймон](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=daemon) | Потусторонние существа Абаддона, пожирающие души. Demon и Devil имеют свои подписи. |
| `PF1.CreatureSubTypes.darkFolk` | `darkFolk` | Dark Folk | Dark Folk | Тёмный народ | Название подтипа | [Family: Тёмный народ](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=darkFolk) | Подтип группы народов, включающей тёмных ползунов и тёмных охотников. Язык имеет согласованную подпись «Язык тёмного народа». |
| `PF1.CreatureSubTypes.deepOne` | `deepOne` | Deep One | Deep One | Глубинный | Название подтипа | [Family: Глубинный](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=deepOne) | Подводные гуманоиды и их гибриды. |
| `PF1.CreatureSubTypes.demodand` | `demodand` | Demodand | Demodand | Демоданд | Название подтипа | [Family: Демоданд](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=demodand) | Потусторонние обитатели Бездны, имеющие собственный подтип. |
| `PF1.CreatureSubTypes.demon` | `demon` | Demon | Demon | Демон | Название подтипа | [Family: Демон](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=demon) | — |
| `PF1.CreatureSubTypes.derro` | `derro` | Derro | Derro | Дерро | Название подтипа | [Family: Дерро](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=derro) | — |
| `PF1.CreatureSubTypes.devil` | `devil` | Devil | Devil | Дьявол | Название подтипа | [Family: Дьявол](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=devil) | — |
| `PF1.CreatureSubTypes.div` | `div` | Div | Div | Див | Название подтипа | [Family: Див](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=div) | Злые потусторонние существа, несущие неудачу и разорение. |
| `PF1.CreatureSubTypes.dwarf` | `dwarf` | Dwarf | Dwarf | Дварф | Название подтипа | [Family: Дварф](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=dwarf) | — |
| `PF1.CreatureSubTypes.earth` | `earth` | Earth | Earth | Земляной | Название подтипа | [Family: Земляной](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=earth) | — |
| `PF1.CreatureSubTypes.elemental` | `elemental` | Elemental | Elemental | Элементаль | Название подтипа | [Family: Элементаль](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=elemental) | Самостоятельный подтип. «Потустороннее существо» принадлежит отдельному справочнику типов. |
| `PF1.CreatureSubTypes.elf` | `elf` | Elf | Elf | Эльф | Название подтипа | [Family: Эльф](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=elf) | — |
| `PF1.CreatureSubTypes.evil` | `evil` | Evil | Evil | Злой | Название подтипа | [Family: Злой](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=evil) | Для свойств атак используется «Зло». Русская книга употребляет форму «злое» после названия типа. [Книга, с. 77 / PDF 78][core-ru]. |
| `PF1.CreatureSubTypes.extraplanar` | `extraplanar` | Extraplanar | Extraplanar | Экстрапланарный | Название подтипа | [Family: Экстрапланарный](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=extraplanar) | По правилам зависит от текущего плана существа. На листе PF1 выводится присвоенный ID. |
| `PF1.CreatureSubTypes.fire` | `fire` | Fire | Fire | Огненный | Название подтипа | [Family: Огненный](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=fire) | Книжные признаки включают иммунитет к огню и уязвимость к холоду. Тип урона имеет отдельную подпись «Огонь». |
| `PF1.CreatureSubTypes.giant` | `giant` | Giant | Giant | Великан | Название подтипа | [Family: Великан](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=giant) | — |
| `PF1.CreatureSubTypes.gnome` | `gnome` | Gnome | Gnome | Гном | Название подтипа | [Family: Гном](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=gnome) | — |
| `PF1.CreatureSubTypes.goblinoid` | `goblinoid` | Goblinoid | Goblinoid | Гоблиноид | Название подтипа | [Family: Гоблиноид](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=goblinoid) | — |
| `PF1.CreatureSubTypes.good` | `good` | Good | Good | Добрый | Название подтипа | [Family: Добрый](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=good) | Согласуется с терминами мировоззрения. Для свойств атак используется «Добро». |
| `PF1.CreatureSubTypes.gray` | `gray` | Gray | Gray | Серый | Название подтипа | [Family: Серый](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=gray) | Экстрапланарный гуманоидный народ серых. |
| `PF1.CreatureSubTypes.greatOldOne` | `greatOldOne` | Great Old One | Great Old One | Великий древний | Название группы в русских правилах, единственное число | [Family: Ктулху][cthulhu] · [Bestiary 4, с. 306][en-greatOldOne] | Древние сущности исключительного могущества, например Ктулху. |
| `PF1.CreatureSubTypes.grippli` | `grippli` | Grippli | Grippli | Гриппли | Название подтипа | [Family: Гриппли](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=grippli) | Народ небольших лягушкоподобных гуманоидов. |
| `PF1.CreatureSubTypes.halfling` | `halfling` | Halfling | Halfling | Полурослик | Название подтипа | [Family: Полурослик](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=halfling) | — |
| `PF1.CreatureSubTypes.herald` | `herald` | Herald | Herald | Вестник | Роль в русских правилах, принадлежность к подтипу по оригиналу | [Family: призывающий вестников][herald-caller] · [Inner Sea Gods, с. 275][en-herald] | Уникальный представитель божества. У одного существа может быть несколько подтипов, включая этот. |
| `PF1.CreatureSubTypes.human` | `human` | Human | Human | Человек | Название подтипа | [Family: Человек](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=human) | — |
| `PF1.CreatureSubTypes.incorporeal` | `incorporeal` | Incorporeal | Incorporeal | Бестелесный | Название подтипа | [Family: Бестелесный](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=incorporeal) | Подтип включает штатное состояние «Бестелесность». Состояние имеет отдельный ключ. [Книга, с. 84 / PDF 85][core-ru]. |
| `PF1.CreatureSubTypes.inevitable` | `inevitable` | Inevitable | Inevitable | Неизбежный | Название подтипа | [Family: Неизбежный](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=inevitable) | Принципиальные потусторонние исполнители космического порядка. |
| `PF1.CreatureSubTypes.kaiju` | `kaiju` | Kaiju | Kaiju | Кайдзю | Название подтипа | [Family: Кайдзю](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=kaiju) | Гигантские волшебные звери. |
| `PF1.CreatureSubTypes.kami` | `kami` | Kami | Kami | Ками | Название подтипа | [Family: Ками](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=kami) | Духи, охраняющие существ, предметы или места. |
| `PF1.CreatureSubTypes.kasatha` | `kasatha` | Kasatha | Kasatha | Касатха | Название подтипа | [Family: Касатха](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=kasatha) | Четырёхрукий народ. У языка `kasatha` отдельная утверждённая подпись «Касатх». |
| `PF1.CreatureSubTypes.kitsune` | `kitsune` | Kitsune | Kitsune | Кицунэ | Название подтипа | [Family: Кицунэ](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=kitsune) | — |
| `PF1.CreatureSubTypes.kyton` | `kyton` | Kyton | Kyton | Кайтон | Название подтипа | [Family: Кайтон](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=kyton) | Потусторонние существа Плана Тени, связанные со страхом и болью. |
| `PF1.CreatureSubTypes.lawful` | `lawful` | Lawful | Lawful | Принципиальный | Название подтипа | [Family: Принципиальный](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=lawful) | Согласуется с терминами мировоззрения. Для свойств атак используется «Принципиальность». |
| `PF1.CreatureSubTypes.leshy` | `leshy` | Leshy | Leshy | Леший | Название подтипа | [Family: Леший](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=leshy) | Духи, воплощённые в растительных телах. |
| `PF1.CreatureSubTypes.manasaputra` | `manasaputra` | Manasaputra | Manasaputra | Манасапутра | Название подтипа | [Family: Манасапутра](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=manasaputra) | Потусторонние существа Плана позитивной энергии. |
| `PF1.CreatureSubTypes.munavri` | `munavri` | Munavri | Munavri | Мунаври | Название подтипа | [Family: Мунаври](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=munavri) | Псионический народ подземных областей. |
| `PF1.CreatureSubTypes.mythic` | `mythic` | Mythic | Mythic | Мифический | Русская форма в правилах, принадлежность к подтипу по оригиналу | [Family: мифические правила][mythic-rules] · [Mythic Adventures, с. 226][en-mythic] | Отмечает существо с мифическими возможностями. Ранг и конкретные способности задаются отдельно. |
| `PF1.CreatureSubTypes.native` | `native` | Native | Native | Местный | Название подтипа | [Family: Местный](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=native) | Подтип потусторонних существ, родных Материальному плану. |
| `PF1.CreatureSubTypes.nightshade` | `nightshade` | Nightshade | Nightshade | Ночная тень | Название подтипа | [Family: Ночная тень](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=nightshade) | Могущественная нежить, связанная с тенями и негативной энергией. |
| `PF1.CreatureSubTypes.oni` | `oni` | Oni | Oni | Они | Название подтипа | [Family: Они](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=oni) | Злые духи, принимающие облик гуманоидов. |
| `PF1.CreatureSubTypes.orc` | `orc` | Orc | Orc | Орк | Название подтипа | [Family: Орк](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=orc) | — |
| `PF1.CreatureSubTypes.sahkil` | `sahkil` | Sahkil | Sahkil | Сакил | Название подтипа | [Family: Сакил](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=sahkil) | Злые потусторонние существа Эфирного плана, питающиеся страхом. |
| `PF1.CreatureSubTypes.phantom` | `phantom` | Phantom | Phantom | Фантом | Название подтипа | [Family: Фантом](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=phantom) | Дух умершего, способный стать спутником спиритуалиста. |
| `PF1.CreatureSubTypes.protean` | `protean` | Protean | Protean | Протеанин | Название подтипа | [Family: Протеанин](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=protean) | Змееподобные потусторонние существа первозданного хаоса. |
| `PF1.CreatureSubTypes.psychopomp` | `psychopomp` | Psychopomp | Psychopomp | Психопомп | Название подтипа | [Family: Психопомп](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=psychopomp) | Проводники умерших из Двора Костей. |
| `PF1.CreatureSubTypes.rakshasa` | `rakshasa` | Rakshasa | Rakshasa | Ракшаса | Название подтипа | [Family: Ракшаса](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=rakshasa) | Злые потусторонние существа, воплощённые на Материальном плане. |
| `PF1.CreatureSubTypes.ratfolk` | `ratfolk` | Ratfolk | Ratfolk | Крысолюд | Название подтипа | [Family: Крысолюд](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=ratfolk) | — |
| `PF1.CreatureSubTypes.reptilian` | `reptilian` | Reptilian | Reptilian | Рептилоид | Название подтипа | [Family: Рептилоид](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=reptilian) | Книжная форма встречается в описании дварфов. [Книга, с. 20 / PDF 21][core-ru]. |
| `PF1.CreatureSubTypes.robot` | `robot` | Robot | Robot | Робот | Название подтипа | [Family: Робот](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=robot) | Разумные конструкции, созданные с помощью технологий. Для `clockwork` предусмотрен свой подтип. |
| `PF1.CreatureSubTypes.samsaran` | `samsaran` | Samsaran | Samsaran | Самсаран | Название подтипа | [Family: Самсаран](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=samsaran) | Народ, для которого характерно перевоплощение после смерти. |
| `PF1.CreatureSubTypes.sasquatch` | `sasquatch` | Sasquatch | Sasquatch | Снежный человек | Название подтипа | [Family: Снежный человек](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=sasquatch) | Подпись существа. У языка `sasquatch` отдельный утверждённый перевод «Сасквотч». |
| `PF1.CreatureSubTypes.shapechanger` | `shapechanger` | Shapechanger | Shapechanger | Перевёртыш | Название подтипа | [Family: Перевёртыш](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=shapechanger) | Способность менять облик сама по себе не даёт подтип. В книге напечатано «перевертыш». [Книга, с. 268 / PDF 269][core-ru]. |
| `PF1.CreatureSubTypes.skinwalker` | `skinwalker` | Skinwalker | Skinwalker | Шкурокожий | Название подтипа | [Family: Шкурокожий](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=skinwalker) | Гуманоидный народ, родственный ликантропам и свободный от их проклятия. |
| `PF1.CreatureSubTypes.vanara` | `vanara` | Vanara | Vanara | Ванара | Название подтипа | [Family: Ванара](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=vanara) | — |
| `PF1.CreatureSubTypes.vishkanya` | `vishkanya` | Vishkanya | Vishkanya | Вишканья | Название подтипа | [Family: Вишканья](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=vishkanya) | Гуманоидный народ с природным ядом. |
| `PF1.CreatureSubTypes.wayang` | `wayang` | Wayang | Wayang | Ваянг | Название подтипа | [Family: Ваянг](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=wayang) | Небольшие гуманоиды, связанные с Планом Тени. |

## Имеющие несколько вариантов перевода (4)

| Ключ | ID | English | Phenomen | Русская подпись | Подтверждение | Источник | Разночтения и контекст |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PF1.CreatureSubTypes.agathion` | `agathion` | Agathion | Agathion | Агатион | Обе формы засвидетельствованы | [Family: Агафион](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=agathion) · [Family: Расширенный призыв монстров][expanded-summon] и [эйдолоны][eidolons] | Вариант «Агафион» в заголовке статьи о подтипе. Звероподобные добрые потусторонние существа Нирваны. |
| `PF1.CreatureSubTypes.qlippoth` | `qlippoth` | Qlippoth | Qlippoth | Клипот | Обе формы засвидетельствованы | [Family: Клипот](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=qlippoth) · [Family: Расширенный призыв монстров][expanded-summon] и [психопомпы][psychopomps] | Вариант «Клиппот». Древние обитатели глубин Бездны. |
| `PF1.CreatureSubTypes.swarm` | `swarm` | Swarm | Swarm | Стая | Обе формы засвидетельствованы | [Family: Стая](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=swarm) · [Family: мусорный голем, способность «Форма стаи»][junk-golem] · [английский Bestiary 4][en-junk-golem] | Вариант «Рой». Множество мелких существ действует как единое существо. В способности голема второй вариант обозначает получаемый подтип. |
| `PF1.CreatureSubTypes.water` | `water` | Water | Water | Водяной | Обе формы засвидетельствованы | [Family: Водяной](https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=water) · [Русская книга, с. 299 / PDF 300][core-ru] · [оригинал *Freezing Sphere*][en-freezing] | Вариант «Водный». Существа, связанные со стихией Воды. В книге вариант встречается в описании «Морозного шара». `aquatic` остаётся отдельным ID. |

## Требующие самостоятельного перевода или транслитерации (7)

| Ключ | ID | English | Phenomen | Русская подпись | Подтверждение | Источник | Разночтения и контекст |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PF1.CreatureSubTypes.blight` | `blight` | Blight | Blight | Порча | Редакторский вариант, оригинал подтверждён | [Bestiary 6, с. 302][en-blight] | Разумные злые жижи, заражающие экосистемы. «Узники порчи» подтверждает выбор слова в названии другого материала Pathfinder. [Указатель приключений][adventure-index]. |
| `PF1.CreatureSubTypes.colossus` | `colossus` | Colossus | Colossus | Колосс | Редакторский вариант, оригинал подтверждён | [Bestiary 4, с. 305][en-colossus] | Гигантские мифические конструкции. |
| `PF1.CreatureSubTypes.hive` | `hive` | Hive | Hive | Улей | Редакторский вариант, оригинал подтверждён | [Horror Adventures, с. 233][en-hive] | Семейство аберраций с коллективным разумом. Подпись обозначает принадлежность существа к этому семейству. |
| `PF1.CreatureSubTypes.mortic` | `mortic` | Mortic | Mortic | Мортик | Редакторский вариант, оригинал подтверждён | [Pathfinder #139: The Dead Roads, с. 72][en-mortic] | Живые гуманоиды, изменённые некромантией. Могут одновременно иметь подтип своего народа. Заимствование из оригинала PF1. |
| `PF1.CreatureSubTypes.spawnOfRovagug` | `spawnOfRovagug` | Spawn of Rovagug | Spawn of Rovagug | Отродье Ровагуга | Редакторский вариант, оригинал подтверждён | [Inner Sea Gods, с. 275][en-spawnOfRovagug] | Гигантские волшебные звери, связанные с Ровагугом. Пример — Тарраска. Первоначальный редакторский кандидат — «Порождение Ровагуга». Русское написание имени бога подтверждено отдельно. [Тарраска][tarrasque] · [Ровагуг][rovagug]. |
| `PF1.CreatureSubTypes.troop` | `troop` | Troop | Troop | Отряд | Редакторский вариант, оригинал подтверждён | [Bestiary 6, с. 307][en-troop] | Группа бойцов со штатным блоком параметров одного существа. У `troop` и `swarm` разные правила и ID. |
| `PF1.CreatureSubTypes.wildHunt` | `wildHunt` | Wild Hunt | Wild Hunt | Дикая охота | Редакторский вариант, оригинал подтверждён | [Bestiary 6, с. 308][en-wildHunt] | Сообщество хаотичных нейтральных фей-охотников. «Монарх Дикой охоты» описан в том же бестиарии. |

## Контексты использования PF1 11.11

| Контекст | Как используются подтипы |
| --- | --- |
| Полные листы персонажа и NPC | Оба используют общий блок сводки актёра. Если у актёра есть документ народа, блок выводит выбранные типы и подтипы. Для стандартного ID лист подставляет подпись реестра, для пользовательского значения выводит его текст. [Персонаж][pc] · [NPC][npc] · [Сводка][actor-summary] · [Подготовка подписей][actor-labels]. |
| Редактор типов и подтипов | Общий блок на листах предметов открывает штатный селектор с `data-options="creatureSubtypes"` и сохраняет выбор в `system.creatureSubtypes`. Поиск учитывает название и ID. Отдельное поле принимает пользовательские строки. Типы и подтипы хранятся и редактируются раздельно. [Форма][item-form] · [Открытие][item-selector] · [Поиск][search] · [Сохранение][submit]. |
| Народ, класс, особенность, эффект, экипировка и оружие | Все шесть листов используют общий блок. У народа есть также собственная сводка. При подготовке данных актёра PF1 собирает подтипы со всех активных предметов, которые их предоставляют. Стандартные значения объединяются по ID, пользовательские по своим строкам. Русская подпись также попадает в сведения об источнике подтипа. [Шаблоны предметов][items] · [Народ][race-form] · [Подготовка предмета][prepare-item] · [Сбор свойств актёра][grants]. |
| Шаблоны существ | Штатный шаблон хранится как особенность с `system.subType: template`. Например, *Ghost* предоставляет `incorporeal` через общее поле предмета и хранит собственные изменения в `system.changes`. [Шаблон Ghost][ghost] · [Сбор свойств актёра][grants]. |
| Справочники и фильтры | Браузер народов фильтрует индекс по `system.creatureSubtypes`. По умолчанию выбор нескольких подтипов объединяется через OR. Список фильтра включает реестр PF1 и значения из индекса, в том числе пользовательские. Подпись попадает также на лист документа, открытого из справочника. [Фильтр][filter] · [Сводка народа][race-form]. |
| Условия особенностей и модификаторов | Требования шаблонов могут быть текстовыми. Например, *Mongrel Giant* указывает Giant в описании. Общая форма изменений управляет целью, формулой, типом модификатора и приоритетом. Отдельного штатного условия по подтипу в проверенном редакторе изменений не найдено. Особенность может предоставить подтип своим полем и независимо применить собственные изменения. [Mongrel Giant][mongrel] · [Редактор изменений][change-editor] · [Шаблон Ghost][ghost]. |

При запуске PF1 локализует и сортирует реестр подтипов. Например, штатный ключ использует регистр `darkFolk`, а книга народов содержит у калиньи строку `Dark folk`. В народе тенгу есть значение `Tengu`, отсутствующее среди 85 ID. Эти строки могут появиться в браузере как дополнительные варианты из индекса. Локализация реестра сохраняет значения документов. [Инициализация][startup] · [Калиньи][caligni] · [Тенгу][tengu] · [Фильтр][filter].

### Механическое значение

- **Бестелесность.** При подготовке данных актёра штатный `incorporeal` включает статус и состояние. В реестре состояния есть установка вклада естественного доспеха в КБ на 0 и добавление модификатора отклонения по Харизме, минимум 1. Пользовательская строка на русском не проходит проверку стандартного ID. Сами книжные правила описывают и другие особенности бестелесных существ. [Подготовка актёра][actor-derived] · [Реестр состояний][incorporeal] · [PF1 Bestiary][en-incorporeal].
- **Стихии и защиты.** По правилам огненные существа иммунны к огню и уязвимы к холоду, для холодных действует обратная пара. При расчёте штатное окно применения урона обращается к иммунитетам, уязвимостям, снижению урона и энергетическим защитам актёра. Автоматического заполнения этих полей из `fire` или `cold` в проверенном коде нет. Нужные защиты задаются данными конкретного существа, шаблона или эффекта. [Огненный][fire] · [Холодный][cold] · [Поля защит][defenses] · [Применение защит][damage].
- **Мировоззрение.** По книжным правилам эффекты, зависящие от мировоззрения, учитывают соответствующий подтип даже при другом фактическом мировоззрении существа. На листе PF1 это разные данные. В проверенных потребителях реестра не найдено общего пересчёта мировоззрения или универсальной обработки всех таких эффектов по подтипу. [Подтип «Добрый»][good] · [Подтип «Злой»][evil] · [Подготовка актёра][actor-derived] · [Поля актора][actor-traits].
- **Способы перемещения и групповые существа.** Правила `aquatic` и `water` отдельно описывают дыхание и плавание, а `swarm` и `troop` — свойства единого существа из множества участников. Для соответствующего игрового поведения учитываются параметры, защиты и способности конкретного блока существа. Сам по себе вывод подписи меняет только видимую строку. [Подводный][aquatic] · [Водяной][water] · [Стая][swarm] · [Bestiary 6: Troop][en-troop].

## Сторонние модули

- **PF1 Statblock Converter 5.7.1**, проверенный для Foundry VTT 13, ведёт собственный список для распознавания подтипов. При импорте он записывает идентификаторы из статблока в поле народа `system.creatureSubtypes`. Если значения нет в реестре PF1, оно обрабатывается как пользовательское. Штатный реестр в проверенном коде конвертера не пополняется. [Модуль][sbc] · [Список конвертера][sbc-list] · [Разбор и запись][sbc-parser] · [Подготовка предмета PF1][prepare-item].
- **Little Helper**, **PF1 Automate Damage** и **Babele**. В проверенных исходниках регистрация подтипов не найдена. Дополнение Little Helper показывает сведения о типе актёра. [Little Helper][lh] · [PF1 Automate Damage][automate] · [Babele][babele].
- **Значения конкретного мира.** У `CONFIG.PF1` и `pf1.config` общий объект конфигурации. Теоретически сторонний код может добавить в него записи. Перечень исследования ограничен штатными 85 ID. Состав реестра с произвольным набором модулей в живом мире не проверялся. [Конфигурация PF1][config-alias] · [Штатный реестр][config].

## Проверки №65.1

Сверены 85 ID из реестра, 87 английских строк, закреплённый Phenomen, отсутствие этих ключей в собственном слое и уникальность каждой строки в таблицах. Выполнены `npm run check`, `npm test` (105 тестов), `npm run build`, `npm run check:release -- --tag v0.1.14`, повторная проверка аудита и `git diff --check`. В ZIP 36 файлов, внешний и архивный манифесты совпадают, исследовательский отчёт исключён из дистрибутива.

Выводы исследования по механике основаны на исходниках PF1 11.11 и правилах.

## Проверки №65.2

Проверка в Chromium 156 использовала штатные шаблоны, стили и обработчики PF1 11.11 с моделью данных Foundry. На полных листах персонажа и NPC при ширинах 672, 800 и 1000 px одиннадцать контрольных плашек заняли 7, 4 и 3 ряда. Поля подтипов редакторов народа и шаблона проверены при 580, 800 и 1000 px. Текст помещался, кнопки оставались доступны. Изменений CSS не потребовалось.

Все 85 пунктов штатного селектора отсортированы по русским подписям. При ширине 320 px шесть длинных подписей помещались в одну строку. Поиск нашёл каждую по русской подписи и исходному ID, флажки переключались. При записи поля сохранены `incorporeal`, `darkFolk`, импортированная строка `Dark folk` и пользовательские значения. Штатная проверка `incorporeal` включила состояние в модели актёра.

Фильтр народов показал 85 штатных подтипов и две контрольные записи из индекса. Длинные названия в двухколоночном списке занимали одну или две строки, флажки оставались доступны. Отдельно проверено различие в результатах фильтрации по `darkFolk` и по `Dark folk`. Поиск в фильтре браузера работает по подписи. Поиск по ID предусмотрен в редакторе подтипов.

Прошли стандартные проверки и 106 тестов, включая новую проверку 85 точных ID, двух служебных подписей, соответствия глоссарию и сохранения сторонних ключей при наложении. В архиве 36 файлов, внешний и архивный манифесты совпадают. Повторный аудит насчитал 1317 из 2409 исходных ключей с русским текстом и 911 собственных ключей. Интерфейс и состояние на контрольном актёре ещё предстоит проверить в работающем мире Foundry. [Инвентаризация](inventory.json) · [Ручная проверка](../manual-testing.md#справочник-подтипов-существ--задание-652).

[glossary]: ../../terminology/glossary.json
[baseline]: sources.json
[family]: https://pathfinder.family/bestiary/appendix/creatureTypes
[core-ru]: https://drive.google.com/file/d/12bDq5ppWERwsM2xOppvLzT7VosCJET3T/view
[core-ru-note]: ../licensing/SOURCES.md#русская-книга-правил-пользователя
[aon]: https://aonprd.com/MonsterSubtypes.aspx
[cthulhu]: https://pathfinder.family/god?menu=type_greatOldOnes&scroll=cthulhu
[herald-caller]: https://pathfinder.family/class/archetype/cleric/heraldCaller
[mythic-rules]: https://pathfinder.family/rules/mythic/description
[expanded-summon]: https://pathfinder.family/feat/expandedSummonMonster
[eidolons]: https://pathfinder.family/bestiary/unchainedEidolon
[psychopomps]: https://pathfinder.family/bestiary/beast/psychopomp
[junk-golem]: https://pathfinder.family/bestiary/beast/junkGolem
[en-junk-golem]: https://legacy.aonprd.com/bestiary4/golem.html
[en-freezing]: https://aonprd.com/SpellDisplay.aspx?ItemName=Freezing%20Sphere
[adventure-index]: https://pathfinder.family/translations/pathfinderAdventurePath
[tarrasque]: https://aonprd.com/MonsterDisplay.aspx?ItemName=Tarrasque
[rovagug]: https://pathfinder.family/god?menu=type_core&scroll=rovagug
[astomoi]: https://pathfinder.family/race/astamoi
[asura]: https://aonprd.com/MonsterSubtypes.aspx?ItemName=Asura
[fire]: https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=fire
[cold]: https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=cold
[good]: https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=good
[evil]: https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=evil
[aquatic]: https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=aquatic
[water]: https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=water
[swarm]: https://pathfinder.family/bestiary/appendix/creatureTypes?scroll=swarm
[en-incorporeal]: https://aonprd.com/MonsterSubtypes.aspx?ItemName=Incorporeal
[sbc]: https://foundryvtt.com/packages/pf1-statblock-converter/
[sbc-list]: https://gitlab.com/foundryvtt_pathfinder1e/pf1-statblock-converter/-/blob/5.7.1/scripts/Content/creatureSubTypes.js
[sbc-parser]: https://gitlab.com/foundryvtt_pathfinder1e/pf1-statblock-converter/-/blob/5.7.1/scripts/Parsers/BaseData/creature-parser.js#L53
[lh]: https://gitlab.com/koboldworks/pf1/little-helper/-/blob/4013365a4d4c152fba499ac234806714fc2c33f7/src/context/actor/attributes/creature-type-info.mjs
[automate]: https://github.com/Nevela-0/PF1-Automate-Damage
[babele]: https://gitlab.com/riccisi/foundryvtt-babele
[config]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/config.mjs#L2971
[en]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/lang/en.json#L1384
[startup]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/pf1.mjs#L423
[config-alias]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/pf1.mjs#L98
[pc]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/character-sheet.hbs#L25
[npc]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/npc-sheet.hbs#L23
[actor-summary]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/actors/parts/actor-summary.hbs#L56
[actor-labels]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/actor/actor-sheet.mjs#L628
[actor-traits]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/abstract/base-character.mjs#L1204
[item-form]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/parts/item-creature-type.hbs#L16
[item-sidebar]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/parts/item-sidebar-creatureTypes.hbs#L12
[race-form]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items/race.hbs#L40
[item-selector]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/item/item-sheet.mjs#L2079
[prepare-item]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/item/item-pf.mjs#L917
[search]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/trait-selector.mjs#L327
[submit]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/trait-selector.mjs#L362
[grants]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/abstract/base-character.mjs#L1263
[filter]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/compendium-browser/filters/race.mjs#L14
[ghost]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/packs/monster-templates/ghost.718KMxAaTejfY2co.yaml#L52
[mongrel]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/packs/monster-templates/mongrel-giant-cave-fire-marsh-mountain-ocean-slag-storm.RHpVcF3tGmzrbZ9i.yaml
[change-editor]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/change-editor.mjs
[caligni]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/packs/races/caligni.WzN6fEHiT8OTpwUR.yaml#L22
[tengu]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/packs/races/tengu.yAS41rHv0WzDmuRm.yaml#L34
[actor-derived]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/documents/actor/actor-pf.mjs#L1320
[incorporeal]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/registry/conditions.mjs#L470
[defenses]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/apply-damage.mjs#L550
[damage]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/blob/418761d2e16a6037c0156bb4a241f7cea5a2986d/module/applications/apply-damage.mjs#L915
[items]: https://gitlab.com/foundryvtt_pathfinder1e/foundryvtt-pathfinder1/-/tree/418761d2e16a6037c0156bb4a241f7cea5a2986d/public/templates/items
[en-blight]: https://aonprd.com/MonsterSubtypes.aspx?ItemName=Blight
[en-colossus]: https://aonprd.com/MonsterSubtypes.aspx?ItemName=Colossus
[en-hive]: https://aonprd.com/MonsterSubtypes.aspx?ItemName=Hive
[en-mortic]: https://aonprd.com/MonsterSubtypes.aspx?ItemName=Mortic
[en-spawnOfRovagug]: https://aonprd.com/MonsterSubtypes.aspx?ItemName=Spawn%20of%20Rovagug
[en-troop]: https://aonprd.com/MonsterSubtypes.aspx?ItemName=Troop
[en-wildHunt]: https://aonprd.com/MonsterSubtypes.aspx?ItemName=Wild%20Hunt
[en-greatOldOne]: https://aonprd.com/MonsterSubtypes.aspx?ItemName=Great%20Old%20One
[en-herald]: https://aonprd.com/MonsterSubtypes.aspx?ItemName=Herald
[en-mythic]: https://aonprd.com/MonsterSubtypes.aspx?ItemName=Mythic
