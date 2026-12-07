export type LanguageMode = 'vi' | 'en' | 'bilingual';
export type VisualStyle = 'cartoon' | 'real';
export type WorldId = 'animals' | 'colors' | 'numbers';
export type AnimalHabitat = 'farm' | 'wild' | 'sky' | 'water' | 'insect';

export type AnimalId =
  | 'dog'
  | 'cat'
  | 'chicken'
  | 'duck'
  | 'cow'
  | 'pig'
  | 'horse'
  | 'sheep'
  | 'rabbit'
  | 'lion'
  | 'tiger'
  | 'elephant'
  | 'monkey'
  | 'panda'
  | 'bear'
  | 'giraffe'
  | 'zebra'
  | 'fox'
  | 'bird'
  | 'owl'
  | 'parrot'
  | 'penguin'
  | 'fish'
  | 'dolphin'
  | 'whale'
  | 'shark'
  | 'octopus'
  | 'crab'
  | 'turtle'
  | 'frog'
  | 'bee'
  | 'butterfly'
  | 'ladybug'
  | 'ant'
  | 'snail'
  | 'caterpillar';

export type ColorId =
  | 'red'
  | 'yellow'
  | 'blue'
  | 'green'
  | 'orange'
  | 'purple'
  | 'pink'
  | 'brown';

export type MiniGameType =
  | 'find-animal'
  | 'animal-sound-quiz'
  | 'animal-shadow'
  | 'find-color'
  | 'color-balloons'
  | 'color-object-match'
  | 'color-party'
  | 'find-number'
  | 'number-balloons'
  | 'match-number-face';

export interface AnimalItem {
  id: AnimalId;
  nameVi: string;
  nameEn: string;
  cryVi: string;
  cryEn: string;
  emoji: string;
  cartoonSrc: string;
  realSrc: string;
  soundSrc: string;
  habitat: AnimalHabitat;
  bgClass: string;
  borderClass: string;
  accentHex: string;
}

export interface ColorItem {
  id: ColorId;
  nameVi: string;
  nameEn: string;
  objectVi: string;
  objectEn: string;
  objectIconSrc: string;
  objectEmoji: string;
  hex: string;
  darkHex: string;
  lightBg: string;
}

export interface NumberItem {
  value: number;
  wordVi: string;
  wordEn: string;
  noteFreq: number;
  colorHex: string;
  darkHex: string;
  bgClass: string;
  iconSrc: string;
  iconEmoji: string;
}

export interface LevelConfig {
  id: number;
  world: WorldId;
  orderInWorld: number;
  titleVi: string;
  titleEn: string;
  subtitleVi: string;
  miniGame: MiniGameType;
  roundsCount: number;
  iconSrc: string;
  iconEmoji: string;
  /** Horizontal percent position (28..72) for winding vertical SVG path */
  mapX: number;
  poolIds?: string[];
  targetIds?: string[];
}

export interface RoundOption {
  id: string;
  labelVi: string;
  labelEn: string;
  cartoonSrc?: string;
  realSrc?: string;
  emoji?: string;
  colorHex?: string;
  darkHex?: string;
  numberValue?: number;
  animalId?: AnimalId;
  colorId?: ColorId;
}

export interface RoundQuestion {
  kind:
    | 'find-animal'
    | 'animal-sound-quiz'
    | 'animal-shadow'
    | 'find-color'
    | 'color-balloons'
    | 'color-object-match'
    | 'find-number'
    | 'number-balloons'
    | 'match-number-face';
  promptVi: string;
  promptEn: string;
  promptVoiceKey: string;
  targetId: string;
  targetAnimalId?: AnimalId;
  targetColorId?: ColorId;
  targetNumber?: number;
  options: RoundOption[];
  successVi: string;
  successEn: string;
  successVoiceKey: string;
}

export interface GameSettings {
  language: LanguageMode;
  visualStyle: VisualStyle;
  soundEnabled: boolean;
  bgmEnabled: boolean;
}

export interface PersistedGameData {
  version: 1;
  unlockedLevel: number;
  unlockedByWorld: Record<WorldId, number>;
  starsByLevel: Record<number, 1 | 2 | 3>;
  settings: GameSettings;
}
