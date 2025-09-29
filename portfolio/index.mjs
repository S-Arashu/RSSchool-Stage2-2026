import About from "./components/About.mjs";
import FAQ from "./components/FAQ.mjs";
import Footer from "./components/Footer.mjs";
import Header from "./components/header.mjs";
import Hero from "./components/Hero.mjs";
import Portfolio from "./components/Portfolio.mjs";
import Price from "./components/Price.mjs";
import createElement from "./createElements.mjs";

export const body = document.querySelector("body");

document.addEventListener("DOMContentLoaded", () => {
  Header();
  Hero();
  About();
  Portfolio();
  Price();
  FAQ();
  Footer();
});
