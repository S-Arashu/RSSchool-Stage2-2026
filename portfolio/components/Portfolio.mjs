import createElement from "../createElements.mjs";
import { body } from "../index.mjs";

function Portfolio() {
  const portfolio = createElement("div", "portfolio", body);
  portfolio.setAttribute("id", "portfolio");

  const container = createElement("div", "container", portfolio);
  container.classList.add("container__portfolio");

  const title = createElement("h2", "portfolio__title", container);
  title.innerText = "my portfolio";

  const description = createElement("p", "portfolio__description", container);
  description.innerText =
    "Every shoot is a story. Here you’ll find portraits, love stories, family sessions, and more.";

  const sliderWrapper = createElement(
    "div",
    "portfolio__slider-wrapper",
    container
  );

  const slider = createElement("div", "portfolio__slider", sliderWrapper);

  const COUNT_OF_IMG = 12;

  for (let i = 0; i < COUNT_OF_IMG; i += 1) {
    const img = createElement("img", `slider__img-${i + 1}`, slider);
    img.setAttribute("alt", `Img ${i + 1}`);
    img.setAttribute("src", `assets/img/gallery-${i + 1}.png`);
  }
}

export default Portfolio;
