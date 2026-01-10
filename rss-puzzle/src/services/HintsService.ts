interface HintsState {
  showTranslation: boolean;
  showAudio: boolean;
  showBackground: boolean;
}

const HINTS_STORAGE_KEY = 'rss-puzzle-hints';

const DEFAULT_HINTS: HintsState = {
  showTranslation: true,
  showAudio: true,
  showBackground: true,
};

export class HintsService {
  public static saveHints(hints: HintsState): void {
    const json = JSON.stringify(hints);
    localStorage.setItem(HINTS_STORAGE_KEY, json);
  }

  public static loadHints(): HintsState {
    const json = localStorage.getItem(HINTS_STORAGE_KEY);
    if (!json) {
      return { ...DEFAULT_HINTS };
    }

    try {
      return JSON.parse(json) as HintsState;
    } catch {
      return { ...DEFAULT_HINTS };
    }
  }

  public static resetHints(): void {
    localStorage.removeItem(HINTS_STORAGE_KEY);
  }

  public static getDefaultHints(): HintsState {
    return { ...DEFAULT_HINTS };
  }
}
