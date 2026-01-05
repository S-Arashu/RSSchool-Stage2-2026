import type { Round, WordData } from './types';

export class GameModel {
  private currentRound: Round | null = null;

  private currentSentenceIndex = 0;

  private sourceWords: string[] = [];

  private resultWords: string[] = [];

  constructor(round: Round) {
    this.currentRound = round;
    this.initializeCurrentSentence();
  }

  private initializeCurrentSentence(): void {
    const sentence = this.getCurrentSentence();
    if (sentence) {
      const words = sentence.textExample.split(' ');
      this.sourceWords = GameModel.shuffleArray([...words]);
      this.resultWords = [];
    }
  }

  private static shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!];
    }
    return shuffled;
  }

  public getCurrentSentence(): WordData | null {
    if (!this.currentRound) return null;
    return this.currentRound.words[this.currentSentenceIndex] || null;
  }

  public getSourceWords(): string[] {
    return [...this.sourceWords];
  }

  public getResultWords(): string[] {
    return [...this.resultWords];
  }

  public moveWordToResult(word: string): boolean {
    const wordIndex = this.sourceWords.indexOf(word);
    if (wordIndex === -1) return false;

    this.sourceWords.splice(wordIndex, 1);
    this.resultWords.push(word);
    return true;
  }

  public moveWordToSource(word: string): boolean {
    const wordIndex = this.resultWords.indexOf(word);
    if (wordIndex === -1) return false;

    this.resultWords.splice(wordIndex, 1);
    this.sourceWords.push(word);
    return true;
  }

  public getTotalSentences(): number {
    return this.currentRound?.words.length || 0;
  }

  public getCurrentSentenceNumber(): number {
    return this.currentSentenceIndex + 1;
  }
}
