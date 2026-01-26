export type Car = {
  id: number;
  name: string;
  color: string;
};

export type Engine = {
  velocity: number;
  distance: number;
};

export type Winner = {
  id: number;
  wins: number;
  time: number;
};

export type CarWithWinner = Car & {
  wins?: number;
  time?: number;
};

export type DriveStatus = {
  success: boolean;
};

export type SortOrder = 'ASC' | 'DESC';
export type SortField = 'id' | 'wins' | 'time';

export type PaginatedResponse<T> = {
  items: T[];
  total: number;
};
