import type { User } from '../models/types';

const STORAGE_KEY = 'rss-puzzle-user';

export class StorageService {
  public static saveUser(user: User): void {
    try {
      const json = JSON.stringify(user);
      localStorage.setItem(STORAGE_KEY, json);
    } catch (error) {
      console.error('Error saving user:', error);
    }
  }

  public static loadUser(): User | null {
    try {
      const json = localStorage.getItem(STORAGE_KEY);
      if (!json) return null;
      return JSON.parse(json) as User;
    } catch (error) {
      console.error('Error loading user:', error);
      return null;
    }
  }

  public static clearUser(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing user:', error);
    }
  }
}
