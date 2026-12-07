import { ANIMALS, ANIMALS_BY_ID } from './animals';
import { COLORS, COLORS_BY_ID } from './colors';
import { NUMBERS } from './numbers';
import type {
  AnimalId,
  ColorId,
  LevelConfig,
  RoundOption,
  RoundQuestion,
  WorldId,
} from '../types/game';

export interface WorldMeta {
  id: WorldId;
  titleVi: string;
  titleEn: string;
  shortTitleVi: string;
  subtitleVi: string;
  badgeEmoji: string;
  bgGradient: string;
  cardGradient: string;
  headerBg: string;
  nodeBg: string;
  nodeBorder: string;
  previewIcons: string[];
}

export const WORLDS: WorldMeta[] = [
  {
    id: 'animals',
    titleVi: 'Thế Giới Động Vật',
    titleEn: 'Animal World',
    shortTitleVi: 'Động Vật',
    subtitleVi: '36 loài: Nông trại, Rừng xanh, Biển cả & Côn trùng',
    badgeEmoji: '🐾',
    bgGradient: 'from-emerald-300 via-green-200 to-lime-200',
    cardGradient: 'from-emerald-400 via-green-500 to-teal-600',
    headerBg: 'bg-emerald-600',
    nodeBg: 'from-emerald-400 to-green-600',
    nodeBorder: 'border-emerald-800',
    previewIcons: [
      '/assets/animals/cartoon/lion.svg',
      '/assets/animals/cartoon/dolphin.svg',
      '/assets/animals/cartoon/butterfly.svg',
      '/assets/animals/cartoon/dog.svg',
    ],
  },
  {
    id: 'colors',
    titleVi: 'Thung Lũng Màu Sắc',
    titleEn: 'Color Valley',
    shortTitleVi: 'Màu Sắc',
    subtitleVi: '8 sắc màu cầu vồng, đồ vật & bong bóng vui nhộn',
    badgeEmoji: '🎨',
    bgGradient: 'from-pink-200 via-amber-100 to-yellow-200',
    cardGradient: 'from-pink-400 via-rose-500 to-amber-500',
    headerBg: 'bg-pink-500',
    nodeBg: 'from-pink-400 to-rose-500',
    nodeBorder: 'border-rose-700',
    previewIcons: [
      '/assets/objects/apple.svg',
      '/assets/objects/banana.svg',
      '/assets/objects/flower.svg',
      '/assets/objects/grape.svg',
    ],
  },
  {
    id: 'numbers',
    titleVi: 'Đảo Chữ Số 1–10',
    titleEn: 'Number Island 1–10',
    shortTitleVi: 'Chữ Số',
    subtitleVi: 'Làm quen & nhận diện mặt chữ số từ 1 đến 10',
    badgeEmoji: '🔢',
    bgGradient: 'from-sky-300 via-cyan-200 to-indigo-200',
    cardGradient: 'from-sky-400 via-blue-500 to-indigo-600',
    headerBg: 'bg-sky-600',
    nodeBg: 'from-sky-400 to-blue-600',
    nodeBorder: 'border-blue-800',
    previewIcons: [
      '/assets/objects/star.svg',
      '/assets/objects/train.svg',
      '/assets/objects/orange.svg',
      '/assets/objects/blueberry.svg',
    ],
  },
];

