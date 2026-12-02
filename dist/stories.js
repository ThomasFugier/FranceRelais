const carousel = document.querySelector("[data-stories]");
const stage = carousel.querySelector("[data-story-stage]");
const cards = [...carousel.querySelectorAll("[data-story]")];
const controls = carousel.querySelector("[data-story-controls]");
const counter = controls.querySelector("[data-story-count]");
const rotation = controls.querySelector('[data-story-action="rotation"]');
const announcement = carousel.querySelector("[data-story-status]");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

let active = 0;
let playing = !reducedMotion.matches;
let inView = false;
let hovering = false;
let timer;

function scheduleRotation() {
  clearTimeout(timer);
  if (playing && inView && !hovering && !document.hidden) {
    timer = setTimeout(() => showStory(1), 12000);
  }
}

function setPlaying(value) {
  playing = value;
  rotation.textContent = playing ? "Pause" : "Lecture";
  rotation.setAttribute("aria-label", playing ? "Pause du défilement" : "Lecture automatique");
  scheduleRotation();
}

function showStory(offset, manual = false) {
  cards[active].hidden = true;
  active = (active + offset + cards.length) % cards.length;
  const card = cards[active];
  card.hidden = false;
  counter.textContent = `${active + 1} / ${cards.length}`;
  if (manual) {
    const person = card.querySelector(".story-person").textContent;
    const job = card.querySelector("h3").textContent;
    announcement.textContent = `Témoignage ${active + 1} sur ${cards.length}. ${person}. ${job}.`;
  }
  scheduleRotation();
}

controls.addEventListener("click", event => {
  const button = event.target.closest("[data-story-action]");
  if (!button) return;
  if (button === rotation) {
    setPlaying(!playing);
    return;
  }
  setPlaying(false);
  showStory(button.dataset.storyAction === "next" ? 1 : -1, true);
});

carousel.addEventListener("focusin", event => {
  if (event.target !== rotation) setPlaying(false);
});
stage.addEventListener("pointerenter", event => {
  if (event.pointerType === "touch") return;
  hovering = true;
  scheduleRotation();
});
stage.addEventListener("pointerleave", () => {
  hovering = false;
  scheduleRotation();
});
document.addEventListener("visibilitychange", scheduleRotation);
reducedMotion.addEventListener("change", event => {
  if (event.matches) setPlaying(false);
});
new IntersectionObserver(([entry]) => {
  inView = entry.intersectionRatio >= 0.35;
  scheduleRotation();
}, { threshold: 0.35 }).observe(stage);

setPlaying(playing);
controls.hidden = false;
