import createElement from "../createElements.mjs";
import { body } from "../index.mjs";
import Modal from "./Modal.mjs";

function Price() {
  const price = createElement("div", "price", body);
  price.setAttribute("id", "price");

  const container = createElement("div", "container", price);
  container.classList.add("container__price");

  const title = createElement("h2", "price__title", container);
  title.innerText = "Packages & Pricing";

  const description = createElement("p", "price__description", container);
  description.innerText =
    "Choose the package that suits your story. All options are customizable to your needs.";

  const priceBlocks = createElement("div", "price__price-block", container);

  const COUNT_OF_PROPOSALS = 4;

  for (let i = 0; i < COUNT_OF_PROPOSALS; i += 1) {
    const block = createElement("div", "price__container", priceBlocks);

    if (i === 0) {
      const title = createElement("p", "price__container-title", block);
      title.innerText = "Mini";

      const list = [
        "Up to 1 hour of shooting",
        "1 outfit / 1 location",
        "20 edited photos",
        "Online gallery",
        "Delivery within 7 days",
      ];

      const ul = createElement("ul", "price__list", block);

      for (let i = 0; i < list.length; i += 1) {
        const elem = createElement("li", "price__elem", ul);
        elem.innerText = `${list[i]}`;
      }

      const cost = createElement("p", "price__cost", block);
      cost.innerText = "€150";

      const desc = createElement("p", "price__desc", block);
      desc.innerText = "For short sessions and quick results";
    } else if (i === 1) {
      const title = createElement("p", "price__container-title", block);
      title.innerText = "Classic";

      const list = [
        "Up to 2 hours of shooting",
        "2 outfits / 2 locations",
        "40+ edited photos",
        "Online gallery",
        "Pre-shoot consultation",
        "Posing guidance",
        "Delivery within 10 days",
      ];

      const ul = createElement("ul", "price__list", block);

      for (let i = 0; i < list.length; i += 1) {
        const elem = createElement("li", "price__elem", ul);
        elem.innerText = `${list[i]}`;
      }

      const cost = createElement("p", "price__cost", block);
      cost.innerText = "€280";

      const desc = createElement("p", "price__desc", block);
      desc.innerText = "Perfect for couples, portraits, or lifestyle";
    } else if (i === 2) {
      const title = createElement("p", "price__container-title", block);
      title.innerText = "Story";

      const list = [
        "Up to 4 hours of shooting",
        "3–4 outfits and locations",
        "80+ edited photos",
        "Online gallery + backup link",
        "Custom route planning",
        "Moodboard and styling help",
        "Includes breaks and travel time",
        "Delivery within 14 days",
      ];

      const ul = createElement("ul", "price__list", block);

      for (let i = 0; i < list.length; i += 1) {
        const elem = createElement("li", "price__elem", ul);
        elem.innerText = `${list[i]}`;
      }

      const cost = createElement("p", "price__cost", block);
      cost.innerText = "€450";

      const desc = createElement("p", "price__desc", block);
      desc.innerText = "For when you want to capture everything";
    } else if (i === 3) {
      const title = createElement("p", "price__container-title", block);
      title.innerText = "Wedding";

      const list = [
        "Up to 8 hours of shooting",
        "All key moments covered",
        "250+ artistically edited photos",
        "Custom timeline planning",
        "Online gallery + USB drive",
        "Delivery within 21 days",
        "Extras: photo album, prints",
        "Optional second-day shoot",
      ];

      const ul = createElement("ul", "price__list", block);

      for (let i = 0; i < list.length; i += 1) {
        const elem = createElement("li", "price__elem", ul);
        elem.innerText = `${list[i]}`;
      }

      const cost = createElement("p", "price__cost", block);
      cost.innerText = "€900";

      const desc = createElement("p", "price__desc", block);
      desc.innerText = "Full-day or partial wedding coverage";
    }

    const button = createElement("button", "price__button", block);
    button.innerText = "Book now";

    let size;
    let height;

    window.addEventListener("resize", () => {
      size = window.scrollY;
      height = window.innerHeight;

      const modal = document.querySelector(".modal");

      if (modal) {
        modal.style.top = window.scrollY + "px";
        modal.style.height = window.innerHeight + "px";
      }
    });

    button.addEventListener("click", () => {
      Modal();
      document.body.style.overflow = "hidden";
      console.log(size, height, window.scrollY, window.innerHeight);

      const modal = document.querySelector(".modal");

      modal.style.top = size || window.scrollY + "px";
      modal.style.height = height || window.innerHeight + "px";
    });
  }
}

export default Price;
