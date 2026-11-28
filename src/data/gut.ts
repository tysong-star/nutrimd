import type { L10n } from "@/lib/types";

/**
 * Cum „se poartă” fiecare ingredient în digestie.
 *
 *  bloating — bogat în FODMAP (fructani, GOS, lactoză, fructoză în exces, polioli): fermentează în
 *             intestin și dă gaze/balonare la multe persoane (Monash University, NHS).
 *  heavy    — gras / greu de digerat: încetinește golirea stomacului, senzație de greutate.
 *  moderate — de obicei bine tolerat în porții mici (cantitatea e în notă).
 *  soothing — ajută digestia: fibre blânde, carminative (ghimbir, mentă, fenicul, chimion),
 *             probiotice sau alimente cu efect dovedit (kiwi verde → tranzit, mai puțină balonare).
 *  (fără intrare) — neutru, bine tolerat.
 *
 * `swap` = înlocuitorul folosit automat când modul „Fără balonare” e pornit.
 * Orientativ, nu e sfat medical: toleranța e individuală.
 */
export type GutLevel = "soothing" | "moderate" | "bloating" | "heavy";

export interface GutInfo { level: GutLevel; note: L10n; swap?: string; /** cantitatea înlocuitorului față de original */ ratio?: number }

const g = (level: GutLevel, ro: string, ru: string, swap?: string, ratio?: number): GutInfo => ({ level, note: { ro, ru }, swap, ratio });

