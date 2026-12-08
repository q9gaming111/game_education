import { ANIMALS, ANIMALS_BY_ID } from './animals';
import {
  ANIMAL_CHAPTERS,
  ANIMAL_LEVELS,
  type AnimalChapterMeta,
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
    subtitleVi: '35 bài tập: 8 sắc màu cầu vồng, đồ vật & bong bóng vui nhộn',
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
    subtitleVi: '35 bài tập: Làm quen & nhận diện mặt chữ số từ 1 đến 10',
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
    subtitleVi: '42 bài tập: Kéo thả khối hình, phân loại to nhỏ & lắp ghép đồ vật',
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

export type WorldChapterMeta = AnimalChapterMeta;

export const WORLD_CHAPTERS: Record<WorldId, WorldChapterMeta[]> = {
  animals: ANIMAL_CHAPTERS,
  colors: [
    { id: 1, titleVi: 'Khởi Đầu Sắc Màu', titleEn: 'Color Basics', emoji: '🎨', startOrder: 1, endOrder: 9, bannerBg: 'bg-rose-500', accentHex: '#f43f5e' },
    { id: 2, titleVi: 'Lễ Hội Bong Bóng Màu', titleEn: 'Color Balloon Fest', emoji: '🎈', startOrder: 10, endOrder: 18, bannerBg: 'bg-amber-500', accentHex: '#f59e0b' },
    { id: 3, titleVi: 'Thám Tử Đồ Vật Sắc Màu', titleEn: 'Color Object Detective', emoji: '🍎', startOrder: 19, endOrder: 27, bannerBg: 'bg-emerald-500', accentHex: '#10b981' },
    { id: 4, titleVi: 'Đại Tiệc Cầu Vồng 8 Màu', titleEn: 'Rainbow Grand Fiesta', emoji: '🌈', startOrder: 28, endOrder: 35, bannerBg: 'bg-fuchsia-500', accentHex: '#d946ef' },
  ],
  numbers: [
    { id: 1, titleVi: 'Làm Quen Mặt Số 1–10', titleEn: 'Numeral Faces 1–10', emoji: '1️⃣', startOrder: 1, endOrder: 9, bannerBg: 'bg-sky-500', accentHex: '#0ea5e9' },
    { id: 2, titleVi: 'Phân Biệt Cặp Số Dễ Nhầm', titleEn: 'Look-Alike Numerals', emoji: '🔍', startOrder: 10, endOrder: 18, bannerBg: 'bg-indigo-500', accentHex: '#6366f1' },
    { id: 3, titleVi: 'Bong Bóng & Thẻ Mặt Số', titleEn: 'Number Balloons & Cards', emoji: '🎈', startOrder: 19, endOrder: 27, bannerBg: 'bg-cyan-600', accentHex: '#0891b2' },
    { id: 4, titleVi: 'Siêu Sao Mặt Số 1–10', titleEn: 'Numeral Face Champions', emoji: '🏆', startOrder: 28, endOrder: 35, bannerBg: 'bg-blue-600', accentHex: '#2563eb' },
  ],
  shapes: [
    { id: 1, titleVi: 'Làm Quen 8 Khối Hình', titleEn: 'Meet Eight Shapes', emoji: '🔴', startOrder: 1, endOrder: 9, bannerBg: 'bg-violet-500', accentHex: '#8b5cf6' },
    { id: 2, titleVi: 'Xưởng Lắp Ghép Đầu Tiên', titleEn: 'First Shape Workshop', emoji: '🚂', startOrder: 10, endOrder: 18, bannerBg: 'bg-purple-600', accentHex: '#9333ea' },
    { id: 3, titleVi: 'Phân Loại Màu & To Nhỏ', titleEn: 'Color & Size Sorting', emoji: '🔷', startOrder: 19, endOrder: 27, bannerBg: 'bg-fuchsia-600', accentHex: '#c026d3' },
    { id: 4, titleVi: 'Xưởng Sáng Tạo Mô Hình', titleEn: 'Creative Model Studio', emoji: '🚗', startOrder: 28, endOrder: 35, bannerBg: 'bg-indigo-600', accentHex: '#4f46e5' },
    { id: 5, titleVi: 'Kiến Trúc Sư Nhí Siêu Đẳng', titleEn: 'Grand Shape Architects', emoji: '👑', startOrder: 36, endOrder: 42, bannerBg: 'bg-amber-600', accentHex: '#d97706' },
  ],
};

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
  // +30 Expanded Color Exercises (Levels 6–35)
  {
    id: 106,
    world: 'colors',
    orderInWorld: 6,
    titleVi: 'Sắc Màu Nắng Ấm',
    titleEn: 'Warm Sunshine Colors',
    subtitleVi: 'Nhận diện Đỏ, Vàng, Cam tươi sáng',
    miniGame: 'find-color',
    roundsCount: 5,
    iconSrc: '/assets/objects/banana.svg',
    iconEmoji: '☀️',
    mapX: 30,
    poolIds: ['red', 'yellow', 'orange', 'pink'],
    targetIds: ['red', 'yellow', 'orange', 'yellow', 'red'],
  },
  {
    id: 107,
    world: 'colors',
    orderInWorld: 7,
    titleVi: 'Sắc Màu Biển Trời',
    titleEn: 'Ocean & Sky Colors',
    subtitleVi: 'Nhận diện Xanh dương, Xanh lá, Tím dịu mắt',
    miniGame: 'find-color',
    roundsCount: 5,
    iconSrc: '/assets/objects/blueberry.svg',
    iconEmoji: '🌊',
    mapX: 68,
    poolIds: ['blue', 'green', 'purple', 'yellow'],
    targetIds: ['blue', 'green', 'purple', 'blue', 'green'],
  },
  {
    id: 108,
    world: 'colors',
    orderInWorld: 8,
    titleVi: 'Giỏ Trái Cây Đỏ Vàng',
    titleEn: 'Red & Yellow Fruit Basket',
    subtitleVi: 'Chọn đúng quả Táo, Chuối, Cam, Nho theo màu',
    miniGame: 'color-object-match',
    roundsCount: 5,
    iconSrc: '/assets/objects/apple.svg',
    iconEmoji: '🍎',
    mapX: 34,
    poolIds: ['red', 'yellow', 'orange', 'purple'],
  },
  {
    id: 109,
    world: 'colors',
    orderInWorld: 9,
    titleVi: 'Khu Rừng Xanh & Nâu',
    titleEn: 'Forest Green & Brown',
    subtitleVi: 'Phân biệt Xanh lá, Nâu, Cam, Vàng thiên nhiên',
    miniGame: 'find-color',
    roundsCount: 5,
    iconSrc: '/assets/objects/leaf.svg',
    iconEmoji: '🍃',
    mapX: 66,
    poolIds: ['green', 'brown', 'orange', 'yellow'],
    targetIds: ['green', 'brown', 'green', 'orange', 'brown'],
  },
  {
    id: 110,
    world: 'colors',
    orderInWorld: 10,
    titleVi: 'Bong Bóng Ba Màu Chín',
    titleEn: 'Primary Balloons Pop',
    subtitleVi: 'Chạm nổ bóng Đỏ, Vàng, Xanh dương, Xanh lá',
    miniGame: 'color-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/apple.svg',
    iconEmoji: '🎈',
    mapX: 32,
    poolIds: ['red', 'yellow', 'blue', 'green'],
  },
  {
    id: 111,
    world: 'colors',
    orderInWorld: 11,
    titleVi: 'Bong Bóng Kẹo Ngọt',
    titleEn: 'Candy Color Balloons',
    subtitleVi: 'Bóng bay Hồng, Tím, Cam, Vàng rực rỡ',
    miniGame: 'color-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/flower.svg',
    iconEmoji: '🍬',
    mapX: 70,
    poolIds: ['pink', 'purple', 'orange', 'yellow'],
  },
  {
    id: 112,
    world: 'colors',
    orderInWorld: 12,
    titleVi: 'Bong Bóng Rừng Nhiệt Đới',
    titleEn: 'Jungle Balloons',
    subtitleVi: 'Bóng bay Xanh lá, Nâu, Xanh dương, Cam',
    miniGame: 'color-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/leaf.svg',
    iconEmoji: '🌴',
    mapX: 30,
    poolIds: ['green', 'brown', 'blue', 'orange'],
  },
  {
    id: 113,
    world: 'colors',
    orderInWorld: 13,
    titleVi: 'Đỏ Đậm Hay Hồng Xinh',
    titleEn: 'Red vs Pink Contrast',
    subtitleVi: 'Nhìn kỹ phân biệt Đỏ, Hồng, Cam, Tím',
    miniGame: 'find-color',
    roundsCount: 5,
    iconSrc: '/assets/objects/flower.svg',
    iconEmoji: '🌺',
    mapX: 68,
    poolIds: ['red', 'pink', 'orange', 'purple'],
    targetIds: ['red', 'pink', 'red', 'pink', 'orange'],
  },
  {
    id: 114,
    world: 'colors',
    orderInWorld: 14,
    titleVi: 'Xanh Biển Hay Xanh Lá',
    titleEn: 'Blue vs Green Contrast',
    subtitleVi: 'Phân biệt Xanh dương, Xanh lá, Tím, Vàng',
    miniGame: 'find-color',
    roundsCount: 5,
    iconSrc: '/assets/objects/blueberry.svg',
    iconEmoji: '💙',
    mapX: 34,
    poolIds: ['blue', 'green', 'purple', 'yellow'],
    targetIds: ['blue', 'green', 'blue', 'green', 'purple'],
  },
  {
    id: 115,
    world: 'colors',
    orderInWorld: 15,
    titleVi: 'Bóng Bay Vàng & Cam',
    titleEn: 'Yellow & Orange Balloons',
    subtitleVi: 'Chạm nổ đúng bóng Vàng, Cam, Đỏ, Nâu',
    miniGame: 'color-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/orange.svg',
    iconEmoji: '🍊',
    mapX: 66,
    poolIds: ['yellow', 'orange', 'red', 'brown'],
    targetIds: ['yellow', 'orange', 'yellow', 'orange', 'brown'],
  },
  {
    id: 116,
    world: 'colors',
    orderInWorld: 16,
    titleVi: 'Tiệc Bóng Bay Tím Hồng',
    titleEn: 'Purple & Pink Balloons',
    subtitleVi: 'Chạm nổ bóng Tím, Hồng, Xanh dương, Đỏ',
    miniGame: 'color-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/grape.svg',
    iconEmoji: '🍇',
    mapX: 32,
    poolIds: ['purple', 'pink', 'blue', 'red'],
    targetIds: ['purple', 'pink', 'purple', 'pink', 'blue'],
  },
  {
    id: 117,
    world: 'colors',
    orderInWorld: 17,
    titleVi: 'Lễ Hội Bóng Bay Cầu Vồng',
    titleEn: 'Eight-Color Balloon Fest',
    subtitleVi: 'Thử tài chạm nổ trọn bộ 8 màu bóng bay',
    miniGame: 'color-balloons',
    roundsCount: 6,
    iconSrc: '/assets/objects/star.svg',
    iconEmoji: '🎈',
    mapX: 70,
    poolIds: ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'pink', 'brown'],
  },
  {
    id: 118,
    world: 'colors',
    orderInWorld: 18,
    titleVi: 'Lễ Hội Bóng & Thẻ Màu',
    titleEn: 'Balloons & Swatches Mix',
    subtitleVi: 'Kết hợp chọn màu và chạm bóng bay vui nhộn',
    miniGame: 'color-party',
    roundsCount: 5,
    iconSrc: '/assets/objects/banana.svg',
    iconEmoji: '🎉',
    mapX: 48,
    poolIds: ['red', 'yellow', 'blue', 'green', 'orange', 'purple'],
  },
  {
    id: 119,
    world: 'colors',
    orderInWorld: 19,
    titleVi: 'Vườn Quả Ngọt Ngào',
    titleEn: 'Sweet Orchard Match',
    subtitleVi: 'Tìm đồ vật Đỏ, Vàng, Cam, Xanh lá',
    miniGame: 'color-object-match',
    roundsCount: 5,
    iconSrc: '/assets/objects/apple.svg',
    iconEmoji: '🍏',
    mapX: 30,
    poolIds: ['red', 'yellow', 'orange', 'green'],
  },
  {
    id: 120,
    world: 'colors',
    orderInWorld: 20,
    titleVi: 'Góc Vườn Hoa & Quả Mọng',
    titleEn: 'Flowers & Berries Colors',
    subtitleVi: 'Chọn đồ vật Xanh dương, Tím, Hồng, Nâu',
    miniGame: 'color-object-match',
    roundsCount: 5,
    iconSrc: '/assets/objects/grape.svg',
    iconEmoji: '🫐',
    mapX: 68,
    poolIds: ['blue', 'purple', 'pink', 'brown'],
  },
  {
    id: 121,
    world: 'colors',
    orderInWorld: 21,
    titleVi: 'Gấu Nâu & Quả Cam',
    titleEn: 'Brown & Orange Friends',
    subtitleVi: 'Phân biệt nhanh đồ vật Nâu, Cam, Vàng, Đỏ',
    miniGame: 'color-object-match',
    roundsCount: 5,
    iconSrc: '/assets/objects/bear.svg',
    iconEmoji: '🌰',
    mapX: 34,
    poolIds: ['brown', 'orange', 'yellow', 'red'],
    targetIds: ['brown', 'orange', 'brown', 'yellow', 'red'],
  },
  {
    id: 122,
    world: 'colors',
    orderInWorld: 22,
    titleVi: 'Hoa Hồng & Chùm Nho Tím',
    titleEn: 'Pink Flowers & Purple Grapes',
    subtitleVi: 'Nhận diện đồ vật Hồng, Tím, Xanh lá, Xanh dương',
    miniGame: 'color-object-match',
    roundsCount: 5,
    iconSrc: '/assets/objects/flower.svg',
    iconEmoji: '🌸',
    mapX: 66,
    poolIds: ['pink', 'purple', 'green', 'blue'],
    targetIds: ['pink', 'purple', 'green', 'blue', 'pink'],
  },
  {
    id: 123,
    world: 'colors',
    orderInWorld: 23,
    titleVi: 'Cặp Màu Tương Phản',
    titleEn: 'Contrasting Colors',
    subtitleVi: 'Đỏ nổi bật cùng Xanh lá, Vàng cùng Tím',
    miniGame: 'find-color',
    roundsCount: 5,
    iconSrc: '/assets/objects/star.svg',
    iconEmoji: '✨',
    mapX: 32,
    poolIds: ['red', 'green', 'yellow', 'purple'],
  },
  {
    id: 124,
    world: 'colors',
    orderInWorld: 24,
    titleVi: 'Cặp Màu Mùa Hè',
    titleEn: 'Summer Palette',
    subtitleVi: 'Cam rực rỡ, Xanh dương mát mẻ, Hồng, Nâu',
    miniGame: 'find-color',
    roundsCount: 5,
    iconSrc: '/assets/objects/orange.svg',
    iconEmoji: '🏖️',
    mapX: 70,
    poolIds: ['orange', 'blue', 'pink', 'brown'],
  },
  {
    id: 125,
    world: 'colors',
    orderInWorld: 25,
    titleVi: 'Thám Tử Quả Ngọt',
    titleEn: 'Fruit Color Detective',
    subtitleVi: 'Tìm đúng đồ vật trong 6 sắc màu cầu vồng',
    miniGame: 'color-object-match',
    roundsCount: 6,
    iconSrc: '/assets/objects/banana.svg',
    iconEmoji: '🍌',
    mapX: 30,
    poolIds: ['red', 'yellow', 'blue', 'green', 'orange', 'purple'],
  },
  {
    id: 126,
    world: 'colors',
    orderInWorld: 26,
    titleVi: 'Sắc Màu Thiên Nhiên',
    titleEn: 'Nature Color Mix',
    subtitleVi: 'Đa dạng trò chơi với 6 màu thiên nhiên',
    miniGame: 'color-party',
    roundsCount: 5,
    iconSrc: '/assets/objects/leaf.svg',
    iconEmoji: '🌿',
    mapX: 68,
    poolIds: ['green', 'brown', 'blue', 'yellow', 'orange', 'pink'],
  },
  {
    id: 127,
    world: 'colors',
    orderInWorld: 27,
    titleVi: 'Siêu Thị Sắc Màu',
    titleEn: 'Color Supermarket',
    subtitleVi: 'Chọn đúng đồ vật trong đủ 8 sắc màu',
    miniGame: 'color-object-match',
    roundsCount: 6,
    iconSrc: '/assets/objects/bear.svg',
    iconEmoji: '🧺',
    mapX: 50,
    poolIds: ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'pink', 'brown'],
  },
  {
    id: 128,
    world: 'colors',
    orderInWorld: 28,
    titleVi: 'Tám Màu Lung Linh',
    titleEn: 'Sparkling Eight Colors',
    subtitleVi: 'Nhận diện nhanh bảng màu đủ 8 sắc cầu vồng',
    miniGame: 'find-color',
    roundsCount: 6,
    iconSrc: '/assets/objects/star.svg',
    iconEmoji: '🌟',
    mapX: 32,
    poolIds: ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'pink', 'brown'],
  },
  {
    id: 129,
    world: 'colors',
    orderInWorld: 29,
    titleVi: 'Vũ Hội Bong Bóng 8 Màu',
    titleEn: 'Grand Balloon Dance',
    subtitleVi: 'Chạm nổ chính xác bóng bay đủ 8 sắc màu',
    miniGame: 'color-balloons',
    roundsCount: 6,
    iconSrc: '/assets/objects/flower.svg',
    iconEmoji: '🎈',
    mapX: 68,
    poolIds: ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'pink', 'brown'],
  },
  {
    id: 130,
    world: 'colors',
    orderInWorld: 30,
    titleVi: 'Lễ Hội Màu Ấm & Lạnh',
    titleEn: 'Warm & Cool Festival',
    subtitleVi: 'Trò chơi hỗn hợp với 6 sắc màu rực rỡ',
    miniGame: 'color-party',
    roundsCount: 6,
    iconSrc: '/assets/objects/orange.svg',
    iconEmoji: '🎨',
    mapX: 30,
    poolIds: ['red', 'orange', 'yellow', 'blue', 'green', 'purple'],
  },
  {
    id: 131,
    world: 'colors',
    orderInWorld: 31,
    titleVi: 'Bữa Tiệc Họa Sĩ Nhí',
    titleEn: 'Little Painter Party',
    subtitleVi: 'Kết hợp chọn màu, đồ vật & bóng bay 8 màu',
    miniGame: 'color-party',
    roundsCount: 6,
    iconSrc: '/assets/objects/apple.svg',
    iconEmoji: '🖌️',
    mapX: 70,
    poolIds: ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'pink', 'brown'],
  },
  {
    id: 132,
    world: 'colors',
    orderInWorld: 32,
    titleVi: 'Thử Thách Gam Nóng',
    titleEn: 'Warm Tones Mastery',
    subtitleVi: 'Phân biệt chuẩn Đỏ, Cam, Vàng, Hồng, Nâu',
    miniGame: 'color-party',
    roundsCount: 6,
    iconSrc: '/assets/objects/banana.svg',
    iconEmoji: '🔥',
    mapX: 34,
    poolIds: ['red', 'orange', 'yellow', 'pink', 'brown'],
  },
  {
    id: 133,
    world: 'colors',
    orderInWorld: 33,
    titleVi: 'Thử Thách Gam Mát',
    titleEn: 'Cool Tones Mastery',
    subtitleVi: 'Phân biệt chuẩn Xanh dương, Xanh lá, Tím, Hồng',
    miniGame: 'color-party',
    roundsCount: 6,
    iconSrc: '/assets/objects/blueberry.svg',
    iconEmoji: '❄️',
    mapX: 66,
    poolIds: ['blue', 'green', 'purple', 'pink', 'yellow'],
  },
  {
    id: 134,
    world: 'colors',
    orderInWorld: 34,
    titleVi: 'Cầu Vồng Bảy Sắc & Nâu',
    titleEn: 'Full Rainbow Parade',
    subtitleVi: 'Đồ vật và bóng bay tổng hợp đủ 8 màu',
    miniGame: 'color-object-match',
    roundsCount: 6,
    iconSrc: '/assets/objects/grape.svg',
    iconEmoji: '🌈',
    mapX: 32,
    poolIds: ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'pink', 'brown'],
  },
  {
    id: 135,
    world: 'colors',
    orderInWorld: 35,
    titleVi: 'Nhà Vô Địch Sắc Màu',
    titleEn: 'Color Valley Champion',
    subtitleVi: 'Chặng cuối tổng ôn siêu vui trọn bộ 8 màu',
    miniGame: 'color-party',
    roundsCount: 6,
    iconSrc: '/assets/objects/star.svg',
    iconEmoji: '👑',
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
  // +30 Expanded Pure Numeral Face Recognition Exercises (Levels 6–35, ZERO math)
  {
    id: 206,
    world: 'numbers',
    orderInWorld: 6,
    titleVi: 'Bong Bóng Số 7 – 10',
    titleEn: 'Number Balloons 7–10',
    subtitleVi: 'Chạm nổ quả bóng mang đúng mặt số 7, 8, 9, 10',
    miniGame: 'number-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/blueberry.svg',
    iconEmoji: '🎈',
    mapX: 32,
    poolIds: ['7', '8', '9', '10'],
    targetIds: ['7', '8', '9', '10', '9'],
  },
  {
    id: 207,
    world: 'numbers',
    orderInWorld: 7,
    titleVi: 'Ghép Đôi Mặt Số 1 – 5',
    titleEn: 'Match Faces 1–5',
    subtitleVi: 'Nhìn thẻ mẫu tìm đúng mặt chữ số 1 đến 5',
    miniGame: 'match-number-face',
    roundsCount: 5,
    iconSrc: '/assets/objects/star.svg',
    iconEmoji: '🌟',
    mapX: 68,
    poolIds: ['1', '2', '3', '4', '5'],
    targetIds: ['1', '2', '3', '4', '5'],
  },
  {
    id: 208,
    world: 'numbers',
    orderInWorld: 8,
    titleVi: 'Ghép Đôi Mặt Số 6 – 10',
    titleEn: 'Match Faces 6–10',
    subtitleVi: 'Nhìn thẻ mẫu tìm đúng mặt chữ số 6 đến 10',
    miniGame: 'match-number-face',
    roundsCount: 5,
    iconSrc: '/assets/objects/train.svg',
    iconEmoji: '🚂',
    mapX: 30,
    poolIds: ['6', '7', '8', '9', '10'],
    targetIds: ['6', '7', '8', '9', '10'],
  },
  {
    id: 209,
    world: 'numbers',
    orderInWorld: 9,
    titleVi: 'Tìm Nhanh Mặt Số 1 – 4',
    titleEn: 'Quick Find 1–4',
    subtitleVi: 'Nghe gọi tên và chọn đúng mặt chữ số 1, 2, 3, 4',
    miniGame: 'find-number',
    roundsCount: 5,
    iconSrc: '/assets/objects/apple.svg',
    iconEmoji: '1️⃣',
    mapX: 66,
    poolIds: ['1', '2', '3', '4'],
    targetIds: ['1', '2', '3', '4', '3'],
  },
  {
    id: 210,
    world: 'numbers',
    orderInWorld: 10,
    titleVi: 'Cặp Số 1 Và 7',
    titleEn: 'Spot 1 and 7',
    subtitleVi: 'Phân biệt mặt chữ số 1 và số 7 dễ nhầm',
    miniGame: 'find-number',
    roundsCount: 5,
    iconSrc: '/assets/objects/star.svg',
    iconEmoji: '🔍',
    mapX: 34,
    poolIds: ['1', '7', '4', '2'],
    targetIds: ['1', '7', '1', '7', '4'],
  },
  {
    id: 211,
    world: 'numbers',
    orderInWorld: 11,
    titleVi: 'Cặp Số 2 Và 5',
    titleEn: 'Spot 2 and 5',
    subtitleVi: 'Phân biệt mặt chữ số 2 và số 5 thật tinh mắt',
    miniGame: 'find-number',
    roundsCount: 5,
    iconSrc: '/assets/objects/banana.svg',
    iconEmoji: '👀',
    mapX: 68,
    poolIds: ['2', '5', '3', '6'],
    targetIds: ['2', '5', '2', '5', '3'],
  },
  {
    id: 212,
    world: 'numbers',
    orderInWorld: 12,
    titleVi: 'Cặp Số 3 Và 8',
    titleEn: 'Spot 3 and 8',
    subtitleVi: 'Phân biệt mặt chữ số 3 và số 8 cực nhanh',
    miniGame: 'find-number',
    roundsCount: 5,
    iconSrc: '/assets/objects/orange.svg',
    iconEmoji: '🔎',
    mapX: 30,
    poolIds: ['3', '8', '5', '9'],
    targetIds: ['3', '8', '3', '8', '5'],
  },
  {
    id: 213,
    world: 'numbers',
    orderInWorld: 13,
    titleVi: 'Cặp Số 6 Và 9',
    titleEn: 'Spot 6 and 9',
    subtitleVi: 'Nhìn kỹ mặt chữ số 6 và số 9 không bị nhầm',
    miniGame: 'find-number',
    roundsCount: 5,
    iconSrc: '/assets/objects/grape.svg',
    iconEmoji: '🎯',
    mapX: 70,
    poolIds: ['6', '9', '8', '5'],
    targetIds: ['6', '9', '6', '9', '8'],
  },
  {
    id: 214,
    world: 'numbers',
    orderInWorld: 14,
    titleVi: 'Cặp Số 4 Và 7',
    titleEn: 'Spot 4 and 7',
    subtitleVi: 'Ghép đôi mặt chữ số 4, 7 cùng số 1, 9',
    miniGame: 'match-number-face',
    roundsCount: 5,
    iconSrc: '/assets/objects/blueberry.svg',
    iconEmoji: '🧩',
    mapX: 32,
    poolIds: ['4', '7', '1', '9'],
    targetIds: ['4', '7', '4', '7', '1'],
  },
  {
    id: 215,
    world: 'numbers',
    orderInWorld: 15,
    titleVi: 'Cặp Số 1 Và 10',
    titleEn: 'Spot 1 and 10',
    subtitleVi: 'Nhận diện mặt chữ số 1 và số 10 hai chữ số',
    miniGame: 'match-number-face',
    roundsCount: 5,
    iconSrc: '/assets/objects/train.svg',
    iconEmoji: '🔟',
    mapX: 68,
    poolIds: ['1', '10', '7', '2'],
    targetIds: ['1', '10', '1', '10', '7'],
  },
  {
    id: 216,
    world: 'numbers',
    orderInWorld: 16,
    titleVi: 'Bóng Bay Cặp Số 6 & 9',
    titleEn: 'Balloons 6 and 9',
    subtitleVi: 'Chạm nổ bóng đúng mặt chữ số 6, 9, 3, 8',
    miniGame: 'number-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/flower.svg',
    iconEmoji: '🎈',
    mapX: 34,
    poolIds: ['6', '9', '3', '8'],
    targetIds: ['6', '9', '3', '8', '9'],
  },
  {
    id: 217,
    world: 'numbers',
    orderInWorld: 17,
    titleVi: 'Bóng Bay Cặp Số 2 & 5',
    titleEn: 'Balloons 2 and 5',
    subtitleVi: 'Chạm nổ bóng đúng mặt chữ số 2, 5, 1, 7',
    miniGame: 'number-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/banana.svg',
    iconEmoji: '🎈',
    mapX: 66,
    poolIds: ['2', '5', '1', '7'],
    targetIds: ['2', '5', '1', '7', '5'],
  },
  {
    id: 218,
    world: 'numbers',
    orderInWorld: 18,
    titleVi: 'Ghép Đôi Cặp Số Dễ Nhầm',
    titleEn: 'Match Look-Alike Digits',
    subtitleVi: 'Ghép mặt chữ số 6, 9, 3, 8, 2, 5 thật chuẩn',
    miniGame: 'match-number-face',
    roundsCount: 5,
    iconSrc: '/assets/objects/star.svg',
    iconEmoji: '✨',
    mapX: 48,
    poolIds: ['2', '3', '5', '6', '8', '9'],
    targetIds: ['6', '9', '3', '8', '5'],
  },
  {
    id: 219,
    world: 'numbers',
    orderInWorld: 19,
    titleVi: 'Bong Bóng Số 1 – 5',
    titleEn: 'Balloons 1 to 5',
    subtitleVi: 'Chạm nổ quả bóng đúng mặt chữ số từ 1 đến 5',
    miniGame: 'number-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/apple.svg',
    iconEmoji: '🎈',
    mapX: 30,
    poolIds: ['1', '2', '3', '4', '5'],
    targetIds: ['1', '2', '3', '4', '5'],
  },
  {
    id: 220,
    world: 'numbers',
    orderInWorld: 20,
    titleVi: 'Bong Bóng Số 4 – 8',
    titleEn: 'Balloons 4 to 8',
    subtitleVi: 'Chạm nổ quả bóng đúng mặt chữ số từ 4 đến 8',
    miniGame: 'number-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/orange.svg',
    iconEmoji: '🎈',
    mapX: 68,
    poolIds: ['4', '5', '6', '7', '8'],
    targetIds: ['4', '5', '6', '7', '8'],
  },
  {
    id: 221,
    world: 'numbers',
    orderInWorld: 21,
    titleVi: 'Nhóm Mặt Số 1, 3, 5, 7, 9',
    titleEn: 'Faces 1, 3, 5, 7, 9',
    subtitleVi: 'Nhận diện nhanh các mặt chữ số 1, 3, 5, 7, 9',
    miniGame: 'find-number',
    roundsCount: 5,
    iconSrc: '/assets/objects/star.svg',
    iconEmoji: '⭐',
    mapX: 34,
    poolIds: ['1', '3', '5', '7', '9'],
    targetIds: ['1', '3', '5', '7', '9'],
  },
  {
    id: 222,
    world: 'numbers',
    orderInWorld: 22,
    titleVi: 'Nhóm Mặt Số 2, 4, 6, 8, 10',
    titleEn: 'Faces 2, 4, 6, 8, 10',
    subtitleVi: 'Nhận diện nhanh các mặt chữ số 2, 4, 6, 8, 10',
    miniGame: 'find-number',
    roundsCount: 5,
    iconSrc: '/assets/objects/blueberry.svg',
    iconEmoji: '💙',
    mapX: 66,
    poolIds: ['2', '4', '6', '8', '10'],
    targetIds: ['2', '4', '6', '8', '10'],
  },
  {
    id: 223,
    world: 'numbers',
    orderInWorld: 23,
    titleVi: 'Thẻ Mẫu Số 3 – 7',
    titleEn: 'Card Match 3–7',
    subtitleVi: 'Nhìn bảng mẫu chọn đúng mặt số từ 3 đến 7',
    miniGame: 'match-number-face',
    roundsCount: 5,
    iconSrc: '/assets/objects/leaf.svg',
    iconEmoji: '🃏',
    mapX: 32,
    poolIds: ['3', '4', '5', '6', '7'],
    targetIds: ['3', '4', '5', '6', '7'],
  },
  {
    id: 224,
    world: 'numbers',
    orderInWorld: 24,
    titleVi: 'Thẻ Mẫu Số 5 – 10',
    titleEn: 'Card Match 5–10',
    subtitleVi: 'Nhìn bảng mẫu chọn đúng mặt số từ 5 đến 10',
    miniGame: 'match-number-face',
    roundsCount: 6,
    iconSrc: '/assets/objects/train.svg',
    iconEmoji: '🎴',
    mapX: 70,
    poolIds: ['5', '6', '7', '8', '9', '10'],
    targetIds: ['5', '6', '7', '8', '9', '10'],
  },
  {
    id: 225,
    world: 'numbers',
    orderInWorld: 25,
    titleVi: 'Bong Bóng Mặt Số 1, 3, 5, 7, 9',
    titleEn: 'Balloons 1, 3, 5, 7, 9',
    subtitleVi: 'Chạm nổ bóng mang mặt số 1, 3, 5, 7, 9',
    miniGame: 'number-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/flower.svg',
    iconEmoji: '🎈',
    mapX: 30,
    poolIds: ['1', '3', '5', '7', '9'],
    targetIds: ['1', '3', '5', '7', '9'],
  },
  {
    id: 226,
    world: 'numbers',
    orderInWorld: 26,
    titleVi: 'Bong Bóng Mặt Số 2, 4, 6, 8, 10',
    titleEn: 'Balloons 2, 4, 6, 8, 10',
    subtitleVi: 'Chạm nổ bóng mang mặt số 2, 4, 6, 8, 10',
    miniGame: 'number-balloons',
    roundsCount: 5,
    iconSrc: '/assets/objects/grape.svg',
    iconEmoji: '🎈',
    mapX: 68,
    poolIds: ['2', '4', '6', '8', '10'],
    targetIds: ['2', '4', '6', '8', '10'],
  },
  {
    id: 227,
    world: 'numbers',
    orderInWorld: 27,
    titleVi: 'Đoàn Tàu Mặt Số 1 – 10',
    titleEn: 'Number Face Express 1–10',
    subtitleVi: 'Chạm nổ quả bóng mặt số ngẫu nhiên từ 1 đến 10',
    miniGame: 'number-balloons',
    roundsCount: 6,
    iconSrc: '/assets/objects/train.svg',
    iconEmoji: '🚂',
    mapX: 50,
    poolIds: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    targetIds: ['1', '3', '5', '7', '9', '10'],
  },
  {
    id: 228,
    world: 'numbers',
    orderInWorld: 28,
    titleVi: 'Thử Thách Mặt Số 1 – 10',
    titleEn: 'Full 1–10 Face Challenge',
    subtitleVi: 'Nghe giọng đọc và nhận diện nhanh số 1 đến 10',
    miniGame: 'find-number',
    roundsCount: 6,
    iconSrc: '/assets/objects/star.svg',
    iconEmoji: '🌟',
    mapX: 32,
    poolIds: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    targetIds: ['2', '4', '6', '8', '9', '10'],
  },
  {
    id: 229,
    world: 'numbers',
    orderInWorld: 29,
    titleVi: 'Lễ Hội Mặt Số 1 – 5',
    titleEn: 'Number Fiesta 1–5',
    subtitleVi: 'Kết hợp chọn thẻ, bóng bay và ghép đôi mặt số 1–5',
    miniGame: 'number-party',
    roundsCount: 5,
    iconSrc: '/assets/objects/apple.svg',
    iconEmoji: '🎉',
    mapX: 68,
    poolIds: ['1', '2', '3', '4', '5'],
    targetIds: ['1', '2', '3', '4', '5'],
  },
  {
    id: 230,
    world: 'numbers',
    orderInWorld: 30,
    titleVi: 'Lễ Hội Mặt Số 6 – 10',
    titleEn: 'Number Fiesta 6–10',
    subtitleVi: 'Kết hợp chọn thẻ, bóng bay và ghép đôi mặt số 6–10',
    miniGame: 'number-party',
    roundsCount: 5,
    iconSrc: '/assets/objects/blueberry.svg',
    iconEmoji: '🎊',
    mapX: 30,
    poolIds: ['6', '7', '8', '9', '10'],
    targetIds: ['6', '7', '8', '9', '10'],
  },
  {
    id: 231,
    world: 'numbers',
    orderInWorld: 31,
    titleVi: 'Mặt Số Siêu Tốc Phần 1',
    titleEn: 'Speedy Faces Part 1',
    subtitleVi: 'Tổng hợp nhận diện mặt chữ số 1, 2, 4, 6, 7, 9',
    miniGame: 'number-party',
    roundsCount: 6,
    iconSrc: '/assets/objects/orange.svg',
    iconEmoji: '⚡',
    mapX: 70,
    poolIds: ['1', '2', '4', '6', '7', '9'],
    targetIds: ['1', '2', '4', '6', '7', '9'],
  },
  {
    id: 232,
    world: 'numbers',
    orderInWorld: 32,
    titleVi: 'Mặt Số Siêu Tốc Phần 2',
    titleEn: 'Speedy Faces Part 2',
    subtitleVi: 'Tổng hợp nhận diện mặt chữ số 3, 5, 6, 8, 9, 10',
    miniGame: 'number-party',
    roundsCount: 6,
    iconSrc: '/assets/objects/banana.svg',
    iconEmoji: '🚀',
    mapX: 34,
    poolIds: ['3', '5', '6', '8', '9', '10'],
    targetIds: ['3', '5', '6', '8', '9', '10'],
  },
  {
    id: 233,
    world: 'numbers',
    orderInWorld: 33,
    titleVi: 'Bậc Thầy Ghép Mặt Số',
    titleEn: 'Master Number Match',
    subtitleVi: 'Nhìn thẻ mẫu tìm đúng mặt chữ số 1–10 siêu nhanh',
    miniGame: 'match-number-face',
    roundsCount: 6,
    iconSrc: '/assets/objects/train.svg',
    iconEmoji: '🏆',
    mapX: 66,
    poolIds: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    targetIds: ['1', '4', '6', '7', '9', '10'],
  },
  {
    id: 234,
    world: 'numbers',
    orderInWorld: 34,
    titleVi: 'Đại Tiệc Bong Bóng 1 – 10',
    titleEn: 'Grand Number Balloons',
    subtitleVi: 'Chạm nổ 6 quả bóng mang đúng mặt chữ số được đọc',
    miniGame: 'number-balloons',
    roundsCount: 6,
    iconSrc: '/assets/objects/flower.svg',
    iconEmoji: '🎈',
    mapX: 32,
    poolIds: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    targetIds: ['2', '5', '6', '8', '9', '10'],
  },
  {
    id: 235,
    world: 'numbers',
    orderInWorld: 35,
    titleVi: 'Siêu Sao Mặt Số 1 – 10',
    titleEn: 'Number Island Champion',
    subtitleVi: 'Chặng cuối tổng ôn nhận diện mặt chữ số 1 đến 10',
    miniGame: 'number-party',
    roundsCount: 6,
    iconSrc: '/assets/objects/star.svg',
    iconEmoji: '👑',
    mapX: 50,
    poolIds: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    targetIds: ['1', '3', '5', '6', '8', '10'],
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
  // +30 Expanded Shape Exercises (Levels 13–42)
  {
    id: 313,
    world: 'shapes',
    orderInWorld: 13,
    titleVi: 'Những Hình Cong Tròn',
    titleEn: 'Curvy Shapes Sorter',
    subtitleVi: 'Kéo thả Hình Tròn, Bầu Dục và Trái Tim',
    miniGame: 'shape-sorter',
    roundsCount: 4,
    iconSrc: '/assets/shapes/oval.svg',
    iconEmoji: '🥚',
    mapX: 30,
    poolIds: ['circle', 'oval', 'heart', 'star'],
    targetIds: ['circle', 'oval', 'heart', 'oval'],
  },
  {
    id: 314,
    world: 'shapes',
    orderInWorld: 14,
    titleVi: 'Những Hình Có Góc Nhọn',
    titleEn: 'Pointy Shapes Sorter',
    subtitleVi: 'Kéo thả Tam Giác, Ngôi Sao và Hình Thoi',
    miniGame: 'shape-sorter',
    roundsCount: 4,
    iconSrc: '/assets/shapes/triangle.svg',
    iconEmoji: '🔺',
    mapX: 68,
    poolIds: ['triangle', 'star', 'diamond', 'square'],
    targetIds: ['triangle', 'star', 'diamond', 'star'],
  },
  {
    id: 315,
    world: 'shapes',
    orderInWorld: 15,
    titleVi: 'Bộ Hình Bốn Cạnh',
    titleEn: 'Four-Sided Shapes',
    subtitleVi: 'Phân biệt Hình Vuông, Chữ Nhật và Hình Thoi',
    miniGame: 'shape-sorter',
    roundsCount: 4,
    iconSrc: '/assets/shapes/rectangle.svg',
    iconEmoji: '🟩',
    mapX: 34,
    poolIds: ['square', 'rectangle', 'diamond', 'circle'],
    targetIds: ['square', 'rectangle', 'diamond', 'rectangle'],
  },
  {
    id: 316,
    world: 'shapes',
    orderInWorld: 16,
    titleVi: 'Bảng Hai Ngăn Hình Cong',
    titleEn: 'Curvy Double Board',
    subtitleVi: 'Xếp 2 khối hình tròn, bầu dục, trái tim, ngôi sao',
    miniGame: 'shape-sorter',
    roundsCount: 4,
    iconSrc: '/assets/shapes/heart.svg',
    iconEmoji: '💖',
    mapX: 66,
    poolIds: ['circle', 'oval', 'heart', 'star'],
    targetIds: ['multi2'],
  },
  {
    id: 317,
    world: 'shapes',
    orderInWorld: 17,
    titleVi: 'Bảng Hai Ngăn Góc Cạnh',
    titleEn: 'Boxy Double Board',
    subtitleVi: 'Xếp 2 khối vuông, chữ nhật, tam giác, hình thoi',
    miniGame: 'shape-sorter',
    roundsCount: 4,
    iconSrc: '/assets/shapes/square.svg',
    iconEmoji: '🟦',
    mapX: 32,
    poolIds: ['square', 'rectangle', 'triangle', 'diamond'],
    targetIds: ['multi2'],
  },
  {
    id: 318,
    world: 'shapes',
    orderInWorld: 18,
    titleVi: 'Ghép Ô Tô & Xe Tải',
    titleEn: 'Build Car & Truck',
    subtitleVi: 'Kéo các khối hình lắp ghép Ô Tô Nhỏ và Xe Tải',
    miniGame: 'shape-builder',
    roundsCount: 2,
    iconSrc: '/assets/shapes/rectangle.svg',
    iconEmoji: '🚗',
    mapX: 68,
    targetIds: ['car', 'truck'],
  },
  {
    id: 319,
    world: 'shapes',
    orderInWorld: 19,
    titleVi: 'Sao To & Tim Nhỏ',
    titleEn: 'Big & Small Stars',
    subtitleVi: 'Phân loại khối To và khối Nhỏ với Ngôi Sao, Trái Tim',
    miniGame: 'shape-classify',
    roundsCount: 4,
    iconSrc: '/assets/shapes/star.svg',
    iconEmoji: '⭐',
    mapX: 30,
    poolIds: ['star', 'heart', 'diamond', 'oval'],
    targetIds: ['size'],
  },
  {
    id: 320,
    world: 'shapes',
    orderInWorld: 20,
    titleVi: 'Vuông To & Chữ Nhật Nhỏ',
    titleEn: 'Big & Small Blocks',
    subtitleVi: 'Phân loại khối To và khối Nhỏ với Vuông, Chữ Nhật',
    miniGame: 'shape-classify',
    roundsCount: 4,
    iconSrc: '/assets/shapes/square.svg',
    iconEmoji: '🟦',
    mapX: 70,
    poolIds: ['square', 'rectangle', 'triangle', 'circle'],
    targetIds: ['size'],
  },
  {
    id: 321,
    world: 'shapes',
    orderInWorld: 21,
    titleVi: 'Hình Tròn & Bầu Dục Đủ Màu',
    titleEn: 'Colorful Round Shapes',
    subtitleVi: 'Kéo thả trùng cả hình dạng lẫn màu sắc rực rỡ',
    miniGame: 'shape-classify',
    roundsCount: 4,
    iconSrc: '/assets/shapes/circle.svg',
    iconEmoji: '🔴',
    mapX: 34,
    poolIds: ['circle', 'oval', 'heart'],
    targetIds: ['color'],
  },
  {
    id: 322,
    world: 'shapes',
    orderInWorld: 22,
    titleVi: 'Tam Giác & Hình Thoi Đủ Màu',
    titleEn: 'Colorful Pointy Shapes',
    subtitleVi: 'Kéo khối trùng hình và trùng màu vào khuôn gỗ',
    miniGame: 'shape-classify',
    roundsCount: 4,
    iconSrc: '/assets/shapes/diamond.svg',
    iconEmoji: '🔷',
    mapX: 66,
    poolIds: ['triangle', 'diamond', 'star'],
    targetIds: ['color'],
  },
  {
    id: 323,
    world: 'shapes',
    orderInWorld: 23,
    titleVi: 'Vuông & Chữ Nhật Đủ Màu',
    titleEn: 'Colorful Rectangles',
    subtitleVi: 'Kéo khối vuông và chữ nhật đúng màu vào khuôn',
    miniGame: 'shape-classify',
    roundsCount: 4,
    iconSrc: '/assets/shapes/rectangle.svg',
    iconEmoji: '🟩',
    mapX: 32,
    poolIds: ['square', 'rectangle', 'circle', 'triangle'],
    targetIds: ['color'],
  },
  {
    id: 324,
    world: 'shapes',
    orderInWorld: 24,
    titleVi: 'Hộp Ba Ngăn Hình Cong',
    titleEn: 'Curvy Triple Sorter',
    subtitleVi: 'Xếp đầy 3 khối hình tròn, bầu dục, tim, sao',
    miniGame: 'shape-sorter',
    roundsCount: 4,
    iconSrc: '/assets/shapes/oval.svg',
    iconEmoji: '🥚',
    mapX: 68,
    poolIds: ['circle', 'oval', 'heart', 'star', 'diamond'],
    targetIds: ['multi3'],
  },
  {
    id: 325,
    world: 'shapes',
    orderInWorld: 25,
    titleVi: 'Hộp Ba Ngăn Góc Cạnh',
    titleEn: 'Boxy Triple Sorter',
    subtitleVi: 'Xếp đầy 3 khối vuông, chữ nhật, tam giác, thoi',
    miniGame: 'shape-sorter',
    roundsCount: 4,
    iconSrc: '/assets/shapes/triangle.svg',
    iconEmoji: '📐',
    mapX: 30,
    poolIds: ['square', 'rectangle', 'triangle', 'diamond', 'star'],
    targetIds: ['multi3'],
  },
  {
    id: 326,
    world: 'shapes',
    orderInWorld: 26,
    titleVi: 'Phân Loại Đủ 8 Khối To Nhỏ',
    titleEn: 'All Eight Big & Small',
    subtitleVi: 'Thử thách phân biệt kích thước trên cả 8 hình',
    miniGame: 'shape-classify',
    roundsCount: 5,
    iconSrc: '/assets/shapes/heart.svg',
    iconEmoji: '📏',
    mapX: 70,
    poolIds: ['circle', 'square', 'triangle', 'rectangle', 'star', 'heart', 'diamond', 'oval'],
    targetIds: ['size'],
  },
  {
    id: 327,
    world: 'shapes',
    orderInWorld: 27,
    titleVi: 'Phân Loại Đủ 8 Khối Màu Sắc',
    titleEn: 'All Eight Shape & Color',
    subtitleVi: 'Kéo đúng hình và đúng màu trên trọn bộ 8 khối',
    miniGame: 'shape-classify',
    roundsCount: 5,
    iconSrc: '/assets/shapes/star.svg',
    iconEmoji: '🎨',
    mapX: 50,
    poolIds: ['circle', 'square', 'triangle', 'rectangle', 'star', 'heart', 'diamond', 'oval'],
    targetIds: ['color'],
  },
  {
    id: 328,
    world: 'shapes',
    orderInWorld: 28,
    titleVi: 'Bông Hoa & Bướm Xinh',
    titleEn: 'Flower & Butterfly',
    subtitleVi: 'Kéo khối hình ghép Bông Hoa Xinh và Bướm Rực Rỡ',
    miniGame: 'shape-builder',
    roundsCount: 2,
    iconSrc: '/assets/shapes/heart.svg',
    iconEmoji: '🌸',
    mapX: 32,
    targetIds: ['flower', 'butterfly'],
  },
  {
    id: 329,
    world: 'shapes',
    orderInWorld: 29,
    titleVi: 'Cá Con & Chim Nhỏ',
    titleEn: 'Fish & Singing Bird',
    subtitleVi: 'Kéo khối hình lắp ghép bạn Cá Con và Chim Nhỏ',
    miniGame: 'shape-builder',
    roundsCount: 2,
    iconSrc: '/assets/shapes/oval.svg',
    iconEmoji: '🐟',
    mapX: 68,
    targetIds: ['fish', 'bird'],
  },
  {
    id: 330,
    world: 'shapes',
    orderInWorld: 30,
    titleVi: 'Người Tuyết & Cây Thông',
    titleEn: 'Snowman & Pine Tree',
    subtitleVi: 'Ghép Người Tuyết Vui Vẻ và Cây Thông Xinh',
    miniGame: 'shape-builder',
    roundsCount: 2,
    iconSrc: '/assets/shapes/circle.svg',
    iconEmoji: '⛄',
    mapX: 30,
    targetIds: ['snowman', 'tree'],
  },
  {
    id: 331,
    world: 'shapes',
    orderInWorld: 31,
    titleVi: 'Bánh Sinh Nhật & Cây Kem',
    titleEn: 'Cake & Ice Cream',
    subtitleVi: 'Trang trí Bánh Sinh Nhật và Cây Kem Mát Lạnh',
    miniGame: 'shape-builder',
    roundsCount: 2,
    iconSrc: '/assets/shapes/heart.svg',
    iconEmoji: '🎂',
    mapX: 70,
    targetIds: ['cake', 'icecream'],
  },
  {
    id: 332,
    world: 'shapes',
    orderInWorld: 32,
    titleVi: 'Vương Miện & Lâu Đài',
    titleEn: 'Crown & Fairy Castle',
    subtitleVi: 'Lắp ghép Vương Miện Vàng và Lâu Đài Cổ Tích',
    miniGame: 'shape-builder',
    roundsCount: 2,
    iconSrc: '/assets/shapes/star.svg',
    iconEmoji: '👑',
    mapX: 34,
    targetIds: ['crown', 'castle'],
  },
  {
    id: 333,
    world: 'shapes',
    orderInWorld: 33,
    titleVi: 'Cối Xay Gió & Ngôi Nhà',
    titleEn: 'Windmill & Little House',
    subtitleVi: 'Xây Cối Xay Gió và Ngôi Nhà Nhỏ bên đồng cỏ',
    miniGame: 'shape-builder',
    roundsCount: 2,
    iconSrc: '/assets/shapes/triangle.svg',
    iconEmoji: '🏡',
    mapX: 66,
    targetIds: ['windmill', 'house'],
  },
  {
    id: 334,
    world: 'shapes',
    orderInWorld: 34,
    titleVi: 'Đội Xe Đường Phố',
    titleEn: 'Street Vehicles Builder',
    subtitleVi: 'Ghép Ô Tô Nhỏ, Xe Tải và Đoàn Tàu Hỏa',
    miniGame: 'shape-builder',
    roundsCount: 3,
    iconSrc: '/assets/shapes/square.svg',
    iconEmoji: '🚚',
    mapX: 32,
    targetIds: ['car', 'truck', 'train'],
  },
  {
    id: 335,
    world: 'shapes',
    orderInWorld: 35,
    titleVi: 'Khu Vườn Động Vật Hình Khối',
    titleEn: 'Shape Garden Friends',
    subtitleVi: 'Ghép Bông Hoa, Bướm Xinh và Chim Nhỏ',
    miniGame: 'shape-builder',
    roundsCount: 3,
    iconSrc: '/assets/shapes/diamond.svg',
    iconEmoji: '🦋',
    mapX: 68,
    targetIds: ['flower', 'butterfly', 'bird'],
  },
  {
    id: 336,
    world: 'shapes',
    orderInWorld: 36,
    titleVi: 'Xếp Hình Siêu Tốc 2 Ngăn',
    titleEn: 'Speedy Double Sorter',
    subtitleVi: 'Lắp nhanh 5 bảng gỗ hai ngăn với 8 khối hình',
    miniGame: 'shape-sorter',
    roundsCount: 5,
    iconSrc: '/assets/shapes/circle.svg',
    iconEmoji: '⚡',
    mapX: 30,
    poolIds: ['circle', 'square', 'triangle', 'rectangle', 'star', 'heart', 'diamond', 'oval'],
    targetIds: ['multi2'],
  },
  {
    id: 337,
    world: 'shapes',
    orderInWorld: 37,
    titleVi: 'Xếp Hình Siêu Tốc 3 Ngăn',
    titleEn: 'Speedy Triple Sorter',
    subtitleVi: 'Lắp nhanh 5 hộp gỗ ba ngăn với 8 khối hình',
    miniGame: 'shape-sorter',
    roundsCount: 5,
    iconSrc: '/assets/shapes/rectangle.svg',
    iconEmoji: '🧱',
    mapX: 70,
    poolIds: ['circle', 'square', 'triangle', 'rectangle', 'star', 'heart', 'diamond', 'oval'],
    targetIds: ['multi3'],
  },
  {
    id: 338,
    world: 'shapes',
    orderInWorld: 38,
    titleVi: 'Siêu Thử Thách Phân Loại',
    titleEn: 'Super Classify Challenge',
    subtitleVi: 'Kết hợp To/Nhỏ và Màu Sắc trên 8 khối hình',
    miniGame: 'shape-classify',
    roundsCount: 5,
    iconSrc: '/assets/shapes/diamond.svg',
    iconEmoji: '🌟',
    mapX: 34,
    poolIds: ['circle', 'square', 'triangle', 'rectangle', 'star', 'heart', 'diamond', 'oval'],
    targetIds: ['mixed'],
  },
  {
    id: 339,
    world: 'shapes',
    orderInWorld: 39,
    titleVi: 'Chuyến Phiêu Lưu Biển & Bầu Trời',
    titleEn: 'Sea & Sky Models',
    subtitleVi: 'Lắp ghép Cá Con, Thuyền Buồm và Tên Lửa',
    miniGame: 'shape-builder',
    roundsCount: 3,
    iconSrc: '/assets/shapes/triangle.svg',
    iconEmoji: '⛵',
    mapX: 66,
    targetIds: ['fish', 'sailboat', 'rocket'],
  },
  {
    id: 340,
    world: 'shapes',
    orderInWorld: 40,
    titleVi: 'Tiệc Ngọt & Mùa Đông',
    titleEn: 'Winter & Sweets Models',
    subtitleVi: 'Ghép Người Tuyết, Bánh Sinh Nhật và Cây Kem',
    miniGame: 'shape-builder',
    roundsCount: 3,
    iconSrc: '/assets/shapes/oval.svg',
    iconEmoji: '🍦',
    mapX: 32,
    targetIds: ['snowman', 'cake', 'icecream'],
  },
  {
    id: 341,
    world: 'shapes',
    orderInWorld: 41,
    titleVi: 'Vương Quốc Cổ Tích',
    titleEn: 'Fairytale Kingdom',
    subtitleVi: 'Ghép Vương Miện, Lâu Đài và Cối Xay Gió',
    miniGame: 'shape-builder',
    roundsCount: 3,
    iconSrc: '/assets/shapes/star.svg',
    iconEmoji: '🏰',
    mapX: 68,
    targetIds: ['crown', 'castle', 'windmill'],
  },
  {
    id: 342,
    world: 'shapes',
    orderInWorld: 42,
    titleVi: 'Đại Kiến Trúc Sư Đảo Hình Khối',
    titleEn: 'Grand Shape Island Champion',
    subtitleVi: 'Chặng cuối ghép Ô Tô, Bướm Xinh, Robot & Vương Miện',
    miniGame: 'shape-builder',
    roundsCount: 4,
    iconSrc: '/assets/shapes/star.svg',
    iconEmoji: '🏆',
    mapX: 50,
    targetIds: ['car', 'butterfly', 'robot', 'crown'],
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
      sizeScale: 1.12,
      labelVi: 'Khối TO',
    },
    {
      slotId: `slot-${shapeId}-sm`,
      acceptShape: shapeId,
      acceptSize: 'sm',
      sizeScale: 0.68,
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
      sizeScale: 1.12,
      labelVi: `${sh.nameVi} To`,
      labelEn: `Big ${sh.nameEn}`,
    },
    {
      pieceId: `p-${shapeId}-sm`,
      shape: shapeId,
      colorHex: sh.colorHex,
      darkHex: sh.darkHex,
      sizeTag: 'sm',
      sizeScale: 0.68,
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
    promptVoiceKey: bp.promptVoiceKey ?? `prompt_build_${bp.id}`,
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
    successVoiceKey: bp.successVoiceKey ?? `win_build_${bp.id}`,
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
    const targetPool = (level.targetIds as ColorId[]) ?? pool;
    const expanded = [...shuffle(targetPool), ...shuffle(pool)].slice(0, level.roundsCount);
    for (const target of expanded) {
      rounds.push(buildColorQuestion(level.miniGame, target, pool));
    }
    return rounds;
  }

  if (level.miniGame === 'color-party') {
    const pool = (level.poolIds as ColorId[]) ?? COLORS.map((c) => c.id);
    const targetPool = (level.targetIds as ColorId[]) ?? pool;
    const picked = [...shuffle(targetPool), ...shuffle(pool)].slice(0, level.roundsCount);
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

  // Pure Numeral Face Recognition levels (100% zero math)
  const poolNums = (level.poolIds ?? ['1', '2', '3']).map(Number);
  const rawTargets = (level.targetIds ?? level.poolIds ?? ['1', '2', '3']).map(Number);
  const targetNums = [...shuffle(rawTargets), ...shuffle(poolNums)].slice(0, level.roundsCount);
  if (level.miniGame === 'number-party') {
    const kinds: ('find-number' | 'number-balloons' | 'match-number-face')[] = [
      'find-number',
      'number-balloons',
      'match-number-face',
    ];
    targetNums.forEach((target, idx) => {
      rounds.push(buildNumberFaceQuestion(kinds[idx % kinds.length], target, poolNums));
    });
    return rounds;
  }
  for (const target of targetNums) {
    rounds.push(buildNumberFaceQuestion(level.miniGame, target, poolNums));
  }
  return rounds;
}