export const LEVELS: LevelConfig[] = [
  // ========= WORLD 1: ANIMALS (10 levels covering 36 species) =========
  {
    id: 1,
    world: 'animals',
    orderInWorld: 1,
    titleVi: 'Nông Trại Vui Vẻ',
    titleEn: 'Happy Farm',
    subtitleVi: 'Chó, Mèo, Gà, Vịt, Bò, Heo',
    miniGame: 'find-animal',
    roundsCount: 5,
    iconSrc: '/assets/animals/cartoon/dog.svg',
    iconEmoji: '🐶',
    mapX: 30,
    poolIds: ['dog', 'cat', 'chicken', 'duck', 'cow', 'pig'],
  },
  {
    id: 2,
    world: 'animals',
    orderInWorld: 2,
    titleVi: 'Đồng Cỏ & Thú Cưng',
    titleEn: 'Meadow Friends',
    subtitleVi: 'Ngựa, Cừu, Thỏ cùng bạn nông trại',
    miniGame: 'find-animal',
    roundsCount: 5,
    iconSrc: '/assets/animals/cartoon/horse.svg',
    iconEmoji: '🐴',
    mapX: 70,
    poolIds: ['horse', 'sheep', 'rabbit', 'dog', 'cat', 'duck'],
    targetIds: ['horse', 'sheep', 'rabbit', 'cat', 'dog'],
  },
  {
    id: 3,
    world: 'animals',
    orderInWorld: 3,
    titleVi: 'Ai Kêu Ngoài Sân?',
    titleEn: 'Who Makes That Sound?',
    subtitleVi: 'Lắng nghe tiếng kêu đoán bạn thú',
    miniGame: 'animal-sound-quiz',
    roundsCount: 5,
    iconSrc: '/assets/animals/cartoon/cat.svg',
    iconEmoji: '🐱',
    mapX: 32,
    poolIds: ['dog', 'cat', 'chicken', 'duck', 'cow', 'pig', 'horse', 'sheep'],
  },
  {
    id: 4,
    world: 'animals',
    orderInWorld: 4,
    titleVi: 'Thảo Nguyên Hoang Dã',
    titleEn: 'Wild Savanna',
    subtitleVi: 'Sư tử, Hổ, Voi, Hươu cao cổ, Ngựa vằn',
    miniGame: 'find-animal',
    roundsCount: 5,
    iconSrc: '/assets/animals/cartoon/lion.svg',
    iconEmoji: '🦁',
    mapX: 68,
    poolIds: ['lion', 'tiger', 'elephant', 'giraffe', 'zebra'],
  },
  {
    id: 5,
    world: 'animals',
    orderInWorld: 5,
    titleVi: 'Khu Rừng Bí Ẩn',
    titleEn: 'Forest Friends',
    subtitleVi: 'Khỉ, Gấu trúc, Gấu nâu, Cáo',
    miniGame: 'find-animal',
    roundsCount: 5,
    iconSrc: '/assets/animals/cartoon/panda.svg',
    iconEmoji: '🐼',
    mapX: 30,
    poolIds: ['monkey', 'panda', 'bear', 'fox', 'tiger', 'elephant'],
    targetIds: ['monkey', 'panda', 'bear', 'fox', 'elephant'],
  },
  {
    id: 6,
    world: 'animals',
    orderInWorld: 6,
    titleVi: 'Đôi Cánh Bầu Trời',
    titleEn: 'Birds of the Sky',
    subtitleVi: 'Chim sẻ, Cú mèo, Vẹt, Chim cánh cụt',
    miniGame: 'find-animal',
    roundsCount: 5,
    iconSrc: '/assets/animals/cartoon/owl.svg',
    iconEmoji: '🦉',
    mapX: 70,
    poolIds: ['bird', 'owl', 'parrot', 'penguin', 'duck'],
    targetIds: ['bird', 'owl', 'parrot', 'penguin', 'owl'],
  },
  {
    id: 7,
    world: 'animals',
    orderInWorld: 7,
    titleVi: 'Khám Phá Đại Dương',
    titleEn: 'Deep Ocean',
    subtitleVi: 'Con Cá, Cá heo, Cá voi, Cá mập',
    miniGame: 'find-animal',
    roundsCount: 5,
    iconSrc: '/assets/animals/cartoon/dolphin.svg',
    iconEmoji: '🐬',
    mapX: 32,
    poolIds: ['fish', 'dolphin', 'whale', 'shark', 'turtle'],
    targetIds: ['fish', 'dolphin', 'whale', 'shark', 'dolphin'],
  },
  {
    id: 8,
    world: 'animals',
    orderInWorld: 8,
    titleVi: 'Bạn Nhỏ Dưới Nước',
    titleEn: 'Sea & Pond Critters',
    subtitleVi: 'Bạch tuộc, Con Cua, Con Rùa, Con Ếch',
    miniGame: 'find-animal',
    roundsCount: 5,
    iconSrc: '/assets/animals/cartoon/octopus.svg',
    iconEmoji: '🐙',
    mapX: 68,
    poolIds: ['octopus', 'crab', 'turtle', 'frog', 'fish', 'whale'],
    targetIds: ['octopus', 'crab', 'turtle', 'frog', 'crab'],
  },
  {
    id: 9,
    world: 'animals',
    orderInWorld: 9,
    titleVi: 'Khu Vườn Côn Trùng',
    titleEn: 'Insect Garden',
    subtitleVi: 'Ong, Bướm, Bọ rùa, Kiến, Ốc sên, Sâu bướm',
    miniGame: 'find-animal',
    roundsCount: 5,
    iconSrc: '/assets/animals/cartoon/butterfly.svg',
    iconEmoji: '🦋',
    mapX: 34,
    poolIds: ['bee', 'butterfly', 'ladybug', 'ant', 'snail', 'caterpillar'],
  },
  {
    id: 10,
    world: 'animals',
    orderInWorld: 10,
    titleVi: 'Tìm Bóng Muôn Loài',
    titleEn: 'Animal Shadow Safari',
    subtitleVi: 'Nhìn chiếc bóng đoán thú trên cạn, biển & côn trùng',
    miniGame: 'animal-shadow',
    roundsCount: 5,
    iconSrc: '/assets/animals/cartoon/elephant.svg',
    iconEmoji: '🐘',
    mapX: 52,
    poolIds: [
      'dog',
      'cat',
      'horse',
      'rabbit',
      'lion',
      'elephant',
      'giraffe',
      'panda',
      'owl',
      'penguin',
      'dolphin',
      'whale',
      'octopus',
      'crab',
      'turtle',
      'bee',
      'butterfly',
      'snail',
    ],
  },

  // ========= WORLD 2: COLORS (5 levels) =========
  {
    id: 101,
    world: 'colors',
    orderInWorld: 1,
    titleVi: 'Ba Màu Cơ Bản',
    titleEn: 'Primary Colors',
    subtitleVi: 'Đỏ, Vàng, Xanh dương, Xanh lá',
    miniGame: 'find-color',
    roundsCount: 5,
    iconSrc: '/assets/objects/apple.svg',
    iconEmoji: '🍎',
    mapX: 32,
    poolIds: ['red', 'yellow', 'blue', 'green'],
  },
  {
    id: 102,
    world: 'colors',
    orderInWorld: 2,
    titleVi: 'Vườn Màu Rực Rỡ',
    titleEn: 'Rainbow Garden',
    subtitleVi: 'Xanh lá, Cam, Tím, Hồng, Nâu',
    miniGame: 'find-color',
    roundsCount: 5,
    iconSrc: '/assets/objects/flower.svg',
    iconEmoji: '🌸',
    mapX: 68,
    poolIds: ['green', 'orange', 'purple', 'pink', 'brown', 'red'],
  },
  {
    id: 103,
    world: 'colors',
    orderInWorld: 3,
    titleVi: 'Bong Bóng Sắc Màu',
    titleEn: 'Color Balloons',
    subtitleVi: 'Chạm nổ quả bóng đúng màu được gọi',
    miniGame: 'color-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/grape.svg',
    iconEmoji: '🎈',
    mapX: 30,
    poolIds: ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'pink'],
  },
  {
    id: 104,
    world: 'colors',
    orderInWorld: 4,
    titleVi: 'Đồ Vật Cùng Màu',
    titleEn: 'Colors Around Me',
    subtitleVi: 'Chọn quả & đồ vật đúng màu sắc',
    miniGame: 'color-object-match',
    roundsCount: 5,
    iconSrc: '/assets/objects/orange.svg',
    iconEmoji: '🍊',
    mapX: 70,
    poolIds: ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'pink', 'brown'],
  },
  {
    id: 105,
    world: 'colors',
    orderInWorld: 5,
    titleVi: 'Đại Tiệc Cầu Vồng',
    titleEn: 'Rainbow Fiesta',
    subtitleVi: 'Ôn tập trọn bộ 8 sắc màu lung linh',
    miniGame: 'color-party',
    roundsCount: 5,
    iconSrc: '/assets/objects/star.svg',
    iconEmoji: '🌈',
    mapX: 50,
    poolIds: ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'pink', 'brown'],
  },

  // ========= WORLD 3: NUMBERS 1-10 (5 pure numeral-face levels) =========
  {
    id: 201,
    world: 'numbers',
    orderInWorld: 1,
    titleVi: 'Mặt Số 1 – 3',
    titleEn: 'Numbers 1 to 3',
    subtitleVi: 'Nghe & nhận diện mặt chữ số 1, 2, 3',
    miniGame: 'find-number',
    roundsCount: 5,
    iconSrc: '/assets/objects/star.svg',
    iconEmoji: '1️⃣',
    mapX: 34,
    poolIds: ['1', '2', '3'],
    targetIds: ['1', '2', '3', '1', '2'],
  },
  {
    id: 202,
    world: 'numbers',
    orderInWorld: 2,
    titleVi: 'Mặt Số 4 – 6',
    titleEn: 'Numbers 4 to 6',
    subtitleVi: 'Nhận diện mặt chữ số 4, 5, 6',
    miniGame: 'find-number',
    roundsCount: 5,
    iconSrc: '/assets/objects/orange.svg',
    iconEmoji: '4️⃣',
    mapX: 68,
    poolIds: ['3', '4', '5', '6'],
    targetIds: ['4', '5', '6', '4', '5'],
  },
  {
    id: 203,
    world: 'numbers',
    orderInWorld: 3,
    titleVi: 'Bong Bóng Số 1 – 6',
    titleEn: 'Number Balloons 1–6',
    subtitleVi: 'Chạm nổ bóng mang đúng mặt chữ số',
    miniGame: 'number-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/banana.svg',
    iconEmoji: '🎈',
    mapX: 32,
    poolIds: ['1', '2', '3', '4', '5', '6'],
    targetIds: ['2', '4', '5', '6', '3'],
  },
  {
    id: 204,
    world: 'numbers',
    orderInWorld: 4,
    titleVi: 'Mặt Số 7 – 10',
    titleEn: 'Numbers 7 to 10',
    subtitleVi: 'Nhận diện mặt chữ số 7, 8, 9, 10',
    miniGame: 'find-number',
    roundsCount: 5,
    iconSrc: '/assets/objects/blueberry.svg',
    iconEmoji: '7️⃣',
    mapX: 68,
    poolIds: ['6', '7', '8', '9', '10'],
    targetIds: ['7', '8', '9', '10', '8'],
  },
  {
    id: 205,
    world: 'numbers',
    orderInWorld: 5,
    titleVi: 'Ghép Đôi Mặt Số 1 – 10',
    titleEn: 'Match Numbers 1–10',
    subtitleVi: 'Nhìn bảng mẫu nhận diện nhanh mặt số 1–10',
    miniGame: 'match-number-face',
    roundsCount: 5,
    iconSrc: '/assets/objects/train.svg',
    iconEmoji: '🔟',
    mapX: 50,
    poolIds: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    targetIds: ['3', '6', '8', '9', '10'],
  },
];