export const GUT: Record<string, GutInfo> = {
  // ——— Balonează (FODMAP ridicat)
  onion: g("bloating", "Fructani — una dintre cele mai frecvente cauze de balonare. Folosește partea verde a cepei verzi.", "Фруктаны — частая причина вздутия. Используйте зелёную часть зелёного лука.", "green_onion", 0.25),
  garlic: g("bloating", "Fructani, chiar și în cantitate mică. Aroma o poți lua din ulei în care ai prăjit usturoiul (apoi îl scoți).", "Фруктаны даже в малом количестве. Аромат можно взять из масла, в котором обжарили и вынули чеснок.", "green_onion"),
  cabbage: g("bloating", "Varza crudă sau în cantitate mare produce gaze (rafinoză).", "Сырая капуста в большом количестве вызывает газы (рафиноза)."),
  sauerkraut: g("bloating", "Mult fermentată, dar în porții mari balonează (fructani, manitol).", "Хотя и ферментирована, в больших порциях вызывает вздутие."),
  cauliflower: g("bloating", "Manitol — fermentează în intestin. Broccoli (doar buchețelele) e mai blând.", "Маннит — бродит в кишечнике. Брокколи (только соцветия) мягче.", "broccoli"),
  mushrooms: g("bloating", "Manitol — balonează la multe persoane. Dovlecelul e un înlocuitor bun.", "Маннит — у многих вызывает вздутие. Кабачок — хорошая замена.", "zucchini"),
  green_peas: g("bloating", "GOS și fructani. Fasolea verde e o alternativă blândă.", "ГОС и фруктаны. Стручковая фасоль — мягкая альтернатива.", "green_beans"),
  white_beans: g("bloating", "Fasolea uscată e printre cele mai „gazoase” alimente (GOS).", "Сухая фасоль — один из самых «газообразующих» продуктов (ГОС)."),
  red_lentils: g("bloating", "Linte uscată: GOS. Linte la conservă, clătită, e tolerată în porții mici.", "Сухая чечевица: ГОС. Консервированная и промытая переносится в малых порциях.", "canned_lentils"),
  apple: g("bloating", "Fructoză în exces și sorbitol. Kiwi sau portocala sunt mai blânde.", "Избыток фруктозы и сорбит. Киви или апельсин мягче.", "kiwi"),
  plums_dried: g("bloating", "Sorbitol — laxativ și balonant. Kiwi verde ajută tranzitul fără balonare.", "Сорбит — слабит и вызывает вздутие. Зелёный киви помогает без вздутия.", "kiwi"),
  honey: g("bloating", "Fructoză în exces. Siropul de arțar e mai blând.", "Избыток фруктозы. Кленовый сироп мягче.", "maple_syrup"),
  milk: g("bloating", "Lactoză. Laptele fără lactoză are aceleași proteine și calciu.", "Лактоза. Безлактозное молоко содержит тот же белок и кальций.", "lactose_free_milk"),
  cottage_cheese: g("bloating", "Brânza de vaci proaspătă are lactoză. Iaurtul grecesc strecurat sau brânzeturile maturate sunt mai bine tolerate.", "В свежем твороге есть лактоза. Процеженный греческий йогурт или выдержанные сыры переносятся лучше."),
  oat_milk: g("bloating", "Băutura de ovăz e bogată în fructani peste un pahar mic.", "Овсяный напиток богат фруктанами (больше маленького стакана).", "lactose_free_milk"),
  flour: g("bloating", "Grâul are fructani. Folosește făină fără gluten sau de ovăz.", "В пшенице есть фруктаны. Используйте безглютеновую муку.", "gf_flour"),
  pasta_wholegrain: g("bloating", "Pastele din grâu au fructani. Tăițeii de orez sunt blânzi.", "В пшеничных макаронах фруктаны. Рисовая лапша мягче.", "rice_noodles"),
  bulgur: g("bloating", "Grâu — fructani. Quinoa sau hrișca sunt alternative cu multe fibre.", "Пшеница — фруктаны. Киноа или гречка — альтернатива с клетчаткой.", "quinoa"),
  wholegrain_bread: g("bloating", "Pâinea de grâu are fructani; pâinea cu maia (sourdough) e mai blândă.", "В пшеничном хлебе фруктаны; хлеб на закваске мягче.", "gf_bread"),
  lavash: g("bloating", "Grâu — fructani.", "Пшеница — фруктаны.", "gf_bread"),

  cream_cheese: g("moderate", "Puțină lactoză; ok 1–2 linguri.", "Мало лактозы; 1–2 ложки."),

  // ——— Greu de digerat (gras)
  minced_meat: g("heavy", "Grasă — încetinește digestia. Curcanul tocat e mult mai ușor.", "Жирный фарш замедляет пищеварение. Индейка намного легче.", "turkey"),
  sheep_cheese: g("heavy", "Grasă și sărată; în cantitate mare îngreunează stomacul. Feta, în porție mică, e mai ușoară.", "Жирная и солёная; в большом количестве тяжела для желудка. Фета в малой порции легче.", "feta"),
  sour_cream: g("heavy", "Grasă și cu lactoză. Iaurtul grecesc dă aceeași cremozitate.", "Жирная и с лактозой. Греческий йогурт даёт ту же кремовость.", "greek_yogurt"),
  butter: g("heavy", "Multă grăsime saturată; uleiul de măsline e mai ușor.", "Много насыщенных жиров; оливковое масло легче.", "olive_oil"),
  coconut_milk: g("heavy", "Foarte gras; în porții mari îngreunează digestia.", "Очень жирное; в больших порциях утяжеляет пищеварение.", "greek_yogurt"),

  // ——— Moderat (ok în porții mici)
  chickpeas: g("moderate", "Din conservă, clătit: ok până la ~40 g pe porție.", "Консервированный, промытый: до ~40 г на порцию."),
  canned_lentils: g("moderate", "Clătită bine: ok până la ~45 g pe porție.", "Хорошо промытая: до ~45 г на порцию."),
  broccoli: g("moderate", "Doar buchețelele, până la ~75 g pe porție (cotorul balonează).", "Только соцветия, до ~75 г на порцию (стебель вызывает вздутие)."),
  avocado: g("moderate", "Sorbitol: ok până la ~1/4 avocado (40 g).", "Сорбит: до ~1/4 авокадо (40 г)."),
  sweet_potato: g("moderate", "Ok până la ~75 g pe porție.", "До ~75 г на порцию."),
  beet: g("moderate", "Ok în porții mici (~2 felii).", "В малых порциях (~2 ломтика)."),
  corn: g("moderate", "Ok până la ~1/2 știulete / 40 g.", "До ~1/2 початка / 40 г."),
  celery: g("moderate", "Manitol: ok până la ~10 cm de tulpină.", "Маннит: до ~10 см стебля."),
  raisins: g("moderate", "Ok până la o lingură.", "До одной столовой ложки."),
  banana: g("moderate", "Banana fermă (puțin verde) e blândă; cea foarte coaptă balonează.", "Твёрдый (слегка зелёный) банан мягок; перезрелый вызывает вздутие."),
  almonds: g("moderate", "Ok până la ~10 bucăți.", "До ~10 штук."),
  hard_cheese: g("moderate", "Aproape fără lactoză, dar gras: 30–40 g pe porție.", "Почти без лактозы, но жирный: 30–40 г на порцию."),
  peanut_butter: g("moderate", "Ok până la 2 linguri.", "До 2 столовых ложек."),
  kefir: g("moderate", "Fermentat (probiotic), cu mai puțină lactoză decât laptele; începe cu un pahar mic.", "Ферментированный (пробиотик), лактозы меньше, чем в молоке; начните с небольшого стакана."),
  greek_yogurt: g("moderate", "Strecurat, cu puțină lactoză și culturi vii; 150–170 g e bine tolerat.", "Процеженный, мало лактозы, живые культуры; 150–170 г хорошо переносится."),
  protein_powder: g("moderate", "Whey concentrat are lactoză; varianta izolat e mai blândă.", "Концентрат whey содержит лактозу; изолят мягче."),
  pumpkin: g("moderate", "Ok până la ~75 g pe porție.", "До ~75 г на порцию."),
  coconut_aminos: g("moderate", "Ok în cantitate mică.", "В малом количестве."),

  // ——— Ajută digestia
  ginger: g("soothing", "Accelerează golirea stomacului și reduce greața și balonarea.", "Ускоряет опорожнение желудка, уменьшает тошноту и вздутие."),
  kiwi: g("soothing", "2 kiwi verzi pe zi îmbunătățesc tranzitul și reduc balonarea (studii clinice).", "2 зелёных киви в день улучшают стул и уменьшают вздутие (клинические исследования)."),
  fennel: g("soothing", "Carminativ clasic — reduce gazele. Bulbul e ok până la ~1/2 cană.", "Классическое ветрогонное — уменьшает газы. Луковица — до ~1/2 чашки."),
  mint: g("soothing", "Menta relaxează musculatura intestinului; utilă după masă.", "Мята расслабляет мускулатуру кишечника; полезна после еды."),
  mint_tea: g("soothing", "O cană de ceai de mentă după masă ajută la balonare.", "Чашка мятного чая после еды помогает при вздутии."),
  turmeric: g("soothing", "Antiinflamator blând, bun în supe și tocănițe.", "Мягкий противовоспалительный, хорош в супах и рагу."),
  cumin: g("soothing", "Chimionul este carminativ — reduce gazele.", "Зира — ветрогонное средство, уменьшает газы."),
  dill: g("soothing", "Mărarul are efect carminativ ușor.", "Укроп обладает мягким ветрогонным действием."),
  flax: g("soothing", "Fibre solubile + omega-3; o lingură pe zi, cu multă apă, reglează tranzitul.", "Растворимая клетчатка + омега-3; 1 ложка в день с водой нормализует стул."),
  chia: g("soothing", "Fibre solubile care formează gel — tranzit blând. Bea apă suficientă.", "Растворимая клетчатка образует гель — мягкий транзит. Пейте достаточно воды."),
  oats: g("soothing", "Beta-glucan: fibre blânde. Ok până la ~1/2 cană (50 g) uscat.", "Бета-глюкан: мягкая клетчатка. До ~1/2 чашки (50 г) сухих."),
  quinoa: g("soothing", "Proteine complete + fibre, fără gluten, foarte bine tolerată.", "Полноценный белок + клетчатка, без глютена, хорошо переносится."),
  buckwheat: g("soothing", "Fără gluten, bogată în fibre și magneziu; ușor de digerat.", "Без глютена, богата клетчаткой и магнием; легко усваивается."),
  rice: g("soothing", "Unul dintre cele mai blânde alimente pentru stomac.", "Один из самых щадящих продуктов для желудка."),
  brown_rice: g("soothing", "Blând, cu mai multe fibre decât orezul alb.", "Мягкий, больше клетчатки, чем в белом рисе."),
  potato: g("soothing", "Fiert sau copt e blând; răcit conține amidon rezistent (hrănește flora bună).", "Отварной или печёный — мягкий; остывший содержит резистентный крахмал."),
  carrot: g("soothing", "Fibre blânde, foarte bine tolerat, mai ales gătit.", "Мягкая клетчатка, хорошо переносится, особенно варёная."),
  zucchini: g("soothing", "Ușor de digerat, puține calorii.", "Легко усваивается, мало калорий."),
  spinach: g("soothing", "Bogat în magneziu și fibre, bine tolerat.", "Богат магнием и клетчаткой, хорошо переносится."),
  cucumber: g("soothing", "Hidratant, puține calorii.", "Увлажняет, мало калорий."),
  lactose_free_milk: g("soothing", "Aceleași proteine și calciu ca laptele, fără lactoză.", "Тот же белок и кальций, что в молоке, без лактозы."),
  berries: g("soothing", "Afinele și căpșunile sunt sărace în FODMAP și bogate în fibre.", "Черника и клубника бедны FODMAP и богаты клетчаткой."),
  orange: g("soothing", "Fibre și vitamina C, bine tolerată (1 portocală).", "Клетчатка и витамин C, хорошо переносится (1 апельсин)."),
  pumpkin_seeds: g("soothing", "Proteine, magneziu și fibre, sărace în FODMAP (2 linguri).", "Белок, магний, клетчатка, мало FODMAP (2 ложки)."),
  eggs: g("soothing", "Proteine complete, fără fibre fermentabile — foarte blânde.", "Полноценный белок без бродящей клетчатки — очень щадящие."),
  chicken_breast: g("soothing", "Proteină slabă, ușor de digerat.", "Нежирный белок, легко усваивается."),
  turkey: g("soothing", "Proteină slabă, ușor de digerat.", "Нежирный белок, легко усваивается."),
  cod: g("soothing", "Pește alb slab — foarte ușor de digerat.", "Нежирная белая рыба — очень легко усваивается."),
  salmon: g("soothing", "Omega-3 antiinflamatori, ușor de digerat la cuptor sau abur.", "Противовоспалительные омега-3, легко усваивается."),
  tofu: g("soothing", "Tofu ferm e sărac în FODMAP — proteină vegetală blândă.", "Твёрдый тофу беден FODMAP — мягкий растительный белок."),
  lemon: g("soothing", "Stimulează digestia; bun în apă caldă dimineața.", "Стимулирует пищеварение; хорош в тёплой воде утром."),
};

