export interface User {
  firstName: string;
  lastName: string;
}

export interface WordData {
  audioExample: string;
  textExample: string;
  textExampleTranslate: string;
  id: number;
  word: string;
  wordTranslate: string;
}

export interface LevelData {
  id: string;
  name: string;
  imageSrc: string;
  cutSrc: string;
  author: string;
  year: string;
}

export interface Round {
  levelData: LevelData;
  words: WordData[];
}

export interface WordCollection {
  rounds: Round[];
}

export interface HintsState {
  showTranslation: boolean;
  showAudio: boolean;
  showBackground: boolean;
}

export type VoidCallback = () => void;

export type UserCallback = (firstName: string, lastName: string) => void;