export function getLevelsForWorld(worldId: WorldId): LevelConfig[] {
  return LEVELS.filter((l) => l.world === worldId).sort((a, b) => a.orderInWorld - b.orderInWorld);
}

function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistinct<T>(pool: readonly T[], count: number, mustInclude: T): T[] {
  const others = shuffle(pool.filter((x) => x !== mustInclude)).slice(0, count - 1);
  return shuffle([mustInclude, ...others]);
}

function buildAnimalQuestion(
  kind: 'find-animal' | 'animal-sound-quiz' | 'animal-shadow',
  targetId: AnimalId,
  pool: AnimalId[],
): RoundQuestion {
  const target = ANIMALS_BY_ID[targetId];
  const choices = pickDistinct(pool, Math.min(4, pool.length), targetId);
  const options: RoundOption[] = choices.map((id) => {
    const a = ANIMALS_BY_ID[id];
    return {
      id: a.id,
      animalId: a.id,
      labelVi: a.nameVi,
      labelEn: a.nameEn,
      cartoonSrc: a.cartoonSrc,
      realSrc: a.realSrc,
      emoji: a.emoji,
    };
  });

  if (kind === 'animal-sound-quiz') {
    return {
      kind,
      promptVi: `Ai kêu "${target.cryVi}" thế nhỉ?`,
      promptEn: `Who says "${target.cryEn}"?`,
      promptVoiceKey: 'prompt_sound_quiz',
      targetId: target.id,
      targetAnimalId: target.id,
      options,
      successVi: `Đúng rồi! Đây là ${target.nameVi}!`,
      successEn: `That is right! It is a ${target.nameEn}!`,
      successVoiceKey: `win_animal_${target.id}`,
    };
  }

  if (kind === 'animal-shadow') {
    return {
      kind,
      promptVi: `Chiếc bóng này là con vật nào nhỉ?`,
      promptEn: `Whose shadow is this?`,
      promptVoiceKey: 'prompt_shadow',
      targetId: target.id,
      targetAnimalId: target.id,
      options,
      successVi: `Đúng rồi! Đây là ${target.nameVi}!`,
      successEn: `That is right! It is a ${target.nameEn}!`,
      successVoiceKey: `win_animal_${target.id}`,
    };
  }

  return {
    kind,
    promptVi: `Bé ơi, ${target.nameVi} ở đâu nhỉ?`,
    promptEn: `Where is the ${target.nameEn}?`,
    promptVoiceKey: `find_animal_${target.id}`,
    targetId: target.id,
    targetAnimalId: target.id,
    options,
    successVi: `Đúng rồi! Đây là ${target.nameVi}!`,
    successEn: `That is right! It is a ${target.nameEn}!`,
    successVoiceKey: `win_animal_${target.id}`,
  };
}

