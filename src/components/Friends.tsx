"use client";
/**
 * Prieteni: invitație cu un singur link (conectează prietena la același tabel Google Sheets),
 * numele tău în lista comună și cine ce a adăugat în coș.
 * Lista comună e foaia „Lista” din Google Sheets: fiecare vede ce a adăugat celălalt (coloana „cine”).
 */
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useApp } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { isChecked, sheetsApi, sheetsReady, type SharedItem } from "@/lib/sheets";
import { absoluteUrl } from "@/lib/paths";
import { ActionList, Button, Field, Input, ListGroup, ListRow } from "./ui";

/** Culoare stabilă pentru fiecare nume (aceeași pe toate telefoanele). */
export function personColor(name: string) {
  const colors = ["#ff375f", "#0a84ff", "#30d158", "#ff9f0a", "#bf5af2", "#64d2ff", "#ffd60a"];
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return colors[h % colors.length];
}

export const splitWho = (cine: string) => String(cine || "").split(",").map((s) => s.trim()).filter((s) => s && s !== "?");

export function inviteLink(url: string, token: string) {
  const code = btoa(JSON.stringify({ u: url, t: token })).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return absoluteUrl(`/#connect=${code}`);
}

export function FriendsSection({ onOpenSheets }: { onOpenSheets: () => void }) {
  const { t } = useT();
  const sheets = useApp((s) => s.sheets);
  const profile = useApp((s) => s.profile);
  const set = useApp((s) => s.set);
  const [name, setName] = useState(sheets?.who && sheets.who !== "?" ? sheets.who : profile.name);
  const [rows, setRows] = useState<SharedItem[] | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const ready = sheetsReady(sheets);

  useEffect(() => {
    if (!ready) return;
    sheetsApi.list(sheets).then((r) => setRows(r.rows)).catch(() => setRows([]));
  }, [ready, sheets]);

  const people = useMemo(() => {
    const m = new Map<string, { total: number; open: number }>();
    for (const r of rows ?? []) for (const who of splitWho(r.cine)) {
      const cur = m.get(who) ?? { total: 0, open: 0 };
      cur.total++; if (!isChecked(r.bifat)) cur.open++;
      m.set(who, cur);
    }
    return [...m.entries()].sort((a, b) => b[1].total - a[1].total);
  }, [rows]);

  if (!ready) {
    return (
      <div className="space-y-3">
        <p className="text-[15px] text-ink-2 dark:text-[#98989d]">{t("fr.needSheets")}</p>
        <Button onClick={onOpenSheets}>{t("fr.openSheets")}</Button>
      </div>
    );
  }

  const link = inviteLink(sheets.url, sheets.token);
  const text = t("fr.inviteText", { link });
  const me = sheets.who;

  return (
    <div className="space-y-5">
      <Field label={t("sh.who")} hint={t("fr.nameHint")}>
        <div className="flex gap-2">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="ex.: Tyson" />
          <Button variant="secondary" disabled={!name.trim() || name.trim() === me} onClick={() => { set({ sheets: { ...sheets, who: name.trim() } }); setNote(t("fr.saved")); }}>{t("common.save")}</Button>
        </div>
      </Field>

      <div>
        <p className="mb-1 text-[17px] font-semibold">💌 {t("fr.invite")}</p>
        <p className="mb-3 text-[13px] text-ink-2 dark:text-[#98989d]">{t("fr.inviteHint")}</p>
        <ActionList actions={[
          { label: "WhatsApp", onClick: () => window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank") },
          { label: "Telegram", onClick: () => window.open(`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(t("fr.inviteShort"))}`, "_blank") },
          { label: t("fr.share"), onClick: async () => { if (navigator.share) { try { await navigator.share({ title: "NutriMD", text }); } catch { /* anulat */ } } else { await navigator.clipboard.writeText(link); setNote(t("shop.copied")); } } },
          { label: t("shop.copyLink"), onClick: async () => { await navigator.clipboard.writeText(link); setNote(t("shop.copied")); } },
        ]} />
        <p className="mt-2 text-[12px] text-ink-3">🔒 {t("fr.private")}</p>
      </div>

      <ListGroup title={t("fr.people")} footer={t("fr.peopleHint")}>
        {rows === null ? <p className="px-4 py-3 text-[15px] text-ink-2">{t("common.loading")}</p> :
          people.length === 0 ? <p className="px-4 py-3 text-[15px] text-ink-2">{t("fr.nobody")}</p> :
          people.map(([who, c]) => (
            <ListRow key={who} href="/shopping/?tab=shared"
              left={<span className="flex h-9 w-9 items-center justify-center rounded-full text-[15px] font-semibold text-white" style={{ background: personColor(who) }}>{who.slice(0, 1).toUpperCase()}</span>}
              title={<>{who}{who === me ? ` (${t("fr.you")})` : ""}</>}
              subtitle={t("fr.items", { n: c.total, o: c.open })} />
          ))}
      </ListGroup>
      <Link href="/shopping/?tab=shared"><Button className="w-full">🧺 {t("fr.openCart")}</Button></Link>
      {note && <p className="text-center text-[15px] text-brand-700 dark:text-brand-400" role="status">✓ {note}</p>}
    </div>
  );
}

/** După ce cineva deschide linkul de invitație: îi cerem numele, ca să apară lângă produsele lui. */
export function NamePrompt() {
  const { t } = useT();
  const sheets = useApp((s) => s.sheets);
  const set = useApp((s) => s.set);
  const [name, setName] = useState("");
  const need = sheetsReady(sheets) && (!sheets.who || sheets.who === "?");
  if (!need) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="np-title">
      <form className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-xl dark:bg-[#1c1c1e]" onSubmit={(e) => { e.preventDefault(); if (name.trim()) set({ sheets: { ...sheets!, who: name.trim() } }); }}>
        <p className="text-[34px]" aria-hidden>👋</p>
        <h2 id="np-title" className="mt-1 text-[22px] font-bold">{t("fr.welcome")}</h2>
        <p className="mb-4 mt-1 text-[15px] text-ink-2 dark:text-[#98989d]">{t("fr.welcomeHint")}</p>
        <Input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder={t("fr.yourName")} aria-label={t("fr.yourName")} />
        <Button type="submit" size="lg" className="mt-3 w-full" disabled={!name.trim()}>{t("common.save")}</Button>
      </form>
    </div>
  );
}
