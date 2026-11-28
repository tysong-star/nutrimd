import type { Cuisine, Equipment, MealType, Recipe, RecipeStep } from "@/lib/types";

/**
 * Rețete (ro/ru), inclusiv secțiunea „Digestie ușoară”. Valorile nutriționale, alergenii, dietele compatibile și costul
 * NU sunt scrise manual: se calculează automat din ingrediente (vezi lib/recipeInfo.ts),
 * astfel încât rămân consecvente când adminul editează o rețetă.
 * Cantitățile sunt pentru întreaga rețetă (câmpul `servings`).
 */

const s = (ro: string, ru: string, timerMin?: number): RecipeStep => ({ text: { ro, ru }, timerMin });
type I = [string, number];

function r(
  id: string,
  title: [string, string],
  description: [string, string],
  emoji: string,
  gradient: [string, string],
  cuisine: Cuisine,
  mealTypes: MealType[],
  servings: number,
  prepMin: number,
  cookMin: number,
  difficulty: 1 | 2 | 3,
  equipment: Equipment[],
  ingredients: I[],
  steps: RecipeStep[],
  extra: Partial<Recipe> = {},
): Recipe {
  return {
    id, title: { ro: title[0], ru: title[1] }, description: { ro: description[0], ru: description[1] },
    emoji, gradient, cuisine, mealTypes, servings, prepMin, cookMin, difficulty, equipment,
    ingredients: ingredients.map(([iid, amount]) => ({ id: iid, amount })), steps, ...extra,
  };
}

const G = {
  green: ["#d1fadf", "#6ce9a6"] as [string, string],
  warm: ["#fef0c7", "#fdb022"] as [string, string],
  coral: ["#fee4e2", "#fd853a"] as [string, string],
  beet: ["#fbe8ff", "#d444f1"] as [string, string],
  blue: ["#e0f2fe", "#36bffa"] as [string, string],
  earth: ["#f4ebd0", "#c4a46b"] as [string, string],
};

