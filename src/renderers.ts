/**
 * renderers.ts
 * Pure rendering functions that produce HTML strings from typed data.
 * Keeping rendering separate from DOM/event logic makes everything
 * easier to test and reason about.
 */

import type { NewsItem, Match, GalleryItem } from "./data.js";

/* ---------- Utilities ---------- */

const MONTHS_CZ = ["LED", "ÚNO", "BŘE", "DUB", "KVĚ", "ČVN", "ČVC", "SRP", "ZÁŘ", "ŘÍJ", "LIS", "PRO"];

/** Format an ISO date into { day, month } parts. */
function splitDate(iso: string): { d: string; m: string; full: string } {
  const date = new Date(iso);
  const d = date.getDate().toString().padStart(2, "0");
  const m = MONTHS_CZ[date.getMonth()];
  const full = `${d}.${(date.getMonth() + 1).toString().padStart(2, "0")}.${date.getFullYear()}`;
  return { d, m, full };
}

/** Simple HTML escape for any user-controlled text. */
function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ---------- News ---------- */

export function renderNewsCard(item: NewsItem, index: number): string {
  const { d, m } = splitDate(item.date);
  const modifiers = [
    item.featured ? "news-card--featured" : "",
    item.wide ? "news-card--wide" : "",
  ].filter(Boolean).join(" ");

  const categoryClass =
    item.category === "win" ? "news-card__category--win"
    : item.category === "loss" ? "news-card__category--loss"
    : "";

  // Staggered entrance delay (0ms, 80ms, 160ms...)
  const delay = `${index * 80}ms`;

  return `
    <article class="news-card ${modifiers}" style="animation-delay:${delay}">
      <div class="news-card__media">
        <div class="news-card__visual" style="background:${item.visual}"></div>
        <div class="news-card__overlay"></div>
        <span class="news-card__category ${categoryClass}">${esc(item.categoryLabel)}</span>
        <div class="news-card__date-badge">
          <span class="d">${d}</span>
          <span class="m">${m}</span>
        </div>
      </div>
      <div class="news-card__body">
        <div class="news-card__meta">
          <span>${item.readTime} min čtení</span>
          <span class="news-card__meta-dot"></span>
          <span>Dietos.cz</span>
        </div>
        <h3 class="news-card__title">${esc(item.title)}</h3>
        <p class="news-card__excerpt">${esc(item.excerpt)}</p>
        <a href="#" class="news-card__cta">
          Číst dál
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M5 12h14M13 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </article>
  `;
}

export function renderNewsGrid(items: NewsItem[]): string {
  return items.map((item, i) => renderNewsCard(item, i)).join("");
}

/* ---------- Schedule ---------- */

export function renderMatch(match: Match): string {
  const { d, m } = splitDate(match.date);

  const scoreBlock = match.score
    ? `
      <div class="match__score">
        ${match.score.home}<span class="dash">–</span>${match.score.away}
      </div>
    `
    : `
      <div class="match__score match__score--pending">VS</div>
    `;

  const statusLabel =
    match.status === "win" ? "Výhra"
    : match.status === "loss" ? "Prohra"
    : "Nadcházející";

  return `
    <div class="match">
      <div class="match__date">
        <span class="d">${d}</span>
        <span class="m">${m}</span>
      </div>
      <div class="match__team match__team--home">
        <div class="match__logo">${esc(match.home.abbr)}</div>
        <div class="match__team-info">
          <span class="match__team-name">${esc(match.home.name)}</span>
          <span class="match__team-city">${esc(match.home.city)}</span>
        </div>
      </div>
      ${scoreBlock}
      <div class="match__team match__team--away">
        <div class="match__logo">${esc(match.away.abbr)}</div>
        <div class="match__team-info">
          <span class="match__team-name">${esc(match.away.name)}</span>
          <span class="match__team-city">${esc(match.away.city)}</span>
        </div>
      </div>
      <div class="match__status">
        <span class="match__status-tag match__status-tag--${match.status}">${statusLabel}</span>
        <span class="match__venue">${esc(match.venue)}</span>
      </div>
    </div>
  `;
}

export function renderSchedule(items: Match[]): string {
  return items.map(renderMatch).join("");
}

/* ---------- Gallery ---------- */

export function renderGalleryItem(item: GalleryItem): string {
  return `
    <figure class="gallery__item gallery__item--${item.layout}">
      <div class="gallery__visual" style="background:${item.visual}"></div>
      <div class="gallery__icon" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M7 17L17 7M17 7H8M17 7V16"/>
        </svg>
      </div>
      <div class="gallery__overlay">
        <figcaption class="gallery__caption">${esc(item.caption)}</figcaption>
      </div>
    </figure>
  `;
}

export function renderGallery(items: GalleryItem[]): string {
  return items.map(renderGalleryItem).join("");
}
/* ---------- Next Game Card ---------- */

export function renderNextGame(items: Match[]): string {
  // Najdi první nadcházející zápas
  const next = items.find((m) => m.status === "upcoming");
  if (!next) return "";

  const date = new Date(next.date);
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const shortDate = `${day}.${month}`;

  // Formát času (např. "14:00" z ISO - pokud není v datu, použij default)
  const time = next.time ?? "";

  return `
    <div class="next-game__label">
      <span class="pulse"></span>
      Další zápas
    </div>
    <div class="next-game__teams">
      <div class="next-game__team">
        <div class="next-game__abbr">${esc(next.home.abbr)}</div>
        <div class="next-game__name">${esc(next.home.name)}</div>
      </div>
      <div class="next-game__vs">
        <span>VS</span>
        <div class="next-game__date">${shortDate}</div>
      </div>
      <div class="next-game__team">
        <div class="next-game__abbr">${esc(next.away.abbr)}</div>
        <div class="next-game__name">${esc(next.away.name)}</div>
      </div>
    </div>
    <div class="next-game__info">
      <span>${esc(next.venue)}</span>
      <span>·</span>
      <span>${time}</span>
    </div>
  `;
}