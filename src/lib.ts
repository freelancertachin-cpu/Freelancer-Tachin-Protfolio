import { PROFILE } from "./content";

export const waUrl = (message: string) => `https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent(message)}`;
export const openWhatsApp = (message: string) => window.open(waUrl(message), "_blank", "noopener,noreferrer");

/** localStorage can throw (private mode, blocked storage). */
export const readPref = (key: string): string | null => {
  try { return localStorage.getItem(key); } catch { return null; }
};
export const writePref = (key: string, value: string) => {
  try { localStorage.setItem(key, value); } catch { /* preference only */ }
};

export interface Item { id: string; name: string; bdt: number; usd: number }
export const totals = (items: Item[]) =>
  items.reduce((sum, i) => ({ bdt: sum.bdt + i.bdt, usd: sum.usd + i.usd }), { bdt: 0, usd: 0 });
export const money = (bdt: number) => `৳${bdt.toLocaleString("en-US")}`;
