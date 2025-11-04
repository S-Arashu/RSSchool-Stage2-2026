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

let currentModalInput = null;

function createModal(keyId) {
  const background = createElement("div", "background", body);
  background.setAttribute("id", "container");
  const modal = createElement("div", "background__modal", background);
  const modalTitle = createElement("h3", "modal__title", modal);
  modalTitle.innerText = "Edit Key";
  const modalDesc = createElement("p", "modal__desc", modal);
  modalDesc.innerText = "Press Enter to confirm, or click outside to cancel";

  currentModalInput = createElement("input", "modal__input", modal);
  currentModalInput.setAttribute("type", "text");
  currentModalInput.setAttribute("maxLength", 1);
  currentModalInput.setAttribute("value", state.keys[keyId]);
  currentModalInput.dataset.keyId = keyId;

  currentModalInput.addEventListener("input", (event) => {
    const value = event.target.value.toUpperCase();
    if (value && /^[A-Z]$/.test(value)) {
      event.target.value = value;
    } else if (value) {
      event.target.value = "";
    }
  });

  setTimeout(() => currentModalInput.focus(), 0);
}

function removeModal() {
  const background = document.querySelector(".background");
  if (background) {
    background.remove();
  }
  state.editingKeyId = null;
  currentModalInput = null;
}

function confirmEdit() {
  if (!currentModalInput) return;

  const newKey = currentModalInput.value.toUpperCase();
  const keyId = parseInt(currentModalInput.dataset.keyId);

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
    if (event.key === "Enter" && currentModalInput) {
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

async function playSequence() {
  const sequenceInput = document.getElementById("sequence-input");
  const sequence = sequenceInput.value.trim().toUpperCase();

  if (!sequence) {
    showError("Please enter a sequence first");
    return;
  }

  state.isPlaying = true;
  disableControls();

  for (let i = 0; i < sequence.length; i++) {
    const letter = sequence[i];
    const keyId = findKey(letter);

    if (keyId) {
      play(keyId);
      activateKey(keyId);
      await sleep(400);
      deactivateKey(keyId);
      await sleep(100);
    }
  }

  state.isPlaying = false;
  enableControls();
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function disableControls() {
  const sequenceInput = document.getElementById("sequence-input");
  const playButton = document.getElementById("sequence-button");
  const pianoKeys = document.querySelectorAll(".piano-key");
  const editButtons = document.querySelectorAll(".edit-button");

  if (sequenceInput) sequenceInput.disabled = true;
  if (playButton) playButton.disabled = true;

  pianoKeys.forEach((key) => key.classList.add("disabled"));
  editButtons.forEach((btn) => btn.classList.add("disabled"));
}

function enableControls() {
  const sequenceInput = document.getElementById("sequence-input");
  const playButton = document.getElementById("sequence-button");
  const pianoKeys = document.querySelectorAll(".piano-key");
  const editButtons = document.querySelectorAll(".edit-button");

  if (sequenceInput) sequenceInput.disabled = false;
  if (playButton) playButton.disabled = false;

  pianoKeys.forEach((key) => key.classList.remove("disabled"));
  editButtons.forEach((btn) => btn.classList.remove("disabled"));
}

input.addEventListener("input", (event) => {
  const value = event.target.value.toUpperCase();
  const validKeys = Object.values(state.keys);
  const filtered = value
    .split("")
    .filter((char) => validKeys.includes(char))
    .join("");
  event.target.value = filtered;
});

button.addEventListener("click", playSequence);

function showError(message) {
  if (error) {
    error.textContent = message;
    error.classList.add("visible");
    setTimeout(() => {
      error.classList.remove("visible");
    }, 3000);
  }
}
