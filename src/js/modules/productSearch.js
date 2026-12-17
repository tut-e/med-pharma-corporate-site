export function initProductSearch() {
  const form = document.querySelector("#productsSearchForm");
  const input = document.querySelector("#product-search-input");
  const cards = document.querySelectorAll("#productsGrid .product-card");
  const emptyMessage = document.querySelector("#productsEmpty");

  if (!form || !input || !cards.length) return;

  const filterProducts = () => {
    const query = input.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const title =
        card.querySelector(".product-card__title")?.textContent.toLowerCase() ||
        "";
      const desc =
        card.querySelector(".product-card__desc")?.textContent.toLowerCase() ||
        "";
      const isMatch = title.includes(query) || desc.includes(query);

      card.style.display = isMatch ? "" : "none";
      if (isMatch) visibleCount++;
    });

    if (emptyMessage) {
      emptyMessage.hidden = visibleCount > 0;
    }
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    filterProducts();
  });

  input.addEventListener("input", filterProducts);
}
