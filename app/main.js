// TrueFriday wiring: the toolbar drives the state, the state drives the grid,
// and the hash drives the detail page. No network requests — every deal is
// already in deals.js, so the board works offline and on a phone.

import { categories, deals, stores } from "./deals.js";
import { applyFilters, boardStats } from "./filters.js";
import { dealDetail, dealGrid, findDeal } from "./render.js";

const state = { query: "", category: "All", store: "All", minDiscount: 0, sort: "verdict" };

// Shareable views: ?category=TV&store=Amazon&minDiscount=40&sort=saved&q=airpods
// preset the toolbar, so a filtered board can be linked to and screenshotted.
{
  const params = new URLSearchParams(window.location.search);
  const cat = params.get("category");
  if (cat && categories.includes(cat)) state.category = cat;
  const store = params.get("store");
  if (store && stores.includes(store)) state.store = store;
  const min = Number(params.get("minDiscount"));
  if (Number.isFinite(min) && min >= 0 && min <= 90) state.minDiscount = min;
  const sort = params.get("sort");
  if (["verdict", "discount", "saved", "price-low", "price-high"].includes(sort)) state.sort = sort;
  state.query = params.get("q") ?? "";
}

const grid = document.getElementById("grid");
const countLine = document.getElementById("count-line");
const detailView = document.getElementById("detail");
const boardView = document.getElementById("board");

function describeState(list) {
  const parts = [`${list.length} of ${deals.length} deals`];
  if (state.category !== "All") parts.push(state.category);
  if (state.store !== "All") parts.push(state.store);
  if (state.minDiscount > 0) parts.push(`${state.minDiscount}% off or more`);
  if (state.query) parts.push(`matching “${state.query}”`);
  return parts.join(" · ");
}

function renderBoard() {
  const list = applyFilters(state);
  grid.innerHTML = dealGrid(list);
  countLine.textContent = describeState(list);
}

function renderRoute() {
  const match = window.location.hash.match(/^#\/deal\/([a-z0-9-]+)$/);
  const deal = match ? findDeal(match[1]) : null;
  if (deal) {
    detailView.innerHTML = dealDetail(deal);
    detailView.hidden = false;
    boardView.hidden = true;
    document.title = `${deal.title} — TrueFriday`;
    window.scrollTo(0, 0);
  } else {
    detailView.hidden = true;
    boardView.hidden = false;
    document.title = "TrueFriday — Real Black Friday deals, checked today";
    renderBoard();
  }
}

function buildToolbar() {
  const stats = boardStats();
  document.getElementById("stat-deals").textContent = stats.count;
  document.getElementById("stat-lows").textContent = stats.lows;
  document.getElementById("stat-avg").textContent = stats.avgOff + "%";
  document.getElementById("stat-saved").textContent =
    "$" + Math.round(stats.totalSaved).toLocaleString("en-US");

  const catBox = document.getElementById("category-chips");
  categories.forEach((cat) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = cat;
    button.className = "chip" + (cat === state.category ? " active" : "");
    button.setAttribute("aria-pressed", cat === state.category ? "true" : "false");
    button.addEventListener("click", () => {
      state.category = cat;
      catBox.querySelectorAll(".chip").forEach((chip) => {
        chip.classList.toggle("active", chip.textContent === cat);
        chip.setAttribute("aria-pressed", chip.textContent === cat ? "true" : "false");
      });
      renderBoard();
    });
    catBox.appendChild(button);
  });

  const storeSelect = document.getElementById("store-filter");
  stores.forEach((store) => {
    const option = document.createElement("option");
    option.value = store;
    option.textContent = store === "All" ? "All stores" : store;
    storeSelect.appendChild(option);
  });
  storeSelect.addEventListener("change", () => {
    state.store = storeSelect.value;
    renderBoard();
  });
  storeSelect.value = state.store;

  const discountSelect = document.getElementById("discount-filter");
  discountSelect.addEventListener("change", () => {
    state.minDiscount = Number(discountSelect.value);
    renderBoard();
  });
  if ([...discountSelect.options].some((o) => Number(o.value) === state.minDiscount)) {
    discountSelect.value = String(state.minDiscount);
  }

  const sortSelect = document.getElementById("sort-filter");
  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    renderBoard();
  });
  sortSelect.value = state.sort;

  const searchInput = document.getElementById("search");
  searchInput.value = state.query;
  searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    renderBoard();
  });
}

buildToolbar();
window.addEventListener("hashchange", renderRoute);
renderRoute();
