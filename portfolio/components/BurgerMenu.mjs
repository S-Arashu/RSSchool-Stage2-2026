import createElement from "../createElements.mjs";
import { body, state } from "../index.mjs";

function BurgerMenu() {
  const burgerMenu = document.querySelector(".burger-menu");

  const burger = createElement("div", "burger", body);
  burger.style.animation = "open 0.5s ease-in forwards";

  const container = createElement("div", "container", burger);
  container.classList.add("burger-container");

  const ITEMS = ["about me", "portfolio", "price", "faq", "contacts"];
  const links = ["#about", "#portfolio", "#price", "#faq", "#footer"];
  const ul = createElement("ul", "burger-nav__list", container);

  for (let i = 0; i < ITEMS.length; i += 1) {
    const elem = createElement("li", "burger-nav__elem", ul);
    const link = createElement("a", "burger-nav__link", elem);
    link.setAttribute("href", `${links[i]}`);
    link.innerText = `${ITEMS[i]}`;
  }

  burger.addEventListener("click", (event) => {
    let target = event.target;
    console.log(target.tagName);
    if (target.tagName === "A" || target.tagName === "LI") {
      burger.style.animation = "close 1s ease-in forwards";
      setTimeout(() => burger.remove(), 1000);
      state.isOpen = false;
      burgerMenu.classList.remove("open");
      document.body.style.overflow = "";
    }
  });

  return burger;
}

export default BurgerMenu;