export const RECIPES: Recipe[] = [
  // ---------------- Moldovenești ----------------
  r("mamaliga-branza", ["Mămăligă cu brânză și smântână", "Мамалыга с брынзой и сметаной"],
    ["Clasicul moldovenesc, într-o porție echilibrată.", "Молдавская классика в сбалансированной порции."],
    "🌽", G.warm, "moldovan", ["lunch", "dinner"], 4, 5, 30, 2, ["stove"],
    [["cornmeal", 300], ["sheep_cheese", 200], ["sour_cream", 150], ["butter", 20], ["salt", 5]],
    [
      s("Fierbe 1,2 l de apă cu sarea într-un ceaun.", "Доведите 1,2 л воды с солью до кипения в казанке.", 8),
      s("Presară mălaiul treptat, amestecând continuu ca să nu facă cocoloașe.", "Постепенно всыпайте крупу, постоянно помешивая, чтобы не было комков."),
      s("Fierbe la foc mic, amestecând cu făcălețul, până se desprinde de pereți.", "Варите на слабом огне, помешивая, пока масса не начнёт отходить от стенок.", 20),
      s("Adaugă untul, răstoarnă pe un fund de lemn și servește cu brânză și smântână.", "Добавьте масло, выложите на доску и подавайте с брынзой и сметаной."),
    ], { extraTags: ["traditional"] }),

  r("zeama-gaina", ["Zeamă de găină cu tăiței", "Зама с курицей и лапшой"],
    ["Supa acrișoară de casă, cu borș și leuștean.", "Кисловатый домашний суп с курицей."],
    "🍲", G.warm, "moldovan", ["lunch"], 6, 15, 70, 2, ["stove"],
    [["chicken_whole", 800], ["carrot", 150], ["onion", 100], ["bell_pepper", 100], ["pasta_wholegrain", 150], ["lemon", 1], ["dill", 20], ["parsley", 20], ["salt", 8]],
    [
      s("Pune puiul în 3 l de apă rece, fierbe și ia spuma.", "Залейте курицу 3 л холодной воды, доведите до кипения, снимите пену.", 10),
      s("Fierbe la foc mic, cu capacul întredeschis.", "Варите на слабом огне под приоткрытой крышкой.", 45),
      s("Adaugă morcovul, ceapa și ardeiul tăiate mărunt.", "Добавьте мелко нарезанные морковь, лук и перец.", 10),
      s("Pune tăițeii și fierbe până sunt al dente.", "Добавьте лапшу и варите до готовности.", 8),
      s("Acrește cu zeamă de lămâie (sau borș), presară verdeață și servește.", "Подкислите лимонным соком (или боршем), посыпьте зеленью и подавайте."),
    ], { mealPrepFriendly: true }),

  r("sarmale-post", ["Sărmăluțe de post cu orez și ciuperci", "Постные голубцы с рисом и грибами"],
    ["Varianta de post, ușoară și aromată.", "Постный вариант — лёгкий и ароматный."],
    "🥬", G.green, "moldovan", ["lunch", "dinner"], 6, 40, 60, 3, ["stove"],
    [["sauerkraut", 800], ["rice", 250], ["mushrooms", 300], ["onion", 150], ["carrot", 100], ["tomato_paste", 60], ["sunflower_oil", 30], ["dill", 20], ["black_pepper", 2], ["salt", 6]],
    [
      s("Călește ceapa, morcovul și ciupercile tocate în ulei.", "Обжарьте измельчённые лук, морковь и грибы на масле.", 10),
      s("Amestecă cu orezul spălat, mărarul, sare și piper.", "Смешайте с промытым рисом, укропом, солью и перцем."),
      s("Umple foile de varză și rulează strâns sărmăluțele.", "Начините капустные листья и плотно сверните голубцы."),
      s("Așază-le în oală, acoperă cu apă amestecată cu pastă de tomate.", "Уложите в кастрюлю, залейте водой с томатной пастой."),
      s("Fierbe la foc mic, acoperit.", "Тушите на слабом огне под крышкой.", 60),
    ], { mealPrepFriendly: true, extraTags: ["traditional"] }),

  r("placinta-branza", ["Plăcinte la cuptor cu brânză de vaci", "Плацинды в духовке с творогом"],
    ["Plăcinte mai ușoare, coapte, nu prăjite.", "Более лёгкие плацинды — запечённые, не жареные."],
    "🥧", G.warm, "moldovan", ["breakfast", "snack"], 6, 30, 25, 3, ["oven"],
    [["flour", 400], ["kefir", 200], ["cottage_cheese", 400], ["eggs", 2], ["dill", 20], ["sunflower_oil", 30], ["salt", 5], ["baking_powder", 8]],
    [
      s("Frământă făina cu chefirul, uleiul, sarea și praful de copt; lasă aluatul 15 minute.", "Замесите тесто из муки, кефира, масла, соли и разрыхлителя; оставьте на 15 минут.", 15),
      s("Amestecă brânza cu un ou și mărarul tocat.", "Смешайте творог с яйцом и рубленым укропом."),
      s("Întinde aluatul în 6 foi, pune umplutura și închide plăcintele.", "Раскатайте 6 лепёшек, выложите начинку и защипните плацинды."),
      s("Unge cu ou bătut și coace la 200°C până se rumenesc.", "Смажьте яйцом и выпекайте при 200°C до румяности.", 25),
    ], { mealPrepFriendly: true }),

  r("fasole-batuta", ["Fasole bătută cu ceapă călită", "Фасоль бэтутэ с жареным луком"],
    ["Pastă de fasole de post, perfectă cu pâine sau legume.", "Постная фасолевая паста — с хлебом или овощами."],
    "🫘", G.earth, "moldovan", ["lunch", "dinner", "snack"], 6, 10, 90, 1, ["stove", "blender"],
    [["white_beans", 400], ["onion", 200], ["garlic", 15], ["sunflower_oil", 40], ["paprika", 4], ["salt", 6]],
    [
      s("Ține fasolea la înmuiat peste noapte, apoi fierbe-o în apă nouă.", "Замочите фасоль на ночь, затем отварите в свежей воде.", 80),
      s("Pasează fasolea cu usturoi și sare.", "Измельчите фасоль с чесноком и солью в пюре."),
      s("Călește ceapa în ulei cu boia și toarn-o peste pastă.", "Обжарьте лук на масле с паприкой и полейте пюре.", 10),
    ], { mealPrepFriendly: true, extraTags: ["traditional"] }),

  r("tocanita-legume", ["Tocăniță de legume", "Овощное рагу"],
    ["Ghiveci de sezon, gătit lent.", "Сезонное овощное рагу медленного приготовления."],
    "🍆", G.green, "moldovan", ["lunch", "dinner"], 4, 20, 40, 1, ["stove"],
    [["eggplant", 300], ["zucchini", 300], ["bell_pepper", 200], ["tomato", 300], ["onion", 150], ["carrot", 100], ["sunflower_oil", 30], ["parsley", 15], ["salt", 5]],
    [
      s("Taie toate legumele cuburi.", "Нарежьте все овощи кубиками."),
      s("Călește ceapa și morcovul în ulei.", "Обжарьте лук и морковь на масле.", 5),
      s("Adaugă restul legumelor, sare și puțină apă; înăbușă acoperit.", "Добавьте остальные овощи, соль и немного воды; тушите под крышкой.", 35),
      s("Presară pătrunjel și servește cald sau rece.", "Посыпьте петрушкой и подавайте тёплым или холодным."),
    ], { mealPrepFriendly: true }),

  r("salata-vinete", ["Salată de vinete coapte", "Салат из печёных баклажанов"],
    ["Vinete coapte cu ceapă și ulei.", "Печёные баклажаны с луком и маслом."],
    "🍆", G.beet, "moldovan", ["snack", "dinner"], 4, 10, 40, 1, ["oven"],
    [["eggplant", 800], ["onion", 80], ["sunflower_oil", 30], ["tomato", 200], ["salt", 4], ["wholegrain_bread", 160]],
    [
      s("Coace vinetele întregi la 220°C (sau pe grătar) până se înmoaie.", "Запеките баклажаны целиком при 220°C (или на гриле) до мягкости.", 40),
      s("Curăță-le, lasă-le la scurs și toacă-le cu un cuțit de lemn.", "Очистите, дайте стечь и порубите деревянным ножом."),
      s("Amestecă cu ceapa tocată, uleiul și sarea; servește cu roșii și pâine integrală.", "Смешайте с луком, маслом и солью; подавайте с помидорами и хлебом."),
    ]),

  r("parjoale-cuptor", ["Pârjoale de curcan la cuptor", "Котлеты из индейки в духовке"],
    ["Pârjoale moldovenești mai slabe, cu legume.", "Более постные молдавские котлеты с овощами."],
    "🍖", G.coral, "moldovan", ["lunch", "dinner"], 4, 20, 25, 2, ["oven"],
    [["turkey", 600], ["potato", 150], ["onion", 100], ["eggs", 1], ["dill", 15], ["garlic", 10], ["salt", 5], ["black_pepper", 2], ["cucumber", 300], ["tomato", 300]],
    [
      s("Dă prin mașina de tocat curcanul, cartoful crud și ceapa.", "Пропустите через мясорубку индейку, сырой картофель и лук."),
      s("Adaugă oul, usturoiul, mărarul, sarea și piperul; frământă bine.", "Добавьте яйцо, чеснок, укроп, соль и перец; хорошо вымешайте."),
      s("Formează pârjoale ovale și așază-le pe hârtie de copt.", "Сформируйте овальные котлеты и выложите на пергамент."),
      s("Coace la 200°C, întorcându-le la jumătate. Servește cu salată.", "Запекайте при 200°C, перевернув на середине. Подавайте с салатом.", 25),
    ], { mealPrepFriendly: true }),

  r("salata-sfecla", ["Salată de sfeclă cu nuci și usturoi", "Свекольный салат с орехами и чесноком"],
    ["Rapidă, ieftină și bogată în fibre.", "Быстрый, недорогой и богатый клетчаткой."],
    "🥗", G.beet, "moldovan", ["snack", "lunch"], 4, 10, 45, 1, ["stove"],
    [["beet", 600], ["walnuts", 50], ["garlic", 10], ["plums_dried", 60], ["greek_yogurt", 120], ["salt", 3]],
    [
      s("Fierbe sfecla în coajă până e moale.", "Отварите свёклу в кожуре до мягкости.", 45),
      s("Rade-o și amestec-o cu usturoiul pisat, prunele și nucile tocate.", "Натрите и смешайте с давленым чесноком, черносливом и орехами."),
      s("Leagă cu iaurt și sare.", "Заправьте йогуртом и посолите."),
    ]),

  r("supa-crema-dovleac", ["Supă cremă de dovleac cu ghimbir", "Крем-суп из тыквы с имбирём"],
    ["Catifelată, de post, cu semințe prăjite.", "Нежный постный суп с жареными семечками."],
    "🎃", G.warm, "moldovan", ["lunch", "dinner"], 4, 15, 30, 1, ["stove", "blender"],
    [["pumpkin", 800], ["carrot", 150], ["onion", 100], ["ginger", 15], ["vegetable_broth", 800], ["sunflower_oil", 15], ["pumpkin_seeds", 40], ["salt", 4]],
    [
      s("Călește ceapa și ghimbirul în ulei.", "Обжарьте лук и имбирь на масле.", 4),
      s("Adaugă dovleacul și morcovul cuburi, toarnă supa și fierbe.", "Добавьте тыкву и морковь кубиками, залейте бульоном и варите.", 25),
      s("Pasează cu blenderul până devine cremă.", "Пюрируйте блендером до кремовой консистенции."),
      s("Servește cu semințe de dovleac prăjite.", "Подавайте с обжаренными тыквенными семечками."),
    ], { mealPrepFriendly: true }),

  r("ghiveci-pui-multicooker", ["Pui cu legume la multicooker", "Курица с овощами в мультиварке"],
    ["Pui fraged și legume, fără efort.", "Нежная курица с овощами без лишних усилий."],
    "🍗", G.coral, "moldovan", ["lunch", "dinner"], 4, 15, 45, 1, ["multicooker"],
    [["chicken_thigh", 600], ["potato", 500], ["carrot", 150], ["onion", 100], ["bell_pepper", 150], ["tomato_paste", 30], ["paprika", 4], ["salt", 5]],
    [
      s("Taie puiul și legumele bucăți mari.", "Нарежьте курицу и овощи крупными кусками."),
      s("Pune totul în vasul multicookerului cu pasta de tomate, boia, sare și 200 ml apă.", "Сложите всё в чашу мультиварки с томатной пастой, паприкой, солью и 200 мл воды."),
      s("Gătește pe programul „Tocăniță”.", "Готовьте в режиме «Тушение».", 45),
    ], { mealPrepFriendly: true }),

  // ---------------- Ucrainene ----------------
  r("bors-rosu", ["Borș roșu ucrainean", "Украинский борщ"],
    ["Borș cu sfeclă, varză și vită.", "Борщ со свёклой, капустой и говядиной."],
    "🍲", G.beet, "ukrainian", ["lunch"], 6, 20, 90, 2, ["stove"],
    [["beef", 400], ["beet", 300], ["cabbage", 300], ["potato", 300], ["carrot", 120], ["onion", 100], ["tomato_paste", 40], ["garlic", 10], ["sour_cream", 90], ["dill", 15], ["salt", 8], ["bay_leaf", 1]],
    [
      s("Fierbe carnea în 2,5 l apă cu foaia de dafin.", "Отварите мясо в 2,5 л воды с лавровым листом.", 60),
      s("Adaugă cartofii cubulețe și varza tăiată fideluță.", "Добавьте картофель кубиками и нашинкованную капусту.", 10),
      s("Călește ceapa, morcovul și sfecla cu pasta de tomate; pune-le în oală.", "Пассеруйте лук, морковь и свёклу с томатной пастой; добавьте в кастрюлю.", 10),
      s("La final, adaugă usturoiul și mărarul. Servește cu smântână.", "В конце добавьте чеснок и укроп. Подавайте со сметаной.", 5),
    ], { mealPrepFriendly: true }),

  r("syrniki", ["Syrniki (clătite de brânză) la tigaie", "Сырники"],
    ["Mic-dejun proteic, cu fructe de pădure.", "Белковый завтрак с ягодами."],
    "🥞", G.warm, "ukrainian", ["breakfast"], 2, 10, 12, 2, ["stove"],
    [["cottage_cheese", 400], ["eggs", 1], ["flour", 40], ["honey", 15], ["sunflower_oil", 10], ["berries", 100]],
    [
      s("Amestecă brânza cu oul, mierea și făina.", "Смешайте творог с яйцом, мёдом и мукой."),
      s("Formează 8 chifteluțe plate și tăvălește-le prin făină.", "Сформируйте 8 плоских сырников, обваляйте в муке."),
      s("Prăjește în puțin ulei, la foc mediu, câte 3–4 minute pe parte.", "Обжаривайте на небольшом количестве масла по 3–4 минуты с каждой стороны.", 8),
      s("Servește cu fructe de pădure.", "Подавайте с ягодами."),
    ]),

  r("vareniki-cartofi", ["Colțunași (vareniki) cu cartofi", "Вареники с картошкой"],
    ["Colțunași de casă cu ceapă călită.", "Домашние вареники с жареным луком."],
    "🥟", G.earth, "ukrainian", ["lunch", "dinner"], 4, 45, 15, 3, ["stove"],
    [["flour", 350], ["potato", 600], ["onion", 150], ["sunflower_oil", 30], ["salt", 6], ["dill", 10]],
    [
      s("Frământă făina cu 180 ml apă și sare; lasă aluatul 20 de minute.", "Замесите муку со 180 мл воды и солью; дайте тесту отдохнуть 20 минут.", 20),
      s("Fierbe cartofii și fă piure cu jumătate din ceapa călită.", "Отварите картофель и сделайте пюре с половиной жареного лука.", 20),
      s("Întinde aluatul, taie cercuri, umple și lipește marginile.", "Раскатайте тесто, вырежьте кружки, начините и защипните."),
      s("Fierbe colțunașii în apă cu sare până se ridică la suprafață.", "Варите в подсоленной воде до всплытия.", 5),
      s("Servește cu restul de ceapă călită și mărar.", "Подавайте с оставшимся луком и укропом."),
    ], { mealPrepFriendly: true }),

  r("hrisca-ciuperci", ["Hrișcă cu ciuperci și ceapă", "Гречка с грибами и луком"],
    ["Garnitură sățioasă, de post.", "Сытное постное блюдо."],
    "🍄", G.earth, "ukrainian", ["lunch", "dinner"], 4, 10, 25, 1, ["stove"],
    [["buckwheat", 300], ["mushrooms", 400], ["onion", 150], ["carrot", 100], ["sunflower_oil", 25], ["salt", 5], ["parsley", 10]],
    [
      s("Spală hrișca și fierbe-o în 600 ml apă cu sare.", "Промойте гречку и сварите в 600 мл подсоленной воды.", 18),
      s("Călește ceapa, morcovul și ciupercile.", "Обжарьте лук, морковь и грибы.", 12),
      s("Amestecă totul și presară pătrunjel.", "Перемешайте и посыпьте петрушкой."),
    ], { mealPrepFriendly: true }),

  r("salata-varza", ["Salată de varză cu morcov (Vitaminka)", "Салат «Витаминный»"],
    ["Crocantă, ieftină, bogată în vitamina C.", "Хрустящий, недорогой, богат витамином C."],
    "🥗", G.green, "ukrainian", ["snack", "lunch", "dinner"], 4, 10, 0, 1, [],
    [["cabbage", 500], ["carrot", 150], ["apple", 150], ["sunflower_oil", 20], ["vinegar", 15], ["salt", 4], ["dill", 10]],
    [
      s("Taie varza fideluță și freac-o cu sare.", "Нашинкуйте капусту и перетрите с солью."),
      s("Adaugă morcovul și mărul rase, mărarul, uleiul și oțetul.", "Добавьте тёртые морковь и яблоко, укроп, масло и уксус."),
    ]),

  // ---------------- Mic dejun / gustări ----------------
  r("ovaz-overnight", ["Ovăz peste noapte cu fructe de pădure", "Овсянка на ночь с ягодами"],
    ["Mic-dejun gata dimineața, fără gătit.", "Завтрак готов утром — без готовки."],
    "🫐", G.blue, "international", ["breakfast"], 1, 5, 0, 1, [],
    [["oats", 50], ["milk", 150], ["greek_yogurt", 80], ["chia", 10], ["berries", 80], ["honey", 10]],
    [
      s("Amestecă ovăzul, laptele, iaurtul și chia într-un borcan.", "Смешайте овсянку, молоко, йогурт и чиа в банке."),
      s("Ține la frigider peste noapte (minim 4 ore).", "Уберите в холодильник на ночь (минимум 4 часа)."),
      s("Dimineața, pune fructele de pădure și mierea.", "Утром добавьте ягоды и мёд."),
    ], { mealPrepFriendly: true }),

  r("terci-ovaz-mar", ["Terci de ovăz cu măr și scorțișoară", "Овсяная каша с яблоком"],
    ["Cald, ieftin, gata în 10 minute.", "Тёплая, недорогая, готова за 10 минут."],
    "🥣", G.warm, "international", ["breakfast"], 1, 3, 7, 1, ["stove", "microwave"],
    [["oats", 60], ["milk", 200], ["apple", 120], ["walnuts", 15], ["honey", 8]],
    [
      s("Fierbe ovăzul în lapte, amestecând.", "Сварите овсянку на молоке, помешивая.", 5),
      s("Adaugă mărul ras și scorțișoară.", "Добавьте тёртое яблоко и корицу.", 2),
      s("Servește cu nuci și miere.", "Подавайте с орехами и мёдом."),
    ]),

  r("omleta-legume", ["Omletă cu spanac și roșii", "Омлет со шпинатом и помидорами"],
    ["Bogată în proteine, gata în 10 minute.", "Богат белком, готов за 10 минут."],
    "🍳", G.green, "mediterranean", ["breakfast", "dinner"], 1, 5, 7, 1, ["stove"],
    [["eggs", 3], ["spinach", 60], ["tomato", 100], ["feta", 30], ["olive_oil", 5], ["salt", 1], ["wholegrain_bread", 40]],
    [
      s("Bate ouăle cu sare.", "Взбейте яйца с солью."),
      s("Călește ușor spanacul și roșiile în ulei.", "Слегка обжарьте шпинат и помидоры на масле.", 2),
      s("Toarnă ouăle, presară feta și gătește acoperit la foc mic.", "Залейте яйцами, посыпьте фетой и готовьте под крышкой на слабом огне.", 5),
    ]),

  r("pancakes-proteice", ["Clătite proteice cu banană", "Протеиновые панкейки с бананом"],
    ["Pentru sportivi: 30+ g proteine.", "Для спортсменов: более 30 г белка."],
    "🥞", G.warm, "international", ["breakfast", "snack"], 1, 5, 8, 1, ["stove", "blender"],
    [["oats", 40], ["banana", 100], ["eggs", 2], ["protein_powder", 25], ["milk", 60], ["berries", 50]],
    [
      s("Mixează toate ingredientele (fără fructe de pădure) în blender.", "Смешайте все ингредиенты (кроме ягод) в блендере."),
      s("Coace clătite mici într-o tigaie antiaderentă, câte 2 minute pe parte.", "Жарьте небольшие панкейки на антипригарной сковороде по 2 минуты с каждой стороны.", 8),
      s("Servește cu fructe de pădure.", "Подавайте с ягодами."),
    ]),

  r("iaurt-nuci-miere", ["Iaurt grecesc cu nuci și miere", "Греческий йогурт с орехами и мёдом"],
    ["Gustare proteică în 2 minute.", "Белковый перекус за 2 минуты."],
    "🍯", G.warm, "mediterranean", ["snack", "breakfast"], 1, 2, 0, 1, [],
    [["greek_yogurt", 170], ["walnuts", 15], ["honey", 10]],
    [s("Pune iaurtul în bol, adaugă nucile și mierea.", "Выложите йогурт в миску, добавьте орехи и мёд.")]),

  r("smoothie-verde", ["Smoothie verde cu spanac și banană", "Зелёный смузи со шпинатом и бананом"],
    ["Rapid, plin de fibre.", "Быстро и много клетчатки."],
    "🥤", G.green, "international", ["snack", "breakfast"], 1, 5, 0, 1, ["blender"],
    [["spinach", 40], ["banana", 120], ["apple", 100], ["kefir", 200], ["chia", 8]],
    [s("Pune totul în blender și mixează 1 minut.", "Сложите всё в блендер и взбейте 1 минуту.")]),

  r("hummus-legume", ["Hummus cu bastonașe de legume", "Хумус с овощными палочками"],
    ["Gustare de post, bogată în fibre.", "Постный перекус, богатый клетчаткой."],
    "🧆", G.earth, "middle_eastern", ["snack"], 4, 10, 0, 1, ["blender"],
    [["chickpeas", 400], ["tahini", 40], ["lemon", 1], ["garlic", 5], ["olive_oil", 15], ["cumin", 2], ["salt", 3], ["carrot", 200], ["cucumber", 200], ["bell_pepper", 150]],
    [
      s("Pasează năutul cu tahini, zeamă de lămâie, usturoi, chimion și 50 ml apă.", "Измельчите нут с тахини, лимонным соком, чесноком, зирой и 50 мл воды."),
      s("Stropește cu ulei de măsline.", "Полейте оливковым маслом."),
      s("Servește cu bastonașe de morcov, castravete și ardei.", "Подавайте с палочками моркови, огурца и перца."),
    ], { mealPrepFriendly: true }),

  r("oua-avocado-keto", ["Ouă fierte cu avocado (keto)", "Яйца с авокадо (кето)"],
    ["Mic-dejun low-carb, sățios.", "Сытный низкоуглеводный завтрак."],
    "🥑", G.green, "international", ["breakfast", "snack"], 1, 3, 8, 1, ["stove"],
    [["eggs", 2], ["avocado", 1], ["lemon", 0.25], ["salt", 1], ["sesame", 3]],
    [
      s("Fierbe ouăle 8 minute, apoi răcește-le în apă rece.", "Варите яйца 8 минут, затем остудите в холодной воде.", 8),
      s("Taie avocado, stropește-l cu lămâie, sare și susan; servește cu ouăle.", "Нарежьте авокадо, сбрызните лимоном, посолите, посыпьте кунжутом; подавайте с яйцами."),
    ]),

  // ---------------- Mediteraneene / italiene ----------------
  r("salata-greceasca", ["Salată grecească", "Греческий салат"],
    ["Proaspătă, cu feta și măsline.", "Свежий салат с фетой и оливками."],
    "🥗", G.green, "mediterranean", ["lunch", "dinner", "snack"], 2, 10, 0, 1, [],
    [["tomato", 300], ["cucumber", 200], ["bell_pepper", 100], ["onion", 40], ["olives", 40], ["feta", 100], ["olive_oil", 15]],
    [
      s("Taie legumele bucăți mari.", "Нарежьте овощи крупно."),
      s("Adaugă măslinele, feta și uleiul de măsline.", "Добавьте оливки, фету и оливковое масло."),
    ]),

  r("somon-broccoli", ["Somon la cuptor cu broccoli și lămâie", "Лосось в духовке с брокколи"],
    ["Omega-3 și proteine, gata în 25 de minute.", "Омега-3 и белок за 25 минут."],
    "🐟", G.coral, "mediterranean", ["lunch", "dinner"], 2, 5, 20, 1, ["oven"],
    [["salmon", 300], ["broccoli", 400], ["lemon", 1], ["olive_oil", 10], ["garlic", 5], ["salt", 2], ["brown_rice", 120]],
    [
      s("Fierbe orezul brun.", "Отварите бурый рис.", 25),
      s("Așază somonul și broccoli în tavă, stropește cu ulei, lămâie, usturoi și sare.", "Выложите лосось и брокколи на противень, сбрызните маслом, лимоном, добавьте чеснок и соль."),
      s("Coace la 200°C.", "Запекайте при 200°C.", 18),
    ]),

  r("paste-ton", ["Paste integrale cu ton și roșii", "Цельнозерновая паста с тунцом"],
    ["Prânz rapid și proteic.", "Быстрый белковый обед."],
    "🍝", G.coral, "italian", ["lunch", "dinner"], 2, 5, 15, 1, ["stove"],
    [["pasta_wholegrain", 160], ["tuna_can", 160], ["canned_tomato", 400], ["garlic", 5], ["olive_oil", 10], ["parsley", 10], ["salt", 3]],
    [
      s("Fierbe pastele al dente.", "Отварите пасту до состояния al dente.", 10),
      s("Călește usturoiul în ulei, adaugă roșiile și fierbe sosul.", "Обжарьте чеснок, добавьте томаты и уварите соус.", 8),
      s("Adaugă tonul, amestecă cu pastele și presară pătrunjel.", "Добавьте тунец, смешайте с пастой и посыпьте петрушкой."),
    ]),

  r("risotto-ciuperci", ["Risotto cu ciuperci și parmezan", "Ризотто с грибами и пармезаном"],
    ["Cremos, fără smântână.", "Кремовое, без сливок."],
    "🍚", G.earth, "italian", ["lunch", "dinner"], 3, 10, 30, 2, ["stove"],
    [["rice", 240], ["mushrooms", 300], ["onion", 80], ["vegetable_broth", 900], ["parmesan", 40], ["butter", 15], ["olive_oil", 10], ["salt", 2]],
    [
      s("Călește ceapa și ciupercile în ulei.", "Обжарьте лук и грибы на масле.", 6),
      s("Adaugă orezul și prăjește-l 1 minut.", "Добавьте рис и обжарьте 1 минуту.", 1),
      s("Toarnă supa fierbinte câte un polonic, amestecând, până orezul e cremos.", "Подливайте горячий бульон по половнику, помешивая, пока рис не станет кремовым.", 20),
      s("Încorporează untul și parmezanul.", "Вмешайте масло и пармезан."),
    ]),

  r("shakshuka", ["Shakshuka", "Шакшука"],
    ["Ouă coapte în sos de roșii și ardei.", "Яйца, запечённые в соусе из томатов и перца."],
    "🍳", G.coral, "middle_eastern", ["breakfast", "dinner"], 2, 5, 20, 1, ["stove"],
    [["eggs", 4], ["canned_tomato", 400], ["bell_pepper", 150], ["onion", 80], ["garlic", 5], ["paprika", 3], ["cumin", 2], ["olive_oil", 10], ["wholegrain_bread", 80]],
    [
      s("Călește ceapa și ardeiul în ulei.", "Обжарьте лук и перец на масле.", 5),
      s("Adaugă roșiile, usturoiul și condimentele; fierbe sosul.", "Добавьте томаты, чеснок и специи; уварите соус.", 8),
      s("Fă 4 adâncituri, sparge ouăle și gătește acoperit.", "Сделайте 4 углубления, вбейте яйца и готовьте под крышкой.", 6),
    ]),

  r("cod-airfryer", ["Cod la air fryer cu legume", "Треска в аэрогриле с овощами"],
    ["Pește slab, crocant, fără prăjire în ulei.", "Нежирная хрустящая рыба без фритюра."],
    "🐟", G.blue, "mediterranean", ["lunch", "dinner"], 2, 5, 15, 1, ["airfryer"],
    [["cod", 350], ["zucchini", 250], ["bell_pepper", 150], ["olive_oil", 10], ["paprika", 2], ["lemon", 0.5], ["salt", 2]],
    [
      s("Condimentează peștele și legumele cu ulei, boia și sare.", "Приправьте рыбу и овощи маслом, паприкой и солью."),
      s("Gătește la air fryer, 190°C.", "Готовьте в аэрогриле при 190°C.", 14),
      s("Stropește cu lămâie la servire.", "При подаче сбрызните лимоном."),
    ]),

  r("pui-cuptor-legume", ["Piept de pui la cuptor cu legume", "Куриное филе в духовке с овощами"],
    ["Clasic high-protein pentru meal prep.", "Классика high-protein для meal prep."],
    "🍗", G.coral, "international", ["lunch", "dinner"], 4, 10, 30, 1, ["oven"],
    [["chicken_breast", 700], ["sweet_potato", 500], ["broccoli", 400], ["bell_pepper", 200], ["olive_oil", 20], ["paprika", 4], ["garlic", 8], ["salt", 4]],
    [
      s("Taie cartofii dulci și legumele; amestecă cu ulei și condimente.", "Нарежьте батат и овощи; перемешайте с маслом и специями."),
      s("Așază puiul deasupra și coace la 200°C.", "Выложите сверху курицу и запекайте при 200°C.", 30),
      s("Lasă puiul 5 minute să se odihnească, apoi feliază.", "Дайте курице отдохнуть 5 минут и нарежьте.", 5),
    ], { mealPrepFriendly: true }),

  r("caesar-light", ["Salată Caesar light cu pui", "Лёгкий салат «Цезарь» с курицей"],
    ["Dressing de iaurt în loc de maioneză.", "Йогуртовая заправка вместо майонеза."],
    "🥗", G.green, "international", ["lunch", "dinner"], 2, 10, 12, 1, ["stove"],
    [["chicken_breast", 250], ["lettuce", 200], ["parmesan", 20], ["greek_yogurt", 80], ["mustard", 5], ["garlic", 3], ["lemon", 0.5], ["wholegrain_bread", 60], ["olive_oil", 5]],
    [
      s("Gătește puiul la tigaie și feliază-l.", "Обжарьте курицу на сковороде и нарежьте.", 12),
      s("Amestecă iaurtul cu muștar, usturoi și lămâie pentru dressing.", "Смешайте йогурт с горчицей, чесноком и лимоном для заправки."),
      s("Rupe salata, adaugă puiul, crutoanele, parmezanul și dressingul.", "Порвите салат, добавьте курицу, сухарики, пармезан и заправку."),
    ]),

  r("gulas-vita", ["Gulaș de vită", "Гуляш из говядины"],
    ["Tocană densă, ideală pentru meal prep.", "Густое рагу, идеально для meal prep."],
    "🥘", G.coral, "international", ["lunch", "dinner"], 6, 20, 110, 2, ["stove", "multicooker"],
    [["beef", 900], ["onion", 300], ["bell_pepper", 200], ["potato", 600], ["tomato_paste", 60], ["paprika", 10], ["garlic", 10], ["sunflower_oil", 20], ["salt", 8]],
    [
      s("Rumenește carnea cuburi în ulei.", "Обжарьте мясо кубиками на масле.", 8),
      s("Adaugă ceapa, ardeiul, boiaua și pasta de tomate.", "Добавьте лук, перец, паприку и томатную пасту.", 5),
      s("Acoperă cu apă și fierbe la foc mic.", "Залейте водой и тушите на слабом огне.", 80),
      s("Adaugă cartofii și gătește până se înmoaie.", "Добавьте картофель и тушите до мягкости.", 25),
    ], { mealPrepFriendly: true }),

  // ---------------- Asiatice / vegane ----------------
  r("tofu-stirfry", ["Tofu stir-fry cu legume și orez", "Тофу стир-фрай с овощами и рисом"],
    ["Vegan, proteic, gata în 20 de minute.", "Веганское белковое блюдо за 20 минут."],
    "🥢", G.green, "asian", ["lunch", "dinner"], 2, 10, 15, 2, ["stove"],
    [["tofu", 300], ["broccoli", 200], ["bell_pepper", 150], ["carrot", 100], ["soy_sauce", 30], ["ginger", 10], ["garlic", 5], ["sunflower_oil", 15], ["rice", 140], ["sesame", 5]],
    [
      s("Fierbe orezul.", "Отварите рис.", 15),
      s("Prăjește tofu cuburi până devine auriu.", "Обжарьте тофу кубиками до золотистого цвета.", 6),
      s("Adaugă legumele, ghimbirul și usturoiul; sotează la foc mare.", "Добавьте овощи, имбирь и чеснок; жарьте на сильном огне.", 5),
      s("Stinge cu sos de soia și presară susan.", "Влейте соевый соус и посыпьте кунжутом."),
    ]),

  r("curry-linte", ["Curry de linte roșie cu lapte de cocos", "Карри из красной чечевицы"],
    ["Cremos, vegan și foarte ieftin.", "Кремовое, веганское и очень недорогое."],
    "🍛", G.warm, "asian", ["lunch", "dinner"], 4, 10, 25, 1, ["stove"],
    [["red_lentils", 250], ["coconut_milk", 200], ["canned_tomato", 400], ["onion", 120], ["garlic", 10], ["ginger", 10], ["curry", 8], ["sunflower_oil", 10], ["spinach", 100], ["salt", 4]],
    [
      s("Călește ceapa, usturoiul, ghimbirul și curry.", "Обжарьте лук, чеснок, имбирь и карри.", 4),
      s("Adaugă linte, roșiile, laptele de cocos și 500 ml apă; fierbe.", "Добавьте чечевицу, томаты, кокосовое молоко и 500 мл воды; варите.", 20),
      s("Încorporează spanacul la final.", "В конце вмешайте шпинат.", 1),
    ], { mealPrepFriendly: true }),

  r("noodles-creveti", ["Tăiței de orez cu creveți", "Рисовая лапша с креветками"],
    ["Rapid, ușor, în stil asiatic.", "Быстро и легко, в азиатском стиле."],
    "🍜", G.blue, "asian", ["lunch", "dinner"], 2, 10, 10, 2, ["stove"],
    [["rice_noodles", 150], ["shrimp", 250], ["bell_pepper", 100], ["carrot", 80], ["green_onion", 20], ["soy_sauce", 25], ["garlic", 5], ["ginger", 5], ["sunflower_oil", 10]],
    [
      s("Hidratează tăițeii în apă fierbinte.", "Залейте лапшу горячей водой.", 5),
      s("Sotează creveții cu usturoi și ghimbir.", "Обжарьте креветки с чесноком и имбирём.", 3),
      s("Adaugă legumele, tăițeii și sosul de soia; amestecă 2 minute.", "Добавьте овощи, лапшу и соевый соус; жарьте 2 минуты.", 2),
    ]),

  r("quinoa-bowl", ["Bol cu quinoa, năut și legume coapte", "Боул с киноа, нутом и печёными овощами"],
    ["Bol vegan complet, bun și rece.", "Полноценный веганский боул, хорош и холодным."],
    "🥙", G.green, "mediterranean", ["lunch", "dinner"], 2, 10, 25, 1, ["oven", "stove"],
    [["quinoa", 140], ["chickpeas", 240], ["zucchini", 200], ["bell_pepper", 150], ["spinach", 60], ["tahini", 25], ["lemon", 0.5], ["olive_oil", 10], ["cumin", 2], ["salt", 2]],
    [
      s("Fierbe quinoa în 280 ml apă.", "Сварите киноа в 280 мл воды.", 15),
      s("Coace legumele și năutul cu ulei și chimion la 210°C.", "Запеките овощи и нут с маслом и зирой при 210°C.", 22),
      s("Asamblează bolul cu spanac și dressing de tahini cu lămâie.", "Соберите боул со шпинатом и заправкой из тахини с лимоном."),
    ], { mealPrepFriendly: true }),

  r("macrou-cartofi", ["Macrou la cuptor cu cartofi noi", "Скумбрия в духовке с картофелем"],
    ["Pește gras accesibil, bogat în omega-3.", "Доступная жирная рыба, богатая омега-3."],
    "🐟", G.blue, "moldovan", ["lunch", "dinner"], 2, 10, 30, 1, ["oven"],
    [["mackerel", 400], ["potato", 400], ["lemon", 0.5], ["dill", 10], ["sunflower_oil", 10], ["salt", 3], ["cucumber", 200]],
    [
      s("Curăță macroul, sărează-l și pune lămâie și mărar în interior.", "Очистите скумбрию, посолите и вложите лимон и укроп."),
      s("Așază cartofii feliați în tavă și peștele deasupra.", "Выложите на противень нарезанный картофель, сверху рыбу."),
      s("Coace la 200°C.", "Запекайте при 200°C.", 30),
    ]),

  r("chiftele-naut-airfryer", ["Chiftele de năut la air fryer (falafel)", "Фалафель в аэрогриле"],
    ["Falafel vegan, fără prăjire în baie de ulei.", "Веганский фалафель без фритюра."],
    "🧆", G.earth, "middle_eastern", ["lunch", "snack", "dinner"], 3, 15, 15, 2, ["airfryer", "blender"],
    [["chickpeas", 480], ["onion", 60], ["garlic", 8], ["parsley", 20], ["cumin", 3], ["flour", 30], ["olive_oil", 10], ["lavash", 150], ["cucumber", 150], ["greek_yogurt", 100]],
    [
      s("Pasează năutul cu ceapa, usturoiul, pătrunjelul, chimionul și făina.", "Измельчите нут с луком, чесноком, петрушкой, зирой и мукой."),
      s("Formează chiftele și unge-le ușor cu ulei.", "Сформируйте шарики и слегка смажьте маслом."),
      s("Gătește la air fryer la 190°C, întorcându-le o dată.", "Готовьте в аэрогриле при 190°C, перевернув один раз.", 14),
      s("Servește în lavaș cu castraveți și sos de iaurt.", "Подавайте в лаваше с огурцами и йогуртовым соусом."),
    ]),

  r("chec-cacao-fara-zahar", ["Brioșe cu banană și cacao, fără zahăr", "Банановые маффины с какао без сахара"],
    ["Desert fără zahăr adăugat.", "Десерт без добавленного сахара."],
    "🧁", G.earth, "international", ["snack", "breakfast"], 6, 10, 22, 1, ["oven", "blender"],
    [["banana", 300], ["oats", 150], ["eggs", 2], ["cocoa", 20], ["baking_powder", 6], ["walnuts", 30], ["milk", 80]],
    [
      s("Mixează bananele, ouăle, laptele, ovăzul, cacao și praful de copt.", "Смешайте бананы, яйца, молоко, овсянку, какао и разрыхлитель."),
      s("Adaugă nucile tocate și împarte în 6 forme.", "Добавьте рубленые орехи и разложите по 6 формочкам."),
      s("Coace la 180°C.", "Выпекайте при 180°C.", 22),
    ], { mealPrepFriendly: true }),
  // ---------------- Digestie ușoară: puține calorii, multe proteine și fibre, fără balonare ----------------
  // Fără ceapă, usturoi, grâu, fasole uscată, varză sau lactoză; porții în limitele low-FODMAP (Monash/NHS).
  r("ovaz-overnight-kiwi", ["Ovăz peste noapte cu kiwi, chia și iaurt", "Овсянка на ночь с киви, чиа и йогуртом"],
    ["Se pregătește seara în 5 minute. Kiwi și chia ajută tranzitul, fără balonare.", "Готовится вечером за 5 минут. Киви и чиа помогают пищеварению без вздутия."],
    "🥝", G.green, "international", ["breakfast"], 1, 5, 0, 1, [],
    [["oats", 40], ["chia", 10], ["greek_yogurt", 150], ["lactose_free_milk", 100], ["kiwi", 2], ["pumpkin_seeds", 10]],
    [
      s("Amestecă într-un borcan ovăzul, chia, iaurtul și laptele fără lactoză.", "Смешайте в банке овсянку, чиа, йогурт и безлактозное молоко."),
      s("Închide borcanul și lasă-l peste noapte în frigider.", "Закройте банку и оставьте на ночь в холодильнике."),
      s("Dimineața adaugă kiwi tăiat cubulețe și semințele de dovleac.", "Утром добавьте нарезанный киви и тыквенные семечки."),
    ]),

  r("omleta-spanac-feta", ["Omletă cu spanac, roșii și feta", "Омлет со шпинатом, помидорами и фетой"],
    ["Mic dejun bogat în proteine, gata în 10 minute.", "Белковый завтрак за 10 минут."],
    "🍳", G.green, "mediterranean", ["breakfast", "dinner"], 1, 4, 6, 1, ["stove"],
    [["eggs", 3], ["spinach", 60], ["tomato", 100], ["feta", 25], ["green_onion", 10], ["olive_oil", 5], ["black_pepper", 1]],
    [
      s("Bate ouăle cu puțin piper.", "Взбейте яйца с перцем."),
      s("Călește 1 minut spanacul și partea verde a cepei în ulei.", "Обжарьте 1 минуту шпинат и зелёную часть лука на масле.", 1),
      s("Toarnă ouăle, presară feta și roșiile tăiate; gătește la foc mic, cu capac.", "Влейте яйца, посыпьте фетой и помидорами; готовьте на слабом огне под крышкой.", 5),
    ]),

  r("clatite-ovaz-afine", ["Clătite din ovăz cu afine și iaurt", "Овсяные блинчики с черникой и йогуртом"],
    ["Fără făină de grâu, îndulcite doar cu banană.", "Без пшеничной муки, сладость только от банана."],
    "🥞", G.blue, "international", ["breakfast"], 2, 10, 10, 1, ["stove", "blender"],
    [["oats", 80], ["eggs", 2], ["banana", 100], ["lactose_free_milk", 100], ["berries", 120], ["greek_yogurt", 150], ["sunflower_oil", 5]],
    [
      s("Mixează ovăzul, ouăle, banana și laptele până obții un aluat fluid.", "Смешайте в блендере овсянку, яйца, банан и молоко до жидкого теста."),
      s("Coace clătite mici într-o tigaie unsă ușor, câte 2 minute pe fiecare parte.", "Жарьте небольшие блинчики на слегка смазанной сковороде по 2 минуты с каждой стороны.", 8),
      s("Servește cu iaurt grecesc și afine.", "Подавайте с греческим йогуртом и черникой."),
    ]),

  r("smoothie-verde-digestiv", ["Smoothie verde cu kiwi și ghimbir", "Зелёный смузи с киви и имбирём"],
    ["Kiwi, ghimbir și in pentru o digestie ușoară, plus proteine din iaurt.", "Киви, имбирь и лён для лёгкого пищеварения, плюс белок из йогурта."],
    "🥤", G.green, "international", ["breakfast", "snack"], 1, 5, 0, 1, ["blender"],
    [["kiwi", 2], ["spinach", 30], ["ginger", 5], ["greek_yogurt", 150], ["lactose_free_milk", 150], ["flax", 10]],
    [
      s("Curăță kiwi și ghimbirul.", "Очистите киви и имбирь."),
      s("Pune totul în blender și mixează până devine cremos.", "Сложите всё в блендер и взбейте до кремообразного состояния.", 1),
    ]),

  r("supa-crema-dovlecel-ghimbir", ["Supă cremă de dovlecel și morcov cu ghimbir", "Крем-суп из кабачка и моркови с имбирём"],
    ["Caldă, blândă cu stomacul, cu turmeric și semințe de dovleac.", "Тёплый, щадящий для желудка, с куркумой и тыквенными семечками."],
    "🥣", G.warm, "international", ["lunch", "dinner"], 4, 10, 25, 1, ["stove", "blender"],
    [["zucchini", 600], ["carrot", 300], ["potato", 200], ["ginger", 15], ["turmeric", 3], ["olive_oil", 15], ["green_onion", 20], ["greek_yogurt", 200], ["pumpkin_seeds", 40], ["salt", 6]],
    [
      s("Taie legumele cuburi și călește-le 3 minute în ulei cu ghimbirul ras.", "Нарежьте овощи кубиками и обжарьте 3 минуты на масле с тёртым имбирём.", 3),
      s("Acoperă cu 1 l de apă, adaugă turmeric și sare, fierbe până se înmoaie.", "Залейте 1 л воды, добавьте куркуму и соль, варите до мягкости.", 20),
      s("Pasează cu blenderul vertical.", "Измельчите погружным блендером."),
      s("Servește cu o lingură de iaurt, ceapă verde și semințe de dovleac.", "Подавайте с ложкой йогурта, зелёным луком и тыквенными семечками."),
    ], { mealPrepFriendly: true }),

  r("supa-pui-orez-marar", ["Supă limpede de pui cu orez și mărar", "Куриный суп с рисом и укропом"],
    ["Supa clasică pentru un stomac sensibil — fără ceapă și usturoi.", "Классический суп для чувствительного желудка — без лука и чеснока."],
    "🍲", G.warm, "moldovan", ["lunch", "dinner"], 4, 10, 35, 1, ["stove"],
    [["chicken_breast", 500], ["rice", 100], ["carrot", 200], ["zucchini", 200], ["dill", 20], ["parsley", 15], ["lemon", 1], ["bay_leaf", 1], ["salt", 7]],
    [
      s("Pune pieptul de pui în 2 l de apă rece cu foaia de dafin; fierbe și ia spuma.", "Залейте куриное филе 2 л холодной воды с лавровым листом; доведите до кипения, снимите пену.", 15),
      s("Scoate puiul, adaugă morcovul tăiat rondele și orezul spălat.", "Выньте курицу, добавьте нарезанную морковь и промытый рис.", 10),
      s("Adaugă dovlecelul cubulețe și puiul rupt fâșii.", "Добавьте кабачок кубиками и курицу, разобранную на волокна.", 8),
      s("Acrește cu zeamă de lămâie, presară mărar și pătrunjel.", "Добавьте лимонный сок, посыпьте укропом и петрушкой."),
    ], { mealPrepFriendly: true }),

  r("pui-quinoa-legume-cuptor", ["Piept de pui la cuptor cu quinoa și legume", "Куриное филе в духовке с киноа и овощами"],
    ["Totul într-o tavă: proteine, fibre și legume colorate.", "Всё на одном противне: белок, клетчатка и овощи."],
    "🍗", G.coral, "mediterranean", ["lunch", "dinner"], 3, 15, 30, 1, ["oven", "stove"],
    [["chicken_breast", 450], ["quinoa", 120], ["zucchini", 300], ["bell_pepper", 200], ["carrot", 150], ["olive_oil", 20], ["paprika", 4], ["cumin", 3], ["lemon", 1], ["salt", 5]],
    [
      s("Taie legumele bucăți, amestecă-le cu jumătate din ulei, sare și chimion.", "Нарежьте овощи, смешайте с половиной масла, солью и зирой."),
      s("Freacă puiul cu boia, ulei și lămâie; pune-l în tavă peste legume.", "Натрите курицу паприкой, маслом и лимоном; выложите на овощи."),
      s("Coace la 200°C.", "Запекайте при 200°C.", 25),
      s("Între timp fierbe quinoa clătită în 300 ml de apă.", "Тем временем сварите промытую киноа в 300 мл воды.", 15),
    ], { mealPrepFriendly: true }),

  r("cod-cartofi-fenicul", ["Cod la cuptor cu cartofi și fenicul", "Треска в духовке с картофелем и фенхелем"],
    ["Pește alb ușor de digerat; feniculul reduce gazele.", "Легкоусвояемая белая рыба; фенхель уменьшает газы."],
    "🐟", G.blue, "mediterranean", ["lunch", "dinner"], 2, 10, 30, 1, ["oven"],
    [["cod", 350], ["potato", 400], ["fennel", 200], ["lemon", 1], ["olive_oil", 15], ["dill", 10], ["salt", 4], ["black_pepper", 1]],
    [
      s("Taie cartofii și feniculul felii subțiri, amestecă-le cu uleiul și sarea.", "Нарежьте картофель и фенхель тонкими ломтиками, смешайте с маслом и солью."),
      s("Coace-le la 200°C.", "Запекайте при 200°C.", 15),
      s("Pune peștele deasupra, cu felii de lămâie și mărar, și mai coace.", "Положите сверху рыбу с ломтиками лимона и укропом, запекайте ещё.", 15),
    ]),

  r("somon-hrisca-spanac", ["Somon cu hrișcă și spanac", "Лосось с гречкой и шпинатом"],
    ["Omega-3, fibre și magneziu — sățios, fără greutate.", "Омега-3, клетчатка и магний — сытно, без тяжести."],
    "🐟", G.coral, "international", ["lunch", "dinner"], 2, 10, 20, 1, ["stove", "oven"],
    [["salmon", 250], ["buckwheat", 100], ["spinach", 150], ["lemon", 1], ["olive_oil", 10], ["sesame", 5], ["salt", 3]],
    [
      s("Fierbe hrișca în 250 ml de apă cu puțină sare.", "Сварите гречку в 250 мл воды с солью.", 15),
      s("Coace somonul la 200°C, stropit cu lămâie.", "Запеките лосося при 200°C, сбрызнув лимоном.", 12),
      s("Călește spanacul 1 minut în ulei și servește totul cu susan.", "Обжарьте шпинат 1 минуту на масле и подавайте с кунжутом.", 1),
    ]),

  r("tocanita-curcan-dovlecel", ["Tocăniță de curcan cu dovlecel și orez brun", "Рагу из индейки с кабачком и бурым рисом"],
    ["Tocana de casă, fără ceapă și usturoi, cu turmeric și boia.", "Домашнее рагу без лука и чеснока, с куркумой и паприкой."],
    "🍲", G.earth, "moldovan", ["lunch", "dinner"], 4, 15, 35, 1, ["stove"],
    [["turkey", 500], ["brown_rice", 160], ["zucchini", 400], ["carrot", 200], ["canned_tomato", 400], ["green_onion", 20], ["paprika", 4], ["turmeric", 3], ["olive_oil", 15], ["parsley", 15], ["salt", 6]],
    [
      s("Fierbe orezul brun în 400 ml de apă.", "Сварите бурый рис в 400 мл воды.", 30),
      s("Rumenește ușor curcanul cubulețe în ulei.", "Слегка обжарьте индейку кубиками на масле.", 5),
      s("Adaugă morcovul, dovlecelul, roșiile, boiaua și turmericul; fierbe acoperit.", "Добавьте морковь, кабачок, томаты, паприку и куркуму; тушите под крышкой.", 20),
      s("Presară ceapă verde și pătrunjel; servește cu orezul.", "Посыпьте зелёным луком и петрушкой; подавайте с рисом."),
    ], { mealPrepFriendly: true }),

  r("chiftele-curcan-menta", ["Chiftele de curcan la cuptor cu salată de castraveți și mentă", "Тефтели из индейки с огуречным салатом и мятой"],
    ["Coapte, nu prăjite; sos de iaurt cu mentă, care calmează digestia.", "Запечённые, не жареные; соус из йогурта с мятой, успокаивающей пищеварение."],
    "🧆", G.green, "middle_eastern", ["lunch", "dinner"], 4, 15, 22, 2, ["oven"],
    [["turkey", 500], ["oats", 40], ["eggs", 1], ["parsley", 15], ["cumin", 3], ["cucumber", 400], ["greek_yogurt", 250], ["mint", 10], ["lemon", 1], ["olive_oil", 10], ["salt", 5]],
    [
      s("Toacă mărunt curcanul și amestecă-l cu ovăzul, oul, pătrunjelul, chimionul și sarea.", "Измельчите индейку и смешайте с овсянкой, яйцом, петрушкой, зирой и солью."),
      s("Formează 16 chiftele și coace-le la 200°C pe hârtie de copt.", "Сформируйте 16 тефтелей и запеките при 200°C на пергаменте.", 20),
      s("Amestecă iaurtul cu castravetele ras, menta, lămâia și uleiul.", "Смешайте йогурт с тёртым огурцом, мятой, лимоном и маслом."),
    ], { mealPrepFriendly: true }),

  r("tofu-orez-legume-wok", ["Tofu cu orez și legume la tigaie", "Тофу с рисом и овощами на сковороде"],
    ["Proteină vegetală blândă, cu ghimbir și susan.", "Мягкий растительный белок с имбирём и кунжутом."],
    "🥢", G.green, "asian", ["lunch", "dinner"], 2, 15, 20, 1, ["stove"],
    [["tofu", 280], ["rice", 100], ["bell_pepper", 200], ["carrot", 150], ["zucchini", 200], ["ginger", 10], ["soy_sauce", 20], ["sesame", 8], ["green_onion", 15], ["sunflower_oil", 6]],
    [
      s("Fierbe orezul.", "Сварите рис.", 15),
      s("Rumenește tofu cubulețe în ulei, apoi scoate-l.", "Обжарьте тофу кубиками на масле и выньте.", 6),
      s("Călește legumele fâșii cu ghimbirul 5 minute, să rămână crocante.", "Обжарьте овощи соломкой с имбирём 5 минут, чтобы остались хрустящими.", 5),
      s("Pune tofu înapoi, adaugă sosul de soia, susanul și ceapa verde.", "Верните тофу, добавьте соевый соус, кунжут и зелёный лук."),
    ]),

  r("salata-quinoa-ton", ["Salată de quinoa cu ton și legume", "Салат с киноа, тунцом и овощами"],
    ["Bună la pachet: proteine și fibre, fără să îngreuneze.", "Удобно взять с собой: белок и клетчатка без тяжести."],
    "🥗", G.blue, "mediterranean", ["lunch", "dinner"], 2, 10, 15, 1, ["stove"],
    [["quinoa", 100], ["tuna_can", 160], ["cucumber", 200], ["tomato", 200], ["spinach", 50], ["pumpkin_seeds", 20], ["olive_oil", 10], ["lemon", 1], ["parsley", 15], ["salt", 2]],
    [
      s("Fierbe quinoa clătită în 250 ml de apă și las-o să se răcească.", "Сварите промытую киноа в 250 мл воды и остудите.", 15),
      s("Taie castravetele și roșiile, toacă pătrunjelul.", "Нарежьте огурец и помидоры, измельчите петрушку."),
      s("Amestecă totul cu tonul scurs, uleiul și lămâia; presară semințele.", "Смешайте всё с тунцом, маслом и лимоном; посыпьте семечками."),
    ], { mealPrepFriendly: true }),

  r("salata-calda-linte-morcov", ["Salată caldă de linte cu morcov copt și feta", "Тёплый салат с чечевицей, печёной морковью и фетой"],
    ["Linte la conservă clătită, în porția tolerată, plus quinoa pentru proteine.", "Промытая консервированная чечевица в переносимой порции плюс киноа для белка."],
    "🥕", G.warm, "middle_eastern", ["lunch", "dinner"], 2, 10, 25, 1, ["oven", "stove"],
    [["canned_lentils", 90], ["quinoa", 80], ["carrot", 300], ["spinach", 80], ["feta", 50], ["olive_oil", 15], ["cumin", 3], ["lemon", 1], ["salt", 2]],
    [
      s("Coace morcovii tăiați bastonașe cu jumătate din ulei și chimion, la 200°C.", "Запеките морковь брусочками с половиной масла и зирой при 200°C.", 25),
      s("Fierbe quinoa în 170 ml de apă.", "Сварите киноа в 170 мл воды.", 15),
      s("Clătește bine lintea sub apă rece.", "Тщательно промойте чечевицу холодной водой."),
      s("Amestecă totul cu spanacul, feta, lămâia și restul de ulei.", "Смешайте всё со шпинатом, фетой, лимоном и оставшимся маслом."),
    ]),

  r("iaurt-fructe-in", ["Iaurt grecesc cu fructe de pădure, kiwi și in", "Греческий йогурт с ягодами, киви и льном"],
    ["Gustare de 2 minute: proteine și fibre blânde.", "Перекус за 2 минуты: белок и мягкая клетчатка."],
    "🫐", G.beet, "international", ["snack", "breakfast"], 1, 2, 0, 1, [],
    [["greek_yogurt", 170], ["berries", 80], ["kiwi", 1], ["flax", 10], ["pumpkin_seeds", 10]],
    [
      s("Pune iaurtul în bol, adaugă fructele, kiwi tăiat, inul și semințele.", "Выложите йогурт, добавьте ягоды, нарезанный киви, лён и семечки."),
    ]),

  r("budinca-chia-kiwi", ["Budincă de chia cu kiwi", "Пудинг из чиа с киви"],
    ["Se face seara; fibrele solubile din chia și kiwi ajută tranzitul.", "Готовится вечером; растворимая клетчатка чиа и киви помогает пищеварению."],
    "🥝", G.green, "international", ["snack", "breakfast"], 1, 5, 0, 1, [],
    [["chia", 25], ["lactose_free_milk", 200], ["greek_yogurt", 100], ["kiwi", 1], ["berries", 50], ["maple_syrup", 5]],
    [
      s("Amestecă chia cu laptele și siropul; după 10 minute amestecă din nou.", "Смешайте чиа с молоком и сиропом; через 10 минут перемешайте снова.", 10),
      s("Lasă-o în frigider minimum 3 ore sau peste noapte.", "Оставьте в холодильнике минимум на 3 часа или на ночь."),
      s("Servește cu iaurt, kiwi și fructe de pădure.", "Подавайте с йогуртом, киви и ягодами."),
    ]),

  r("cartofi-oua-spanac", ["Cartofi la cuptor cu ouă și spanac", "Печёный картофель с яйцами и шпинатом"],
    ["Comfort food ușor: cartofi copți, ouă moi și spanac.", "Лёгкая домашняя еда: печёный картофель, яйца и шпинат."],
    "🥔", G.earth, "international", ["breakfast", "lunch", "dinner"], 2, 10, 30, 1, ["oven"],
    [["potato", 400], ["eggs", 4], ["spinach", 150], ["olive_oil", 10], ["paprika", 2], ["green_onion", 10], ["salt", 3]],
    [
      s("Taie cartofii cuburi, amestecă-i cu ulei, boia și sare; coace-i la 210°C.", "Нарежьте картофель кубиками, смешайте с маслом, паприкой и солью; запекайте при 210°C.", 20),
      s("Adaugă spanacul, fă 4 găuri și sparge ouăle în ele.", "Добавьте шпинат, сделайте 4 углубления и разбейте в них яйца."),
      s("Coace până se întăresc albușurile.", "Запекайте, пока белки не схватятся.", 8),
    ]),

  r("mamaliguta-oua-feta", ["Mămăliguță cu ouă, feta și salată de roșii", "Мамалыга с яйцами, фетой и салатом из помидоров"],
    ["Varianta ușoară a clasicului: mălaiul e fără gluten și bine tolerat.", "Лёгкий вариант классики: кукурузная крупа без глютена и хорошо переносится."],
    "🌽", G.warm, "moldovan", ["breakfast", "lunch", "dinner"], 2, 5, 25, 1, ["stove"],
    [["cornmeal", 100], ["eggs", 3], ["feta", 40], ["tomato", 250], ["cucumber", 150], ["olive_oil", 10], ["dill", 10], ["salt", 4]],
    [
      s("Fierbe mămăliguța din mălai și 500 ml de apă cu sare, amestecând.", "Сварите мамалыгу из крупы и 600 мл подсоленной воды, помешивая.", 20),
      s("Fierbe ouăle 7 minute.", "Сварите яйца 7 минут.", 7),
      s("Taie roșiile și castraveții, adaugă mărar și ulei.", "Нарежьте помидоры и огурцы, добавьте укроп и масло."),
      s("Servește mămăliguța cu ouăle, feta sfărâmată și salata.", "Подавайте мамалыгу с яйцами, раскрошенной фетой и салатом."),
    ]),

  r("ceai-ghimbir-menta", ["Ceai digestiv cu ghimbir, mentă și lămâie", "Пищеварительный чай с имбирём, мятой и лимоном"],
    ["O cană după masă reduce balonarea. Practic fără calorii.", "Чашка после еды уменьшает вздутие. Почти без калорий."],
    "🍵", G.green, "international", ["snack"], 2, 3, 7, 1, ["stove"],
    [["ginger", 15], ["mint", 10], ["lemon", 1]],
    [
      s("Taie ghimbirul felii subțiri și fierbe-l în 500 ml de apă.", "Нарежьте имбирь тонкими ломтиками и прокипятите в 500 мл воды.", 5),
      s("Ia de pe foc, adaugă menta și lasă 5 minute la infuzat.", "Снимите с огня, добавьте мяту и настаивайте 5 минут.", 5),
      s("Strecoară și adaugă zeamă de lămâie.", "Процедите и добавьте лимонный сок."),
    ]),
  // ---------------- PP: bogate în proteine, blat din brânză/ou/iaurt/legume, doar pui sau ton ----------------
  // Fiecare rețetă are link spre sursa originală (site de rețete/nutriție). Textul pașilor e adaptat.
  r("shaorma-blat-morcov", ["Shaorma fără făină: blat de morcov, brânză și ou, cu pui", "Шаурма без муки: лаваш из моркови, сыра и яиц с курицей"],
    ["Blatul se coace 20 de minute din morcov ras, ouă și cașcaval; se rulează cu pui și sos de iaurt.", "Корж из тёртой моркови, яиц и сыра печётся 20 минут; сворачивается с курицей и йогуртовым соусом."],
    "🌯", G.warm, "middle_eastern", ["lunch", "dinner"], 2, 15, 35, 2, ["oven", "stove"],
    [["carrot", 300], ["eggs", 3], ["hard_cheese", 60], ["chicken_breast", 300], ["cucumber", 150], ["tomato", 150], ["greek_yogurt", 100], ["garlic", 5], ["dill", 10], ["paprika", 3], ["olive_oil", 5], ["salt", 3]],
    [
      s("Rade morcovul și cașcavalul, amestecă-le cu ouăle și puțină sare.", "Натрите морковь и сыр, смешайте с яйцами и солью."),
      s("Întinde compoziția subțire pe hârtie de copt și coace la 190°C.", "Распределите тонким слоем на пергаменте и выпекайте при 190°C.", 20),
      s("Taie puiul fâșii, condimentează cu boia și rumenește-l în tigaie.", "Нарежьте курицу полосками, приправьте паприкой и обжарьте.", 10),
      s("Amestecă iaurtul cu usturoi și mărar; unge blatul, pune puiul și legumele, rulează strâns.", "Смешайте йогурт с чесноком и укропом; смажьте корж, выложите курицу и овощи, плотно сверните."),
    ], { source: { name: "VkusVill — Шаурма из моркови", url: "https://vkusvill.ru/media/recipes/shaurma-iz-morkovi.html" } }),

  r("shaorma-blat-dovlecel", ["Shaorma cu blat de dovlecel și brânză, cu pui", "Шаурма на кабачковом лаваше с курицей"],
    ["Blat subțire din dovlecel ras, ou și cașcaval; umplutură de pui și legume.", "Тонкий корж из кабачка, яйца и сыра; начинка из курицы и овощей."],
    "🌯", G.green, "middle_eastern", ["lunch", "dinner"], 2, 15, 30, 2, ["oven", "stove"],
    [["zucchini", 400], ["eggs", 2], ["hard_cheese", 60], ["chicken_breast", 300], ["lettuce", 60], ["tomato", 150], ["greek_yogurt", 100], ["garlic", 5], ["salt", 3], ["black_pepper", 1]],
    [
      s("Rade dovlecelul, sărează-l și stoarce bine apa după 10 minute.", "Натрите кабачок, посолите и через 10 минут хорошо отожмите."),
      s("Amestecă-l cu ouăle și cașcavalul ras, întinde pe hârtie de copt și coace la 200°C.", "Смешайте с яйцами и тёртым сыром, распределите на пергаменте, выпекайте при 200°C.", 20),
      s("Gătește puiul fâșii în tigaie.", "Обжарьте курицу полосками.", 10),
      s("Unge blatul cu iaurt cu usturoi, adaugă puiul, salata și roșiile și rulează.", "Смажьте корж йогуртом с чесноком, выложите курицу, салат и помидоры, сверните."),
    ], { source: { name: "Lifehacker — завтрак из кабачка с яйцом и сыром", url: "https://lifehacker.ru/recipe/zavtrak-iz-kabachka/" } }),

  r("rulou-omleta-pui", ["Rulou de omletă la cuptor cu pui și castravete", "Омлетный рулет в духовке с курицей и огурцом"],
    ["Omletă cu cașcaval coaptă în tavă, rulată cu pui, cremă de brânză și castravete.", "Омлет с сыром на противне, свёрнутый с курицей, творожным сыром и огурцом."],
    "🥚", G.warm, "international", ["breakfast", "lunch", "dinner"], 2, 10, 20, 2, ["oven"],
    [["eggs", 5], ["hard_cheese", 40], ["chicken_breast", 200], ["cream_cheese", 60], ["cucumber", 150], ["dill", 10], ["salt", 3]],
    [
      s("Fierbe sau coace pieptul de pui și taie-l fâșii.", "Отварите или запеките куриное филе и нарежьте полосками.", 15),
      s("Bate ouăle cu sare și cașcaval ras, toarnă pe tava cu hârtie și coace la 180°C.", "Взбейте яйца с солью и тёртым сыром, вылейте на противень с пергаментом, выпекайте при 180°C.", 12),
      s("Unge omleta caldă cu cremă de brânză, pune puiul, castravetele și mărarul.", "Смажьте тёплый омлет творожным сыром, выложите курицу, огурец и укроп."),
      s("Rulează strâns, lasă 10 minute la rece și taie felii.", "Плотно сверните, охладите 10 минут и нарежьте."),
    ], { source: { name: "Lifehacker — яичный ролл с сыром", url: "https://lifehacker.ru/recipe/neobychnyj-yaichnyj-roll-s-syrom/" } }),

  r("lavas-branza-ou-ton", ["Lavaș din brânză și ou, cu ton", "Лаваш из творога и яиц с тунцом"],
    ["Blat proteic din brânză de vaci și ouă, umplut cu ton, ou și castravete.", "Белковый корж из творога и яиц с тунцом, яйцом и огурцом."],
    "🫓", G.blue, "international", ["breakfast", "lunch", "dinner"], 2, 10, 20, 2, ["oven", "blender"],
    [["cottage_cheese", 200], ["eggs", 3], ["tuna_can", 160], ["cucumber", 150], ["greek_yogurt", 60], ["green_onion", 15], ["salt", 2]],
    [
      s("Mixează brânza de vaci cu 2 ouă și puțină sare până devine cremoasă.", "Взбейте творог с 2 яйцами и солью до кремообразности."),
      s("Întinde subțire pe hârtie de copt și coace la 180°C până se rumenește.", "Распределите тонко на пергаменте и выпекайте при 180°C до румяности.", 20),
      s("Fierbe al treilea ou; amestecă tonul cu iaurtul, oul tocat și ceapa verde.", "Сварите третье яйцо; смешайте тунец с йогуртом, рубленым яйцом и луком."),
      s("Pune umplutura și castravetele pe blat și rulează.", "Выложите начинку и огурец на корж и сверните."),
    ], { source: { name: "Т—Ж — ПП-риет из тунца", url: "https://t-j.ru/tuna-riet/" } }),

  r("wrap-salata-pui", ["Wrap în frunze de salată cu pui și sos de iaurt", "Ролл в листьях салата с курицей и йогуртовым соусом"],
    ["Fără lipie: frunze crocante de salată, pui la tigaie și sos de iaurt cu usturoi.", "Без лаваша: хрустящие листья салата, курица и йогуртовый соус с чесноком."],
    "🥬", G.green, "international", ["lunch", "dinner"], 2, 10, 12, 1, ["stove"],
    [["chicken_breast", 350], ["lettuce", 150], ["cucumber", 150], ["tomato", 150], ["greek_yogurt", 120], ["garlic", 5], ["paprika", 3], ["olive_oil", 8], ["lemon", 1], ["salt", 3]],
    [
      s("Taie puiul fâșii, condimentează cu boia și sare și rumenește-l în ulei.", "Нарежьте курицу, приправьте паприкой и солью, обжарьте на масле.", 10),
      s("Amestecă iaurtul cu usturoi și lămâie.", "Смешайте йогурт с чесноком и лимоном."),
      s("Pune puiul, legumele și sosul în frunze mari de salată și rulează.", "Выложите курицу, овощи и соус на крупные листья салата и сверните."),
    ], { source: { name: "Lifehacker — ПП-шаурма с курицей", url: "https://lifehacker.ru/recipe/pp-shaurma-s-kuricej/" } }),

  r("pizza-blat-pui", ["Pizza cu blat din piept de pui tocat", "Пицца на основе из куриного фарша"],
    ["Blatul e carne de pui — 0 făină, multe proteine.", "Основа — куриный фарш: без муки, много белка."],
    "🍕", G.coral, "italian", ["lunch", "dinner"], 3, 15, 30, 2, ["oven", "blender"],
    [["chicken_breast", 500], ["eggs", 1], ["mozzarella", 120], ["tomato", 200], ["tomato_paste", 40], ["bell_pepper", 100], ["salt", 4], ["black_pepper", 1]],
    [
      s("Toacă pieptul de pui în blender cu oul, sarea și piperul.", "Измельчите филе в блендере с яйцом, солью и перцем."),
      s("Întinde-l într-un cerc de 1 cm pe hârtie de copt și coace la 190°C.", "Распределите кругом толщиной 1 см на пергаменте, запекайте при 190°C.", 15),
      s("Unge cu pastă de tomate, pune roșii, ardei și mozzarella.", "Смажьте томатной пастой, выложите помидоры, перец и моцареллу."),
      s("Mai coace până se topește brânza.", "Запекайте, пока сыр не расплавится.", 12),
    ], { source: { name: "Sportmaster — 5 рецептов ПП-пиццы без муки", url: "https://www.sportmaster.ru/media/articles/bez-muki-5-receptov-pp-piccy" } }),

  r("pizza-iaurt-ton", ["Pizza pe tavă cu blat de iaurt și ou, cu ton", "Пицца на противне на йогуртовом тесте с тунцом"],
    ["Aluat din iaurt grecesc, ou și puțină făină, fără drojdie; topping de ton și roșii.", "Тесто из греческого йогурта, яйца и немного муки без дрожжей; начинка — тунец и помидоры."],
    "🍕", G.coral, "italian", ["lunch", "dinner"], 3, 15, 25, 2, ["oven"],
    [["greek_yogurt", 250], ["eggs", 1], ["flour", 150], ["baking_powder", 5], ["tuna_can", 160], ["tomato", 200], ["mozzarella", 100], ["tomato_paste", 40], ["pickles", 60], ["salt", 3]],
    [
      s("Amestecă iaurtul, oul, făina, praful de copt și sarea într-un aluat moale.", "Смешайте йогурт, яйцо, муку, разрыхлитель и соль в мягкое тесто."),
      s("Întinde-l subțire în tava cu hârtie și coace 8 minute la 220°C.", "Раскатайте тонко на противне и выпекайте 8 минут при 220°C.", 8),
      s("Unge cu pastă de tomate; pune tonul, roșiile, castraveții murați și mozzarella.", "Смажьте томатной пастой; выложите тунец, помидоры, огурцы и моцареллу."),
      s("Coace până se topește brânza.", "Выпекайте, пока сыр не расплавится.", 12),
    ], { source: { name: "The Big Man's World — Protein Pizza", url: "https://thebigmansworld.com/protein-pizza/" } }),

  r("hachapuri-pp", ["Hachapuri PP cu brânză și ou", "ПП-хачапури с сыром и яйцом"],
    ["Aluat din brânză de vaci și albuș, cu telemea și gălbenuș la final.", "Тесто из творога и белка, с брынзой и желтком в конце."],
    "🥚", G.warm, "middle_eastern", ["breakfast", "lunch"], 2, 10, 25, 2, ["oven"],
    [["cottage_cheese", 250], ["eggs", 4], ["flour", 40], ["baking_powder", 4], ["sheep_cheese", 60], ["mozzarella", 60], ["salt", 1]],
    [
      s("Amestecă brânza de vaci cu 2 albușuri, făina, praful de copt și sarea.", "Смешайте творог с 2 белками, мукой, разрыхлителем и солью."),
      s("Formează 2 bărcuțe pe hârtie de copt și umple-le cu telemea și mozzarella rase.", "Сформируйте 2 лодочки на пергаменте и наполните тёртыми брынзой и моцареллой."),
      s("Coace la 200°C.", "Выпекайте при 200°C.", 20),
      s("Pune câte un gălbenuș (sau ou întreg) în fiecare și mai coace 3–4 minute.", "Положите в каждую желток (или яйцо) и выпекайте ещё 3–4 минуты.", 4),
    ], { source: { name: "Т—Ж — ПП-хачапури с творогом", url: "https://t-j.ru/zavtrak-na-stole-pp-khachapury-s-tvorogom-ili-drugoe/" } }),

  r("lipii-branza-tigaie", ["Lipii leneșe cu brânză, la tigaie", "Ленивое хачапури с творогом и брынзой на сковороде"],
    ["Mic dejun de 15 minute: brânză de vaci, ou și telemea, la tigaie.", "Завтрак за 15 минут: творог, яйцо и брынза на сковороде."],
    "🫓", G.warm, "moldovan", ["breakfast"], 2, 5, 12, 1, ["stove"],
    [["cottage_cheese", 200], ["eggs", 2], ["flour", 40], ["sheep_cheese", 60], ["dill", 10], ["sunflower_oil", 5]],
    [
      s("Amestecă brânza de vaci, ouăle, făina, telemeaua rasă și mărarul.", "Смешайте творог, яйца, муку, тёртую брынзу и укроп."),
      s("Întinde compoziția într-o tigaie unsă, acoperă cu capac și gătește la foc mic.", "Распределите в смазанной сковороде, накройте крышкой и готовьте на слабом огне.", 6),
      s("Întoarce și mai gătește pe partea cealaltă.", "Переверните и доведите до готовности.", 5),
    ], { source: { name: "Lifehacker — ленивое хачапури на сковороде", url: "https://lifehacker.ru/recipe/lenivoe-xachapuri-s-tvorogom-na-skovorode/" } }),

  r("achma-lavas-pp", ["Plăcintă leneșă din lavaș cu brânză și ou (ачма PP)", "Ленивая ПП-ачма из лаваша"],
    ["Foi de lavaș înmuiate în ouă și lapte, cu brânză de vaci, coapte la cuptor.", "Листы лаваша в яично-молочной заливке с творогом, запечённые в духовке."],
    "🥧", G.warm, "middle_eastern", ["breakfast", "snack"], 4, 15, 30, 1, ["oven"],
    [["lavash", 200], ["cottage_cheese", 300], ["eggs", 3], ["milk", 200], ["sheep_cheese", 80], ["dill", 15]],
    [
      s("Bate ouăle cu laptele; amestecă brânza de vaci cu telemeaua și mărarul.", "Взбейте яйца с молоком; смешайте творог с брынзой и укропом."),
      s("Așază foi de lavaș înmuiate în ouă și straturi de brânză în tavă.", "Выкладывайте в форму листы лаваша, смоченные в яйцах, чередуя с творогом."),
      s("Toarnă restul de ouă și coace la 190°C.", "Залейте остатками яиц и запекайте при 190°C.", 30),
    ], { source: { name: "Lifehacker — ленивая ПП-ачма из лаваша", url: "https://lifehacker.ru/recipe/pp-achma-iz-lavasha/" } }),

  r("caserola-dovlecei-pui", ["Caserolă proteică de dovlecei cu pui și brânză", "Белковая запеканка из кабачков с курицей и сыром"],
    ["Pui, dovlecei, ouă și iaurt — o cină ușoară la cuptor.", "Курица, кабачки, яйца и йогурт — лёгкий ужин в духовке."],
    "🥘", G.green, "international", ["lunch", "dinner"], 4, 15, 35, 1, ["oven"],
    [["chicken_breast", 400], ["zucchini", 500], ["eggs", 3], ["greek_yogurt", 150], ["hard_cheese", 60], ["tomato", 150], ["garlic", 5], ["dill", 10], ["salt", 5]],
    [
      s("Taie puiul și dovleceii cuburi mici; sărează dovleceii și stoarce-i.", "Нарежьте курицу и кабачки кубиками; кабачки посолите и отожмите."),
      s("Bate ouăle cu iaurtul, usturoiul și mărarul.", "Взбейте яйца с йогуртом, чесноком и укропом."),
      s("Pune puiul și dovleceii în tavă, toarnă amestecul, adaugă roșii și cașcaval.", "Выложите курицу и кабачки в форму, залейте смесью, добавьте помидоры и сыр."),
      s("Coace la 180°C.", "Запекайте при 180°C.", 35),
    ], { mealPrepFriendly: true, source: { name: "Lifehacker — белковая запеканка из кабачков с курицей", url: "https://lifehacker.ru/recipe/belkovaya-zapekanka-iz-kabachkov-s-kuricei/" } }),

  r("caserola-ton-dovlecei", ["Caserolă de ton cu dovlecei", "Белковая запеканка с тунцом и кабачками"],
    ["Ton, dovlecei și ouă la cuptor — gata în 40 de minute.", "Тунец, кабачки и яйца в духовке — за 40 минут."],
    "🥘", G.blue, "international", ["lunch", "dinner"], 3, 10, 30, 1, ["oven"],
    [["tuna_can", 320], ["zucchini", 500], ["eggs", 3], ["greek_yogurt", 100], ["hard_cheese", 50], ["dill", 10], ["salt", 3]],
    [
      s("Rade dovleceii, sărează-i și stoarce-i bine.", "Натрите кабачки, посолите и хорошо отожмите."),
      s("Amestecă-i cu tonul scurs, ouăle, iaurtul și mărarul.", "Смешайте с тунцом, яйцами, йогуртом и укропом."),
      s("Pune în tavă, presară cașcaval și coace la 180°C.", "Выложите в форму, посыпьте сыром, запекайте при 180°C.", 30),
    ], { mealPrepFriendly: true, source: { name: "Lifehacker — запеканка с тунцом и кабачками", url: "https://lifehacker.ru/recipe/zapekanki-s-tuncom-i-kabachkami/" } }),

  r("lasagna-dovlecei-pui", ["Lasagna din dovlecei cu pui și brânză de vaci", "Диетическая лазанья из кабачков с творогом и курицей"],
    ["Foi de dovlecel în loc de paste, cu sos de roșii și brânză de vaci.", "Пластины кабачка вместо листов теста, томатный соус и творог."],
    "🍝", G.coral, "italian", ["lunch", "dinner"], 4, 20, 30, 2, ["oven", "stove"],
    [["zucchini", 600], ["chicken_breast", 400], ["canned_tomato", 400], ["cottage_cheese", 250], ["eggs", 1], ["mozzarella", 100], ["garlic", 5], ["olive_oil", 10], ["salt", 5]],
    [
      s("Taie dovleceii felii subțiri pe lungime.", "Нарежьте кабачки тонкими пластинами вдоль."),
      s("Toacă puiul și călește-l cu usturoiul, apoi adaugă roșiile și fierbe.", "Измельчите курицу, обжарьте с чесноком, добавьте томаты и потушите.", 10),
      s("Amestecă brânza de vaci cu oul. Pune straturi: dovlecel, pui, brânză.", "Смешайте творог с яйцом. Выкладывайте слоями: кабачок, курица, творог."),
      s("Termină cu mozzarella și coace la 190°C.", "Сверху моцарелла; запекайте при 190°C.", 30),
    ], { mealPrepFriendly: true, source: { name: "Lifehacker — диетическая лазанья из кабачков", url: "https://lifehacker.ru/recipe/dieticheskaya-lazanya-iz-kabachkov-s-tvorogom/" } }),

  r("musaca-vinete-pui", ["Musaca ușoară de vinete cu pui tocat", "Мусака с куриным фаршем и баклажанами"],
    ["Vinete coapte, pui tocat cu roșii și sos de iaurt cu ou în loc de bechamel.", "Печёные баклажаны, куриный фарш с томатами и соус из йогурта с яйцом вместо бешамеля."],
    "🍆", G.beet, "mediterranean", ["lunch", "dinner"], 4, 20, 40, 2, ["oven", "stove"],
    [["eggplant", 600], ["chicken_breast", 450], ["canned_tomato", 400], ["onion", 80], ["greek_yogurt", 200], ["eggs", 1], ["hard_cheese", 50], ["olive_oil", 10], ["cumin", 2], ["salt", 5]],
    [
      s("Taie vinetele felii și coace-le 15 minute la 200°C.", "Нарежьте баклажаны и запеките 15 минут при 200°C.", 15),
      s("Călește ceapa și puiul tocat, adaugă roșiile și chimionul.", "Обжарьте лук и куриный фарш, добавьте томаты и зиру.", 12),
      s("Straturi în tavă: vinete, carne, vinete. Toarnă iaurtul bătut cu oul și presară cașcaval.", "Слоями: баклажаны, фарш, баклажаны. Залейте йогуртом с яйцом, посыпьте сыром."),
      s("Coace la 180°C.", "Запекайте при 180°C.", 25),
    ], { mealPrepFriendly: true, source: { name: "Lifehacker — мусака с куриным фаршем", url: "https://lifehacker.ru/recipe/musaka-s-kurinym-farshem-i-baklazhanami/" } }),

  r("pui-smantana-ciuperci", ["Pui în sos de smântână cu ciuperci, cu piure", "Фрикасе из курицы со сметанным соусом и пюре"],
    ["Comfort food: pui și ciuperci în sos cremos, servit cu piure.", "Курица и шампиньоны в нежном соусе с пюре."],
    "🍲", G.earth, "international", ["lunch", "dinner"], 3, 15, 30, 2, ["stove"],
    [["chicken_breast", 450], ["mushrooms", 300], ["onion", 80], ["sour_cream", 150], ["potato", 600], ["milk", 100], ["dill", 10], ["sunflower_oil", 10], ["salt", 5]],
    [
      s("Fierbe cartofii și fă piure cu laptele cald.", "Отварите картофель и сделайте пюре с тёплым молоком.", 20),
      s("Rumenește puiul cubulețe, apoi scoate-l.", "Обжарьте курицу кубиками и выньте.", 6),
      s("Călește ceapa și ciupercile, adaugă puiul și smântâna; fierbe 5 minute.", "Обжарьте лук и грибы, верните курицу, добавьте сметану; тушите 5 минут.", 8),
      s("Presară mărar și servește cu piureul.", "Посыпьте укропом и подавайте с пюре."),
    ], { source: { name: "Lifehacker — фрикасе из курицы со сметанным соусом", url: "https://lifehacker.ru/recipe/frikase-iz-kuricy-so-smetannym-sousom/" } }),

  r("tarta-cartofi-pui-ciuperci", ["Tartă comfort cu bază de piure, pui și ciuperci", "Тарт на картофельной основе с курицей и грибами"],
    ["Baza e din piure de cartofi copt; deasupra pui, ciuperci, sos de iaurt și cașcaval.", "Основа из картофельного пюре; сверху курица, грибы, йогуртовый соус и сыр."],
    "🥧", G.earth, "international", ["lunch", "dinner"], 4, 20, 40, 2, ["oven", "stove"],
    [["potato", 700], ["eggs", 2], ["chicken_breast", 350], ["mushrooms", 250], ["greek_yogurt", 150], ["hard_cheese", 60], ["onion", 60], ["sunflower_oil", 10], ["salt", 6]],
    [
      s("Fierbe cartofii, pasează-i cu un ou și întinde-i în tavă ca bază; coace 15 min la 200°C.", "Отварите картофель, разомните с яйцом, выложите в форму основой; запекайте 15 мин при 200°C.", 15),
      s("Călește ceapa, ciupercile și puiul cubulețe.", "Обжарьте лук, грибы и курицу кубиками.", 12),
      s("Pune umplutura pe bază, toarnă iaurtul bătut cu al doilea ou, presară cașcaval.", "Выложите начинку, залейте йогуртом со вторым яйцом, посыпьте сыром."),
      s("Coace la 190°C până se rumenește.", "Запекайте при 190°C до румяности.", 20),
    ], { mealPrepFriendly: true, source: { name: "VkusVill — картофельный киш с тунцом", url: "https://vkusvill.ru/media/recipes/kartofelnyy-kish-s-tuntsom.html" } }),

  r("quiche-ton-fara-blat", ["Quiche fără blat, cu ton și brânză", "Киш без теста с тунцом и сыром"],
    ["Ouă, ton, roșii și cașcaval coapte într-o formă — fără aluat.", "Яйца, тунец, помидоры и сыр в форме — без теста."],
    "🥧", G.blue, "mediterranean", ["breakfast", "lunch", "dinner"], 3, 10, 30, 1, ["oven"],
    [["eggs", 5], ["tuna_can", 160], ["milk", 100], ["tomato", 150], ["spinach", 60], ["hard_cheese", 60], ["olives", 30], ["salt", 2]],
    [
      s("Bate ouăle cu laptele și sarea.", "Взбейте яйца с молоком и солью."),
      s("Pune în formă tonul, spanacul, roșiile și măslinele.", "Выложите в форму тунец, шпинат, помидоры и оливки."),
      s("Toarnă ouăle, presară cașcaval și coace la 180°C.", "Залейте яйцами, посыпьте сыром, запекайте при 180°C.", 30),
    ], { source: { name: "Calvo — frittata cu ton și brânză", url: "https://calvo.es/en/receta/vegetable-frittata-with-tuna-and-cheese/" } }),

  r("frittata-ton-spanac", ["Frittata cu ton și spanac", "Фриттата с тунцом и шпинатом"],
    ["Cină de 20 de minute, cu 35 g proteine pe porție.", "Ужин за 20 минут, около 35 г белка на порцию."],
    "🍳", G.green, "italian", ["breakfast", "dinner"], 2, 5, 15, 1, ["stove", "oven"],
    [["eggs", 5], ["tuna_can", 160], ["spinach", 100], ["tomato", 100], ["feta", 40], ["olive_oil", 5], ["black_pepper", 1]],
    [
      s("Călește spanacul 1 minut într-o tigaie care merge la cuptor.", "Обжарьте шпинат 1 минуту на сковороде, подходящей для духовки.", 1),
      s("Toarnă ouăle bătute, adaugă tonul, roșiile și feta.", "Влейте взбитые яйца, добавьте тунец, помидоры и фету."),
      s("Gătește 3 minute pe foc, apoi 10 minute la cuptor la 190°C.", "Готовьте 3 минуты на огне, затем 10 минут в духовке при 190°C.", 13),
    ], { source: { name: "Sainsbury's — Tuna and spinach frittatas", url: "https://www.sainsburys.co.uk/shop/gb/groceries/find-recipes/tuna-and-spinach-frittatas" } }),

  r("pui-caprese", ["Pui la cuptor caprese, cu roșii și mozzarella", "Запечённая курица а-ля капрезе"],
    ["Piept de pui cu roșii, busuioc și mozzarella — simplu și proteic.", "Куриная грудка с помидорами и моцареллой — просто и белково."],
    "🍅", G.coral, "italian", ["lunch", "dinner"], 3, 10, 30, 1, ["oven"],
    [["chicken_breast", 500], ["tomato", 300], ["mozzarella", 125], ["olive_oil", 10], ["vinegar", 10], ["garlic", 5], ["salt", 4], ["black_pepper", 1]],
    [
      s("Bate ușor pieptul de pui, ca să aibă grosime egală; sărează.", "Слегка отбейте филе до равной толщины, посолите."),
      s("Stropește cu ulei, oțet și usturoi și coace la 200°C.", "Полейте маслом, уксусом и чесноком, запекайте при 200°C.", 20),
      s("Pune felii de roșii și mozzarella deasupra și mai coace.", "Выложите сверху помидоры и моцареллу, запекайте ещё.", 8),
    ], { source: { name: "Lifehacker — запеченная курица а-ля капрезе", url: "https://lifehacker.ru/recipe/zapechennaya-kurica-a-lya-kapreze/" } }),

  r("pui-caciula-branza-ou", ["Piept de pui sub căciulă de brânză și ou", "Куриное филе под сырно-яичной шапкой"],
    ["Fileuri suculente acoperite cu ou și cașcaval, la cuptor.", "Сочное филе под шапкой из яйца и сыра."],
    "🍗", G.warm, "international", ["lunch", "dinner"], 3, 10, 30, 1, ["oven"],
    [["chicken_breast", 500], ["eggs", 2], ["hard_cheese", 70], ["greek_yogurt", 60], ["garlic", 5], ["paprika", 3], ["salt", 4]],
    [
      s("Taie pieptul în fileuri subțiri, condimentează cu boia și sare.", "Нарежьте филе тонкими пластами, приправьте паприкой и солью."),
      s("Amestecă ouăle, iaurtul, cașcavalul ras și usturoiul.", "Смешайте яйца, йогурт, тёртый сыр и чеснок."),
      s("Acoperă fileurile cu amestecul și coace la 190°C.", "Покройте филе смесью и запекайте при 190°C.", 30),
    ], { source: { name: "Lifehacker — куриное филе под сырно-яичной шапкой", url: "https://lifehacker.ru/recipe/kurinoe-file-zapechyonnoe-pod-syrno-yaichnoj-shapkoj/" } }),

  r("pui-umplut-dovlecel", ["Piept de pui umplut cu dovlecel și roșii", "Куриные грудки, фаршированные кабачками и помидорами"],
    ["Felii de dovlecel și roșie în buzunare tăiate în piept, la cuptor.", "Кружочки кабачка и помидора в надрезах грудки, в духовке."],
    "🍗", G.green, "mediterranean", ["lunch", "dinner"], 2, 10, 30, 1, ["oven"],
    [["chicken_breast", 400], ["zucchini", 200], ["tomato", 150], ["mozzarella", 60], ["olive_oil", 10], ["paprika", 3], ["salt", 3]],
    [
      s("Fă tăieturi adânci în piepți (ca o carte), fără să-i tai de tot.", "Сделайте глубокие надрезы в грудках, не прорезая до конца."),
      s("Pune în ele felii de dovlecel, roșie și mozzarella; unge cu ulei și boia.", "Вложите кружочки кабачка, помидора и моцареллы; смажьте маслом с паприкой."),
      s("Coace la 200°C.", "Запекайте при 200°C.", 28),
    ], { source: { name: "Lifehacker — грудки, фаршированные кабачками", url: "https://lifehacker.ru/recipe/kurinye-grudki-farshirovannye-kabachkami-i-pomidorami/" } }),

  r("chiftele-pui-branza", ["Chiftele de pui la cuptor, cu brânză în mijloc", "Куриные котлеты с сыром внутри в духовке"],
    ["Carne de pui tocată, cu un cub de cașcaval în fiecare chiftea.", "Куриный фарш с кубиком сыра в каждой котлете."],
    "🧆", G.warm, "international", ["lunch", "dinner"], 4, 20, 22, 2, ["oven", "blender"],
    [["chicken_breast", 600], ["eggs", 1], ["zucchini", 150], ["hard_cheese", 80], ["parsley", 15], ["garlic", 5], ["salt", 5], ["black_pepper", 1]],
    [
      s("Toacă puiul cu oul, dovlecelul stors, usturoiul și pătrunjelul.", "Измельчите курицу с яйцом, отжатым кабачком, чесноком и петрушкой."),
      s("Formează chiftele, pune un cub de cașcaval în mijlocul fiecăreia și închide-le.", "Сформируйте котлеты, вложите внутрь кубик сыра и защипните."),
      s("Coace pe hârtie la 190°C.", "Запекайте на пергаменте при 190°C.", 22),
    ], { mealPrepFriendly: true, source: { name: "Lifehacker — куриные котлеты с сыром в духовке", url: "https://lifehacker.ru/recipe/kurinye-kotlety-s-syrom-v-duxovke/" } }),

  r("parjoale-pui-legume", ["Pârjoale de pui cu legume", "Куриные котлеты с овощами"],
    ["Carne de pui cu morcov și dovlecel — suculente, la cuptor.", "Курица с морковью и кабачком — сочные, в духовке."],
    "🧆", G.green, "moldovan", ["lunch", "dinner"], 4, 20, 22, 1, ["oven"],
    [["chicken_breast", 600], ["carrot", 150], ["zucchini", 150], ["eggs", 1], ["onion", 60], ["dill", 10], ["salt", 5]],
    [
      s("Toacă puiul; rade morcovul și dovlecelul și stoarce-i.", "Измельчите курицу; натрите морковь и кабачок, отожмите."),
      s("Amestecă totul cu oul, ceapa, mărarul și sarea.", "Смешайте всё с яйцом, луком, укропом и солью."),
      s("Formează pârjoale și coace-le la 190°C.", "Сформируйте котлеты и запекайте при 190°C.", 22),
    ], { mealPrepFriendly: true, source: { name: "Т—Ж — куриные котлеты с овощами", url: "https://t-j.ru/receptik-kurinye-kotlety-s-ovoshchami/" } }),

  r("salata-ton-ou-iaurt", ["Salată de ton cu ou, castravete și sos de iaurt cu mărar", "Салат с тунцом, яйцами и огурцами с йогуртом"],
    ["Fără maioneză: iaurt grecesc cu muștar și mărar.", "Без майонеза: греческий йогурт с горчицей и укропом."],
    "🥗", G.blue, "international", ["lunch", "dinner", "snack"], 2, 15, 10, 1, ["stove"],
    [["tuna_can", 160], ["eggs", 3], ["cucumber", 250], ["lettuce", 60], ["greek_yogurt", 120], ["mustard", 5], ["dill", 10], ["lemon", 1], ["salt", 2]],
    [
      s("Fierbe ouăle tari și răcește-le.", "Сварите яйца вкрутую и остудите.", 10),
      s("Taie ouăle și castraveții cubulețe; rupe tonul cu furculița.", "Нарежьте яйца и огурцы кубиками; разомните тунец вилкой."),
      s("Amestecă iaurtul cu muștar, lămâie și mărar și toarnă peste salată.", "Смешайте йогурт с горчицей, лимоном и укропом, заправьте салат."),
    ], { source: { name: "Lifehacker — салат с тунцом, яйцами и огурцами", url: "https://lifehacker.ru/recipe/salat-s-tuncom-yajcami-i-ogurcami/" } }),

  r("salata-pui-ciuperci-castraveti-murati", ["Salată de pui cu ciuperci, ou și castraveți murați", "Салат с курицей, грибами, яйцом и солёными огурцами"],
    ["Varianta ușoară: iaurt grecesc și muștar în loc de maioneză, fără porumb.", "Лёгкий вариант: греческий йогурт и горчица вместо майонеза, без кукурузы."],
    "🥗", G.earth, "moldovan", ["lunch", "dinner"], 3, 15, 25, 1, ["stove"],
    [["chicken_breast", 400], ["mushrooms", 250], ["eggs", 2], ["pickles", 150], ["greek_yogurt", 150], ["mustard", 5], ["green_onion", 15], ["sunflower_oil", 8], ["salt", 3]],
    [
      s("Fierbe pieptul de pui și ouăle; răcește-le.", "Отварите курицу и яйца; остудите.", 20),
      s("Călește ciupercile feliate în ulei.", "Обжарьте нарезанные грибы на масле.", 6),
      s("Taie puiul, ouăle și castraveții murați; amestecă cu iaurtul, muștarul și ceapa verde.", "Нарежьте курицу, яйца и огурцы; смешайте с йогуртом, горчицей и луком."),
    ], { source: { name: "BZI.ro — salată de pui cu ciuperci", url: "https://www.bzi.ro/salata-de-pui-cu-ciuperci-reteta-satioasa-gustoasa-si-usor-de-preparat-5540713" } }),

  r("barcute-castravete-ton", ["Bărcuțe de castravete cu ton și cremă de brânză", "Огуречные лодочки с тунцом и творожным сыром"],
    ["Gustare rece și proteică, gata în 10 minute.", "Холодная белковая закуска за 10 минут."],
    "🥒", G.green, "international", ["snack"], 2, 10, 0, 1, [],
    [["cucumber", 300], ["tuna_can", 160], ["cream_cheese", 60], ["greek_yogurt", 40], ["dill", 10], ["lemon", 1], ["black_pepper", 1]],
    [
      s("Taie castraveții pe lungime și scobește semințele cu o linguriță.", "Разрежьте огурцы вдоль и выньте семена ложкой."),
      s("Amestecă tonul cu crema de brânză, iaurtul, lămâia și mărarul.", "Смешайте тунец с творожным сыром, йогуртом, лимоном и укропом."),
      s("Umple bărcuțele și servește-le reci.", "Наполните лодочки и подавайте охлаждёнными."),
    ], { source: { name: "Т—Ж — ПП-риет из тунца", url: "https://t-j.ru/tuna-riet/" } }),

  r("cheesecake-branza-vaci-pp", ["Cheesecake PP la cuptor, din brânză de vaci", "ПП-чизкейк: творожная запеканка без муки"],
    ["Desert fără făină: brânză de vaci, ouă și iaurt, puțină miere.", "Десерт без муки: творог, яйца, йогурт и немного мёда."],
    "🍰", G.beet, "international", ["snack", "breakfast"], 6, 15, 50, 2, ["oven", "blender"],
    [["cottage_cheese", 600], ["eggs", 3], ["greek_yogurt", 200], ["honey", 50], ["lemon", 1], ["berries", 150]],
    [
      s("Mixează brânza de vaci cu ouăle, iaurtul, mierea și coaja de lămâie până e cremoasă.", "Взбейте творог с яйцами, йогуртом, мёдом и цедрой до кремообразности."),
      s("Toarnă într-o formă tapetată cu hârtie de copt și coace la 160°C.", "Вылейте в форму с пергаментом и выпекайте при 160°C.", 50),
      s("Lasă-l să se răcească în cuptor, apoi 3 ore la frigider. Servește cu fructe de pădure.", "Остудите в духовке, затем 3 часа в холодильнике. Подавайте с ягодами."),
    ], { mealPrepFriendly: true, source: { name: "Lifehacker — творожная запеканка как чизкейк", url: "https://lifehacker.ru/recipe/tvorozhnaya-zapekanka-kak-chizkejk/" } }),

  r("syrniki-cuptor-pp", ["Syrniki PP la cuptor", "ПП-сырники в духовке"],
    ["Mai puțină grăsime: coapte, nu prăjite.", "Меньше жира: запечённые, а не жареные."],
    "🥞", G.warm, "ukrainian", ["breakfast", "snack"], 3, 10, 20, 1, ["oven"],
    [["cottage_cheese", 450], ["eggs", 1], ["flour", 40], ["honey", 20], ["greek_yogurt", 150], ["berries", 100]],
    [
      s("Amestecă brânza de vaci cu oul, făina și mierea.", "Смешайте творог с яйцом, мукой и мёдом."),
      s("Formează 9 syrniki pe hârtie de copt.", "Сформируйте 9 сырников на пергаменте."),
      s("Coace la 190°C, întorcându-i la jumătate.", "Запекайте при 190°C, перевернув на середине.", 20),
      s("Servește cu iaurt grecesc și fructe de pădure.", "Подавайте с греческим йогуртом и ягодами."),
    ], { source: { name: "Т—Ж — сырники в духовке", url: "https://t-j.ru/baked-syrniki/" } }),

  r("clatite-proteice-banana-branza", ["Clătite proteice cu banană, ou și brânză de vaci", "Белковые блинчики с бананом, яйцом и творогом"],
    ["Fără ovăz și fără făină: doar banană, ouă și brânză de vaci.", "Без овсянки и муки: банан, яйца и творог."],
    "🥞", G.blue, "international", ["breakfast"], 2, 5, 12, 1, ["stove", "blender"],
    [["banana", 150], ["eggs", 3], ["cottage_cheese", 150], ["greek_yogurt", 100], ["honey", 10], ["sunflower_oil", 5]],
    [
      s("Mixează banana, ouăle și brânza de vaci.", "Смешайте в блендере банан, яйца и творог."),
      s("Coace clătite mici într-o tigaie unsă ușor, 2 minute pe fiecare parte.", "Жарьте небольшие блинчики на слегка смазанной сковороде по 2 минуты с каждой стороны.", 10),
      s("Servește cu iaurt și o linguriță de miere.", "Подавайте с йогуртом и ложкой мёда."),
    ], { source: { name: "BZI.ro — clătite proteice", url: "https://www.bzi.ro/clatite-proteice-cu-ovaz-un-mic-dejun-gustos-si-sanatos-4910176" } }),
  // ---------------- Gustoase și sănătoase: preferatele familiei, în variantă ușoară ----------------
  r("pui-teriyaki-legume", ["Pui teriyaki cu legume și orez", "Курица терияки с овощами и рисом"],
    ["Glazură lucioasă de soia, miere și ghimbir — ca la restaurant, în 25 de minute.", "Блестящая глазурь из соевого соуса, мёда и имбиря — как в ресторане, за 25 минут."],
    "🍱", G.warm, "asian", ["lunch", "dinner"], 3, 10, 20, 1, ["stove"],
    [["chicken_breast", 450], ["rice", 150], ["broccoli", 200], ["carrot", 150], ["soy_sauce", 40], ["honey", 20], ["ginger", 10], ["garlic", 5], ["sesame", 8], ["green_onion", 15], ["sunflower_oil", 8]],
    [
      s("Fierbe orezul.", "Сварите рис.", 15),
      s("Rumenește puiul cubulețe în ulei.", "Обжарьте курицу кубиками на масле.", 7),
      s("Adaugă morcovul și broccoli, apoi sosul de soia, mierea, ghimbirul și usturoiul; amestecă până se leagă glazura.", "Добавьте морковь и брокколи, затем соевый соус, мёд, имбирь и чеснок; помешивайте до глазури.", 5),
      s("Presară susan și ceapă verde; servește cu orezul.", "Посыпьте кунжутом и зелёным луком; подавайте с рисом."),
    ], { source: { name: "Lifehacker — бесподобная курица терияки", url: "https://lifehacker.ru/recipe/bespodobnaya-kurica-teriyaki/" } }),

  r("pui-teriyaki-portocala", ["Pui în sos teriyaki cu portocală", "Курица в соусе терияки с апельсиновым соком"],
    ["Dulce-acrișor, cu portocală proaspătă în loc de zahăr.", "Кисло-сладкая, со свежим апельсином вместо сахара."],
    "🍊", G.coral, "asian", ["lunch", "dinner"], 3, 10, 20, 1, ["stove"],
    [["chicken_thigh", 500], ["orange", 200], ["soy_sauce", 35], ["honey", 10], ["ginger", 10], ["garlic", 5], ["buckwheat", 150], ["sesame", 6], ["sunflower_oil", 8]],
    [
      s("Fierbe hrișca.", "Сварите гречку.", 15),
      s("Rumenește pulpele de pui tăiate bucăți.", "Обжарьте бёдра кусочками.", 8),
      s("Adaugă zeama și coaja de portocală, soia, mierea, ghimbirul și usturoiul; fierbe până se îngroașă.", "Добавьте сок и цедру апельсина, соевый соус, мёд, имбирь и чеснок; уварите до густоты.", 6),
      s("Presară susan și servește cu hrișca.", "Посыпьте кунжутом и подавайте с гречкой."),
    ], { source: { name: "Lifehacker — курица терияки с апельсиновым соком", url: "https://lifehacker.ru/recipe/kurica-v-souse-teriyaki-s-apelsinovym-sokom/" } }),

  r("nuggets-pui-migdale", ["Nuggets de pui la cuptor, în crustă de migdale", "Куриные наггетсы в духовке в миндальной панировке"],
    ["Crocante, fără prăjeală și fără făină — copiii și adulții le adoră.", "Хрустящие, без жарки и без муки — любят и дети, и взрослые."],
    "🍗", G.warm, "international", ["lunch", "dinner", "snack"], 3, 15, 14, 1, ["oven", "blender"],
    [["chicken_breast", 500], ["eggs", 1], ["almonds", 80], ["paprika", 3], ["garlic", 3], ["mustard", 5], ["greek_yogurt", 120], ["dill", 10], ["salt", 4]],
    [
      s("Macină migdalele și amestecă-le cu boia, usturoi și sare.", "Измельчите миндаль и смешайте с паприкой, чесноком и солью."),
      s("Taie puiul bucăți, trece-le prin oul bătut cu muștar, apoi prin migdale.", "Нарежьте курицу, обмакните в яйцо с горчицей, затем в миндаль."),
      s("Coace la 200°C, întorcându-le la jumătate.", "Запекайте при 200°C, перевернув на середине.", 14),
      s("Servește cu sos de iaurt și mărar.", "Подавайте с соусом из йогурта и укропа."),
    ], { source: { name: "Lifehacker — наггетсы, запечённые в духовке", url: "https://lifehacker.ru/recipe/poleznye-kurinye-naggetsy/" } }),

  r("nuggets-curcan-chefir", ["Nuggets de curcan marinate în chefir", "Наггетсы из индейки в кефирном маринаде"],
    ["Chefirul face carnea foarte fragedă; crustă crocantă din semințe și susan.", "Кефир делает мясо очень нежным; панировка из семечек."],
    "🍗", G.earth, "international", ["lunch", "dinner"], 3, 40, 22, 1, ["oven"],
    [["turkey", 500], ["kefir", 200], ["sunflower_seeds", 60], ["sesame", 20], ["paprika", 3], ["salt", 4], ["cucumber", 200]],
    [
      s("Taie curcanul bucăți și ține-l 30 de minute în chefir cu sare și boia.", "Нарежьте индейку и замаринуйте на 30 минут в кефире с солью и паприкой.", 30),
      s("Tăvălește bucățile prin semințe de floarea-soarelui măcinate și susan.", "Обваляйте в молотых семечках и кунжуте."),
      s("Coace la 200°C. Servește cu castraveți.", "Запекайте при 200°C. Подавайте с огурцами.", 22),
    ], { source: { name: "Lifehacker — наггетсы в кефирном маринаде", url: "https://lifehacker.ru/recipe/kurinye-naggetsy-v-kefirnom-marinade/" } }),

  r("frigarui-pui-iaurt", ["Frigărui de pui în marinadă de iaurt, la cuptor", "Шашлык из курицы в йогуртовом маринаде в духовке"],
    ["Gust de grătar, iarna, în bucătărie. Carnea rămâne suculentă.", "Вкус шашлыка зимой на кухне. Мясо остаётся сочным."],
    "🍢", G.coral, "middle_eastern", ["lunch", "dinner"], 4, 70, 25, 1, ["oven"],
    [["chicken_thigh", 700], ["greek_yogurt", 200], ["lemon", 1], ["paprika", 5], ["cumin", 3], ["garlic", 8], ["bell_pepper", 250], ["tomato", 250], ["cucumber", 250], ["salt", 6]],
    [
      s("Amestecă iaurtul cu lămâie, boia, chimion, usturoi și sare; marinează puiul cel puțin o oră.", "Смешайте йогурт с лимоном, паприкой, зирой, чесноком и солью; маринуйте курицу минимум час.", 60),
      s("Pune bucățile pe frigărui, alternând cu ardei.", "Нанижите на шпажки, чередуя с перцем."),
      s("Coace la 220°C pe grătarul cuptorului, cu o tavă dedesubt.", "Запекайте при 220°C на решётке над противнем.", 25),
      s("Servește cu salată de roșii și castraveți.", "Подавайте с салатом из помидоров и огурцов."),
    ], { source: { name: "Lifehacker — шашлык из курицы в йогуртовом маринаде", url: "https://lifehacker.ru/recipe/shashlyk-iz-kuricy-v-jogurtovom-marinade/" } }),

  r("pui-tandoori-cuptor", ["Pui tandoori la cuptor", "Курица тандури в духовке"],
    ["Condimente indiene, iaurt și lămâie: aromat, picant moderat, foarte ușor.", "Индийские специи, йогурт и лимон: ароматно, умеренно остро, очень легко."],
    "🍗", G.warm, "asian", ["lunch", "dinner"], 3, 40, 25, 1, ["oven"],
    [["chicken_breast", 500], ["greek_yogurt", 150], ["curry", 6], ["paprika", 4], ["ginger", 10], ["garlic", 5], ["lemon", 1], ["cucumber", 200], ["mint", 5], ["salt", 4]],
    [
      s("Amestecă iaurtul cu curry, boia, ghimbir, usturoi, lămâie și sare; marinează puiul 30 de minute.", "Смешайте йогурт с карри, паприкой, имбирём, чесноком, лимоном и солью; маринуйте курицу 30 минут.", 30),
      s("Coace la 220°C până se rumenește pe margini.", "Запекайте при 220°C до румяных краёв.", 25),
      s("Servește cu castravete și mentă.", "Подавайте с огурцом и мятой."),
    ], { source: { name: "Lifehacker — курица тандури в духовке", url: "https://lifehacker.ru/recipe/kurica-tanduri-v-duxovke/" } }),

  r("chiftele-curcan-sos-rosii", ["Chiftele de curcan la cuptor în sos de roșii", "Фрикадельки из индейки, запечённые в томатном соусе"],
    ["Ca la bunica, dar ușoare: carne de curcan, sos de roșii și puțin cașcaval.", "Как у бабушки, но легче: индейка, томатный соус и немного сыра."],
    "🍝", G.coral, "italian", ["lunch", "dinner"], 4, 15, 30, 1, ["oven"],
    [["turkey", 600], ["eggs", 1], ["onion", 60], ["parsley", 15], ["canned_tomato", 400], ["garlic", 5], ["hard_cheese", 50], ["zucchini", 300], ["salt", 5]],
    [
      s("Toacă curcanul și amestecă-l cu oul, ceapa, pătrunjelul și sarea; formează chiftele.", "Измельчите индейку, смешайте с яйцом, луком, петрушкой и солью; сформируйте фрикадельки."),
      s("Pune-le în tavă cu dovlecelul cuburi și toarnă roșiile cu usturoi.", "Выложите в форму с кабачком и залейте томатами с чесноком."),
      s("Coace la 200°C; în ultimele 5 minute presară cașcaval.", "Запекайте при 200°C; за 5 минут до конца посыпьте сыром.", 30),
    ], { mealPrepFriendly: true, source: { name: "Lifehacker — фрикадельки из индейки в духовке", url: "https://lifehacker.ru/recipe/frikadelki-iz-indejki-zapechyonnye-v-duxovke/" } }),

  r("chiftele-curcan-20min", ["Chiftele de curcan în sos de smântână și roșii (20 min)", "Тефтели из индейки в сметанно-томатном соусе за 20 минут"],
    ["Cina rapidă care iese mereu bine.", "Быстрый ужин, который всегда получается."],
    "🍲", G.warm, "ukrainian", ["dinner", "lunch"], 2, 8, 15, 1, ["stove"],
    [["turkey", 400], ["eggs", 1], ["carrot", 80], ["onion", 50], ["tomato_paste", 30], ["sour_cream", 60], ["dill", 10], ["potato", 400], ["salt", 4]],
    [
      s("Fierbe cartofii.", "Отварите картофель.", 15),
      s("Amestecă curcanul tocat cu oul, morcovul ras, ceapa și sarea; formează chiftele.", "Смешайте фарш индейки с яйцом, тёртой морковью, луком и солью; сформируйте тефтели."),
      s("Pune-le în tigaie, toarnă 200 ml apă cu pastă de tomate și smântână; fierbe acoperit.", "Выложите в сковороду, залейте 200 мл воды с томатной пастой и сметаной; тушите под крышкой.", 12),
      s("Presară mărar și servește cu cartofii.", "Посыпьте укропом и подавайте с картофелем."),
    ], { source: { name: "Lifehacker — тефтели из индейки за 20 минут", url: "https://lifehacker.ru/recipe/tefteli-iz-indeyki/" } }),

  r("plov-pui-cuptor", ["Plov cu pui la cuptor", "Плов с курицей в духовке"],
    ["Aromat, cu morcov, chimion și usturoi — fără să stai lângă oală.", "Ароматный, с морковью, зирой и чесноком — без присмотра."],
    "🍛", G.earth, "middle_eastern", ["lunch", "dinner"], 4, 15, 50, 1, ["oven", "stove"],
    [["chicken_thigh", 550], ["brown_rice", 240], ["carrot", 300], ["onion", 100], ["garlic", 15], ["cumin", 4], ["paprika", 3], ["sunflower_oil", 10], ["salt", 7]],
    [
      s("Rumenește puiul, ceapa și morcovul fâșii într-o oală care merge la cuptor.", "Обжарьте курицу, лук и морковь соломкой в кастрюле для духовки.", 10),
      s("Adaugă orezul spălat, chimionul, boiaua, sarea și 600 ml apă fierbinte; pune usturoiul întreg în mijloc.", "Добавьте промытый рис, зиру, паприку, соль и 600 мл кипятка; положите целый чеснок в центр."),
      s("Acoperă și coace la 180°C.", "Накройте и запекайте при 180°C.", 45),
    ], { mealPrepFriendly: true, source: { name: "Lifehacker — плов с курицей в духовке", url: "https://lifehacker.ru/recipe/plov-s-kuricej-v-duxovke/" } }),

  r("somon-lamaie-usturoi", ["Somon la cuptor cu lămâie, usturoi și ierburi", "Лосось, запечённый с лимоном и чесноком"],
    ["În folie, 25 de minute: somon suculent, cu aromă de citrice.", "В фольге за 25 минут: сочный лосось с ароматом цитруса."],
    "🐟", G.coral, "mediterranean", ["lunch", "dinner"], 2, 5, 25, 1, ["oven"],
    [["salmon", 300], ["lemon", 2], ["garlic", 5], ["dill", 10], ["olive_oil", 8], ["potato", 400], ["green_beans", 200], ["salt", 3]],
    [
      s("Taie cartofii felii și coace-i 15 minute la 200°C.", "Нарежьте картофель и запекайте 15 минут при 200°C.", 15),
      s("Pune somonul pe folie cu felii de lămâie, usturoi, mărar și ulei; închide folia.", "Выложите лосося на фольгу с лимоном, чесноком, укропом и маслом; заверните."),
      s("Coace somonul și fasolea verde lângă cartofi.", "Запекайте лосося и стручковую фасоль рядом с картофелем.", 15),
      s("Deschide folia în ultimele 3 minute ca să se rumenească.", "Раскройте фольгу за 3 минуты до конца, чтобы подрумянить.", 3),
    ], { source: { name: "Lifehacker — лосось с лимоном и розмарином", url: "https://lifehacker.ru/recipe/losos-zapechyonnyj-s-limonom-i-rozmarinom/" } }),

  r("cod-lamaie-patrunjel", ["Cod cu lămâie, usturoi și pătrunjel la cuptor", "Треска с лимоном, чесноком и петрушкой в духовке"],
    ["Pește alb fraged sub o crustă verde aromată.", "Нежная белая рыба под ароматной зелёной корочкой."],
    "🐟", G.blue, "mediterranean", ["lunch", "dinner"], 2, 10, 20, 1, ["oven"],
    [["cod", 400], ["lemon", 1], ["garlic", 5], ["parsley", 20], ["olive_oil", 10], ["cauliflower", 300], ["salt", 3]],
    [
      s("Toacă pătrunjelul cu usturoiul, coaja de lămâie și uleiul.", "Измельчите петрушку с чесноком, цедрой лимона и маслом."),
      s("Întinde amestecul peste pește; pune conopida buchețele în tavă.", "Покройте рыбу смесью; выложите соцветия цветной капусты в форму."),
      s("Coace la 200°C și stropește cu zeamă de lămâie.", "Запекайте при 200°C и сбрызните лимонным соком.", 20),
    ], { source: { name: "Lifehacker — треска с лимоном, чесноком и петрушкой", url: "https://lifehacker.ru/recipe/treska-s-limonom-chesnokom-i-petrushkoj-v-duxovke/" } }),

  r("stripsuri-pui-cuptor", ["Strips de pui crocante la cuptor, cu salată coleslaw ușoară", "Куриные стрипсы в духовке с лёгким коулслоу"],
    ["Fâșii crocante din pui, cu salată de morcov și varză cu iaurt.", "Хрустящие полоски курицы с салатом из моркови и капусты на йогурте."],
    "🍗", G.warm, "international", ["lunch", "dinner"], 3, 15, 18, 1, ["oven"],
    [["chicken_breast", 500], ["eggs", 1], ["sunflower_seeds", 50], ["sesame", 20], ["paprika", 4], ["cabbage", 250], ["carrot", 150], ["greek_yogurt", 100], ["lemon", 1], ["salt", 4]],
    [
      s("Taie puiul fâșii, trece-le prin ou și apoi prin semințele măcinate cu boia și sare.", "Нарежьте курицу полосками, обмакните в яйцо, затем в молотые семечки с паприкой и солью."),
      s("Coace la 210°C pe hârtie de copt.", "Запекайте при 210°C на пергаменте.", 18),
      s("Rade varza și morcovul și amestecă-le cu iaurtul și lămâia.", "Нашинкуйте капусту и морковь, смешайте с йогуртом и лимоном."),
    ], { source: { name: "Lifehacker — куриные стрипсы в духовке", url: "https://lifehacker.ru/recipe/kurinye-stripsy-v-duxovke/" } }),
  // ---------------- LunchLab (lunchlab.md): preparatele din meniurile-exemplu ale planurilor ----------------
  // Folosite cu permisiunea proprietarului. Site-ul publică doar denumirile; ingredientele și pașii sunt adaptați de noi.
  // — Plan „Pentru slăbire” (Slim)
  r("ll-papanasi-gem", ["Papanași dulci cu gem (la cuptor)", "Сладкие сырники с джемом"],
    ["Din meniul LunchLab Slim: brânză de vaci, ou, puțină făină, copți — cu gem din fructe de pădure.", "Из меню LunchLab Slim: творог, яйцо, немного муки, запечённые — с ягодным джемом."],
    "🥞", G.beet, "moldovan", ["breakfast"], 2, 10, 20, 1, ["oven", "stove"],
    [["cottage_cheese", 350], ["eggs", 1], ["flour", 45], ["honey", 10], ["berries", 150], ["maple_syrup", 10], ["greek_yogurt", 100]],
    [
      s("Amestecă brânza de vaci cu oul, făina și mierea.", "Смешайте творог с яйцом, мукой и мёдом."),
      s("Formează 6 papanași și coace-i pe hârtie la 190°C.", "Сформируйте 6 сырников и запекайте на пергаменте при 190°C.", 20),
      s("Fierbe fructele de pădure cu siropul 5 minute — gemul e gata.", "Проварите ягоды с сиропом 5 минут — джем готов.", 5),
      s("Servește cu gem și o lingură de iaurt.", "Подавайте с джемом и ложкой йогурта."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Slim", url: "https://lunchlab.md/ro/plans/slim" } }),

  r("ll-muffin-ciocolata", ["Muffin de ciocolată fit", "Шоколадный маффин (ПП)"],
    ["Gustare din planul Slim: cacao, banană și iaurt, fără zahăr adăugat.", "Перекус из плана Slim: какао, банан и йогурт, без добавленного сахара."],
    "🧁", G.earth, "international", ["snack"], 6, 10, 22, 1, ["oven"],
    [["banana", 200], ["eggs", 2], ["greek_yogurt", 150], ["flour", 100], ["cocoa", 25], ["baking_powder", 6], ["honey", 20]],
    [
      s("Pasează banana și amestec-o cu ouăle, iaurtul și mierea.", "Разомните банан, смешайте с яйцами, йогуртом и мёдом."),
      s("Adaugă făina, cacao și praful de copt; împarte în 6 forme.", "Добавьте муку, какао и разрыхлитель; разложите по 6 формочкам."),
      s("Coace la 180°C.", "Выпекайте при 180°C.", 22),
    ], { mealPrepFriendly: true, extraTags: ["lunchlab"], source: { name: "LunchLab — plan Slim", url: "https://lunchlab.md/ro/plans/slim" } }),

  r("ll-couscous-dovleac-peste", ["Cușcuș cu dovleac și file de pește alb", "Кускус с тыквой и филе белой рыбы"],
    ["Prânzul din planul Slim: pește alb la cuptor, dovleac copt și cușcuș cu ierburi.", "Обед плана Slim: белая рыба, печёная тыква и кускус с зеленью."],
    "🐟", G.warm, "mediterranean", ["lunch", "dinner"], 2, 10, 25, 1, ["oven", "stove"],
    [["cod", 300], ["pumpkin", 300], ["couscous", 100], ["olive_oil", 10], ["lemon", 1], ["parsley", 15], ["paprika", 2], ["salt", 3]],
    [
      s("Taie dovleacul cuburi, stropește cu ulei și boia și coace la 200°C.", "Нарежьте тыкву кубиками, сбрызните маслом с паприкой и запекайте при 200°C.", 25),
      s("Pune peștele în tavă lângă dovleac pentru ultimele 15 minute, cu lămâie.", "Добавьте рыбу с лимоном в форму на последние 15 минут.", 15),
      s("Toarnă 150 ml apă fierbinte peste cușcuș, acoperă 5 minute, apoi amestecă cu pătrunjel.", "Залейте кускус 150 мл кипятка на 5 минут, затем смешайте с петрушкой.", 5),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Slim", url: "https://lunchlab.md/ro/plans/slim" } }),

  r("ll-salata-creveti-nuci", ["Salată cu creveți și sos de nuci", "Салат с креветками и ореховым соусом"],
    ["Din planul Slim: creveți, frunze verzi și un sos cremos de nuci și iaurt.", "Из плана Slim: креветки, зелень и кремовый соус из орехов и йогурта."],
    "🦐", G.blue, "mediterranean", ["lunch", "dinner", "snack"], 2, 15, 5, 1, ["stove"],
    [["shrimp", 250], ["lettuce", 120], ["cucumber", 150], ["tomato", 150], ["walnuts", 25], ["greek_yogurt", 80], ["lemon", 1], ["garlic", 3], ["olive_oil", 5], ["salt", 2]],
    [
      s("Călește creveții 3 minute în ulei cu usturoi.", "Обжарьте креветки 3 минуты на масле с чесноком.", 3),
      s("Pisează nucile și amestecă-le cu iaurtul, lămâia și puțină apă.", "Измельчите орехи и смешайте с йогуртом, лимоном и водой."),
      s("Pune salata, castravetele, roșiile și creveții; toarnă sosul.", "Выложите салат, огурец, помидоры и креветки; полейте соусом."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Slim", url: "https://lunchlab.md/ro/plans/slim" } }),

  r("ll-pulpa-pui-bulgur-pesto", ["Pulpă de pui cu bulgur și sos pesto", "Куриное бедро с булгуром и соусом песто"],
    ["Cina din planul Slim: pui la cuptor, bulgur și pesto de casă cu busuioc.", "Ужин плана Slim: курица в духовке, булгур и домашний песто с базиликом."],
    "🍗", G.green, "italian", ["lunch", "dinner"], 2, 10, 30, 1, ["oven", "stove", "blender"],
    [["chicken_thigh", 300], ["bulgur", 100], ["basil", 25], ["parmesan", 15], ["walnuts", 10], ["olive_oil", 10], ["garlic", 3], ["lemon", 1], ["zucchini", 200], ["salt", 3]],
    [
      s("Coace pulpele de pui cu dovlecel la 200°C.", "Запекайте бёдра с кабачком при 200°C.", 30),
      s("Fierbe bulgurul în 200 ml apă.", "Сварите булгур в 200 мл воды.", 12),
      s("Mixează busuiocul, parmezanul, nucile, usturoiul, lămâia și uleiul — pesto.", "Смешайте в блендере базилик, пармезан, орехи, чеснок, лимон и масло — песто."),
      s("Servește puiul pe bulgur, cu pesto deasupra.", "Подавайте курицу на булгуре с песто."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Slim", url: "https://lunchlab.md/ro/plans/slim" } }),

  // — Plan „Pentru echilibru” (Balance)
  r("ll-granola-iaurt", ["Granola de casă cu iaurt", "Домашняя гранола с йогуртом"],
    ["Mic dejunul din planul Balance (și Vegan, cu iaurt vegetal). Granola se coace o dată pentru toată săptămâna.", "Завтрак планов Balance и Vegan (с растительным йогуртом). Гранола печётся сразу на неделю."],
    "🥣", G.warm, "international", ["breakfast"], 6, 10, 20, 1, ["oven"],
    [["oats", 240], ["almonds", 50], ["pumpkin_seeds", 40], ["honey", 50], ["sunflower_oil", 20], ["raisins", 40], ["greek_yogurt", 900], ["berries", 300]],
    [
      s("Amestecă ovăzul, migdalele tocate și semințele cu mierea și uleiul.", "Смешайте овсянку, рубленый миндаль и семечки с мёдом и маслом."),
      s("Întinde pe tavă și coace la 160°C, amestecând o dată.", "Распределите на противне и запекайте при 160°C, перемешав один раз.", 20),
      s("Adaugă stafidele după răcire; păstrează într-un borcan.", "После остывания добавьте изюм; храните в банке."),
      s("Servește 50 g granola cu 150 g iaurt și fructe.", "Подавайте 50 г гранолы со 150 г йогурта и ягодами."),
    ], { mealPrepFriendly: true, extraTags: ["lunchlab"], source: { name: "LunchLab — plan Balance", url: "https://lunchlab.md/ro/plans/balance" } }),

  r("ll-budinca-mere", ["Budincă de mere la cuptor", "Яблочная запеканка"],
    ["Gustarea din planul Balance: mere, brânză de vaci și ou, cu scorțișoară.", "Перекус плана Balance: яблоки, творог и яйцо."],
    "🍎", G.coral, "moldovan", ["snack", "breakfast"], 4, 10, 30, 1, ["oven"],
    [["apple", 400], ["cottage_cheese", 300], ["eggs", 2], ["oats", 40], ["honey", 20], ["greek_yogurt", 100]],
    [
      s("Taie merele felii subțiri.", "Нарежьте яблоки тонкими дольками."),
      s("Amestecă brânza de vaci, ouăle, ovăzul și mierea.", "Смешайте творог, яйца, овсянку и мёд."),
      s("Straturi de mere și cremă în tavă; coace la 180°C.", "Выложите слоями яблоки и творожную массу; запекайте при 180°C.", 30),
    ], { mealPrepFriendly: true, extraTags: ["lunchlab"], source: { name: "LunchLab — plan Balance", url: "https://lunchlab.md/ro/plans/balance" } }),

  r("ll-spaghetti-pui-spanac", ["Spaghetti cu pui și spanac", "Спагетти с курицей и шпинатом"],
    ["Prânzul din planul Balance: paste integrale, pui și spanac într-un sos cremos ușor.", "Обед плана Balance: цельнозерновые спагетти, курица и шпинат в лёгком сливочном соусе."],
    "🍝", G.green, "italian", ["lunch", "dinner"], 2, 10, 15, 1, ["stove"],
    [["pasta_wholegrain", 140], ["chicken_breast", 250], ["spinach", 150], ["milk", 150], ["parmesan", 20], ["garlic", 5], ["olive_oil", 8], ["salt", 3]],
    [
      s("Fierbe spaghetele.", "Отварите спагетти.", 10),
      s("Rumenește puiul fâșii cu usturoi în ulei.", "Обжарьте курицу полосками с чесноком.", 7),
      s("Adaugă spanacul și laptele, fierbe 2 minute, apoi parmezanul.", "Добавьте шпинат и молоко, прогрейте 2 минуты, затем пармезан.", 2),
      s("Amestecă cu pastele.", "Смешайте с пастой."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Balance", url: "https://lunchlab.md/ro/plans/balance" } }),

  r("ll-salata-pui-iaurt", ["Salată cu piept de pui și dressing de iaurt", "Салат с куриной грудкой и йогуртовой заправкой"],
    ["Din planul Balance: pui la grătar, legume crocante și dressing de iaurt cu muștar.", "Из плана Balance: курица-гриль, хрустящие овощи и йогуртовая заправка с горчицей."],
    "🥗", G.green, "international", ["lunch", "dinner", "snack"], 2, 10, 12, 1, ["stove"],
    [["chicken_breast", 250], ["lettuce", 120], ["cucumber", 150], ["tomato", 150], ["bell_pepper", 100], ["greek_yogurt", 100], ["mustard", 5], ["lemon", 1], ["olive_oil", 5], ["salt", 3]],
    [
      s("Gătește pieptul de pui în tigaie-grill și taie-l felii.", "Обжарьте грудку на гриль-сковороде и нарежьте.", 12),
      s("Amestecă iaurtul cu muștar și lămâie.", "Смешайте йогурт с горчицей и лимоном."),
      s("Pune legumele, puiul și dressingul.", "Выложите овощи, курицу и заправку."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Balance", url: "https://lunchlab.md/ro/plans/balance" } }),

  r("ll-vafe-julienne", ["Vafe cu julienne de pui și ciuperci", "Вафли с жульеном из курицы и грибов"],
    ["Cina din planul Balance: vafe sărate (sau clătite groase la tigaie) cu julienne cremos.", "Ужин плана Balance: несладкие вафли (или толстые блинчики) с нежным жульеном."],
    "🧇", G.earth, "international", ["dinner", "lunch"], 2, 15, 25, 2, ["stove"],
    [["eggs", 2], ["flour", 80], ["kefir", 150], ["baking_powder", 4], ["chicken_breast", 200], ["mushrooms", 200], ["onion", 50], ["sour_cream", 60], ["hard_cheese", 30], ["sunflower_oil", 6], ["salt", 3]],
    [
      s("Amestecă ouăle, chefirul, făina și praful de copt; coace vafe în aparat sau clătite groase în tigaie.", "Смешайте яйца, кефир, муку и разрыхлитель; испеките вафли или толстые блинчики.", 10),
      s("Călește ceapa, ciupercile și puiul cubulețe.", "Обжарьте лук, грибы и курицу кубиками.", 10),
      s("Adaugă smântâna și cașcavalul ras; fierbe 3 minute.", "Добавьте сметану и тёртый сыр; прогрейте 3 минуты.", 3),
      s("Servește julienne-ul peste vafe.", "Подавайте жульен на вафлях."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Balance", url: "https://lunchlab.md/ro/plans/balance" } }),

  // — Plan „Pentru masă musculară” (Fit)
  r("ll-oua-scrambled-legume", ["Ouă scrambled cu legume și brânză", "Яичный скрамбл с овощами и сыром"],
    ["Micul dejun din planul Fit: multe proteine, gata în 7 minute.", "Завтрак плана Fit: много белка за 7 минут."],
    "🍳", G.warm, "international", ["breakfast"], 1, 3, 5, 1, ["stove"],
    [["eggs", 3], ["bell_pepper", 80], ["tomato", 80], ["spinach", 30], ["hard_cheese", 25], ["wholegrain_bread", 50], ["olive_oil", 5], ["salt", 1]],
    [
      s("Călește ardeiul și spanacul 2 minute.", "Обжарьте перец и шпинат 2 минуты.", 2),
      s("Toarnă ouăle bătute și amestecă ușor până se încheagă cremos.", "Влейте взбитые яйца и мешайте до кремовой текстуры.", 3),
      s("Presară cașcaval, adaugă roșii și servește cu pâine integrală.", "Посыпьте сыром, добавьте помидоры, подавайте с хлебом."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Fit", url: "https://lunchlab.md/ro/plans/fit" } }),

  r("ll-salata-avocado-mozzarella", ["Salată cu avocado și mozzarella", "Салат с авокадо и моцареллой"],
    ["Din planurile Fit și Mama&Baby: avocado, mozzarella, roșii și frunze verzi.", "Из планов Fit и Mama&Baby: авокадо, моцарелла, помидоры и зелень."],
    "🥑", G.green, "italian", ["snack", "lunch"], 2, 10, 0, 1, [],
    [["avocado", 1], ["mozzarella", 125], ["tomato", 200], ["lettuce", 60], ["basil", 10], ["olive_oil", 8], ["lemon", 1], ["salt", 2]],
    [
      s("Taie avocado, mozzarella și roșiile.", "Нарежьте авокадо, моцареллу и помидоры."),
      s("Așază-le pe frunze, adaugă busuioc, ulei și lămâie.", "Выложите на листья, добавьте базилик, масло и лимон."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Fit", url: "https://lunchlab.md/ro/plans/fit" } }),

  r("ll-vita-inabusita-legume", ["Vită înăbușită cu legume", "Тушёная говядина с овощами"],
    ["Prânzul din planul Fit: carne de vită fragedă, morcov, ardei și cartofi.", "Обед плана Fit: нежная говядина, морковь, перец и картофель."],
    "🥩", G.earth, "moldovan", ["lunch", "dinner"], 4, 15, 90, 2, ["stove"],
    [["beef", 600], ["potato", 500], ["carrot", 200], ["bell_pepper", 150], ["onion", 100], ["tomato_paste", 30], ["bay_leaf", 1], ["sunflower_oil", 10], ["parsley", 15], ["salt", 6]],
    [
      s("Rumenește vita cuburi în ulei, apoi ceapa.", "Обжарьте говядину кубиками, затем лук.", 10),
      s("Adaugă pasta de tomate, dafinul și 600 ml apă; înăbușă acoperit.", "Добавьте томатную пасту, лавровый лист и 600 мл воды; тушите под крышкой.", 60),
      s("Adaugă cartofii, morcovul și ardeiul; mai fierbe până se înmoaie.", "Добавьте картофель, морковь и перец; тушите до мягкости.", 25),
      s("Presară pătrunjel.", "Посыпьте петрушкой."),
    ], { mealPrepFriendly: true, extraTags: ["lunchlab"], source: { name: "LunchLab — plan Fit", url: "https://lunchlab.md/ro/plans/fit" } }),

  r("ll-draniki-julienne", ["Chifteluțe de cartofi cu julienne de ciuperci", "Картофельные драники с грибным жульеном"],
    ["Din planul Fit: draniki copți la cuptor, cu sos cremos de ciuperci.", "Из плана Fit: драники в духовке со сливочным грибным соусом."],
    "🥔", G.earth, "ukrainian", ["lunch", "dinner"], 3, 20, 30, 2, ["oven", "stove"],
    [["potato", 600], ["eggs", 1], ["flour", 30], ["onion", 60], ["mushrooms", 250], ["sour_cream", 80], ["dill", 10], ["sunflower_oil", 10], ["salt", 5]],
    [
      s("Rade cartofii și ceapa, stoarce-i și amestecă cu oul, făina și sarea.", "Натрите картофель и лук, отожмите, смешайте с яйцом, мукой и солью."),
      s("Pune grămăjoare pe hârtie unsă și coace la 210°C, întorcând o dată.", "Выложите лепёшки на смазанный пергамент, запекайте при 210°C, перевернув.", 25),
      s("Călește ciupercile, adaugă smântâna și mărarul.", "Обжарьте грибы, добавьте сметану и укроп.", 8),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Fit", url: "https://lunchlab.md/ro/plans/fit" } }),

  r("ll-orez-mini-chiftele-somon", ["Orez cu sos de roșii și mini-chifteluțe din somon", "Рис с томатным соусом и мини-котлетами из лосося"],
    ["Cina din planul Fit: chifteluțe de somon la cuptor, sos de roșii și orez.", "Ужин плана Fit: мини-котлеты из лосося, томатный соус и рис."],
    "🍣", G.coral, "mediterranean", ["lunch", "dinner"], 3, 15, 25, 2, ["oven", "stove", "blender"],
    [["salmon", 400], ["eggs", 1], ["oats", 30], ["dill", 10], ["rice", 150], ["canned_tomato", 400], ["garlic", 5], ["olive_oil", 8], ["salt", 4]],
    [
      s("Toacă somonul cu oul, ovăzul, mărarul și sarea; formează mini-chiftele.", "Измельчите лосося с яйцом, овсянкой, укропом и солью; сформируйте мини-котлеты."),
      s("Coace-le la 200°C.", "Запекайте при 200°C.", 15),
      s("Fierbe orezul; separat fierbe roșiile cu usturoi și ulei 10 minute.", "Сварите рис; отдельно потушите томаты с чесноком 10 минут.", 15),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Fit", url: "https://lunchlab.md/ro/plans/fit" } }),

  // — Plan Vegan
  r("ll-salata-tofu-spanac", ["Salată cu tofu și spanac", "Салат с тофу и шпинатом"],
    ["Din planul Vegan: tofu rumenit, spanac proaspăt și dressing de susan.", "Из плана Vegan: обжаренный тофу, свежий шпинат и кунжутная заправка."],
    "🥗", G.green, "asian", ["lunch", "snack"], 2, 10, 8, 1, ["stove"],
    [["tofu", 250], ["spinach", 120], ["cucumber", 150], ["carrot", 100], ["tahini", 20], ["soy_sauce", 10], ["lemon", 1], ["sesame", 6], ["sunflower_oil", 5]],
    [
      s("Rumenește tofu cubulețe în ulei.", "Обжарьте тофу кубиками.", 8),
      s("Amestecă tahini cu soia, lămâie și 2 linguri de apă.", "Смешайте тахини с соевым соусом, лимоном и 2 ложками воды."),
      s("Pune spanacul, castravetele, morcovul ras și tofu; toarnă dressingul și presară susan.", "Выложите шпинат, огурец, тёртую морковь и тофу; полейте заправкой, посыпьте кунжутом."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Vegan", url: "https://lunchlab.md/ro/plans/vegan" } }),

  r("ll-orez-sos-rosii-legume", ["Orez cu sos de roșii și legume", "Рис с томатным соусом и овощами"],
    ["Prânzul din planul Vegan: orez brun cu legume înăbușite în sos de roșii.", "Обед плана Vegan: бурый рис с овощами в томатном соусе."],
    "🍅", G.coral, "mediterranean", ["lunch", "dinner"], 3, 10, 30, 1, ["stove"],
    [["brown_rice", 180], ["canned_tomato", 400], ["zucchini", 250], ["bell_pepper", 150], ["carrot", 150], ["onion", 60], ["garlic", 5], ["olive_oil", 10], ["basil", 10], ["salt", 4]],
    [
      s("Fierbe orezul brun.", "Сварите бурый рис.", 30),
      s("Călește ceapa, morcovul, ardeiul și dovlecelul.", "Обжарьте лук, морковь, перец и кабачок.", 8),
      s("Adaugă roșiile și usturoiul; fierbe 12 minute, apoi busuiocul.", "Добавьте томаты и чеснок; тушите 12 минут, затем базилик.", 12),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Vegan", url: "https://lunchlab.md/ro/plans/vegan" } }),

  r("ll-salata-quinoa-broccoli", ["Salată cu quinoa și broccoli", "Салат с киноа и брокколи"],
    ["Din planul Vegan: quinoa, broccoli la abur, semințe și lămâie.", "Из плана Vegan: киноа, брокколи на пару, семечки и лимон."],
    "🥦", G.green, "international", ["lunch", "snack"], 2, 10, 15, 1, ["stove"],
    [["quinoa", 100], ["broccoli", 200], ["cucumber", 100], ["pumpkin_seeds", 20], ["olive_oil", 10], ["lemon", 1], ["parsley", 10], ["salt", 2]],
    [
      s("Fierbe quinoa clătită în 200 ml apă.", "Сварите промытую киноа в 200 мл воды.", 15),
      s("Fierbe broccoli la abur 4 minute.", "Приготовьте брокколи на пару 4 минуты.", 4),
      s("Amestecă totul cu castravete, semințe, ulei, lămâie și pătrunjel.", "Смешайте всё с огурцом, семечками, маслом, лимоном и петрушкой."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Vegan", url: "https://lunchlab.md/ro/plans/vegan" } }),

  r("ll-hrisca-chiftele-tofu", ["Hrișcă cu chifteluțe vegetale (tofu)", "Гречка с растительными котлетами"],
    ["Cina din planul Vegan (în original: hrișcă verde cu chifteluțe din soia).", "Ужин плана Vegan (в оригинале: зелёная гречка и соевые котлеты)."],
    "🌾", G.earth, "ukrainian", ["lunch", "dinner"], 3, 15, 25, 2, ["oven", "stove", "blender"],
    [["buckwheat", 180], ["tofu", 300], ["carrot", 100], ["onion", 50], ["oats", 30], ["soy_sauce", 10], ["paprika", 3], ["sunflower_oil", 8], ["dill", 10]],
    [
      s("Fierbe hrișca.", "Сварите гречку.", 15),
      s("Mixează tofu cu morcovul, ceapa, ovăzul, soia și boiaua; formează chiftele.", "Смешайте тофу с морковью, луком, овсянкой, соевым соусом и паприкой; сформируйте котлеты."),
      s("Coace-le la 200°C, unse cu puțin ulei.", "Запекайте при 200°C, слегка смазав маслом.", 20),
      s("Servește cu hrișca și mărar.", "Подавайте с гречкой и укропом."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Vegan", url: "https://lunchlab.md/ro/plans/vegan" } }),

  // — Plan Diabet
  r("ll-salata-fructe-iaurt", ["Salată de fructe cu iaurt", "Фруктовый салат с йогуртом"],
    ["Micul dejun din planul Diabet: fructe cu indice glicemic mai mic, iaurt și semințe.", "Завтрак плана Diabetes: фрукты с низким ГИ, йогурт и семечки."],
    "🍓", G.beet, "international", ["breakfast", "snack"], 1, 5, 0, 1, [],
    [["greek_yogurt", 170], ["berries", 100], ["kiwi", 1], ["orange", 80], ["chia", 8], ["almonds", 10]],
    [
      s("Taie kiwi și portocala.", "Нарежьте киви и апельсин."),
      s("Pune fructele peste iaurt și presară chia și migdale.", "Выложите фрукты на йогурт, посыпьте чиа и миндалём."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Diabet", url: "https://lunchlab.md/ro/plans/diabetes" } }),

  r("ll-mere-coapte", ["Mere coapte cu fructe uscate", "Запечённые яблоки с сухофруктами"],
    ["Gustarea din planul Diabet: mere coapte cu nuci, puțină stafidă și scorțișoară.", "Перекус плана Diabetes: печёные яблоки с орехами и изюмом."],
    "🍏", G.coral, "moldovan", ["snack"], 2, 5, 25, 1, ["oven"],
    [["apple", 300], ["walnuts", 20], ["raisins", 15], ["plums_dried", 20], ["greek_yogurt", 80]],
    [
      s("Scobește cotorul merelor.", "Удалите сердцевину яблок."),
      s("Umple-le cu nuci tocate, stafide și prune.", "Наполните рублеными орехами, изюмом и черносливом."),
      s("Coace la 180°C; servește cu iaurt.", "Запекайте при 180°C; подавайте с йогуртом.", 25),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Diabet", url: "https://lunchlab.md/ro/plans/diabetes" } }),

  r("ll-hrisca-stroganoff-pui", ["Hrișcă cu legume și stroganoff de pui", "Гречка с овощами и бефстрогановом из курицы"],
    ["Prânzul din planul Diabet: pui în sos de iaurt și roșii, hrișcă și legume.", "Обед плана Diabetes: курица в соусе из йогурта и томатов, гречка и овощи."],
    "🍲", G.earth, "ukrainian", ["lunch", "dinner"], 3, 10, 25, 1, ["stove"],
    [["chicken_breast", 450], ["buckwheat", 150], ["onion", 60], ["tomato_paste", 25], ["greek_yogurt", 150], ["carrot", 100], ["zucchini", 200], ["sunflower_oil", 8], ["dill", 10], ["salt", 4]],
    [
      s("Fierbe hrișca.", "Сварите гречку.", 15),
      s("Rumenește puiul fâșii cu ceapa.", "Обжарьте курицу полосками с луком.", 8),
      s("Adaugă pasta de tomate și 100 ml apă; ia de pe foc și amestecă iaurtul.", "Добавьте томатную пасту и 100 мл воды; снимите с огня и вмешайте йогурт.", 4),
      s("Călește morcovul și dovlecelul și servește totul cu mărar.", "Обжарьте морковь и кабачок, подавайте всё с укропом.", 6),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Diabet", url: "https://lunchlab.md/ro/plans/diabetes" } }),

  r("ll-salata-mozzarella", ["Salată cu mozzarella și legume", "Салат с моцареллой"],
    ["Din planul Diabet: mozzarella, roșii, castraveți și frunze, cu ulei de măsline.", "Из плана Diabetes: моцарелла, помидоры, огурцы и зелень с оливковым маслом."],
    "🧀", G.green, "italian", ["snack", "lunch"], 2, 8, 0, 1, [],
    [["mozzarella", 125], ["tomato", 200], ["cucumber", 150], ["lettuce", 60], ["basil", 8], ["olive_oil", 8], ["vinegar", 5], ["salt", 2]],
    [
      s("Taie mozzarella și legumele.", "Нарежьте моцареллу и овощи."),
      s("Amestecă cu busuioc, ulei și oțet.", "Заправьте базиликом, маслом и уксусом."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — plan Diabet", url: "https://lunchlab.md/ro/plans/diabetes" } }),

  r("ll-supa-linte-naut", ["Supă de linte cu năut", "Чечевичный суп с нутом"],
    ["Cina din planul Diabet: fibre și proteine vegetale, cu chimion.", "Ужин плана Diabetes: клетчатка и растительный белок, с зирой."],
    "🥣", G.warm, "middle_eastern", ["lunch", "dinner"], 4, 10, 30, 1, ["stove", "blender"],
    [["red_lentils", 200], ["chickpeas", 240], ["carrot", 150], ["onion", 80], ["canned_tomato", 200], ["cumin", 4], ["olive_oil", 10], ["lemon", 1], ["salt", 6]],
    [
      s("Călește ceapa și morcovul în ulei cu chimion.", "Обжарьте лук и морковь с зирой.", 5),
      s("Adaugă lintea, roșiile și 1,2 l apă; fierbe până se înmoaie.", "Добавьте чечевицу, томаты и 1,2 л воды; варите до мягкости.", 20),
      s("Pasează parțial, adaugă năutul clătit și fierbe încă 5 minute; acrește cu lămâie.", "Частично измельчите, добавьте нут и варите ещё 5 минут; добавьте лимон.", 5),
    ], { mealPrepFriendly: true, extraTags: ["lunchlab"], source: { name: "LunchLab — plan Diabet", url: "https://lunchlab.md/ro/plans/diabetes" } }),

  // — Plan Mama&Baby
  r("ll-somon-broccoli-conopida", ["File de somon cu broccoli și conopidă", "Филе лосося с брокколи и цветной капустой"],
    ["Prânzul din planul Mama&Baby: omega-3, calciu și legume la abur.", "Обед плана Mama&Baby: омега-3, кальций и овощи на пару."],
    "🐟", G.blue, "international", ["lunch", "dinner"], 2, 5, 20, 1, ["oven", "stove"],
    [["salmon", 300], ["broccoli", 200], ["cauliflower", 200], ["lemon", 1], ["olive_oil", 8], ["dill", 8], ["salt", 3]],
    [
      s("Coace somonul la 200°C cu lămâie și mărar.", "Запеките лосося при 200°C с лимоном и укропом.", 15),
      s("Fierbe broccoli și conopida la abur.", "Приготовьте брокколи и цветную капусту на пару.", 6),
      s("Stropește legumele cu ulei de măsline și servește.", "Полейте овощи оливковым маслом и подавайте."),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — planuri", url: "https://lunchlab.md/ro/plans" } }),

  r("ll-supa-pui-taitei-casa", ["Supă de pui cu tăiței de casă", "Куриный бульон с домашней лапшой"],
    ["Din planul Mama&Baby: supă limpede, caldă, cu tăiței făcuți în casă.", "Из плана Mama&Baby: прозрачный бульон с домашней лапшой."],
    "🍜", G.warm, "moldovan", ["lunch", "dinner"], 4, 20, 50, 2, ["stove"],
    [["chicken_whole", 500], ["flour", 100], ["eggs", 1], ["carrot", 150], ["onion", 80], ["parsley", 15], ["dill", 15], ["bay_leaf", 1], ["salt", 7]],
    [
      s("Fierbe puiul cu ceapa și dafinul în 2,5 l apă; ia spuma.", "Варите курицу с луком и лавровым листом в 2,5 л воды; снимите пену.", 40),
      s("Frământă făina cu oul și puțină apă, întinde subțire și taie tăiței.", "Замесите муку с яйцом и водой, раскатайте тонко и нарежьте лапшу."),
      s("Strecoară supa, adaugă morcovul și tăițeii; fierbe 6 minute.", "Процедите бульон, добавьте морковь и лапшу; варите 6 минут.", 6),
      s("Pune carnea mărunțită și verdeața.", "Добавьте мясо и зелень."),
    ], { mealPrepFriendly: true, extraTags: ["lunchlab"], source: { name: "LunchLab — planuri", url: "https://lunchlab.md/ro/plans" } }),

  r("ll-quiche-pui-conopida", ["Quiche cu file de pui și conopidă", "Киш с куриным филе и цветной капустой"],
    ["Cina din planul Mama&Baby: fără aluat, cu ouă, lapte și cașcaval.", "Ужин плана Mama&Baby: без теста, с яйцами, молоком и сыром."],
    "🥧", G.warm, "international", ["dinner", "lunch"], 3, 15, 35, 1, ["oven"],
    [["chicken_breast", 300], ["cauliflower", 300], ["eggs", 4], ["milk", 150], ["hard_cheese", 60], ["dill", 10], ["salt", 4]],
    [
      s("Fierbe conopida 5 minute și fă-o buchețele; taie puiul cubulețe.", "Отварите цветную капусту 5 минут; нарежьте курицу кубиками.", 5),
      s("Pune-le în formă; toarnă ouăle bătute cu laptele, mărarul și sarea.", "Выложите в форму; залейте яйцами, взбитыми с молоком, укропом и солью."),
      s("Presară cașcaval și coace la 180°C.", "Посыпьте сыром и запекайте при 180°C.", 30),
    ], { extraTags: ["lunchlab"], source: { name: "LunchLab — planuri", url: "https://lunchlab.md/ro/plans" } }),
];

/** Exemplu de video cu capitole sincronizate (URL configurat de admin). */
export const DEMO_VIDEO_NOTE =
  "Rețetele demo nu au video atașat. Din panoul Admin poți adăuga un link YouTube/Vimeo sau încărca un fișier, cu capitole pentru fiecare pas.";
