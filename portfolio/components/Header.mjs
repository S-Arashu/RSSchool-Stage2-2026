import createElement from "../createElements.mjs";
import { body } from "../index.mjs";

function Header() {
  const NAV = ["about me", "portfolio", "price", "faq", "contacts"];
  const links = ["#about", "#portfolio", "#price", "#faq", "#footer"];

  const header = createElement("div", "header", body);

  const container = createElement("div", "container", header);
  container.classList.add("container__header");

  const logo = createElement("div", "header__logo", container);

  const navigation = createElement("div", "header__nav", container);

  const ul = createElement("ul", "nav__list", navigation);

  for (let i = 0; i < NAV.length; i += 1) {
    const elem = createElement("li", "nav__elem", ul);
    const link = createElement("a", "nav__link", elem);
    link.setAttribute("href", `${links[i]}`);
    link.innerText = `${NAV[i]}`;
  }
}

export default Header;
