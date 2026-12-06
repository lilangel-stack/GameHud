export type GamePlayStatus = 'backlog' | 'playing' | 'completed' | 'abandoned';

export interface LibraryEntry {
  readonly gameId: string;
  status: GamePlayStatus;
  hoursPlayed: number;
  dateAdded: string; // ISO Date
  lastPlayed?: string; // ISO Date
}

export interface CustomList {
  readonly id: string;
  name: string;
  description: string;
  gameIds: string[];
}
