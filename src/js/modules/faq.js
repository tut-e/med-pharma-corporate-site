export function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-item__btn");

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      // Закрываем остальные пункты (для аккуратного поведения аккордеона)
      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("is-open");
        otherItem
          .querySelector(".faq-item__btn")
          .setAttribute("aria-expanded", "false");
      });

      // Если текущий был закрыт — открываем его
      if (!isOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}