function buildColorQuestion(
  kind: 'find-color' | 'color-balloons' | 'color-object-match',
  targetId: ColorId,
  pool: ColorId[],
): RoundQuestion {
  const target = COLORS_BY_ID[targetId];
  const choices = pickDistinct(pool, Math.min(4, pool.length), targetId);
  const options: RoundOption[] = choices.map((id) => {
    const c = COLORS_BY_ID[id];
    return {
      id: c.id,
      colorId: c.id,
      labelVi: kind === 'color-object-match' ? c.objectVi : c.nameVi,
      labelEn: kind === 'color-object-match' ? c.objectEn : c.nameEn,
      cartoonSrc: c.objectIconSrc,
      emoji: c.objectEmoji,
      colorHex: c.hex,
      darkHex: c.darkHex,
    };
  });

  if (kind === 'color-balloons') {
    return {
      kind,
      promptVi: `Bé chạm nổ quả bóng ${target.nameVi} nào!`,
      promptEn: `Pop the ${target.nameEn} balloon!`,
      promptVoiceKey: `balloon_color_${target.id}`,
      targetId: target.id,
      targetColorId: target.id,
      options,
      successVi: `Tuyệt vời! ${target.nameVi}!`,
      successEn: `Wonderful! ${target.nameEn}!`,
      successVoiceKey: `win_color_${target.id}`,
    };
  }

  if (kind === 'color-object-match') {
    return {
      kind,
      promptVi: `Đố bé, hình nào có ${target.nameVi} nhỉ?`,
      promptEn: `Which one is ${target.nameEn}?`,
      promptVoiceKey: `object_color_${target.id}`,
      targetId: target.id,
      targetColorId: target.id,
      options,
      successVi: `Tuyệt vời! ${target.nameVi}!`,
      successEn: `Wonderful! ${target.nameEn}!`,
      successVoiceKey: `win_color_${target.id}`,
    };
  }

  return {
    kind,
    promptVi: `Bé hãy chạm vào ${target.nameVi} nhé!`,
    promptEn: `Tap the color ${target.nameEn}!`,
    promptVoiceKey: `find_color_${target.id}`,
    targetId: target.id,
    targetColorId: target.id,
    options,
    successVi: `Tuyệt vời! ${target.nameVi}!`,
    successEn: `Wonderful! ${target.nameEn}!`,
    successVoiceKey: `win_color_${target.id}`,
  };
}

