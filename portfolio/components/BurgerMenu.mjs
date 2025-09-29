import createElement from "../createElements.mjs";
import { body } from "../index.mjs";

function BurgerMenu() {
  const burger = createElement("div", "burger", body);

  const container = createElement("div", "container", burger);
  container.classList.add("burger-container");

  const ITEMS = ["about me", "portfolio", "price", "faq", "contacts"];
  const ul = createElement("ul", "burger-nav__list", container);

  for (let i = 0; i < ITEMS.length; i += 1) {
    const elem = createElement("li", "burger-nav__elem", ul);
    const link = createElement("a", "burger-nav__link", elem);
    link.setAttribute("href", "##");
    link.innerText = `${ITEMS[i]}`;
  }

  return burger;
}

export default BurgerMenu;
