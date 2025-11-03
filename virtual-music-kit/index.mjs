import createElement from "./createElements.mjs";

const PIANO_CONFIG = {
  keys: [
    { id: 1, note: "E", frequency: 5274.0, defaultKey: "A" },
    { id: 2, note: "D#", frequency: 4978.0, defaultKey: "S" },
    { id: 3, note: "D", frequency: 4698.4, defaultKey: "D" },
    { id: 4, note: "C#", frequency: 4434.8, defaultKey: "F" },
    { id: 5, note: "C", frequency: 4186.0, defaultKey: "G" },
    { id: 6, note: "B", frequency: 3951.0, defaultKey: "H" },
    { id: 7, note: "A#", frequency: 3729.2, defaultKey: "J" },
  ],
};

const body = document.querySelector("body");

const container = createElement("div", "app-container", body);

const header = createElement("div", "header", container);
const title = createElement("h1", "header__title", header);
title.innerText = "Virtual Piano";
const headerDesc = createElement("p", "header__desc", header);
headerDesc.innerText = "Use keyboard or click";

const pianoContainer = createElement("div", "piano-container", container);
pianoContainer.setAttribute("id", "piano-container");

const controls = createElement("div", "controls", container);
const sequenceTitle = createElement("h2", "controls__title", controls);
sequenceTitle.innerText = "Sequence";
const sequence = createElement("div", "controls__sequence", controls);
const input = createElement("input", "sequence__input", sequence);
input.setAttribute("type", "text");
input.setAttribute("id", "sequence-input");
input.setAttribute("placeholder", "Type keys to create a sequence");
input.setAttribute("maxlength", "14");
const button = createElement("button", "sequence__button", sequence);
button.setAttribute("id", "sequence-button");
button.innerText = "Play";
const error = createElement("div", "controls__error", controls);
error.setAttribute("id", "controls__error");

const info = createElement("div", "info", container);
info.setAttribute("id", "info");
