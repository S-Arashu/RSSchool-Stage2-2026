import createElement from "../createElements.mjs";
import { body } from "../index.mjs";

function Modal() {
  const modal = createElement("div", "modal", body);

  const container = createElement("div", "container", modal);
  container.classList.add("container__modal");

  const modalBlock = createElement("div", "modal__block", container);

  const closeBlock = createElement("div", "modal__close", modalBlock);

  const img = createElement("img", "modal__img", closeBlock);
  img.setAttribute("alt", "Close");
  img.setAttribute("src", "assets/img/close.png");

  const desc = createElement("p", "footer__top-desc", modalBlock);
  desc.classList.add("modal__desc");

  desc.innerText = "Like my portfolio? Sign up for a shoot!";

  const inputFields = createElement("div", "footer__top-wrapper", modalBlock);
  inputFields.classList.add("modal__wrapper");

  const form = createElement("form", "modal-form", inputFields);

  const name = createElement("input", "footer__top-name", form);
  name.classList.add("modal__name");
  name.setAttribute("placeholder", "your name");
  name.setAttribute("name", "name");
  name.setAttribute("autocomplete", "false");

  const email = createElement("input", "footer__top-phone", form);
  email.classList.add("modal__email");
  email.setAttribute("type", "tel");
  email.setAttribute("value", "+1");
  email.setAttribute("name", "phone");
  email.setAttribute("autocomplete", "false");

  const button = createElement("button", "modal-button", form);
  button.innerText = "book now";
  button.setAttribute("type", "button");

  modal.addEventListener("click", (event) => {
    let target = event.target;
    if (target.className === "modal" || target.className === "modal__img") {
      modal.remove();
      document.body.style.overflow = "";
    }
  });
}

export default Modal;
