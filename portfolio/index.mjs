import About from "./components/About.mjs";
import BurgerMenu from "./components/BurgerMenu.mjs";
import FAQ from "./components/FAQ.mjs";
import Footer from "./components/Footer.mjs";
import Header from "./components/Header.mjs";
import Hero from "./components/Hero.mjs";
import Portfolio from "./components/Portfolio.mjs";
import Price from "./components/Price.mjs";
import createElement from "./createElements.mjs";

export const body = document.querySelector("body");
let isOpen = false;

document.addEventListener("DOMContentLoaded", () => {
  Header();
  Hero();
  About();
  Portfolio();
  Price();
  FAQ();
  Footer();

  const width = window.innerWidth;
  const nav = document.querySelector(".nav__list");

  if (width <= 768) {
    nav.style.display = "none";
    const burger = document.querySelector(".burger-menu");
    if (!burger) {
      createBurger();
    }
    // burger.style.display = "block";
  } else if (width > 768) {
    const burger = document.querySelector(".burger-menu");
    if (burger) {
      burger.remove();
    }
    nav.style.display = "flex";
  }

  window.addEventListener("resize", () => {
    const newWidth = window.innerWidth;
    const nav = document.querySelector(".nav__list");

    if (newWidth <= 768) {
      nav.style.display = "none";
      const burger = document.querySelector(".burger-menu");
      if (!burger) {
        createBurger();
      }
      // burger.style.display = "block";
    } else if (newWidth > 768) {
      const burger = document.querySelector(".burger-menu");
      if (burger) {
        burger.remove();
      }
      nav.style.display = "flex";
    }
  });

  function createBurger() {
    const navigation = document.querySelector(".header__nav");
    const header = document.querySelector(".container__header");

    const burgerIcon = createElement("div", "burger-menu", navigation);
    const BURGER = 2; /* count of lines in burger */
    // for (let i = 0; i < BURGER; i += 1) {
    //   const line = createElement("span", "burger-item", burger);
    // }

    burgerIcon.addEventListener("click", () => {
      if (isOpen === false) {
        header.after(BurgerMenu());
        isOpen = true;
        burgerIcon.classList.add("open");
        document.body.style.overflow = "hidden";
      } else {
        const burger = document.querySelector(".burger");
        burger.remove();
        isOpen = false;
        burgerIcon.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
  }
});
