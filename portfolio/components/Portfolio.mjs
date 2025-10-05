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

  // // Mouse event listeners for desktop
  // sliderMoveArea1.addEventListener("mouseenter", () => moveSlider(-1));
  // sliderMoveArea2.addEventListener("mouseenter", () => moveSlider(1));

  // // Touch event listeners for mobile
  // sliderWrapper.addEventListener("touchstart", handleTouchStart, false);
  // sliderWrapper.addEventListener("touchmove", handleTouchMove, false);

  // // Define the moveSlider function
  // let currentIndex = 0;

  // function moveSlider(direction) {
  //   const sliderWidth = slider.clientWidth;
  //   const totalImages = COUNT_OF_IMG;

  //   currentIndex += direction;
  //   if (currentIndex < 0) currentIndex = 0; // Prevent scrolling past the start
  //   if (currentIndex >= totalImages) currentIndex = totalImages - 1; // Prevent scrolling past the end

  //   slider.style.transform = `translateX(-${
  //     currentIndex * (sliderWidth / totalImages)
  //   }px)`; // Adjust slider position
  // }

  // // Touch functions
  // let startX;

  // function handleTouchStart(evt) {
  //   const firstTouch = evt.touches[0];
  //   startX = firstTouch.clientX;
  // }

  // function handleTouchMove(evt) {
  //   if (!startX) return; // If no startX, do nothing
  //   const xDiff = startX - evt.touches[0].clientX;

  //   if (Math.abs(xDiff) > 20) {
  //     // Swipe sensitivity
  //     moveSlider(xDiff > 0 ? 1 : -1);
  //     startX = null; // Reset startX
  //   }
  // }

  console.dir(slider);

  let isMouseOverSlider = false;

  sliderMoveArea1.addEventListener("mouseenter", (event) => {
    let target = event.target;
    isMouseOverSlider = true;
    console.log(isMouseOverSlider);

    timerLeft = setInterval(() => {
      let leftSide = target.parentNode.offsetParent.children[0].offsetLeft;
      leftSideSize = leftSide;
      if (isMouseOverSlider && leftSide < -300) {
        if (leftSide >= -300) {
          slider.style.left = 0 + "px";
          clearInterval(timerLeft);
        }
        slider.style.left = +leftSide + 1000 + "px";
        console.log(leftSide);
      } else {
        slider.style.left = 0 + "px";
        clearInterval(timerLeft);
      }
    }, 1);
  });

  sliderMoveArea1.addEventListener("mouseleave", (event) => {
    let target = event.target;
    // let left = target.parentNode.offsetParent.children[0].offsetLeft;
    isMouseOverSlider = false;
    if (leftSideSize > -300) {
      slider.style.left = 0 + "px";
    } else {
      slider.style.left = leftSideSize + "px";
    }
    clearInterval(timerLeft);
    console.log(slider.scrollWidth, slider.clientWidth);
    // while (target === sliderMoveArea1) {
    //   sliderMoveArea1.style.left = left + 1;
    //   console.log(left);
    // }
  });

  sliderMoveArea2.addEventListener("mouseenter", (event) => {
    let target = event.target;
    isMouseOverSlider = true;
    console.dir(target.parentNode.offsetParent.children[0]);

    timerRight = setInterval(() => {
      let rightSide = target.parentNode.offsetParent.children[0].offsetLeft;
      rightSideSize = rightSide;
      let fromRightBorder =
        +slider.scrollWidth - +slider.clientWidth - +rightSide;
      console.log(rightSide);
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
    let target = event.target;
    // let left = target.parentNode.offsetParent.children[0].offsetLeft;
    isMouseOverSlider = false;
    if (rightSideSize <= -(+slider.scrollWidth - +slider.clientWidth - 300)) {
      slider.style.left = -(+slider.scrollWidth - +slider.clientWidth) + "px";
    } else {
      slider.style.left = rightSideSize + "px";
    }

    clearInterval(timerRight);
    // if (rightSideSize <= -2200) {
    //   slider.style.right = 0 + "px";
    // }
    clearInterval(timerRight);

    console.log(isMouseOverSlider);
    // while (target === sliderMoveArea1) {
    //   sliderMoveArea1.style.left = left + 1;
    //   console.log(left);
    // }
  });
}

export default Portfolio;
