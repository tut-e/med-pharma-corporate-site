export function initCareersAccordion() {
  const list = document.querySelector("#careersList");
  if (!list) return;

  list.addEventListener("click", (e) => {
    const btn = e.target.closest(".career-card__btn");
    if (!btn) return;

    const card = btn.closest(".career-card");
    const details = card?.querySelector(".career-card__details");
    if (!card || !details) return;

    card.classList.add("is-open");
    details.hidden = false;
    btn.setAttribute("aria-expanded", "true");
  });
}
