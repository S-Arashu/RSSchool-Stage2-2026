export interface User {
  firstName: string;
  lastName: string;
}

export type VoidCallback = () => void;

export type UserCallback = (firstName: string, lastName: string) => void;
