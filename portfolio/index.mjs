import Header from "./components/header.mjs";
import createElement from "./createElements.mjs";

export const body = document.querySelector("body");

document.addEventListener("DOMContentLoaded", () => {
  Header();
});
