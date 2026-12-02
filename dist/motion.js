function splitMotionLetters(element) {
  const text = element.textContent;
  const readable = document.createElement("span");
  readable.className = "screen-reader-only";
  readable.textContent = text;

  const visual = document.createElement("span");
  visual.className = "motion-visual";
  visual.setAttribute("aria-hidden", "true");
  let index = 0;
  for (const word of text.split(" ")) {
    if (index > 0) visual.append(" ");
    const wordSpan = document.createElement("span");
    wordSpan.className = "motion-word";
    for (const character of word) {
      const letter = document.createElement("span");
      letter.className = "motion-letter";
      letter.textContent = character;
      letter.style.setProperty("--letter-delay", `${index * 14}ms`);
      wordSpan.append(letter);
      index += 1;
    }
    visual.append(wordSpan);
  }
  element.replaceChildren(readable, visual);
  return text;
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("is-revealed");
      revealObserver.unobserve(target);
    }
  }, { threshold: 0.18 });

  for (const target of document.querySelectorAll("[data-reveal]")) {
    if (target.hasAttribute("data-letter-reveal")) splitMotionLetters(target);
    revealObserver.observe(target);
  }
}
