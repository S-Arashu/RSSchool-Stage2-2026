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
