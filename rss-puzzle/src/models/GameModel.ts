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

  public checkSentence(): boolean {
    const sentence = this.getCurrentSentence();
    if (!sentence) return false;

    if (this.sourceWords.length !== 0) return false;

    const assembled = this.resultWords.join(' ');

    return assembled === sentence.textExample;
  }

  public isResultComplete(): boolean {
    return this.sourceWords.length === 0 && this.resultWords.length > 0;
  }

  public nextSentence(): boolean {
    if (!this.currentRound) return false;

    const totalSentences = this.currentRound.words.length;

    if (this.currentSentenceIndex < totalSentences - 1) {
      this.currentSentenceIndex += 1;
      this.initializeCurrentSentence();
      return true;
    }

    return false;
  }

  public isLastSentence(): boolean {
    if (!this.currentRound) return true;
    return this.currentSentenceIndex === this.currentRound.words.length - 1;
  }

  public checkWordPositions(): boolean[] {
    const sentence = this.getCurrentSentence();
    if (!sentence) return [];

    const correctWords = sentence.textExample.split(' ');

    return this.resultWords.map((word, index) => word === correctWords[index]);
  }

  public autoComplete(): void {
    const sentence = this.getCurrentSentence();
    if (!sentence) return;

    const correctWords = sentence.textExample.split(' ');

    this.resultWords = correctWords;
    this.sourceWords = [];
  }
}
