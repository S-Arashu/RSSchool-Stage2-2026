import createElement from "./createElements.mjs";

const PIANO_KEYS = {
  keys: [
    { id: 1, frequency: 5274.0, defaultKey: "A" },
    { id: 2, frequency: 4978.0, defaultKey: "S" },
    { id: 3, frequency: 4698.4, defaultKey: "D" },
    { id: 4, frequency: 4434.8, defaultKey: "F" },
    { id: 5, frequency: 4186.0, defaultKey: "G" },
    { id: 6, frequency: 3951.0, defaultKey: "H" },
    { id: 7, frequency: 3729.2, defaultKey: "J" },
  ],
};

const body = document.querySelector("body");

const container = createElement("div", "container", body);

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
input.setAttribute("maxlength", PIANO_KEYS.keys.length * 2);
const button = createElement("button", "sequence__button", sequence);
button.setAttribute("id", "sequence-button");
button.innerText = "Play";
const error = createElement("div", "controls__error", controls);
error.setAttribute("id", "controls__error");

const info = createElement("div", "info", container);
info.setAttribute("id", "info");
info.innerText = `Max sequence length: ${PIANO_KEYS.keys.length * 2}`;

const state = {
  keys: {},
  activeKeys: new Set(),
  isPlaying: false,
  editingKeyId: null,
  pressedKeys: new Set(),
  audio: null,
};

PIANO_KEYS.keys.forEach((key) => {
  state.keys[key.id] = key.defaultKey;
});

PIANO_KEYS.keys.forEach((key) => {
  const keyWrapper = createElement("div", "key-wrapper", pianoContainer);
  const pianoKey = createElement("div", "piano-key", keyWrapper);
  pianoKey.dataset.keyId = key.id;

  const keyLabel = createElement("div", "key-label", pianoKey);
  keyLabel.innerText = state.keys[key.id];
  keyLabel.dataset.keyId = key.id;

  const editButton = createElement("button", "edit-button", keyWrapper);
  editButton.innerText = "Edit Key";
  editButton.dataset.keyId = key.id;
});

function findKey(letter) {
  for (const [keyId, assignedKey] of Object.entries(state.keys)) {
    if (assignedKey === letter) {
      return parseInt(keyId);
    }
  }
  return null;
}

function activateKey(keyId) {
  if (state.activeKeys.has(keyId)) return;

  state.activeKeys.add(keyId);
  const pianoKeys = document.querySelectorAll(".piano-key");
  pianoKeys.forEach((key) => {
    if (parseInt(key.dataset.keyId) === keyId) {
      key.classList.add("active");
    }
  });
}

function deactivateKey(keyId) {
  state.activeKeys.delete(keyId);
  const pianoKeys = document.querySelectorAll(".piano-key");
  pianoKeys.forEach((key) => {
    if (parseInt(key.dataset.keyId) === keyId) {
      key.classList.remove("active");
    }
  });
}

function play(keyId) {
  const key = PIANO_KEYS.keys.find((k) => k.id === keyId);
  if (!key) return;

  if (!state.audio) {
    state.audio = new (window.AudioContext || window.webkitAudioContext)();
  }

  const oscillator = state.audio.createOscillator();
  const gainNode = state.audio.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(state.audio.destination);

  oscillator.frequency.value = key.frequency;
  oscillator.type = "sine";

  gainNode.gain.setValueAtTime(0.3, state.audio.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(
    0.01,
    state.audio.currentTime + 0.5
  );

  oscillator.start(state.audio.currentTime);
  oscillator.stop(state.audio.currentTime + 0.5);
}

function updateKey(keyId, newKey) {
  const keyLabels = document.querySelectorAll(".key-label");
  keyLabels.forEach((label) => {
    if (parseInt(label.dataset.keyId) === keyId) {
      label.innerText = newKey;
    }
  });
}

function createModal(keyId) {
  const background = createElement("div", "background", body);
  background.setAttribute("id", "container");
  const modal = createElement("div", "background__modal", background);
  const modalTitle = createElement("h3", "modal__title", modal);
  modalTitle.innerText = "Edit Key";
  const modalDesc = createElement("p", "modal__desc", modal);
  modalDesc.innerText = "Press Enter to confirm, or click outside to cancel";
  const modalInput = createElement("input", "modal__input", modal);
  modalInput.setAttribute("type", "text");
  modalInput.setAttribute("maxLength", 1);
  modalInput.setAttribute("value", state.keys[keyId]);
  modalInput.dataset.keyId = keyId;

  input.addEventListener("input", (event) => {
    const value = event.target.value.toUpperCase();
    if (value && /^[A-Z]$/.test(value)) {
      event.target.value = value;
    } else if (value) {
      event.target.value = "";
    }
  });
}

function removeModal() {
  const background = document.querySelector(".background");
  if (background) {
    background.remove();
  }
  state.editingKeyId = null;
}

function confirmEdit() {
  const input = document.querySelector(".modal__input");
  if (!input) return;

  const newKey = input.value.toUpperCase();
  const keyId = parseInt(input.dataset.keyId);

  const existingKeyId = findKey(newKey);
  if (existingKeyId && existingKeyId !== keyId) {
    alert(`Key "${newKey}" is already assigned`);
    return;
  }

  if (newKey && /^[A-Z]$/.test(newKey)) {
    state.keys[keyId] = newKey;
    updateKey(keyId, newKey);
    removeModal();
  }
}

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("edit-button") && !state.isPlaying) {
    const keyId = parseInt(event.target.dataset.keyId);
    state.editingKeyId = keyId;
    createModal(keyId);
  }

  if (event.target.id === "container") {
    removeModal();
  }
});

document.addEventListener("mousedown", (event) => {
  const pianoKey = event.target.closest(".piano-key");
  if (pianoKey && !state.isPlaying) {
    const keyId = parseInt(pianoKey.dataset.keyId);
    play(keyId);
    activateKey(keyId);
  }
});

document.addEventListener("mouseup", (event) => {
  const pianoKey = event.target.closest(".piano-key");
  if (pianoKey) {
    const keyId = parseInt(pianoKey.dataset.keyId);
    deactivateKey(keyId);
  }
});

document.addEventListener("keydown", (event) => {
  if (state.pressedKeys.has(event.code)) {
    return;
  }
  state.pressedKeys.add(event.code);

  const key = event.key.toUpperCase();

  if (state.editingKeyId !== null) {
    const input = document.querySelector(".modal__input");
    if (event.key === "Enter" && input) {
      confirmEdit();
    }
    return;
  }

  if (state.isPlaying) {
    return;
  }

  const keyId = findKey(key);
  if (keyId) {
    play(keyId);
    activateKey(keyId);
  }
});

document.addEventListener("keyup", (event) => {
  state.pressedKeys.delete(event.code);

  const key = event.key.toUpperCase();
  const keyId = findKey(key);
  if (keyId) {
    deactivateKey(keyId);
  }
});
