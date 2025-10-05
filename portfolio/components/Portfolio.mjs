import createElement from "../createElements.mjs";
import { body } from "../index.mjs";

let timerLeft;
let timerRight;
let leftSideSize;
let rightSideSize;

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

  const sliderMoveAreas = createElement(
    "div",
    "slider-move-areas",
    sliderWrapper
  );
  const sliderMoveArea1 = createElement(
    "div",
    "slider-move-area-1",
    sliderMoveAreas
  );
  const sliderMoveArea2 = createElement(
    "div",
    "slider-move-area-2",
    sliderMoveAreas
  );

  let isMouseOverSlider = false;

  sliderMoveArea1.addEventListener("mouseenter", (event) => {
    let target = event.target;
    isMouseOverSlider = true;

    timerLeft = setInterval(() => {
      let leftSide = target.parentNode.offsetParent.children[0].offsetLeft;
      leftSideSize = leftSide;
      if (isMouseOverSlider && leftSide < -300) {
        if (leftSide >= -300) {
          slider.style.left = 0 + "px";
          clearInterval(timerLeft);
        }
        slider.style.left = +leftSide + 1000 + "px";
      } else {
        slider.style.left = 0 + "px";
        clearInterval(timerLeft);
      }
    }, 1);
  });

  sliderMoveArea1.addEventListener("mouseleave", (event) => {
    isMouseOverSlider = false;
    if (leftSideSize > -300) {
      slider.style.left = 0 + "px";
    } else {
      slider.style.left = leftSideSize + "px";
    }
    clearInterval(timerLeft);
  });

  sliderMoveArea2.addEventListener("mouseenter", (event) => {
    let target = event.target;
    isMouseOverSlider = true;

    timerRight = setInterval(() => {
      let rightSide = target.parentNode.offsetParent.children[0].offsetLeft;
      rightSideSize = rightSide;
      let fromRightBorder =
        +slider.scrollWidth - +slider.clientWidth - +rightSide;
      if (
        isMouseOverSlider &&
        rightSide > -(+slider.scrollWidth - +slider.clientWidth)
      ) {
        if (fromRightBorder <= 300) {
          slider.style.left =
            -(+slider.scrollWidth - +slider.clientWidth) + "px";
          clearInterval(timerRight);
        }
        slider.style.left = +rightSide - 1000 + "px";
      } else {
        slider.style.left = -(+slider.scrollWidth - +slider.clientWidth) + "px";
        clearInterval(timerRight);
      }
    }, 1);
  });

  sliderMoveArea2.addEventListener("mouseleave", (event) => {
    isMouseOverSlider = false;
    if (rightSideSize <= -(+slider.scrollWidth - +slider.clientWidth - 300)) {
      slider.style.left = -(+slider.scrollWidth - +slider.clientWidth) + "px";
    } else {
      slider.style.left = rightSideSize + "px";
    }

    clearInterval(timerRight);
  });

  sliderWrapper.addEventListener("touchstart", handleTouchStart, false);
  sliderWrapper.addEventListener("touchmove", handleTouchMove, false);

  let startX;

  function handleTouchStart(event) {
    const firstTouch = event.touches[0];
    startX = firstTouch.clientX;
  }

  function handleTouchMove(event) {
    if (!startX) return;
    const xDiff = startX - event.touches[0].clientX;
    let position;

    if (event.target.offsetParent.className === "slider-move-areas") {
      position = event.target.offsetParent.offsetParent.children[0].offsetLeft;
    } else {
      position = event.target.offsetParent.children[0].offsetLeft;
    }
    if (Math.abs(xDiff) > 20) {
      let side = event.touches[0].clientX;
      if (startX > side) {
        let fromRightBorder =
          +slider.scrollWidth - +slider.clientWidth - +position * -1;
        if (fromRightBorder <= 300) {
          slider.style.left =
            -(+slider.scrollWidth - +slider.clientWidth) + "px";
          return;
        }
        slider.style.left = +position - 500 + "px";
      } else {
        if (position >= -300) {
          slider.style.left = 0 + "px";
          return;
        }
        slider.style.left = +position + 500 + "px";
      }
      startX = null;
    }
  }
}

export default Portfolio;
