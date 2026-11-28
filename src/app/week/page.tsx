"use client";
/**
 * Meniul săptămânii: alegi o săptămână (luni–duminică), pui din meniu ce vrei să mănânci în fiecare zi,
 * alegi pentru câte persoane cumperi, iar aplicația generează lista de cumpărături pentru toată săptămâna.
 * Mesele se salvează în planul obișnuit (aceleași zile), deci apar și în „Plan” și în jurnal.
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useCatalog } from "@/lib/catalog";
import { useApp } from "@/lib/store";
import { useT, type TKey } from "@/lib/i18n";
import { calcTargets, slotsFor, slotToMealType } from "@/lib/nutrition";
import { addDays, isoDate, pickMeal, PORTION_STEPS } from "@/lib/planner";
import { aggregatePlan, compareStores, mergeItems, partnerPlan, toBuy } from "@/lib/shopping";
import { recipeAllowed } from "@/lib/recipeInfo";
import { mdl } from "@/lib/format";
import { uid } from "@/lib/random";
import { recipeHref } from "@/lib/paths";
import type { MealPlan, MealSlot, PlannedMeal } from "@/lib/types";
import { RecipeImage } from "@/components/RecipeCard";
import { ActionList, Button, Chip, IconButton, Input, ListGroup, Modal, PageHeader, Segmented, Toggle, cx } from "@/components/ui";
import { sheetsApi, sheetsReady, type MenuRow } from "@/lib/sheets";
import { personColor } from "@/components/Friends";
import { IconBack, IconChevron, IconPlus } from "@/components/icons";

/** Lunea săptămânii care conține data. */
function mondayOf(iso: string) {
  const d = new Date(iso + "T12:00:00");
  const dow = (d.getDay() + 6) % 7; // 0 = luni
  return addDays(iso, -dow);
}

/** Implicit: în weekend (vineri–duminică) propunem săptămâna viitoare. */
function defaultWeek(today: string) {
  const dow = (new Date(today + "T12:00:00").getDay() + 6) % 7;
  const mon = mondayOf(today);
  return dow >= 4 ? addDays(mon, 7) : mon;
}

