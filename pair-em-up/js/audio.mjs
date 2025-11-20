class AudioManager {
  constructor() {
    this.sounds = {};
    this.enabled = true;

    this.loadSounds();
  }

  loadSounds() {
    const soundFiles = {
      select: 'sounds/select.wav',
      success: 'sounds/success.wav',
      error: 'sounds/error.wav',
      win: 'sounds/win.wav',
      lose: 'sounds/lose.wav',
      shuffle: 'sounds/shuffle.wav',
    };

    for (const [name, path] of Object.entries(soundFiles)) {
      const audio = new Audio();
      audio.src = path;
      audio.preload = 'auto';

      this.sounds[name] = audio;
    }
  }

  play(soundName) {
    if (!this.enabled) {
      return;
    }

    const sound = this.sounds[soundName];
    if (sound) {
      sound.currentTime = 0;
      sound.play();
    }
  }

  toggleSound() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  setEnabled(enabled) {
    this.enabled = enabled;
  }

  isEnabled() {
    return this.enabled;
  }
}

export const audioManager = new AudioManager();
