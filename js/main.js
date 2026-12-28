import { apps } from "./apps.js";

const STATUS_ICONS = `<svg viewBox="0 0 66 14"><rect y="9" width="3" height="5" rx="1"/><rect x="5" y="6" width="3" height="8" rx="1"/><rect x="10" y="3" width="3" height="11" rx="1"/><rect x="15" width="3" height="14" rx="1"/><path d="M31.5 14l3-3.7a4.7 4.7 0 0 0-6 0zM26 7.3l1.8 2.2a6 6 0 0 1 7.4 0L37 7.3a9 9 0 0 0-11 0zM23.5 4.3l1.7 2.1a10 10 0 0 1 12.6 0l1.7-2.1a13 13 0 0 0-16 0z"/><rect x="43.7" y=".7" width="18.6" height="12.6" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".55"/><rect x="45.7" y="2.7" width="14.6" height="8.6" rx="2"/><rect x="63.5" y="4.7" width="1.8" height="4.6" rx=".9" opacity=".55"/></svg>`;

const phone = (screen, loading) => `
  <div class="phone" style="--bar:${screen.bar};--ink:${screen.ink}">
    <div class="screen">
      <img src="${screen.src}" alt="" loading="${loading}">
      <div class="status"><span>9:41</span>${STATUS_ICONS}</div>
    </div>
  </div>`;

const tablet = (screen) => `
  <div class="tablet"><img src="${screen.src}" alt="" loading="lazy"></div>`;

const link = (app) => `
  <a class="link" href="${app.link.url}" target="_blank" rel="noopener">${app.link.label}<span class="sr"> for ${app.name}, opens in a new tab</span></a>`;

const largeApp = (app) => {
  // More than three phones get too small beside the text. The rest still join the strip.
  const screens = (app.screens ?? []).slice(0, 3);
  const results = (app.results ?? [])
    .map((r) => `<div><dt>${r.value}</dt><dd>${r.label}</dd></div>`)
    .join("");
  return `
  <article class="app${screens.length ? "" : " no-screens"}">
    <div class="app-copy">
      <h3>${app.name}</h3>
      ${results && `<dl class="results">${results}</dl>`}
      <p>${app.text}</p>
      ${link(app)}
    </div>
    ${screens.length ? `<div class="screens" aria-hidden="true">${screens.map((s) => (app.device === "tablet" ? tablet(s) : phone(s, "lazy"))).join("")}</div>` : ""}
  </article>`;
};

const smallCover = (app) =>
  app.screens
    ? `<div class="cover" style="background:${app.colour}" aria-hidden="true">${app.screens.slice(0, 2).map((s) => phone(s, "lazy")).join("")}</div>`
    : app.image
      ? `<img class="cover" src="${app.image}" alt="" loading="lazy">`
      : "";

const smallApp = (app) => `
  <article class="small-app">
    ${smallCover(app)}
    <h3>${app.name}${app.status ? ` <small>${app.status}</small>` : ""}</h3>
    <p>${app.text}</p>
    ${app.stack ? `<p class="stack">${app.stack}</p>` : ""}
    ${link(app)}
  </article>`;

document.querySelector("#apps").innerHTML = apps.filter((a) => a.size === "large").map(largeApp).join("");
document.querySelector("#personal-apps").innerHTML = apps.filter((a) => a.size === "small").map(smallApp).join("");

// Opening strip: one screen from each client app in turn, so clients alternate.
const queues = apps.filter((a) => a.size === "large" && a.device !== "tablet").map((a) => a.screens ?? []);
const strip = Array.from({ length: Math.max(...queues.map((q) => q.length)) }, (_, i) =>
  queues.flatMap((q) => q[i] ?? []),
).flat();
const track = document.querySelector(".track");
// The set is doubled so the loop has no visible seam.
track.innerHTML = [...strip, ...strip].map((s) => phone(s, "eager")).join("");

// A missing image leaves an empty frame, so hide the whole device.
document.addEventListener(
  "error",
  (e) => e.target.matches?.("img") && (e.target.closest(".phone, .tablet") ?? e.target).remove(),
  true,
);

const hero = document.querySelector("#home");
const name = document.querySelector(".name");
const letters = [...name.querySelectorAll("span")];
const widths = letters.map(() => 100);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let pointer = null;
let frame = 0;

hero.addEventListener("pointermove", (e) => {
  const box = name.getBoundingClientRect();
  pointer = ((e.clientX - box.left) / box.width) * letters.length - 0.5;
});
for (const type of ["pointerleave", "pointercancel"]) hero.addEventListener(type, () => (pointer = null));

function stretch(time) {
  const middle = (letters.length - 1) / 2;
  const centre = pointer ?? middle + (middle + 0.2) * Math.sin(time / 1600);
  letters.forEach((letter, i) => {
    const target = 78 + 47 * Math.exp(-((i - centre) ** 2) / 1.1);
    widths[i] += (target - widths[i]) * 0.12;
    letter.style.fontStretch = `${widths[i]}%`;
    letter.style.fontWeight = Math.round(560 + (widths[i] - 78) * 7);
  });
  frame = requestAnimationFrame(stretch);
}

// Run only while the opening is visible and motion is welcome.
let visible = true;
function update() {
  const run = visible && !reducedMotion.matches;
  cancelAnimationFrame(frame);
  if (run) frame = requestAnimationFrame(stretch);
  hero.classList.toggle("paused", !run);
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  update();
}).observe(hero);
reducedMotion.addEventListener("change", update);
update();
