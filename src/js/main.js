import "../scss/main.scss";
import { initBurgerMenu } from "./modules/burger.js";
import { initFaqAccordion } from "./modules/faq.js";
import { initScrollSpy } from "./modules/scrollSpy.js";

document.addEventListener("DOMContentLoaded", () => {
  initBurgerMenu();
  initFaqAccordion();
  initScrollSpy();
});
