import type { WordCollection } from '../models/types';

const BASE_URL =
  'https://raw.githubusercontent.com/rolling-scopes-school/rss-puzzle-data/main/data';
export class DataService {
  private cache: Map<number, WordCollection> = new Map();

  public async loadLevel(level: number): Promise<WordCollection> {
    if (this.cache.has(level)) {
      const cached = this.cache.get(level);
      if (cached) {
        return cached;
      }
    }
    const url = `${BASE_URL}/wordCollectionLevel${level}.json`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to load level ${level}: ${response.statusText}`);
    }
    const data = (await response.json()) as WordCollection;
    this.cache.set(level, data);
    return data;
  }

  public static getAudioUrl(audioPath: string): string {
    return `https://raw.githubusercontent.com/rolling-scopes-school/rss-puzzle-data/main/${audioPath}`;
  }

  public clearCache(): void {
    this.cache.clear();
  }
}
