import type { User } from './types';

export class UserModel {
  private currentUser: User | null = null;

  public login(firstName: string, lastName: string): void {
    this.currentUser = {
      firstName,
      lastName,
    };
  }

  public isLoggedIn(): boolean {
    return this.currentUser !== null;
  }

  public getFullName(): string {
    if (!this.currentUser) return '';
    return `${this.currentUser.firstName} ${this.currentUser.lastName}`;
  }
}
