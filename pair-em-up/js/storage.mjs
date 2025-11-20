import { audioManager } from './audio.mjs';

const GAME_KEY = 'pairEmUp_savedGame';

export const saveGameState = function (gameState) {
  try {
    const json = JSON.stringify(gameState);
    localStorage.setItem(GAME_KEY, json);
    return true;
  } catch (error) {
    return false;
  }
};

export const loadGameState = function () {
  try {
    const json = localStorage.getItem(GAME_KEY);
    if (json) {
      const gameState = JSON.parse(json);
      return gameState;
    }
    return null;
  } catch (error) {
    return null;
  }
};

export const deleteSavedGame = function () {
  try {
    localStorage.removeItem(GAME_KEY);
    return true;
  } catch (error) {
    return false;
  }
};

export const hasSavedGame = function () {
  return localStorage.getItem(GAME_KEY) !== null;
};

const SETTINGS_KEY = 'pairEmUp_settings';

export const saveSettings = function () {
  const settings = {
    soundEnabled: audioManager.isEnabled(),
    darkTheme: document.body.classList.contains('dark-theme'),
  };

  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    console.log('Настройки сохранены:', settings);
  } catch (error) {
    console.error('Ошибка сохранения настроек:', error);
  }
};

export const loadSettings = function () {
  try {
    const json = localStorage.getItem(SETTINGS_KEY);
    if (json) {
      const settings = JSON.parse(json);

      audioManager.setEnabled(settings.soundEnabled);

      if (settings.darkTheme) {
        document.body.classList.add('dark-theme');
      }

      return settings;
    }
  } catch (error) {
    console.error('Ошибка загрузки настроек:', error);
  }

  return null;
};

const RESULTS_KEY = 'pairEmUp_results';

export const saveGameResult = function (result) {
  try {
    let results = loadGameResults() || [];

    results.push({
      mode: result.mode,
      score: result.score,
      time: result.time,
      won: result.won,
      moves: result.moves,
      date: new Date().toISOString(),
    });

    results.sort((a, b) => a.time - b.time);

    results = results.slice(0, 5);

    localStorage.setItem(RESULTS_KEY, JSON.stringify(results));

    return true;
  } catch (error) {
    console.error('Ошибка сохранения результата:', error);
    return false;
  }
};

export const loadGameResults = function () {
  try {
    const json = localStorage.getItem(RESULTS_KEY);
    if (json) {
      const results = JSON.parse(json);
      return results;
    }
  } catch (error) {
    console.error('Ошибка загрузки результатов:', error);
  }

  return [];
};

export const clearGameResults = function () {
  try {
    localStorage.removeItem(RESULTS_KEY);
    return true;
  } catch (error) {
    console.error('Ошибка очистки результатов:', error);
    return false;
  }
};
