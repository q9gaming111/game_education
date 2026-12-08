import { ANIMALS, ANIMALS_BY_ID } from './animals';
import {
  ANIMAL_LEVELS,
  buildAnimalMatchQuestion,
  buildFoodQuestion,
  buildHabitatQuestion,
  buildTraitQuestion,
  TRAIT_RIDDLES,
} from './animalLevels';
import { COLORS, COLORS_BY_ID } from './colors';
import { NUMBERS } from './numbers';
import { SHAPE_BLUEPRINTS, SHAPES, SHAPES_BY_ID, type ShapeBlueprintDef } from './shapes';
import type {
  AnimalId,
  ColorId,
  LevelConfig,
  RoundOption,
  RoundQuestion,
  ShapeId,
  ShapePieceSpec,
  ShapeSlotSpec,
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
    subtitleVi: '100 loài & 100 bài tập: Nông trại, Rừng xanh, Biển cả & Côn trùng',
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
  {
    id: 'shapes',
    titleVi: 'Đảo Hình Khối',
    titleEn: 'Shape Block Island',
    shortTitleVi: 'Hình Khối',
    subtitleVi: 'Kéo thả khối hình, phân loại to nhỏ & lắp ghép đồ vật',
    badgeEmoji: '🔷',
    bgGradient: 'from-violet-300 via-fuchsia-200 to-amber-100',
    cardGradient: 'from-violet-500 via-purple-500 to-indigo-600',
    headerBg: 'bg-violet-600',
    nodeBg: 'from-violet-400 to-purple-600',
    nodeBorder: 'border-purple-900',
    previewIcons: [
      '/assets/shapes/triangle.svg',
      '/assets/shapes/square.svg',
      '/assets/shapes/circle.svg',
      '/assets/shapes/star.svg',
    ],
  },
];

const COLOR_LEVELS: LevelConfig[] = [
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
];