export function gutOf(id: string): GutInfo | undefined {
  return GUT[id];
}

/** Ingredientele care trebuie evitate în modul „Fără balonare”. */
export function isGutTrigger(id: string): boolean {
  const lvl = GUT[id]?.level;
  return lvl === "bloating" || lvl === "heavy";
}

/** Sfaturi generale (afișate pe pagina „Digestie ușoară”). */
export const GUT_TIPS: L10n[] = [
  { ro: "Mănâncă încet și mestecă bine — înghiți mai puțin aer.", ru: "Ешьте медленно и тщательно пережёвывайте — меньше заглатываете воздуха." },
  { ro: "Mese mai mici și mai dese în loc de 2 mese mari.", ru: "Небольшие частые приёмы пищи вместо двух больших." },
  { ro: "Crește fibrele treptat și bea 1,5–2 l de apă pe zi.", ru: "Увеличивайте клетчатку постепенно и пейте 1,5–2 л воды в день." },
  { ro: "Evită băuturile carbogazoase, guma de mestecat și îndulcitorii cu „-ol” (sorbitol, xilitol).", ru: "Избегайте газировки, жвачки и подсластителей на «-ол» (сорбит, ксилит)." },
  { ro: "Gătește la abur, fiert sau la cuptor, nu prăjit.", ru: "Готовьте на пару, варите или запекайте, а не жарьте." },
  { ro: "O plimbare de 10–15 minute după masă ajută tranzitul.", ru: "Прогулка 10–15 минут после еды помогает пищеварению." },
  { ro: "Un ceai de mentă, ghimbir sau fenicul după masă reduce balonarea.", ru: "Чай с мятой, имбирём или фенхелем после еды уменьшает вздутие." },
  { ro: "Dacă balonarea e frecventă sau dureroasă, discută cu medicul (poate fi intoleranță sau sindrom de colon iritabil).", ru: "Если вздутие частое или болезненное, обратитесь к врачу (непереносимость или СРК)." },
];
