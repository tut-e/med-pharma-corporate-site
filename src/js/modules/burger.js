export function initBurgerMenu() {
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".header__nav");
  const navLinks = document.querySelectorAll(
    ".nav__link, .header__btn--mobile",
  );

  if (!burger || !nav) return;

  const toggleMenu = () => {
    const isExpanded = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", !isExpanded);
    burger.classList.toggle("is-active");
    nav.classList.toggle("is-open");
    document.body.style.overflow = !isExpanded ? "hidden" : "";
  };

  burger.addEventListener("click", toggleMenu);

  // Закрываем меню при клике на любую ссылку
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (nav.classList.contains("is-open")) {
        toggleMenu();
      }
    });
  });
}
