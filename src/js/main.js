import "../scss/main.scss";
import { initBurgerMenu } from "./modules/burger.js";
import { initFaqAccordion } from "./modules/faq.js";

document.addEventListener("DOMContentLoaded", () => {
  initBurgerMenu();
  initFaqAccordion();
});