const NUMBER_LEVELS: LevelConfig[] = [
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

const SHAPE_LEVELS: LevelConfig[] = [
  {
    id: 301,
    world: 'shapes',
    orderInWorld: 1,
    titleVi: 'Khuôn Hình Cơ Bản',
    titleEn: 'Basic Shape Sorter',
    subtitleVi: 'Kéo thả Hình Tròn, Vuông, Tam Giác vào khuôn',
    miniGame: 'shape-sorter',
    roundsCount: 4,
    iconSrc: '/assets/shapes/circle.svg',
    iconEmoji: '🔴',
    mapX: 32,
    poolIds: ['circle', 'square', 'triangle'],
    targetIds: ['circle', 'square', 'triangle', 'circle'],
  },
  {
    id: 302,
    world: 'shapes',
    orderInWorld: 2,
    titleVi: 'Ngôi Sao & Trái Tim',
    titleEn: 'Stars & Hearts',
    subtitleVi: 'Kéo thả Chữ Nhật, Ngôi Sao, Trái Tim',
    miniGame: 'shape-sorter',
    roundsCount: 4,
    iconSrc: '/assets/shapes/star.svg',
    iconEmoji: '⭐',
    mapX: 68,
    poolIds: ['rectangle', 'star', 'heart', 'circle'],
    targetIds: ['rectangle', 'star', 'heart', 'star'],
  },
  {
    id: 303,
    world: 'shapes',
    orderInWorld: 3,
    titleVi: 'Tám Hình Tinh Nghịch',
    titleEn: 'Eight Playful Shapes',
    subtitleVi: 'Làm quen Hình Thoi, Bầu Dục cùng 8 khối hình',
    miniGame: 'shape-sorter',
    roundsCount: 5,
    iconSrc: '/assets/shapes/diamond.svg',
    iconEmoji: '🔷',
    mapX: 30,
    poolIds: ['circle', 'square', 'triangle', 'rectangle', 'star', 'heart', 'diamond', 'oval'],
    targetIds: ['diamond', 'oval', 'heart', 'triangle', 'square'],
  },
  {
    id: 304,
    world: 'shapes',
    orderInWorld: 4,
    titleVi: 'Bảng Gỗ Hai Ngăn',
    titleEn: 'Double Slot Board',
    subtitleVi: 'Kéo lần lượt 2 khối hình lắp đầy bảng gỗ',
    miniGame: 'shape-sorter',
    roundsCount: 4,
    iconSrc: '/assets/shapes/square.svg',
    iconEmoji: '🟦',
    mapX: 70,
    poolIds: ['circle', 'square', 'triangle', 'rectangle', 'star', 'heart', 'diamond', 'oval'],
    targetIds: ['multi2'],
  },
  {
    id: 305,
    world: 'shapes',
    orderInWorld: 5,
    titleVi: 'Khối To & Khối Nhỏ',
    titleEn: 'Big & Small Shapes',
    subtitleVi: 'Phân loại kéo thả khối To và khối Nhỏ đúng khuôn',
    miniGame: 'shape-classify',
    roundsCount: 4,
    iconSrc: '/assets/shapes/oval.svg',
    iconEmoji: '🥚',
    mapX: 32,
    poolIds: ['circle', 'square', 'star', 'heart', 'triangle'],
    targetIds: ['size'],
  },
  {
    id: 306,
    world: 'shapes',
    orderInWorld: 6,
    titleVi: 'Đúng Hình Đúng Màu',
    titleEn: 'Shape & Color Match',
    subtitleVi: 'Kéo khối trùng cả hình dạng lẫn màu sắc',
    miniGame: 'shape-classify',
    roundsCount: 4,
    iconSrc: '/assets/shapes/heart.svg',
    iconEmoji: '💖',
    mapX: 68,
    poolIds: ['circle', 'square', 'triangle', 'star', 'heart', 'diamond'],
    targetIds: ['color'],
  },
  {
    id: 307,
    world: 'shapes',
    orderInWorld: 7,
    titleVi: 'Hộp Khối Ba Ngăn',
    titleEn: 'Triple Slot Sorter',
    subtitleVi: 'Xếp đầy 3 khối hình khác nhau vào chiếc hộp gỗ',
    miniGame: 'shape-sorter',
    roundsCount: 4,
    iconSrc: '/assets/shapes/rectangle.svg',
    iconEmoji: '🟩',
    mapX: 34,
    poolIds: ['circle', 'square', 'triangle', 'rectangle', 'star', 'heart', 'diamond', 'oval'],
    targetIds: ['multi3'],
  },
  {
    id: 308,
    world: 'shapes',
    orderInWorld: 8,
    titleVi: 'Thử Thách Phân Loại',
    titleEn: 'Classification Challenge',
    subtitleVi: 'Kết hợp phân loại To/Nhỏ và Màu Sắc siêu vui',
    miniGame: 'shape-classify',
    roundsCount: 4,
    iconSrc: '/assets/shapes/triangle.svg',
    iconEmoji: '🔺',
    mapX: 66,
    poolIds: ['circle', 'square', 'triangle', 'rectangle', 'star', 'heart', 'diamond', 'oval'],
    targetIds: ['mixed'],
  },
  {
    id: 309,
    world: 'shapes',
    orderInWorld: 9,
    titleVi: 'Xây Ngôi Nhà & Cây Thông',
    titleEn: 'Build House & Tree',
    subtitleVi: 'Lắp ghép Ngôi Nhà Nhỏ và Cây Thông từ khối hình',
    miniGame: 'shape-builder',
    roundsCount: 2,
    iconSrc: '/assets/shapes/triangle.svg',
    iconEmoji: '🏠',
    mapX: 32,
    targetIds: ['house', 'tree'],
  },
  {
    id: 310,
    world: 'shapes',
    orderInWorld: 10,
    titleVi: 'Đoàn Tàu & Thuyền Buồm',
    titleEn: 'Train & Sailboat',
    subtitleVi: 'Kéo khối lắp ghép Đoàn Tàu Hỏa và Thuyền Buồm',
    miniGame: 'shape-builder',
    roundsCount: 2,
    iconSrc: '/assets/shapes/rectangle.svg',
    iconEmoji: '🚂',
    mapX: 68,
    targetIds: ['train', 'sailboat'],
  },
  {
    id: 311,
    world: 'shapes',
    orderInWorld: 11,
    titleVi: 'Tên Lửa & Robot Vui Nhộn',
    titleEn: 'Rocket & Robot',
    subtitleVi: 'Chế tạo Tên Lửa Vũ Trụ và Bạn Robot từ khối hình',
    miniGame: 'shape-builder',
    roundsCount: 2,
    iconSrc: '/assets/shapes/diamond.svg',
    iconEmoji: '🚀',
    mapX: 34,
    targetIds: ['rocket', 'robot'],
  },
  {
    id: 312,
    world: 'shapes',
    orderInWorld: 12,
    titleVi: 'Kiến Trúc Sư Nhí Tài Ba',
    titleEn: 'Master Shape Architect',
    subtitleVi: 'Xây Lâu Đài Cổ Tích, Cây Kem & các mô hình tuyệt đẹp',
    miniGame: 'shape-builder',
    roundsCount: 4,
    iconSrc: '/assets/shapes/star.svg',
    iconEmoji: '🏰',
    mapX: 52,
    targetIds: ['castle', 'icecream', 'house', 'rocket'],
  },
];

export const LEVELS: LevelConfig[] = [
  ...ANIMAL_LEVELS,
  ...COLOR_LEVELS,
  ...NUMBER_LEVELS,
  ...SHAPE_LEVELS,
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

function buildShapeSorterSingle(targetId: ShapeId, pool: ShapeId[]): RoundQuestion {
  const target = SHAPES_BY_ID[targetId];
  const choices = pickDistinct(pool, Math.min(4, Math.max(3, pool.length)), targetId);
  const pieces: ShapePieceSpec[] = choices.map((sid, idx) => {
    const sh = SHAPES_BY_ID[sid];
    return {
      pieceId: `piece-${sid}-${idx}`,
      shape: sid,
      colorHex: sh.colorHex,
      darkHex: sh.darkHex,
      labelVi: sh.nameVi,
      labelEn: sh.nameEn,
    };
  });

  return {
    kind: 'shape-sorter',
    promptVi: `Bé hãy kéo ${target.nameVi} thả vào đúng khuôn nhé!`,
    promptEn: `Drag the ${target.nameEn} into its matching slot!`,
    promptVoiceKey: `drag_shape_${target.id}`,
    targetId: target.id,
    targetShapeId: target.id,
    shapePuzzle: {
      boardLayout: 'row',
      slots: [
        {
          slotId: `slot-${target.id}`,
          acceptShape: target.id,
          labelVi: target.nameVi,
        },
      ],
      pieces,
    },
    options: [],
    successVi: `Giỏi quá! Đúng là ${target.nameVi} rồi!`,
    successEn: `Awesome! That is a ${target.nameEn}!`,
    successVoiceKey: `win_shape_${target.id}`,
  };
}

function buildShapeSorterMulti(pool: ShapeId[], slotCount: 2 | 3): RoundQuestion {
  const picked = shuffle(pool).slice(0, slotCount);
  const distractor = shuffle(pool.filter((s) => !picked.includes(s)))[0];
  const pieceShapes = shuffle(distractor && slotCount === 2 ? [...picked, distractor] : [...picked]);

  const slots: ShapeSlotSpec[] = picked.map((sid, idx) => ({
    slotId: `slot-${sid}-${idx}`,
    acceptShape: sid,
    labelVi: SHAPES_BY_ID[sid].nameVi,
  }));

  const pieces: ShapePieceSpec[] = pieceShapes.map((sid, idx) => {
    const sh = SHAPES_BY_ID[sid];
    return {
      pieceId: `piece-${sid}-${idx}`,
      shape: sid,
      colorHex: sh.colorHex,
      darkHex: sh.darkHex,
      labelVi: sh.nameVi,
      labelEn: sh.nameEn,
    };
  });

  return {
    kind: 'shape-sorter',
    promptVi: 'Bé kéo các khối hình thả vào đúng khuôn trống nhé!',
    promptEn: 'Drag each shape block into its matching slot!',
    promptVoiceKey: 'prompt_shape_multi',
    targetId: picked[0],
    shapePuzzle: {
      boardLayout: 'row',
      slots,
      pieces,
    },
    options: [],
    successVi: 'Tuyệt vời! Bé xếp đúng hết các khối hình rồi!',
    successEn: 'Wonderful! You matched all the shapes!',
    successVoiceKey: 'win_shape_multi',
  };
}

function buildShapeSizeRound(shapeId: ShapeId): RoundQuestion {
  const sh = SHAPES_BY_ID[shapeId];
  const slots: ShapeSlotSpec[] = [
    {
      slotId: `slot-${shapeId}-lg`,
      acceptShape: shapeId,
      acceptSize: 'lg',
      sizeScale: 1.18,
      labelVi: 'Khối TO',
    },
    {
      slotId: `slot-${shapeId}-sm`,
      acceptShape: shapeId,
      acceptSize: 'sm',
      sizeScale: 0.72,
      labelVi: 'Khối NHỎ',
    },
  ];
  const pieces: ShapePieceSpec[] = shuffle([
    {
      pieceId: `p-${shapeId}-lg`,
      shape: shapeId,
      colorHex: sh.colorHex,
      darkHex: sh.darkHex,
      sizeTag: 'lg',
      sizeScale: 1.18,
      labelVi: `${sh.nameVi} To`,
      labelEn: `Big ${sh.nameEn}`,
    },
    {
      pieceId: `p-${shapeId}-sm`,
      shape: shapeId,
      colorHex: sh.colorHex,
      darkHex: sh.darkHex,
      sizeTag: 'sm',
      sizeScale: 0.72,
      labelVi: `${sh.nameVi} Nhỏ`,
      labelEn: `Small ${sh.nameEn}`,
    },
  ]);

  return {
    kind: 'shape-classify',
    promptVi: 'Bé kéo khối hình To và Nhỏ thả vào đúng khuôn nhé!',
    promptEn: 'Match the big and small shapes to their slots!',
    promptVoiceKey: 'prompt_shape_size',
    targetId: shapeId,
    shapePuzzle: {
      boardLayout: 'row',
      slots,
      pieces,
    },
    options: [],
    successVi: 'Tuyệt vời! Bé xếp đúng hết các khối hình rồi!',
    successEn: 'Wonderful! You matched all the shapes!',
    successVoiceKey: 'win_shape_multi',
  };
}

function buildShapeColorRound(shapeId: ShapeId): RoundQuestion {
  const sh = SHAPES_BY_ID[shapeId];
  const palette = shuffle([
    { hex: '#ef4444', dark: '#b91c1c', vi: 'Đỏ', en: 'Red' },
    { hex: '#3b82f6', dark: '#1d4ed8', vi: 'Xanh dương', en: 'Blue' },
    { hex: '#22c55e', dark: '#15803d', vi: 'Xanh lá', en: 'Green' },
    { hex: '#eab308', dark: '#a16207', vi: 'Vàng', en: 'Yellow' },
    { hex: '#a855f7', dark: '#7e22ce', vi: 'Tím', en: 'Purple' },
  ]).slice(0, 3);

  const pickedColors = palette.slice(0, 2);
  const slots: ShapeSlotSpec[] = pickedColors.map((c, i) => ({
    slotId: `slot-${shapeId}-c${i}`,
    acceptShape: shapeId,
    acceptColorHex: c.hex,
    hintColorHex: c.hex,
    labelVi: `${sh.nameVi} ${c.vi}`,
  }));

  const pieces: ShapePieceSpec[] = shuffle(
    palette.map((c, i) => ({
      pieceId: `p-${shapeId}-c${i}`,
      shape: shapeId,
      colorHex: c.hex,
      darkHex: c.dark,
      labelVi: `${sh.nameVi} ${c.vi}`,
      labelEn: `${c.en} ${sh.nameEn}`,
    })),
  );

  return {
    kind: 'shape-classify',
    promptVi: 'Bé kéo khối hình vào khuôn cùng hình và cùng màu nhé!',
    promptEn: 'Drag each shape to the matching shape and color!',
    promptVoiceKey: 'prompt_shape_color',
    targetId: shapeId,
    shapePuzzle: {
      boardLayout: 'row',
      slots,
      pieces,
    },
    options: [],
    successVi: 'Tuyệt vời! Bé xếp đúng hết các khối hình rồi!',
    successEn: 'Wonderful! You matched all the shapes!',
    successVoiceKey: 'win_shape_multi',
  };
}

function buildShapeBlueprintRound(blueprintId: ShapeBlueprintDef['id']): RoundQuestion {
  const bp = SHAPE_BLUEPRINTS[blueprintId];
  return {
    kind: 'shape-builder',
    promptVi: bp.promptVi,
    promptEn: bp.promptEn,
    promptVoiceKey: `prompt_build_${bp.id}`,
    targetId: bp.id,
    shapePuzzle: {
      boardLayout: 'blueprint',
      blueprintId: bp.id,
      blueprintTitleVi: bp.titleVi,
      blueprintEmoji: bp.emoji,
      slots: bp.slots,
      pieces: shuffle(bp.pieces),
    },
    options: [],
    successVi: bp.successVi,
    successEn: bp.successEn,
    successVoiceKey: `win_build_${bp.id}`,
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
    const expanded = [...shuffle(targetPool), ...shuffle(targetPool)].slice(0, level.roundsCount);
    for (const target of expanded) {
      rounds.push(buildAnimalQuestion(level.miniGame, target, pool));
    }
    return rounds;
  }

  if (level.miniGame === 'animal-habitat-quiz') {
    const pool = (level.poolIds as AnimalId[]) ?? ANIMALS.map((a) => a.id);
    const targets = [...shuffle(pool), ...shuffle(pool)].slice(0, level.roundsCount);
    for (const target of targets) {
      rounds.push(buildHabitatQuestion(target));
    }
    return rounds;
  }

  if (level.miniGame === 'animal-food-quiz') {
    const pool = (level.poolIds as AnimalId[]) ?? ANIMALS.map((a) => a.id);
    const usedFood = new Set<string>();
    for (let i = 0; i < level.roundsCount; i++) {
      let q = buildFoodQuestion(pool);
      for (let tries = 0; tries < 6 && q.foodClue && usedFood.has(q.foodClue.id); tries++) {
        q = buildFoodQuestion();
      }
      if (q.foodClue) usedFood.add(q.foodClue.id);
      rounds.push(q);
    }
    return rounds;
  }

  if (level.miniGame === 'animal-trait-quiz') {
    const pickedRiddles = shuffle(TRAIT_RIDDLES).slice(0, level.roundsCount);
    for (const r of pickedRiddles) {
      rounds.push(buildTraitQuestion(r));
    }
    return rounds;
  }

  if (level.miniGame === 'animal-match-card') {
    const pool = (level.poolIds as AnimalId[]) ?? ANIMALS.map((a) => a.id);
    const targets = [...shuffle(pool), ...shuffle(pool)].slice(0, level.roundsCount);
    for (const target of targets) {
      rounds.push(buildAnimalMatchQuestion(target, pool));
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

  if (level.miniGame === 'shape-sorter') {
    const pool = (level.poolIds as ShapeId[]) ?? SHAPES.map((s) => s.id);
    const modeTag = level.targetIds?.[0];
    if (modeTag === 'multi2' || modeTag === 'multi3') {
      const slotsCount = modeTag === 'multi3' ? 3 : 2;
      for (let i = 0; i < level.roundsCount; i++) {
        rounds.push(buildShapeSorterMulti(pool, slotsCount));
      }
      return rounds;
    }
    const targets = [...shuffle((level.targetIds as ShapeId[]) ?? pool), ...shuffle(pool)].slice(
      0,
      level.roundsCount,
    );
    for (const target of targets) {
      rounds.push(buildShapeSorterSingle(target, pool));
    }
    return rounds;
  }

  if (level.miniGame === 'shape-classify') {
    const pool = (level.poolIds as ShapeId[]) ?? SHAPES.map((s) => s.id);
    const modeTag = level.targetIds?.[0] ?? 'size';
    const picked = [...shuffle(pool), ...shuffle(pool)].slice(0, level.roundsCount);
    picked.forEach((sh, idx) => {
      if (modeTag === 'size' || (modeTag === 'mixed' && idx % 2 === 0)) {
        rounds.push(buildShapeSizeRound(sh));
      } else {
        rounds.push(buildShapeColorRound(sh));
      }
    });
    return rounds;
  }

  if (level.miniGame === 'shape-builder') {
    const blueprintIds = (level.targetIds ?? ['house', 'tree']) as ShapeBlueprintDef['id'][];
    for (const bpId of blueprintIds.slice(0, level.roundsCount)) {
      rounds.push(buildShapeBlueprintRound(bpId));
    }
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
