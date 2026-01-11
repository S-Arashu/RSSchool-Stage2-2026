import { HintsService } from '../services/HintsService';
// import { ProgressService } from '../services/ProgressService';
import { StorageService } from '../services/StorageService';

import type { User } from './types';

export class UserModel {
  private currentUser: User | null = null;

  constructor() {
    this.loadFromStorage();
  }

  public login(firstName: string, lastName: string): void {
    this.currentUser = {
      firstName,
      lastName,
    };
    StorageService.saveUser(this.currentUser);
  }

  public isLoggedIn(): boolean {
    return this.currentUser !== null;
  }

  public getFullName(): string {
    if (!this.currentUser) return '';
    return `${this.currentUser.firstName} ${this.currentUser.lastName}`;
  }

  public getCurrentUser(): User | null {
    return this.currentUser;
  }

  public logout(): void {
    this.currentUser = null;
    StorageService.clearUser();
    HintsService.resetHints();
    // ProgressService.resetProgress();
  }

  private loadFromStorage(): void {
    const savedUser = StorageService.loadUser();
    if (savedUser) {
      this.currentUser = savedUser;
    }
  }
}
