interface RoundProgress {
  level: number;
  round: number;
  completed: boolean;
}
interface GameProgress {
  completedRounds: RoundProgress[];
  lastCompletedLevel?: number;
  lastCompletedRound?: number;
}
const PROGRESS_STORAGE_KEY = 'rss-puzzle-progress';
export class ProgressService {
  public static saveRoundCompletion(level: number, round: number): void {
    const progress = this.loadProgress();
    const existingIndex = progress.completedRounds.findIndex(
      (r) => r.level === level && r.round === round
    );
    if (existingIndex === -1) {
      progress.completedRounds.push({
        level,
        round,
        completed: true,
      });
    }
    progress.lastCompletedLevel = level;
    progress.lastCompletedRound = round;
    this.saveProgress(progress);
  }

  public static isRoundCompleted(level: number, round: number): boolean {
    const progress = this.loadProgress();
    return progress.completedRounds.some(
      (r) => r.level === level && r.round === round && r.completed
    );
  }

  public static getCompletedRoundsForLevel(level: number): number[] {
    const progress = this.loadProgress();
    return progress.completedRounds
      .filter((r) => r.level === level && r.completed)
      .map((r) => r.round);
  }

  public static getNextRound(roundsPerLevel: number[]): { level: number; round: number } | null {
    const progress = this.loadProgress();
    if (progress.lastCompletedLevel === undefined || progress.lastCompletedRound === undefined) {
      return { level: 1, round: 0 };
    }
    const lastLevel = progress.lastCompletedLevel;
    const lastRound = progress.lastCompletedRound;
    const totalRoundsInLevel = roundsPerLevel[lastLevel - 1] || 0;
    if (lastRound + 1 < totalRoundsInLevel) {
      return { level: lastLevel, round: lastRound + 1 };
    }
    if (lastLevel < roundsPerLevel.length) {
      return { level: lastLevel + 1, round: 0 };
    }
    return { level: lastLevel, round: lastRound };
  }

  public static getLastCompletedRound(): { level: number; round: number } | null {
    const progress = this.loadProgress();
    if (progress.lastCompletedLevel !== undefined && progress.lastCompletedRound !== undefined) {
      return {
        level: progress.lastCompletedLevel,
        round: progress.lastCompletedRound,
      };
    }
    return null;
  }

  public static loadProgress(): GameProgress {
    const json = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!json) {
      return { completedRounds: [] };
    }
    try {
      return JSON.parse(json) as GameProgress;
    } catch {
      return { completedRounds: [] };
    }
  }

  public static saveProgress(progress: GameProgress): void {
    const json = JSON.stringify(progress);
    localStorage.setItem(PROGRESS_STORAGE_KEY, json);
  }

  public static clearProgress(): void {
    localStorage.removeItem(PROGRESS_STORAGE_KEY);
  }

  public static resetProgress(): void {
    this.clearProgress();
  }
}
