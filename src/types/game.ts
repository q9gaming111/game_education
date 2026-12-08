export type LanguageMode = 'vi' | 'en' | 'bilingual';
export type VisualStyle = 'cartoon' | 'real';
export type WorldId = 'animals' | 'colors' | 'numbers' | 'shapes';
export type AnimalHabitat = 'farm' | 'wild' | 'sky' | 'water' | 'insect';
export type FoodGroupId =
  | 'bone'
  | 'carrot'
  | 'banana'
  | 'bamboo'
  | 'honey'
  | 'grass'
  | 'fish'
  | 'seed';

export type AnimalId =
  // Farm (20)
  | 'dog'
  | 'cat'
  | 'chicken'
  | 'duck'
  | 'cow'
  | 'pig'
  | 'horse'
  | 'sheep'
  | 'rabbit'
  | 'goat'
  | 'rooster'
  | 'chick'
  | 'turkey'
  | 'goose'
  | 'donkey'
  | 'buffalo'
  | 'camel'
  | 'llama'
  | 'hamster'
  | 'mouse'
  // Wild (34)
  | 'lion'
  | 'tiger'
  | 'elephant'
  | 'monkey'
  | 'panda'
  | 'bear'
  | 'giraffe'
  | 'zebra'
  | 'fox'
  | 'wolf'
  | 'leopard'
  | 'cheetah'
  | 'gorilla'
  | 'orangutan'
  | 'koala'
  | 'polar_bear'
  | 'red_panda'
  | 'kangaroo'
  | 'sloth'
  | 'otter'
  | 'beaver'
  | 'raccoon'
  | 'skunk'
  | 'badger'
  | 'squirrel'
  | 'hedgehog'
  | 'deer'
  | 'moose'
  | 'rhino'
  | 'hippo'
  | 'boar'
  | 'crocodile'
  | 'snake'
  | 'chameleon'
  // Sky (14)
  | 'bird'
  | 'owl'
  | 'parrot'
  | 'penguin'
  | 'eagle'
  | 'swan'
  | 'flamingo'
  | 'peacock'
  | 'dove'
  | 'crow'
  | 'bat'
  | 'toucan'
  | 'ostrich'
  | 'woodpecker'
  // Water (19)
  | 'fish'
  | 'dolphin'
  | 'whale'
  | 'shark'
  | 'octopus'
  | 'crab'
  | 'turtle'
  | 'frog'
  | 'blowfish'
  | 'squid'
  | 'shrimp'
  | 'lobster'
  | 'seal'
  | 'jellyfish'
  | 'oyster'
  | 'seahorse'
  | 'starfish'
  | 'stingray'
  | 'walrus'
  // Insect (13)
  | 'bee'
  | 'butterfly'
  | 'ladybug'
  | 'ant'
  | 'snail'
  | 'caterpillar'
  | 'cricket'
  | 'beetle'
  | 'spider'
  | 'scorpion'
  | 'worm'
  | 'dragonfly'
  | 'firefly';

export type ColorId =
  | 'red'
  | 'yellow'
  | 'blue'
  | 'green'
  | 'orange'
  | 'purple'
  | 'pink'
  | 'brown';

export type ShapeId =
  | 'circle'
  | 'square'
  | 'triangle'
  | 'rectangle'
  | 'star'
  | 'heart'
  | 'diamond'
  | 'oval';

export type MiniGameType =
  | 'find-animal'
  | 'animal-sound-quiz'
  | 'animal-shadow'
  | 'animal-habitat-quiz'
  | 'animal-food-quiz'
  | 'animal-trait-quiz'
  | 'animal-match-card'
  | 'find-color'
  | 'color-balloons'
  | 'color-object-match'
  | 'color-party'
  | 'find-number'
  | 'number-balloons'
  | 'match-number-face'
  | 'number-party'
  | 'shape-sorter'
  | 'shape-classify'
  | 'shape-builder';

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
  foodGroup?: FoodGroupId;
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

export interface ShapeItem {
  id: ShapeId;
  nameVi: string;
  nameEn: string;
  exampleVi: string;
  exampleEn: string;
  colorHex: string;
  darkHex: string;
  lightBg: string;
  iconSrc: string;
  emoji: string;
}

export interface ShapeSlotSpec {
  slotId: string;
  acceptShape: ShapeId;
  acceptColorHex?: string;
  acceptSize?: 'sm' | 'lg';
  /** Display color hint for cutout outline; undefined uses neutral wood/slate outline */
  hintColorHex?: string;
  sizeScale?: number;
  /** Percentage coordinates (0..100) when boardLayout === 'blueprint' */
  xPct?: number;
  yPct?: number;
  widthPx?: number;
  heightPx?: number;
  labelVi?: string;
}

export interface ShapePieceSpec {
  pieceId: string;
  shape: ShapeId;
  colorHex: string;
  darkHex: string;
  sizeTag?: 'sm' | 'lg';
  sizeScale?: number;
  labelVi: string;
  labelEn: string;
}

export interface ShapePuzzleSpec {
  boardLayout: 'row' | 'blueprint';
  blueprintId?: string;
  blueprintTitleVi?: string;
  blueprintEmoji?: string;
  slots: ShapeSlotSpec[];
  pieces: ShapePieceSpec[];
}

export interface LevelConfig {
  id: number;
  world: WorldId;
  orderInWorld: number;
  chapter?: number;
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
    | 'animal-habitat-quiz'
    | 'animal-food-quiz'
    | 'animal-trait-quiz'
    | 'animal-match-card'
    | 'find-color'
    | 'color-balloons'
    | 'color-object-match'
    | 'find-number'
    | 'number-balloons'
    | 'match-number-face'
    | 'shape-sorter'
    | 'shape-classify'
    | 'shape-builder';
  promptVi: string;
  promptEn: string;
  promptVoiceKey: string;
  targetId: string;
  targetAnimalId?: AnimalId;
  targetColorId?: ColorId;
  targetNumber?: number;
  targetShapeId?: ShapeId;
  habitatClue?: {
    id: AnimalHabitat;
    titleVi: string;
    titleEn: string;
    emoji: string;
    bgClass: string;
  };
  foodClue?: {
    id: FoodGroupId;
    titleVi: string;
    titleEn: string;
    emoji: string;
  };
  traitClue?: {
    key: string;
    titleVi: string;
    titleEn: string;
    emoji: string;
  };
  shapePuzzle?: ShapePuzzleSpec;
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