function buildNumberFaceQuestion(
  kind: 'find-number' | 'number-balloons' | 'match-number-face',
  targetNum: number,
  poolNums: number[],
): RoundQuestion {
  const target = NUMBERS[targetNum - 1];
  const optionCount = poolNums.length <= 3 ? poolNums.length : 4;
  const choices = pickDistinct(poolNums, optionCount, targetNum);

  const options: RoundOption[] = choices.map((n) => {
    const info = NUMBERS[n - 1];
    return {
      id: String(n),
      numberValue: n,
      labelVi: info.wordVi,
      labelEn: info.wordEn,
      colorHex: info.colorHex,
      darkHex: info.darkHex,
    };
  });

  if (kind === 'number-balloons') {
    return {
      kind,
      promptVi: `Bé chạm vào quả bóng ${target.wordVi} nào!`,
      promptEn: `Pop the balloon with Number ${target.wordEn}!`,
      promptVoiceKey: `balloon_num_${targetNum}`,
      targetId: String(targetNum),
      targetNumber: targetNum,
      options,
      successVi: `Giỏi quá! Đây là ${target.wordVi}!`,
      successEn: `Great job! Number ${target.wordEn}!`,
      successVoiceKey: `win_num_${targetNum}`,
    };
  }

  if (kind === 'match-number-face') {
    return {
      kind,
      promptVi: `Bé tìm chữ số giống với ${target.wordVi} ở trên nhé!`,
      promptEn: `Find the card that matches Number ${target.wordEn}!`,
      promptVoiceKey: `match_num_${targetNum}`,
      targetId: String(targetNum),
      targetNumber: targetNum,
      options,
      successVi: `Giỏi quá! Đây là ${target.wordVi}!`,
      successEn: `Great job! Number ${target.wordEn}!`,
      successVoiceKey: `win_num_${targetNum}`,
    };
  }

  return {
    kind,
    promptVi: `Bé ơi, đâu là ${target.wordVi} nhỉ?`,
    promptEn: `Can you find Number ${target.wordEn}?`,
    promptVoiceKey: `find_num_${targetNum}`,
    targetId: String(targetNum),
    targetNumber: targetNum,
    options,
    successVi: `Giỏi quá! Đây là ${target.wordVi}!`,
    successEn: `Great job! Number ${target.wordEn}!`,
    successVoiceKey: `win_num_${targetNum}`,
  };
}

