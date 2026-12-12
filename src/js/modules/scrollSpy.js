export function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav__link");

  if (!sections.length || !navLinks.length) return;

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      link.classList.remove("nav__link--active");
      if (link.getAttribute("href") === `#${id}`) {
        link.classList.add("nav__link--active");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          // Подсвечиваем пункт меню, только если для этой секции есть ссылка в шапке
          const hasMatchingLink = Array.from(navLinks).some(
            (link) => link.getAttribute("href") === `#${id}`,
          );
          if (hasMatchingLink) {
            setActiveLink(id);
          }
        }
      });
    },
    {
      // Срабатывает, когда секция пересекает верхнюю треть экрана (с учётом высоты липкой шапки)
      rootMargin: "-25% 0px -65% 0px",
      threshold: 0,
    },
  );

  sections.forEach((section) => observer.observe(section));
}
