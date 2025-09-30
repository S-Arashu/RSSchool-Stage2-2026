import createElement from "../createElements.mjs";
import { body } from "../index.mjs";

function Footer() {
  const footer = createElement("div", "footer", body);
  footer.setAttribute("id", "footer");

  const container = createElement("div", "container", footer);
  container.classList.add("container__footer");

  const footerTop = createElement("div", "footer__top", container);

  const desc = createElement("p", "footer__top-desc", footerTop);
  desc.innerText = "Like my portfolio? Sign up for a shoot!";

  const inputFields = createElement("div", "footer__top-wrapper", footerTop);

  const form = createElement("form", "footer__top-form", inputFields);

  const name = createElement("input", "footer__top-name", form);
  name.setAttribute("placeholder", "your name");
  name.setAttribute("name", "name");
  name.setAttribute("autocomplete", "false");

  const email = createElement("input", "footer__top-phone", form);
  email.setAttribute("type", "tel");
  email.setAttribute("value", "+1");
  email.setAttribute("name", "phone");
  email.setAttribute("autocomplete", "false");

  const button = createElement("button", "footer__top-button", form);
  button.innerText = "book now";

  const footerBottom = createElement("div", "footer__bottom", footer);

  const NAV = ["instagram", "telegram", "whatsapp", "Europe", "+1 234 9843572"];

  const ul = createElement("ul", "footer__bottom-nav", footerBottom);

  for (let i = 0; i < NAV.length; i += 1) {
    const elem = createElement("li", "bottom-nav__elem", ul);
    const link = createElement("a", "bottom-nav__link", elem);
    if (i === 4) {
      link.setAttribute("href", `tel:${NAV[i]}`);
    } else {
      link.setAttribute("href", "##");
      link.setAttribute("target", "_blank");
    }
    link.innerText = `${NAV[i]}`;
  }
}

export default Footer;
