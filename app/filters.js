// TrueFriday filtering and sorting: pure functions over the deal list, so the
// toolbar, the counts and the grid can never disagree about what is shown.

import { deals } from "./deals.js";

// A deal's discount, computed from its two prices so it always adds up.
export function discountPct(deal) {
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function savedAmount(deal) {
  return deal.was - deal.price;
}

export function verdictRank(deal) {
  // NEW LOW first, then GREAT, GOOD, and ROUTINE last — the best deals lead.
  return { "NEW LOW": 0, GREAT: 1, GOOD: 2, ROUTINE: 3 }[deal.verdict] ?? 4;
}

// state: { query, category, store, minDiscount, sort }
export function applyFilters(state) {
  const q = state.query.trim().toLowerCase();
  let list = deals.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minDiscount) return false;
    if (q && !(deal.title + " " + deal.store + " " + deal.category).toLowerCase().includes(q)) return false;
    return true;
  });
  switch (state.sort) {
    case "discount":
      list.sort((a, b) => discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a));
      break;
    case "saved":
      list.sort((a, b) => savedAmount(b) - savedAmount(a));
      break;
    case "price-low":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      list.sort((a, b) => b.price - a.price);
      break;
    default: // "verdict": best verdict first, biggest saving inside each verdict
      list.sort((a, b) => verdictRank(a) - verdictRank(b) || savedAmount(b) - savedAmount(a));
  }
  return list;
}

export function boardStats() {
  const lows = deals.filter((d) => d.verdict === "NEW LOW").length;
  const totalSaved = deals.reduce((sum, d) => sum + savedAmount(d), 0);
  const avgOff = Math.round(deals.reduce((sum, d) => sum + discountPct(d), 0) / deals.length);
  return { count: deals.length, lows, totalSaved, avgOff };
}