export function generateRoundsForLevel(levelId: number): RoundQuestion[] {
  const level = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
  const rounds: RoundQuestion[] = [];

  if (
    level.miniGame === 'find-animal' ||
    level.miniGame === 'animal-sound-quiz' ||
    level.miniGame === 'animal-shadow'
  ) {
    const pool = (level.poolIds as AnimalId[]) ?? ANIMALS.map((a) => a.id);
    const targetPool = (level.targetIds as AnimalId[]) ?? pool;
    const targets = shuffle(targetPool).slice(0, level.roundsCount);
    for (const target of targets) {
      rounds.push(buildAnimalQuestion(level.miniGame, target, pool));
    }
    return rounds;
  }

  if (
    level.miniGame === 'find-color' ||
    level.miniGame === 'color-balloons' ||
    level.miniGame === 'color-object-match'
  ) {
    const pool = (level.poolIds as ColorId[]) ?? COLORS.map((c) => c.id);
    const expanded = [...shuffle(pool), ...shuffle(pool)].slice(0, level.roundsCount);
    for (const target of expanded) {
      rounds.push(buildColorQuestion(level.miniGame, target, pool));
    }
    return rounds;
  }

  if (level.miniGame === 'color-party') {
    const pool = (level.poolIds as ColorId[]) ?? COLORS.map((c) => c.id);
    const picked = shuffle(pool).slice(0, level.roundsCount);
    const kinds: ('find-color' | 'color-balloons' | 'color-object-match')[] = [
      'color-balloons',
      'color-object-match',
      'find-color',
      'color-balloons',
      'color-object-match',
    ];
    picked.forEach((c, idx) => {
      rounds.push(buildColorQuestion(kinds[idx % kinds.length], c, pool));
    });
    return rounds;
  }

  // Pure Numeral Face Recognition levels
  const poolNums = (level.poolIds ?? ['1', '2', '3']).map(Number);
  const targetNums = shuffle((level.targetIds ?? level.poolIds ?? ['1', '2', '3']).map(Number)).slice(
    0,
    level.roundsCount,
  );
  for (const target of targetNums) {
    rounds.push(buildNumberFaceQuestion(level.miniGame, target, poolNums));
  }
  return rounds;
}
