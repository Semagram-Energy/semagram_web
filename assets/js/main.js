(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // "How it works": Tellegen takes the place of the client's own tools as the row scrolls up.
  // Once a visitor picks a solver, scrolling no longer changes it.
  const swap = document.querySelector("[data-web-swap]");
  const solverButtons = swap.querySelectorAll("[data-web-solver]");
  let picked = false;

  function setSolver(name) {
    swap.classList.toggle("mine", name === "mine");
    swap.classList.toggle("tellegen", name === "tellegen");
    solverButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.webSolver === name)));
  }

  solverButtons.forEach((b) =>
    b.addEventListener("click", () => {
      picked = true;
      setSolver(b.dataset.webSolver);
    })
  );

  // "Who it's for": the one-line diagram draws itself from the generator to the grid.
  const line = document.querySelector("[data-web-line]");

  function onScroll() {
    const h = window.innerHeight;
    if (!picked) {
      const y = swap.getBoundingClientRect().top;
      if (y < h * 0.5) setSolver("tellegen");
      else if (y > h * 0.7) setSolver("mine");
    }
    if (line.classList.contains("armed") && line.getBoundingClientRect().top < h * 0.75) {
      line.classList.replace("armed", "go");
    }
  }

  if (!reducedMotion) {
    if (line.getBoundingClientRect().top > window.innerHeight) line.classList.add("armed");
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Contact form: submit to Google Forms without leaving the page.
  const form = document.getElementById("demo-form");
  const status = document.getElementById("demo-form-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const button = form.querySelector("button");
    button.disabled = true;
    status.textContent = "Sending…";
    // no-cors: Google Forms returns an opaque response, so only a network failure can be detected.
    fetch(form.action, { method: "POST", mode: "no-cors", body: new FormData(form) })
      .then(() => {
        form.reset();
        status.textContent = "Thanks, we’ll be in touch.";
      })
      .catch(() => {
        status.textContent = "That didn’t send. Please email contact@semagram.energy.";
      })
      .finally(() => {
        button.disabled = false;
      });
  });
})();
