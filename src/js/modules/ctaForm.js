export function initCtaForm() {
  const ctaForm = document.querySelector(".cta__form");

  if (!ctaForm) return;

  ctaForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const emailInput = ctaForm.querySelector("#cta-email");
    const email = emailInput ? emailInput.value.trim() : "";

    window.location.href = email
      ? `./contact.html?email=${encodeURIComponent(email)}`
      : "./contact.html";
  });
}
