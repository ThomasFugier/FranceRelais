const carousel = document.querySelector("[data-stories]");
const stage = carousel.querySelector("[data-story-stage]");
const cards = [...carousel.querySelectorAll("[data-story]")];
const controls = carousel.querySelector("[data-story-controls]");
const dots = [...controls.querySelectorAll("[data-story-index]")];
const rotation = controls.querySelector("[data-story-rotation]");
const announcement = carousel.querySelector("[data-story-status]");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const storyJobs = cards.map(card => ({
  before: splitMotionLetters(card.querySelector(".story-before")),
  after: splitMotionLetters(card.querySelector(".story-after"))
}));

let active = 0;
let playing = !reducedMotion.matches;
let inView = false;
let hovering = false;
let timer;

function scheduleRotation() {
  clearTimeout(timer);
  if (playing && inView && !hovering && !document.hidden) {
    timer = setTimeout(() => showStory((active + 1) % cards.length), 12000);
  }
}

function setPlaying(value) {
  playing = value;
  const label = playing ? "Pause du défilement" : "Lecture automatique";
  rotation.dataset.playing = String(playing);
  rotation.setAttribute("aria-label", label);
  rotation.title = label;
  scheduleRotation();
}

function showStory(index, manual = false) {
  if (index === active) return;
  cards[active].hidden = true;
  cards[active].classList.remove("story-motion");
  dots[active].removeAttribute("aria-current");
  active = index;
  const card = cards[active];
  card.hidden = false;
  card.classList.toggle("story-motion", inView);
  dots[active].setAttribute("aria-current", "true");
  if (manual) {
    const person = card.querySelector(".story-person").textContent;
    const { before, after } = storyJobs[active];
    announcement.textContent = `${person}. ${before} devient ${after}.`;
  }
  scheduleRotation();
}

controls.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button === rotation) {
    setPlaying(!playing);
    return;
  }
  setPlaying(false);
  showStory(Number(button.dataset.storyIndex), true);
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
  if (inView) cards[active].classList.add("story-motion");
  scheduleRotation();
}, { threshold: 0.35 }).observe(stage);

setPlaying(playing);
controls.hidden = false;
