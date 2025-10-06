import createElement from "../createElements.mjs";
import { body } from "../index.mjs";

function Hero() {
  const hero = createElement("div", "hero", body);

  const container = createElement("div", "container", hero);
  container.classList.add("container__hero");

  // aside

  const aside = createElement("aside", "hero-aside", container);

  const year = createElement("p", "aside__year", aside);
  year.innerText = "2025";

  const line = createElement("div", "aside__line", aside);

  const desc = createElement("p", "aside__desc", aside);
  desc.innerText = "Best Photographer by MAX";

  // main

  const descWrapper = createElement("div", "desc-wrapper", container);

  const main = createElement("div", "hero__main", descWrapper);

  const descriptionSide = createElement("div", "main__desc", main);

  const numbers = createElement("div", "main__desc-numbers", descriptionSide);

  const NUM_OF_BLOCKS = 2;

  for (let i = 0; i < NUM_OF_BLOCKS; i += 1) {
    const numContainer = createElement("div", "main__desc-wrapper", numbers);

    const num = createElement("p", "numbers__num", numContainer);
    const desc = createElement("p", "numbers__desc", numContainer);

    if (i === 0) {
      num.innerText = "+ 487";
      desc.innerText = "Photo sessions";
    } else if (i === 1) {
      num.innerText = "+ 356";
      desc.innerText = "Satisfied clients";
    }
  }

  const h1 = createElement("h1", "main__desc-title", descriptionSide);
  h1.innerText = "Professional photographer";

  const slogan = createElement("p", "main__desc-slogan", descriptionSide);
  slogan.innerText = "Capture the Moment. Tell Your Story.";

  const photoSide = createElement("div", "main__photos", main);

  const NUM_OF_PHOTOS = 2;

  for (let i = 0; i < NUM_OF_PHOTOS; i += 1) {
    const photo = createElement(
      "img",
      `main__photos-photo-${i + 1}`,
      photoSide
    );
    photo.setAttribute("src", `assets/img/hero-img-${i + 1}.png`);
    photo.setAttribute("alt", "Image");
  }

  // hero-footer

  const footer = createElement("div", "hero__footer", descWrapper);

  const scroll = createElement("div", "footer__scroll", footer);

  const scrollText = createElement("p", "footer__scroll-desc", scroll);
  scrollText.innerText = "Scroll down";

  const scrollImg = createElement("div", "footer__scroll-img", scroll);

  const presentation = createElement("p", "footer__presentation", footer);
  presentation.innerText =
    "Hi! I’m Vera, a photographer. For me, photography is more than just an image. ";

  scroll.addEventListener("click", () => {
    document.getElementById("about").scrollIntoView({
      behavior: "smooth",
    });
  });
}

export default Hero;