export default function WeekPage() {
  const { t, l, lang } = useT();
  const router = useRouter();
  const catalog = useCatalog();
  const profile = useApp((s) => s.profile);
  const plan = useApp((s) => s.plan);
  const favorites = useApp((s) => s.favorites);
  const shopWeek = useApp((s) => s.shopWeek);
  const excludePantry = useApp((s) => s.excludePantry);
  const set = useApp((s) => s.set);
  const today = isoDate(new Date());

  const [start, setStart] = useState(() => shopWeek && shopWeek.start >= mondayOf(today) ? shopWeek.start : defaultWeek(today));
  const targetsKcal = calcTargets(profile).kcal;
  // Pentru cine se cumpără: fiecare persoană cu norma ei de calorii. Rețetele din meniu sunt porționate
  // pentru norma ta; pentru ceilalți porția se scalează după calorii (ex. 1600 kcal la 2000 = 0,8 porții).
  const [people, setPeople] = useState<{ name: string; kcal: number }[]>(() => shopWeek?.people?.length ? shopWeek.people
    : Array.from({ length: Math.max(1, shopWeek?.persons ?? profile.householdSize ?? 1) }, (_, i) => ({ name: i === 0 ? ((useApp.getState().sheets?.who !== "?" && useApp.getState().sheets?.who) || profile.name || t("wk.me")) : `${t("wk.person")} ${i + 1}`, kcal: i === 0 ? targetsKcal : 1800 })));
  const persons = people.length;
  const factor = +people.reduce((n, p) => n + p.kcal / Math.max(1, targetsKcal), 0).toFixed(2);
  const updPerson = (i: number, patch: Partial<{ name: string; kcal: number }>) => setPeople(people.map((p, j) => (j === i ? { ...p, ...patch } : p)));
  const [picker, setPicker] = useState<{ date: string; slot: MealSlot; replace?: string } | null>(null);
  const [menu, setMenu] = useState<{ date: string; meal: PlannedMeal } | null>(null);
  const [q, setQ] = useState("");
  const [chips, setChips] = useState<string[]>([]);

  const dates = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(start, i)), [start]);
  const end = dates[6];
  const slots = slotsFor(profile.mealsPerDay);
  const targets = calcTargets(profile);
  const fmt = (iso: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(lang === "ro" ? "ro-MD" : "ru-MD", o).format(new Date(iso + "T12:00:00"));
  const range = `${fmt(start, { day: "numeric", month: "short" })} – ${fmt(end, { day: "numeric", month: "short" })}`;
  const weekLabel = start === mondayOf(today) ? t("wk.this") : start === addDays(mondayOf(today), 7) ? t("wk.next") : t("wk.other");

  // ---------- planul (aceleași zile ca în pagina „Plan”) ----------
  const base: MealPlan = plan ?? { createdAt: new Date().toISOString(), days: [], mealPrep: false };
  const dayMeals = (date: string) => base.days.find((d) => d.date === date)?.meals ?? [];
  const save = (fn: (days: MealPlan["days"]) => MealPlan["days"]) => {
    const withWeek = [...base.days];
    for (const d of dates) if (!withWeek.some((x) => x.date === d)) withWeek.push({ date: d, meals: [] });
    set({ plan: { ...base, days: fn(withWeek).sort((a, b) => a.date.localeCompare(b.date)) } });
  };
  const putMeal = (date: string, meal: PlannedMeal) => save((days) => days.map((d) => d.date === date ? { ...d, meals: [...d.meals.filter((m) => m.uid !== meal.uid), meal] } : d));
  const removeMeal = (date: string, mUid: string) => save((days) => days.map((d) => d.date === date ? { ...d, meals: d.meals.filter((m) => m.uid !== mUid) } : d));

  const choose = (recipeId: string) => {
    if (!picker) return;
    const existing = picker.replace ? dayMeals(picker.date).find((m) => m.uid === picker.replace) : undefined;
    putMeal(picker.date, { uid: existing?.uid ?? uid(), slot: picker.slot, recipeId, portions: existing?.portions ?? 1 });
    setPicker(null); setQ("");
  };

  const autofill = () => {
    const ctx = { catalog, profile, targets, seed: uid() };
    const recent = dates.flatMap((d) => dayMeals(d).map((m) => m.recipeId));
    save((days) => days.map((d) => {
      if (!dates.includes(d.date)) return d;
      const meals = [...d.meals];
      for (const s of slots) {
        if (meals.some((m) => m.slot === s.slot)) continue;
        const m = pickMeal(ctx, s.slot, s.share, d.date, recent, [], 1, meals.map((x) => x.recipeId));
        if (m) { meals.push(m); recent.push(m.recipeId); }
      }
      return { ...d, meals };
    }));
  };

  const repeat = (date: string, meal: PlannedMeal, targetsDates: string[]) => save((days) => days.map((d) => {
    if (!targetsDates.includes(d.date) || d.date === date) return d;
    return { ...d, meals: [...d.meals.filter((m) => m.slot !== meal.slot), { ...meal, uid: uid(), eaten: false }] };
  }));

  // ---------- lista rezultată ----------
  const weekPlan: MealPlan = { ...base, days: base.days.filter((d) => dates.includes(d.date)) };
  const mealCount = weekPlan.days.reduce((n, d) => n + d.meals.length, 0);
  // ---------- meniul comun cu partenerul (foaia „Meniu” din Google Sheets) ----------
  const sheetsCfg = useApp((s) => s.sheets);
  const connected = sheetsReady(sheetsCfg);
  const me = connected && sheetsCfg.who && sheetsCfg.who !== "?" ? sheetsCfg.who : "";
  const [rows, setRows] = useState<MenuRow[] | null>(null);
  // Conectare direct de aici: linkul de invitație (…#connect=…) sau URL-ul scriptului + codul secret.
  const [cInvite, setCInvite] = useState("");
  const [cToken, setCToken] = useState("");
  const [cName, setCName] = useState(profile.name || "");
  const [cBusy, setCBusy] = useState(false);
  const [cErr, setCErr] = useState<string | null>(null);
  const connectHere = async () => {
    setCBusy(true); setCErr(null);
    try {
      let url = cInvite.trim(), token = cToken.trim();
      const inv = url.match(/connect=([A-Za-z0-9_-]+)/);
      if (inv) { const d = JSON.parse(atob(inv[1].replace(/-/g, "+").replace(/_/g, "/"))); url = String(d.u || ""); token = String(d.t || ""); }
      const cfg = { ...(sheetsCfg ?? {}), url, token, who: cName.trim() };
      if (!sheetsReady(cfg)) throw new Error(t("sh.invalid"));
      await sheetsApi.ping(cfg);
      set({ sheets: cfg });
    } catch (e) { setCErr((e as Error).message); } finally { setCBusy(false); }
  };

  const [syncState, setSyncState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [view, setView] = useState<"me" | "partner" | "both">("me");
  const [withPartner, setWithPartner] = useState(true);

  const loadShared = useCallback(async () => {
    if (!connected) return;
    try { setRows((await sheetsApi.menuGet(sheetsCfg, start)).rows); } catch { setRows((r) => r ?? []); }
  }, [connected, sheetsCfg, start]);
  useEffect(() => {
    setRows(null); loadShared();
    const onFocus = () => document.visibilityState === "visible" && loadShared();
    document.addEventListener("visibilitychange", onFocus);
    const id = setInterval(onFocus, 30000);
    return () => { document.removeEventListener("visibilitychange", onFocus); clearInterval(id); };
  }, [loadShared]);

  // Meniul meu se salvează automat în tabel (la 1,5 s după ultima schimbare).
  const myMealsKey = JSON.stringify(weekPlan.days.map((d) => [d.date, d.meals.map((m) => [m.slot, m.recipeId, m.portions])]));
  const firstSync = useRef(true);
  useEffect(() => {
    if (!connected || !me) return;
    if (firstSync.current) { firstSync.current = false; if (mealCount === 0) return; }
    setSyncState("saving");
    const id = setTimeout(async () => {
      try {
        await sheetsApi.menuSave(sheetsCfg, start, weekPlan.days.flatMap((d) => d.meals.map((m) => ({
          date: d.date, slot: m.slot, recipeId: m.recipeId, portions: m.portions, title: catalog.recipeMap[m.recipeId]?.title.ro,
        }))));
        setSyncState("saved"); loadShared();
      } catch { setSyncState("error"); }
    }, 1500);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [myMealsKey, start, connected, me]);

  const partnerMeals = useMemo(() => (rows ?? []).filter((r) => String(r.cine) !== me && r.reteta_id).map((r) => ({
    date: String(r.data).slice(0, 10), slot: String(r.masa), recipeId: String(r.reteta_id), portions: Number(r.portii) || 1, who: String(r.cine), title: String(r.reteta || ""),
  })), [rows, me]);
  const partnerNames = [...new Set(partnerMeals.map((m) => m.who))];
  const includePartner = withPartner && partnerMeals.length > 0;

  const myItems = useMemo(() => aggregatePlan(weekPlan, catalog, factor),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [plan, catalog, factor, start]);
  const items = useMemo(() => toBuy(includePartner ? mergeItems(myItems, aggregatePlan(partnerPlan(partnerMeals), catalog, 1)) : myItems, catalog)
    .filter((i) => !(excludePantry && i.pantry)), [myItems, includePartner, partnerMeals, catalog, excludePantry]);
  const estimate = useMemo(() => (items.length ? compareStores(items, catalog, profile.city).cheapest?.total ?? 0 : 0), [items, catalog, profile.city]);

  const sheets = sheetsCfg;
  const [shareNote, setShareNote] = useState<string | null>(null);
  const pushShared = async () => {
    if (!sheetsReady(sheets)) return;
    setShareNote(t("common.loading"));
    try {
      await sheetsApi.mergeList(sheets, items.map((i) => {
        const ing = catalog.ingMap[i.ingredientId];
        return { id: i.ingredientId, produs: l(ing.name), cantitate: +i.amount.toFixed(2), unitate: ing.unit, raion: i.aisle };
      }));
      setShareNote(`✓ ${t("sh.pushed", { n: items.length })}`);
    } catch (e) { setShareNote(`⚠️ ${(e as Error).message}`); }
  };

  const generate = () => {
    set({ shopWeek: { start, persons: persons + (includePartner ? partnerNames.length : 0), people, factor, partnerMeals: includePartner ? partnerMeals : undefined }, shoppingChecked: {} });
    router.push("/shopping/?menu=1");
  };

  // ---------- selectorul de rețete ----------
  const pickList = useMemo(() => {
    if (!picker) return [];
    const type = slotToMealType(picker.slot);
    const needle = q.trim().toLowerCase();
    return catalog.recipes
      .filter((r) => r.mealTypes.includes(type))
      .filter((r) => !needle || `${r.title.ro} ${r.title.ru}`.toLowerCase().includes(needle))
      .filter((r) => chips.every((c) => c === "fav" ? favorites.includes(r.id) : catalog.info[r.id].tags.includes(c)))
      .map((r) => ({ r, info: catalog.info[r.id], ok: recipeAllowed(r, catalog.info[r.id], catalog.ingMap, profile, { date: picker.date, ignoreTime: true }) }))
      .sort((a, b) => Number(b.ok) - Number(a.ok) || Number(favorites.includes(b.r.id)) - Number(favorites.includes(a.r.id)) || a.info.nutrition.kcal - b.info.nutrition.kcal);
  }, [picker, q, chips, catalog, favorites, profile]);

  const toggleChip = (c: string) => setChips(chips.includes(c) ? chips.filter((x) => x !== c) : [...chips, c]);
  const setPortions = (delta: number) => {
    if (!menu) return;
    const i = PORTION_STEPS.indexOf(menu.meal.portions);
    const p = PORTION_STEPS[Math.min(PORTION_STEPS.length - 1, Math.max(0, (i < 0 ? 2 : i) + delta))];
    const meal = { ...menu.meal, portions: p };
    putMeal(menu.date, meal);
    setMenu({ ...menu, meal });
  };

  return (
    <div className="pb-40">
      <PageHeader title={t("wk.title")} actions={<IconButton label={t("common.back")} onClick={() => router.push("/plan")}><IconBack width={20} height={20} /></IconButton>} />

      {/* Săptămâna */}
      <div className="mb-3 flex items-center justify-between rounded-2xl bg-white px-2 py-2 shadow-card dark:bg-[#1c1c1e] dark:shadow-none">
        <IconButton label="‹" onClick={() => setStart(addDays(start, -7))}><IconBack width={18} height={18} /></IconButton>
        <div className="text-center">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-brand-600">{weekLabel}</p>
          <p className="text-[17px] font-semibold tabular-nums">{range}</p>
        </div>
        <IconButton label="›" onClick={() => setStart(addDays(start, 7))}><IconChevron width={18} height={18} /></IconButton>
      </div>

      {/* Partener: meniul comun */}
      {!connected ? (
        <div className="mb-4 rounded-2xl bg-white p-4 shadow-card dark:bg-[#1c1c1e] dark:shadow-none">
          <div className="flex items-center gap-3">
            <span className="text-[24px]" aria-hidden>💞</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[17px] font-semibold">{t("pt.addTitle")}</span>
              <span className="block text-[13px] text-ink-2 dark:text-[#98989d]">{t("pt.connectHint")}</span>
            </span>
          </div>
          <div className="mt-3 space-y-2">
            <Input value={cInvite} onChange={(e) => setCInvite(e.target.value)} placeholder={t("pt.pasteLink")} aria-label={t("pt.pasteLink")} autoCapitalize="off" autoCorrect="off" />
            {!/connect=/.test(cInvite) && (
              <Input value={cToken} onChange={(e) => setCToken(e.target.value)} placeholder={t("sh.token")} aria-label={t("sh.token")} autoCapitalize="off" autoCorrect="off" />
            )}
            <Input value={cName} onChange={(e) => setCName(e.target.value)} placeholder={t("fr.yourName")} aria-label={t("fr.yourName")} />
            <Button className="w-full" disabled={cBusy || !cInvite.trim() || !cName.trim()} onClick={connectHere}>🔗 {t("pt.connectBtn")}</Button>
            {cErr && <p className="text-[13px] text-red-600" role="alert">⚠️ {cErr}</p>}
          </div>
        </div>
      ) : (
        <div className="mb-4">
          <Segmented value={view} onChange={setView} options={[
            { value: "me", label: t("pt.me") },
            { value: "partner", label: partnerNames.length ? partnerNames.join(", ") : t("pt.partner") },
            { value: "both", label: t("pt.both") },
          ]} />
          <p className="mt-1.5 px-1 text-[12px] text-ink-2 dark:text-[#98989d]">
            {syncState === "saving" ? `⏳ ${t("pt.saving")}` : syncState === "error" ? `⚠️ ${t("pt.error")}` : `☁️ ${t("pt.synced")}`}
            {rows !== null && partnerMeals.length === 0 ? ` · ${t("pt.noPartnerYet")}` : ""}
          </p>
        </div>
      )}

      {view !== "me" && connected && (
        <>
          {dates.map((date) => {
            const mine = view === "both" ? dayMeals(date).map((m) => ({ slot: m.slot as string, recipeId: m.recipeId, portions: m.portions, who: me || t("wk.me"), title: "" })) : [];
            const theirs = partnerMeals.filter((m) => m.date === date);
            const all = [...mine, ...theirs].sort((a, b) => slots.findIndex((x) => x.slot === a.slot) - slots.findIndex((x) => x.slot === b.slot));
            return (
              <ListGroup key={date} title={`${fmt(date, { weekday: "long" })} · ${fmt(date, { day: "numeric", month: "short" })}`}>
                {all.length === 0 ? <p className="px-4 py-3 text-[15px] text-ink-2">—</p> : all.map((m, i) => {
                  const r = catalog.recipeMap[m.recipeId];
                  return (
                    <div key={i} className="flex min-h-[52px] items-center gap-3 px-4 py-2">
                      <span className="h-11 w-11 shrink-0 overflow-hidden rounded-xl">{r ? <RecipeImage recipe={r} /> : <span className="flex h-full w-full items-center justify-center bg-[#f5f5f7] text-xl dark:bg-[#2c2c2e]">🍽</span>}</span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-ink-2 dark:text-[#98989d]">
                          {t(`slot.${m.slot}` as TKey)}{m.portions !== 1 ? ` · ${m.portions}×` : ""}
                          <span className="rounded-full px-1.5 text-[11px] normal-case text-white" style={{ background: personColor(m.who) }}>{m.who}</span>
                        </span>
                        <span className="block truncate text-[17px]">{r ? l(r.title) : m.title}</span>
                      </span>
                    </div>
                  );
                })}
              </ListGroup>
            );
          })}
        </>
      )}

      {view === "me" && <>
      {/* Persoane și norma de calorii */}
      <ListGroup title={`👥 ${t("wk.forWhom")}`} footer={t("wk.factorHint", { f: factor.toLocaleString(lang === "ro" ? "ro-MD" : "ru-MD") })}>
        {people.map((p, i) => (
          <div key={i} className="flex items-center gap-2 px-4 py-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: ["#0a84ff", "#ff375f", "#30d158", "#ff9f0a", "#bf5af2", "#64d2ff"][i % 6] }} />
            <input value={p.name} onChange={(e) => updPerson(i, { name: e.target.value })} aria-label={t("fr.yourName")}
              className="min-w-0 flex-1 bg-transparent text-[17px] outline-none" />
            <IconButton label="-100" onClick={() => updPerson(i, { kcal: Math.max(1000, p.kcal - 100) })}>−</IconButton>
            <span className="w-[86px] text-center text-[15px] font-semibold tabular-nums">{p.kcal} kcal</span>
            <IconButton label="+100" onClick={() => updPerson(i, { kcal: Math.min(4500, p.kcal + 100) })}>+</IconButton>
            {people.length > 1 && <button type="button" onClick={() => setPeople(people.filter((_, j) => j !== i))} aria-label={t("common.delete")} className="ml-1 text-[17px] text-ink-3">✕</button>}
          </div>
        ))}
        {people.length < 12 && (
          <button type="button" onClick={() => setPeople([...people, { name: `${t("wk.person")} ${people.length + 1}`, kcal: 1800 }])} className="flex min-h-[48px] w-full items-center gap-2 px-4 text-left text-[17px] text-brand-600 active:bg-black/[0.04]">
            <IconPlus width={18} height={18} /> {t("wk.addPerson")}
          </button>
        )}
      </ListGroup>

      <div className="mb-5 flex flex-col gap-2">
        <Button variant="secondary" onClick={autofill}>{t("wk.autofill")}</Button>
        {mealCount === 0 && <p className="px-1 text-center text-[13px] text-ink-2 dark:text-[#98989d]">{t("wk.empty")}</p>}
      </div>

      {/* Zilele */}
      {dates.map((date) => {
        const meals = dayMeals(date);
        const kcal = meals.reduce((n, m) => n + (catalog.info[m.recipeId]?.nutrition.kcal ?? 0) * m.portions, 0);
        return (
          <ListGroup key={date} title={`${fmt(date, { weekday: "long" })} · ${fmt(date, { day: "numeric", month: "short" })}${kcal ? ` · ${Math.round(kcal)} kcal` : ""}`}>
            {slots.map(({ slot }) => {
              const slotMeals = meals.filter((m) => m.slot === slot);
              const label = t(`slot.${slot}` as TKey);
              if (!slotMeals.length) {
                return (
                  <button key={slot} type="button" onClick={() => { setPicker({ date, slot }); setChips(profile.gutFriendly ? ["gutfriendly"] : []); }}
                    className="flex min-h-[52px] w-full items-center gap-3 px-4 py-2 text-left active:bg-black/[0.04]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600"><IconPlus width={20} height={20} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12px] font-semibold uppercase tracking-wide text-ink-2 dark:text-[#98989d]">{label}</span>
                      <span className="block text-[17px] text-brand-600">{t("wk.choose")}</span>
                    </span>
                  </button>
                );
              }
              return slotMeals.map((m) => {
                const r = catalog.recipeMap[m.recipeId];
                if (!r) return null;
                return (
                  <button key={m.uid} type="button" onClick={() => setMenu({ date, meal: m })} className="flex min-h-[52px] w-full items-center gap-3 px-4 py-2 text-left active:bg-black/[0.04]">
                    <span className="h-11 w-11 shrink-0 overflow-hidden rounded-xl"><RecipeImage recipe={r} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12px] font-semibold uppercase tracking-wide text-ink-2 dark:text-[#98989d]">{label}{m.portions !== 1 ? ` · ${m.portions}×` : ""}</span>
                      <span className="block truncate text-[17px]">{l(r.title)}</span>
                    </span>
                    <span className="shrink-0 text-[13px] tabular-nums text-ink-2">{Math.round(catalog.info[r.id].nutrition.kcal * m.portions)} kcal</span>
                  </button>
                );
              });
            })}
          </ListGroup>
        );
      })}

      {mealCount > 0 && (
        <div className="mb-6 flex justify-center">
          <Button variant="ghost" className="text-red-600" onClick={() => save((days) => days.map((d) => dates.includes(d.date) ? { ...d, meals: [] } : d))}>{t("wk.clear")}</Button>
        </div>
      )}

      </>}

      {/* Bara de jos: rezumat + generare listă */}
      <div className="fixed inset-x-0 bottom-[calc(64px+env(safe-area-inset-bottom))] z-30 border-t border-black/[0.06] bg-white/90 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-black/80">
        <div className="mx-auto max-w-2xl">
          {partnerMeals.length > 0 && (
            <div className="-mt-1 mb-1"><Toggle checked={withPartner} onChange={setWithPartner} label={`🛒 ${t("pt.listForBoth", { who: partnerNames.join(", ") })}`} /></div>
          )}
          <p className="mb-2 text-center text-[13px] tabular-nums text-ink-2 dark:text-[#98989d]">
            {t("wk.meals", { n: mealCount + (includePartner ? partnerMeals.length : 0) })} · {t("wk.products", { n: items.length })}{estimate > 0 ? ` · ~${mdl(estimate, lang, 0)}` : ""}
          </p>
          <div className="flex gap-2">
            <Button size="lg" className="flex-1" disabled={items.length === 0} onClick={generate}>{t("wk.generate")}</Button>
            {sheetsReady(sheets) && <Button size="lg" variant="secondary" disabled={items.length === 0} onClick={pushShared} aria-label={t("wk.pushShared")}>🧺</Button>}
          </div>
          {shareNote && <p className="mt-1 text-center text-[13px] text-brand-700 dark:text-brand-400" role="status">{shareNote}</p>}
        </div>
      </div>

      {/* Alegerea rețetei */}
      <Modal open={!!picker} onClose={() => { setPicker(null); setQ(""); }} title={picker ? `${t(`slot.${picker.slot}` as TKey)} · ${fmt(picker.date, { weekday: "long" })}` : ""}>
        <Input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("wk.search")} aria-label={t("wk.search")} />
        <div className="-mx-4 my-3 flex gap-2 overflow-x-auto px-4">
          <Chip active={chips.includes("gutfriendly")} onClick={() => toggleChip("gutfriendly")}>🌿 {t("tag.gutfriendly")}</Chip>
          <Chip active={chips.includes("light")} onClick={() => toggleChip("light")}>🥗 {t("tag.light")}</Chip>
          <Chip active={chips.includes("highprotein")} onClick={() => toggleChip("highprotein")}>{t("tag.highprotein")}</Chip>
          <Chip active={chips.includes("quick")} onClick={() => toggleChip("quick")}>{t("tag.quick")}</Chip>
          <Chip active={chips.includes("fav")} onClick={() => toggleChip("fav")}>{t("wk.onlyFav")}</Chip>
        </div>
        <ListGroup>
          {pickList.map(({ r, info, ok }) => (
            <button key={r.id} type="button" onClick={() => choose(r.id)} className={cx("flex min-h-[60px] w-full items-center gap-3 px-4 py-2 text-left active:bg-black/[0.04]", !ok && "opacity-50")}>
              <span className="h-12 w-12 shrink-0 overflow-hidden rounded-xl"><RecipeImage recipe={r} /></span>
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 block text-[16px] leading-snug">{favorites.includes(r.id) ? "⭐ " : ""}{l(r.title)}</span>
                <span className="block text-[13px] text-ink-2 dark:text-[#98989d]">
                  {info.nutrition.kcal} kcal · {Math.round(info.nutrition.protein)} g {t("macro.protein").toLowerCase()} · {info.totalMin} {t("common.min")}{info.tags.includes("gutfriendly") ? " · 🌿" : ""}
                </span>
              </span>
            </button>
          ))}
          {pickList.length === 0 && <p className="px-4 py-6 text-center text-ink-2">—</p>}
        </ListGroup>
      </Modal>

      {/* Opțiunile unei mese */}
      <Modal open={!!menu} onClose={() => setMenu(null)} title={menu ? l(catalog.recipeMap[menu.meal.recipeId]?.title) : ""}>
        {menu && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-2 dark:bg-[#2c2c2e]">
              <span className="text-[17px]">{t("wk.portion")}</span>
              <div className="flex items-center gap-3">
                <IconButton label="-" onClick={() => setPortions(-1)}>−</IconButton>
                <span className="w-10 text-center text-[17px] font-semibold tabular-nums">{menu.meal.portions}×</span>
                <IconButton label="+" onClick={() => setPortions(1)}>+</IconButton>
              </div>
            </div>
            <ActionList actions={[
              { label: t("wk.change"), onClick: () => { setPicker({ date: menu.date, slot: menu.meal.slot, replace: menu.meal.uid }); setChips([]); setMenu(null); } },
              ...(menu.date !== end ? [{ label: t("wk.repeatNext"), onClick: () => { repeat(menu.date, menu.meal, [addDays(menu.date, 1)]); setMenu(null); } }] : []),
              { label: t("wk.repeatAll"), onClick: () => { repeat(menu.date, menu.meal, dates); setMenu(null); } },
              { label: <Link href={recipeHref(menu.meal.recipeId)} className="block">{t("rec.ingredients")} →</Link>, onClick: () => setMenu(null) },
            ]} />
            <ActionList actions={[{ label: t("wk.remove"), danger: true, onClick: () => { removeMeal(menu.date, menu.meal.uid); setMenu(null); } }]} />
          </div>
        )}
      </Modal>
    </div>
  );
}
