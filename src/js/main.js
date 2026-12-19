import "../scss/main.scss";
import { initBurgerMenu } from "./modules/burger.js";
import { initFaqAccordion } from "./modules/faq.js";
import { initScrollSpy } from "./modules/scrollSpy.js";
import { initCtaForm } from "./modules/ctaForm.js";
import { initProductSearch } from "./modules/productSearch.js";
import { initNewsLoadMore } from "./modules/newsLoadMore.js";
import { initCareersAccordion } from "./modules/careersAccordion.js";

document.addEventListener("DOMContentLoaded", () => {
  initBurgerMenu();
  initFaqAccordion();
  initScrollSpy();
  initCtaForm();
  initProductSearch();
  initNewsLoadMore();
  initCareersAccordion();
});
