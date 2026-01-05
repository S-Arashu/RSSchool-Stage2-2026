import type { User } from '../models/types';

const STORAGE_KEY = 'rss-puzzle-user';

export class StorageService {
  public static saveUser(user: User): void {
    const json = JSON.stringify(user);
    localStorage.setItem(STORAGE_KEY, json);
  }

  public static loadUser(): User | null {
    const json = localStorage.getItem(STORAGE_KEY);
    if (!json) return null;
    return JSON.parse(json) as User;
  }

  public static clearUser(): void {
    localStorage.removeItem(STORAGE_KEY);
  }
}
