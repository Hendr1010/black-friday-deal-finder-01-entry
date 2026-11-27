// TrueFriday rendering: one deal card and one deal detail page, both built
// from the same deal object so the list and the detail can never disagree.

import { CHECKED_LABEL, comparisons, deals } from "./deals.js";
import { discountPct, savedAmount } from "./filters.js";

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function verdictClass(verdict) {
  return "verdict-" + verdict.toLowerCase().replace(" ", "-");
}

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `
  <article class="card">
    <div class="card-top">
      <span class="store">${escapeHtml(deal.store)}</span>
      <span class="verdict ${verdictClass(deal.verdict)}">${deal.verdict}</span>
    </div>
    <h3><a href="#/deal/${deal.id}">${escapeHtml(deal.title)}</a></h3>
    <p class="cat">${escapeHtml(deal.category)}</p>
    <p class="prices"><span class="sale">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">-${pct}%</span></p>
    <p class="save">You save ${money(savedAmount(deal))}</p>
    <p class="why">${escapeHtml(deal.why)}</p>
    <p class="checked">Checked ${CHECKED_LABEL} · ${escapeHtml(deal.source)}</p>
    <a class="buy" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a>
  </article>`;
}

export function dealGrid(list) {
  if (list.length === 0) {
    return `<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>`;
  }
  return list.map(dealCard).join("\n");
}

export function dealDetail(deal) {
  const pct = discountPct(deal);
  const compare = comparisons.find((c) => c.dealId === deal.id);
  const compareRows = compare
    ? compare.rows
        .map(
          (row) =>
            `<tr><td>${escapeHtml(row.store)}</td><td>${money(row.price)}</td>` +
            `<td>${row.price === Math.min(...compare.rows.map((r) => r.price)) ? "Cheapest" : "&mdash;"}</td>` +
            `<td><a href="${row.url}" target="_blank" rel="noopener">Open &rarr;</a></td></tr>`,
        )
        .join("\n")
    : "";
  return `
  <article class="detail">
    <p class="back"><a href="#/">&larr; All deals</a></p>
    <div class="card-top">
      <span class="store">${escapeHtml(deal.store)}</span>
      <span class="verdict ${verdictClass(deal.verdict)}">${deal.verdict}</span>
    </div>
    <h2>${escapeHtml(deal.title)}</h2>
    <p class="cat">${escapeHtml(deal.category)}</p>
    <p class="prices big"><span class="sale">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">-${pct}%</span></p>
    <p class="save">You save ${money(savedAmount(deal))} off the usual price of ${money(deal.was)}.</p>
    <h3>Why this verdict?</h3>
    <p>${escapeHtml(deal.why)}</p>
    <h3>How the price was checked</h3>
    <p>Price read in ${escapeHtml(deal.source)}, checked ${CHECKED_LABEL}. No code needed — the sale price is the shelf price at the store. Prices can change or sell out; re-check the store page before you buy.</p>
    ${
      compare
        ? `<h3>Same product at other stores</h3>
    <table class="compare">
      <tr><th>Store</th><th>Price</th><th>Best</th><th>Link</th></tr>
      ${compareRows}
    </table>`
        : `<h3>Same product at other stores</h3>
    <p>No other store in this board lists this exact product cheaper this week — ${escapeHtml(deal.store)} is the one to beat.</p>`
    }
    <p><a class="buy big" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a></p>
  </article>`;
}

export function findDeal(id) {
  return deals.find((d) => d.id === id);
}
