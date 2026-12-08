import type { ShapeId, ShapeItem, ShapePieceSpec, ShapeSlotSpec } from '../types/game';

export const SHAPES: ShapeItem[] = [
  {
    id: 'circle',
    nameVi: 'Hình Tròn',
    nameEn: 'Circle',
    exampleVi: 'Mặt trời tròn',
    exampleEn: 'Round Sun',
    colorHex: '#ef4444',
    darkHex: '#b91c1c',
    lightBg: '#fee2e2',
    iconSrc: '/assets/shapes/circle.svg',
    emoji: '🔴',
  },
  {
    id: 'square',
    nameVi: 'Hình Vuông',
    nameEn: 'Square',
    exampleVi: 'Hộp quà vuông',
    exampleEn: 'Gift Box',
    colorHex: '#3b82f6',
    darkHex: '#1d4ed8',
    lightBg: '#dbeafe',
    iconSrc: '/assets/shapes/square.svg',
    emoji: '🟦',
  },
  {
    id: 'triangle',
    nameVi: 'Hình Tam Giác',
    nameEn: 'Triangle',
    exampleVi: 'Mái nhà xinh',
    exampleEn: 'House Roof',
    colorHex: '#f59e0b',
    darkHex: '#b45309',
    lightBg: '#fef3c7',
    iconSrc: '/assets/shapes/triangle.svg',
    emoji: '🔺',
  },
  {
    id: 'rectangle',
    nameVi: 'Hình Chữ Nhật',
    nameEn: 'Rectangle',
    exampleVi: 'Cánh cửa gỗ',
    exampleEn: 'Wooden Door',
    colorHex: '#22c55e',
    darkHex: '#15803d',
    lightBg: '#dcfce7',
    iconSrc: '/assets/shapes/rectangle.svg',
    emoji: '🟩',
  },
  {
    id: 'star',
    nameVi: 'Hình Ngôi Sao',
    nameEn: 'Star',
    exampleVi: 'Sao lấp lánh',
    exampleEn: 'Shining Star',
    colorHex: '#eab308',
    darkHex: '#a16207',
    lightBg: '#fef9c3',
    iconSrc: '/assets/shapes/star.svg',
    emoji: '⭐',
  },
  {
    id: 'heart',
    nameVi: 'Hình Trái Tim',
    nameEn: 'Heart',
    exampleVi: 'Trái tim hồng',
    exampleEn: 'Pink Heart',
    colorHex: '#ec4899',
    darkHex: '#be185d',
    lightBg: '#fce7f3',
    iconSrc: '/assets/shapes/heart.svg',
    emoji: '💖',
  },
  {
    id: 'diamond',
    nameVi: 'Hình Thoi',
    nameEn: 'Diamond',
    exampleVi: 'Cánh diều bay',
    exampleEn: 'Flying Kite',
    colorHex: '#a855f7',
    darkHex: '#7e22ce',
    lightBg: '#f3e8ff',
    iconSrc: '/assets/shapes/diamond.svg',
    emoji: '🔷',
  },
  {
    id: 'oval',
    nameVi: 'Hình Bầu Dục',
    nameEn: 'Oval',
    exampleVi: 'Quả trứng xinh',
    exampleEn: 'Cute Egg',
    colorHex: '#f97316',
    darkHex: '#c2410c',
    lightBg: '#ffedd5',
    iconSrc: '/assets/shapes/oval.svg',
    emoji: '🥚',
  },
];

export const SHAPES_BY_ID: Record<ShapeId, ShapeItem> = Object.fromEntries(
  SHAPES.map((s) => [s.id, s]),
) as Record<ShapeId, ShapeItem>;

export interface ShapeBlueprintDef {
  id:
    | 'house'
    | 'tree'
    | 'train'
    | 'sailboat'
    | 'rocket'
    | 'robot'
    | 'icecream'
    | 'castle'
    | 'car'
    | 'flower'
    | 'fish'
    | 'butterfly'
    | 'snowman'
    | 'crown'
    | 'bird'
    | 'cake'
    | 'truck'
    | 'windmill';
  titleVi: string;
  titleEn: string;
  emoji: string;
  promptVi: string;
  promptEn: string;
  successVi: string;
  successEn: string;
  promptVoiceKey?: string;
  successVoiceKey?: string;
  slots: ShapeSlotSpec[];
  pieces: ShapePieceSpec[];
}

function makePiece(
  pieceId: string,
  shape: ShapeId,
  colorHex?: string,
  darkHex?: string,
): ShapePieceSpec {
  const s = SHAPES_BY_ID[shape];
  return {
    pieceId,
    shape,
    colorHex: colorHex ?? s.colorHex,
    darkHex: darkHex ?? s.darkHex,
    labelVi: s.nameVi,
    labelEn: s.nameEn,
  };
}

export const SHAPE_BLUEPRINTS: Record<ShapeBlueprintDef['id'], ShapeBlueprintDef> = {
  house: {
    id: 'house',
    titleVi: 'Ngôi Nhà Nhỏ',
    titleEn: 'Little House',
    emoji: '🏠',
    promptVi: 'Bé kéo các khối hình để xây Ngôi Nhà Nhỏ nhé!',
    promptEn: 'Drag the shapes to build the Little House!',
    successVi: 'Hoan hô! Ngôi Nhà Nhỏ đẹp quá!',
    successEn: 'Hooray! What a lovely Little House!',
    slots: [
      { slotId: 'house-roof', acceptShape: 'triangle', hintColorHex: '#f59e0b', xPct: 50, yPct: 24, labelVi: 'Mái nhà' },
      { slotId: 'house-wall', acceptShape: 'square', hintColorHex: '#3b82f6', xPct: 50, yPct: 68, labelVi: 'Tường nhà' },
      { slotId: 'house-sun', acceptShape: 'circle', hintColorHex: '#ef4444', xPct: 82, yPct: 24, sizeScale: 0.78, labelVi: 'Mặt trời' },
    ],
    pieces: [
      makePiece('p-house-tri', 'triangle', '#f59e0b', '#b45309'),
      makePiece('p-house-sq', 'square', '#3b82f6', '#1d4ed8'),
      makePiece('p-house-cir', 'circle', '#ef4444', '#b91c1c'),
    ],
  },
  tree: {
    id: 'tree',
    titleVi: 'Cây Thông Xinh',
    titleEn: 'Pine Tree',
    emoji: '🌲',
    promptVi: 'Bé kéo các khối hình để ghép Cây Thông Xinh nhé!',
    promptEn: 'Drag the shapes to build the Pine Tree!',
    successVi: 'Hoan hô! Cây Thông Xinh rực rỡ quá!',
    successEn: 'Hooray! A sparkling Pine Tree!',
    slots: [
      { slotId: 'tree-star', acceptShape: 'star', hintColorHex: '#eab308', xPct: 50, yPct: 18, sizeScale: 0.78, labelVi: 'Ngôi sao' },
      { slotId: 'tree-leaf', acceptShape: 'triangle', hintColorHex: '#22c55e', xPct: 50, yPct: 52, labelVi: 'Tán lá' },
      { slotId: 'tree-trunk', acceptShape: 'rectangle', hintColorHex: '#92400e', xPct: 50, yPct: 82, sizeScale: 0.85, labelVi: 'Thân cây' },
    ],
    pieces: [
      makePiece('p-tree-star', 'star', '#eab308', '#a16207'),
      makePiece('p-tree-tri', 'triangle', '#22c55e', '#15803d'),
      makePiece('p-tree-rect', 'rectangle', '#b45309', '#78350f'),
    ],
  },
  train: {
    id: 'train',
    titleVi: 'Đoàn Tàu Hỏa',
    titleEn: 'Toy Train',
    emoji: '🚂',
    promptVi: 'Bé kéo các khối hình để lắp Đoàn Tàu Hỏa nhé!',
    promptEn: 'Drag the shapes to assemble the Toy Train!',
    successVi: 'Hoan hô! Đoàn Tàu Hỏa xình xịch chạy rồi!',
    successEn: 'Hooray! The Toy Train is ready to roll!',
    slots: [
      { slotId: 'train-cab', acceptShape: 'square', hintColorHex: '#3b82f6', xPct: 28, yPct: 36, labelVi: 'Đầu tàu' },
      { slotId: 'train-body', acceptShape: 'rectangle', hintColorHex: '#22c55e', xPct: 68, yPct: 40, labelVi: 'Toa tàu' },
      { slotId: 'train-wheel1', acceptShape: 'circle', hintColorHex: '#ef4444', xPct: 32, yPct: 78, sizeScale: 0.78, labelVi: 'Bánh xe' },
      { slotId: 'train-wheel2', acceptShape: 'circle', hintColorHex: '#ef4444', xPct: 70, yPct: 78, sizeScale: 0.78, labelVi: 'Bánh xe' },
    ],
    pieces: [
      makePiece('p-train-sq', 'square', '#3b82f6', '#1d4ed8'),
      makePiece('p-train-rect', 'rectangle', '#22c55e', '#15803d'),
      makePiece('p-train-c1', 'circle', '#ef4444', '#b91c1c'),
      makePiece('p-train-c2', 'circle', '#ef4444', '#b91c1c'),
    ],
  },
  sailboat: {
    id: 'sailboat',
    titleVi: 'Thuyền Buồm Ra Khơi',
    titleEn: 'Sailboat',
    emoji: '⛵',
    promptVi: 'Bé kéo các khối hình để ghép Thuyền Buồm nhé!',
    promptEn: 'Drag the shapes to build the Sailboat!',
    successVi: 'Hoan hô! Thuyền Buồm ra khơi thật đẹp!',
    successEn: 'Hooray! The Sailboat is sailing away!',
    slots: [
      { slotId: 'boat-sail', acceptShape: 'triangle', hintColorHex: '#f59e0b', xPct: 48, yPct: 32, labelVi: 'Cánh buồm' },
      { slotId: 'boat-hull', acceptShape: 'rectangle', hintColorHex: '#3b82f6', xPct: 48, yPct: 74, labelVi: 'Thân thuyền' },
      { slotId: 'boat-star', acceptShape: 'star', hintColorHex: '#eab308', xPct: 82, yPct: 24, sizeScale: 0.76, labelVi: 'Sao biển' },
    ],
    pieces: [
      makePiece('p-boat-tri', 'triangle', '#f59e0b', '#b45309'),
      makePiece('p-boat-rect', 'rectangle', '#3b82f6', '#1d4ed8'),
      makePiece('p-boat-star', 'star', '#eab308', '#a16207'),
    ],
  },
  rocket: {
    id: 'rocket',
    titleVi: 'Tên Lửa Vũ Trụ',
    titleEn: 'Space Rocket',
    emoji: '🚀',
    promptVi: 'Bé kéo các khối hình chế tạo Tên Lửa Vũ Trụ nhé!',
    promptEn: 'Drag the shapes to build the Space Rocket!',
    successVi: 'Hoan hô! Tên Lửa Vũ Trụ bay lên cao rồi!',
    successEn: 'Hooray! Blast off Space Rocket!',
    slots: [
      { slotId: 'rocket-nose', acceptShape: 'triangle', hintColorHex: '#ef4444', xPct: 50, yPct: 20, labelVi: 'Mũi tên lửa' },
      { slotId: 'rocket-body', acceptShape: 'square', hintColorHex: '#3b82f6', xPct: 50, yPct: 56, labelVi: 'Thân tên lửa' },
      { slotId: 'rocket-win', acceptShape: 'circle', hintColorHex: '#eab308', xPct: 19, yPct: 56, sizeScale: 0.78, labelVi: 'Hành tinh' },
      { slotId: 'rocket-flame', acceptShape: 'diamond', hintColorHex: '#f97316', xPct: 81, yPct: 56, sizeScale: 0.78, labelVi: 'Ngôi sao' },
    ],
    pieces: [
      makePiece('p-rock-tri', 'triangle', '#ef4444', '#b91c1c'),
      makePiece('p-rock-sq', 'square', '#3b82f6', '#1d4ed8'),
      makePiece('p-rock-cir', 'circle', '#eab308', '#a16207'),
      makePiece('p-rock-dia', 'diamond', '#f97316', '#c2410c'),
    ],
  },
  robot: {
    id: 'robot',
    titleVi: 'Bạn Robot Vui Nhộn',
    titleEn: 'Friendly Robot',
    emoji: '🤖',
    promptVi: 'Bé kéo các khối hình lắp ghép Bạn Robot nhé!',
    promptEn: 'Drag the shapes to assemble the Friendly Robot!',
    successVi: 'Hoan hô! Bạn Robot chào bé rồi kìa!',
    successEn: 'Hooray! Friendly Robot says hello!',
    slots: [
      { slotId: 'robo-head', acceptShape: 'square', hintColorHex: '#3b82f6', xPct: 50, yPct: 24, sizeScale: 0.86, labelVi: 'Đầu Robot' },
      { slotId: 'robo-body', acceptShape: 'rectangle', hintColorHex: '#22c55e', xPct: 50, yPct: 68, labelVi: 'Thân Robot' },
      { slotId: 'robo-heart', acceptShape: 'heart', hintColorHex: '#ec4899', xPct: 82, yPct: 48, sizeScale: 0.78, labelVi: 'Trái tim' },
    ],
    pieces: [
      makePiece('p-robo-sq', 'square', '#3b82f6', '#1d4ed8'),
      makePiece('p-robo-rect', 'rectangle', '#22c55e', '#15803d'),
      makePiece('p-robo-heart', 'heart', '#ec4899', '#be185d'),
    ],
  },
  icecream: {
    id: 'icecream',
    titleVi: 'Cây Kem Mát Lạnh',
    titleEn: 'Sweet Ice Cream',
    emoji: '🍦',
    promptVi: 'Bé kéo các khối hình tạo thành Cây Kem Mát Lạnh nhé!',
    promptEn: 'Drag the shapes to make a Sweet Ice Cream!',
    successVi: 'Hoan hô! Cây Kem Mát Lạnh ngon tuyệt!',
    successEn: 'Hooray! Yummy Sweet Ice Cream!',
    slots: [
      { slotId: 'ice-scoop', acceptShape: 'circle', hintColorHex: '#ec4899', xPct: 50, yPct: 26, labelVi: 'Viên kem' },
      { slotId: 'ice-cone', acceptShape: 'diamond', hintColorHex: '#f59e0b', xPct: 50, yPct: 72, labelVi: 'Ốc quế' },
      { slotId: 'ice-top', acceptShape: 'heart', hintColorHex: '#ef4444', xPct: 82, yPct: 26, sizeScale: 0.76, labelVi: 'Kẹo tim' },
    ],
    pieces: [
      makePiece('p-ice-cir', 'circle', '#ec4899', '#be185d'),
      makePiece('p-ice-dia', 'diamond', '#f59e0b', '#b45309'),
      makePiece('p-ice-heart', 'heart', '#ef4444', '#b91c1c'),
    ],
  },
  castle: {
    id: 'castle',
    titleVi: 'Lâu Đài Cổ Tích',
    titleEn: 'Fairy Castle',
    emoji: '🏰',
    promptVi: 'Bé kéo các khối hình xây Lâu Đài Cổ Tích nhé!',
    promptEn: 'Drag the shapes to build the Fairy Castle!',
    successVi: 'Hoan hô! Lâu Đài Cổ Tích thật lung linh!',
    successEn: 'Hooray! What a magical Fairy Castle!',
    slots: [
      { slotId: 'cas-top', acceptShape: 'star', hintColorHex: '#eab308', xPct: 50, yPct: 18, sizeScale: 0.76, labelVi: 'Ngôi sao' },
      { slotId: 'cas-roof', acceptShape: 'triangle', hintColorHex: '#a855f7', xPct: 26, yPct: 42, sizeScale: 0.85, labelVi: 'Chóp tháp' },
      { slotId: 'cas-wall', acceptShape: 'square', hintColorHex: '#3b82f6', xPct: 50, yPct: 74, labelVi: 'Tường thành' },
      { slotId: 'cas-egg', acceptShape: 'oval', hintColorHex: '#f97316', xPct: 76, yPct: 44, sizeScale: 0.82, labelVi: 'Cửa vòm' },
    ],
    pieces: [
      makePiece('p-cas-star', 'star', '#eab308', '#a16207'),
      makePiece('p-cas-tri', 'triangle', '#a855f7', '#7e22ce'),
      makePiece('p-cas-sq', 'square', '#3b82f6', '#1d4ed8'),
      makePiece('p-cas-oval', 'oval', '#f97316', '#c2410c'),
    ],
  },
  car: {
    id: 'car',
    titleVi: 'Ô Tô Nhỏ',
    titleEn: 'Little Car',
    emoji: '🚗',
    promptVi: 'Bé kéo các khối hình lắp ghép Ô Tô Nhỏ nhé!',
    promptEn: 'Drag the shapes to build the Little Car!',
    successVi: 'Hoan hô! Ô Tô Nhỏ lăn bánh thật nhanh!',
    successEn: 'Hooray! The Little Car is zooming!',
    promptVoiceKey: 'prompt_shape_multi',
    successVoiceKey: 'win_shape_multi',
    slots: [
      { slotId: 'car-cab', acceptShape: 'square', hintColorHex: '#3b82f6', xPct: 50, yPct: 26, sizeScale: 0.82, labelVi: 'Mui xe' },
      { slotId: 'car-body', acceptShape: 'rectangle', hintColorHex: '#ef4444', xPct: 50, yPct: 56, labelVi: 'Thân xe' },
      { slotId: 'car-w1', acceptShape: 'circle', hintColorHex: '#1e293b', xPct: 28, yPct: 80, sizeScale: 0.74, labelVi: 'Bánh trước' },
      { slotId: 'car-w2', acceptShape: 'circle', hintColorHex: '#1e293b', xPct: 72, yPct: 80, sizeScale: 0.74, labelVi: 'Bánh sau' },
    ],
    pieces: [
      makePiece('p-car-sq', 'square', '#3b82f6', '#1d4ed8'),
      makePiece('p-car-rect', 'rectangle', '#ef4444', '#b91c1c'),
      makePiece('p-car-c1', 'circle', '#334155', '#0f172a'),
      makePiece('p-car-c2', 'circle', '#334155', '#0f172a'),
    ],
  },
  flower: {
    id: 'flower',
    titleVi: 'Bông Hoa Xinh',
    titleEn: 'Pretty Flower',
    emoji: '🌸',
    promptVi: 'Bé kéo các khối hình ghép thành Bông Hoa Xinh nhé!',
    promptEn: 'Drag the shapes to make a Pretty Flower!',
    successVi: 'Hoan hô! Bông Hoa Xinh nở rộ rồi!',
    successEn: 'Hooray! The Pretty Flower bloomed!',
    promptVoiceKey: 'prompt_shape_multi',
    successVoiceKey: 'win_shape_multi',
    slots: [
      { slotId: 'fl-petal', acceptShape: 'heart', hintColorHex: '#ec4899', xPct: 50, yPct: 20, sizeScale: 0.8, labelVi: 'Cánh hoa' },
      { slotId: 'fl-center', acceptShape: 'circle', hintColorHex: '#eab308', xPct: 50, yPct: 48, sizeScale: 0.8, labelVi: 'Nhụy hoa' },
      { slotId: 'fl-leaf', acceptShape: 'oval', hintColorHex: '#22c55e', xPct: 80, yPct: 68, sizeScale: 0.78, labelVi: 'Chiếc lá' },
      { slotId: 'fl-stem', acceptShape: 'rectangle', hintColorHex: '#16a34a', xPct: 50, yPct: 80, sizeScale: 0.82, labelVi: 'Cành hoa' },
    ],
    pieces: [
      makePiece('p-fl-heart', 'heart', '#ec4899', '#be185d'),
      makePiece('p-fl-cir', 'circle', '#eab308', '#a16207'),
      makePiece('p-fl-oval', 'oval', '#22c55e', '#15803d'),
      makePiece('p-fl-rect', 'rectangle', '#16a34a', '#166534'),
    ],
  },
  fish: {
    id: 'fish',
    titleVi: 'Cá Con Bơi Lội',
    titleEn: 'Swimming Fish',
    emoji: '🐟',
    promptVi: 'Bé kéo các khối hình ghép bạn Cá Con nhé!',
    promptEn: 'Drag the shapes to build the Swimming Fish!',
    successVi: 'Hoan hô! Cá Con bơi tung tăng thật vui!',
    successEn: 'Hooray! The Swimming Fish is splashing!',
    promptVoiceKey: 'prompt_shape_multi',
    successVoiceKey: 'win_shape_multi',
    slots: [
      { slotId: 'fish-body', acceptShape: 'oval', hintColorHex: '#3b82f6', xPct: 44, yPct: 56, labelVi: 'Thân cá' },
      { slotId: 'fish-tail', acceptShape: 'triangle', hintColorHex: '#f59e0b', xPct: 80, yPct: 56, sizeScale: 0.85, labelVi: 'Đuôi cá' },
      { slotId: 'fish-bubble', acceptShape: 'circle', hintColorHex: '#06b6d4', xPct: 20, yPct: 24, sizeScale: 0.74, labelVi: 'Bong bóng' },
    ],
    pieces: [
      makePiece('p-fish-oval', 'oval', '#3b82f6', '#1d4ed8'),
      makePiece('p-fish-tri', 'triangle', '#f59e0b', '#b45309'),
      makePiece('p-fish-cir', 'circle', '#06b6d4', '#0e7490'),
    ],
  },
  butterfly: {
    id: 'butterfly',
    titleVi: 'Bướm Xinh Rực Rỡ',
    titleEn: 'Colorful Butterfly',
    emoji: '🦋',
    promptVi: 'Bé kéo các khối hình ghép bạn Bướm Xinh nhé!',
    promptEn: 'Drag the shapes to build the Colorful Butterfly!',
    successVi: 'Hoan hô! Bướm Xinh vỗ cánh bay cao rồi!',
    successEn: 'Hooray! The Colorful Butterfly is flying!',
    promptVoiceKey: 'prompt_shape_multi',
    successVoiceKey: 'win_shape_multi',
    slots: [
      { slotId: 'bf-body', acceptShape: 'oval', hintColorHex: '#8b5cf6', xPct: 50, yPct: 54, sizeScale: 0.84, labelVi: 'Thân bướm' },
      { slotId: 'bf-wing1', acceptShape: 'heart', hintColorHex: '#ec4899', xPct: 20, yPct: 46, sizeScale: 0.84, labelVi: 'Cánh trái' },
      { slotId: 'bf-wing2', acceptShape: 'diamond', hintColorHex: '#f97316', xPct: 80, yPct: 46, sizeScale: 0.84, labelVi: 'Cánh phải' },
      { slotId: 'bf-star', acceptShape: 'star', hintColorHex: '#eab308', xPct: 50, yPct: 18, sizeScale: 0.74, labelVi: 'Sao lấp lánh' },
    ],
    pieces: [
      makePiece('p-bf-oval', 'oval', '#8b5cf6', '#6d28d9'),
      makePiece('p-bf-heart', 'heart', '#ec4899', '#be185d'),
      makePiece('p-bf-dia', 'diamond', '#f97316', '#c2410c'),
      makePiece('p-bf-star', 'star', '#eab308', '#a16207'),
    ],
  },
  snowman: {
    id: 'snowman',
    titleVi: 'Người Tuyết Vui Vẻ',
    titleEn: 'Happy Snowman',
    emoji: '⛄',
    promptVi: 'Bé kéo các khối hình nặn Người Tuyết nhé!',
    promptEn: 'Drag the shapes to build the Happy Snowman!',
    successVi: 'Hoan hô! Người Tuyết cười tươi quá!',
    successEn: 'Hooray! The Happy Snowman is smiling!',
    promptVoiceKey: 'prompt_shape_multi',
    successVoiceKey: 'win_shape_multi',
    slots: [
      { slotId: 'sm-hat', acceptShape: 'triangle', hintColorHex: '#ef4444', xPct: 50, yPct: 18, sizeScale: 0.76, labelVi: 'Chiếc mũ' },
      { slotId: 'sm-head', acceptShape: 'circle', hintColorHex: '#38bdf8', xPct: 50, yPct: 46, sizeScale: 0.8, labelVi: 'Đầu tuyết' },
      { slotId: 'sm-belly', acceptShape: 'oval', hintColorHex: '#0ea5e9', xPct: 50, yPct: 78, sizeScale: 0.92, labelVi: 'Thân tuyết' },
    ],
    pieces: [
      makePiece('p-sm-tri', 'triangle', '#ef4444', '#b91c1c'),
      makePiece('p-sm-cir', 'circle', '#38bdf8', '#0284c7'),
      makePiece('p-sm-oval', 'oval', '#0ea5e9', '#0369a1'),
    ],
  },
  crown: {
    id: 'crown',
    titleVi: 'Vương Miện Vàng',
    titleEn: 'Golden Crown',
    emoji: '👑',
    promptVi: 'Bé kéo các khối hình ghép Vương Miện Vàng nhé!',
    promptEn: 'Drag the shapes to build the Golden Crown!',
    successVi: 'Hoan hô! Vương Miện Vàng lấp lánh quá!',
    successEn: 'Hooray! What a shiny Golden Crown!',
    promptVoiceKey: 'prompt_shape_multi',
    successVoiceKey: 'win_shape_multi',
    slots: [
      { slotId: 'cr-star', acceptShape: 'star', hintColorHex: '#eab308', xPct: 50, yPct: 22, sizeScale: 0.78, labelVi: 'Ngôi sao' },
      { slotId: 'cr-tri', acceptShape: 'triangle', hintColorHex: '#f59e0b', xPct: 22, yPct: 38, sizeScale: 0.8, labelVi: 'Đỉnh trái' },
      { slotId: 'cr-dia', acceptShape: 'diamond', hintColorHex: '#a855f7', xPct: 78, yPct: 38, sizeScale: 0.8, labelVi: 'Viên ngọc' },
      { slotId: 'cr-base', acceptShape: 'rectangle', hintColorHex: '#eab308', xPct: 50, yPct: 74, labelVi: 'Vành mũ' },
    ],
    pieces: [
      makePiece('p-cr-star', 'star', '#eab308', '#a16207'),
      makePiece('p-cr-tri', 'triangle', '#f59e0b', '#b45309'),
      makePiece('p-cr-dia', 'diamond', '#a855f7', '#7e22ce'),
      makePiece('p-cr-rect', 'rectangle', '#eab308', '#a16207'),
    ],
  },
  bird: {
    id: 'bird',
    titleVi: 'Chim Nhỏ Hót Vang',
    titleEn: 'Singing Bird',
    emoji: '🐦',
    promptVi: 'Bé kéo các khối hình ghép bạn Chim Nhỏ nhé!',
    promptEn: 'Drag the shapes to build the Singing Bird!',
    successVi: 'Hoan hô! Chim Nhỏ hót líu lo thật vui!',
    successEn: 'Hooray! The Singing Bird is chirping!',
    promptVoiceKey: 'prompt_shape_multi',
    successVoiceKey: 'win_shape_multi',
    slots: [
      { slotId: 'bird-head', acceptShape: 'circle', hintColorHex: '#ef4444', xPct: 30, yPct: 34, sizeScale: 0.82, labelVi: 'Đầu chim' },
      { slotId: 'bird-body', acceptShape: 'oval', hintColorHex: '#3b82f6', xPct: 58, yPct: 62, labelVi: 'Thân chim' },
      { slotId: 'bird-wing', acceptShape: 'triangle', hintColorHex: '#eab308', xPct: 78, yPct: 30, sizeScale: 0.78, labelVi: 'Cánh chim' },
    ],
    pieces: [
      makePiece('p-bird-cir', 'circle', '#ef4444', '#b91c1c'),
      makePiece('p-bird-oval', 'oval', '#3b82f6', '#1d4ed8'),
      makePiece('p-bird-tri', 'triangle', '#eab308', '#a16207'),
    ],
  },
  cake: {
    id: 'cake',
    titleVi: 'Bánh Sinh Nhật',
    titleEn: 'Birthday Cake',
    emoji: '🎂',
    promptVi: 'Bé kéo các khối hình trang trí Bánh Sinh Nhật nhé!',
    promptEn: 'Drag the shapes to make a Birthday Cake!',
    successVi: 'Hoan hô! Bánh Sinh Nhật ngọt ngào quá!',
    successEn: 'Hooray! What a sweet Birthday Cake!',
    promptVoiceKey: 'prompt_shape_multi',
    successVoiceKey: 'win_shape_multi',
    slots: [
      { slotId: 'cake-top', acceptShape: 'heart', hintColorHex: '#ec4899', xPct: 50, yPct: 18, sizeScale: 0.76, labelVi: 'Kẹo tim' },
      { slotId: 'cake-mid', acceptShape: 'square', hintColorHex: '#f59e0b', xPct: 50, yPct: 48, sizeScale: 0.82, labelVi: 'Tầng trên' },
      { slotId: 'cake-bot', acceptShape: 'rectangle', hintColorHex: '#ef4444', xPct: 50, yPct: 80, labelVi: 'Tầng dưới' },
    ],
    pieces: [
      makePiece('p-cake-heart', 'heart', '#ec4899', '#be185d'),
      makePiece('p-cake-sq', 'square', '#f59e0b', '#b45309'),
      makePiece('p-cake-rect', 'rectangle', '#ef4444', '#b91c1c'),
    ],
  },
  truck: {
    id: 'truck',
    titleVi: 'Xe Tải Vui Nhộn',
    titleEn: 'Happy Truck',
    emoji: '🚚',
    promptVi: 'Bé kéo các khối hình lắp ghép Xe Tải Vui Nhộn nhé!',
    promptEn: 'Drag the shapes to build the Happy Truck!',
    successVi: 'Hoan hô! Xe Tải Vui Nhộn sẵn sàng chở hàng!',
    successEn: 'Hooray! The Happy Truck is ready to roll!',
    promptVoiceKey: 'prompt_shape_multi',
    successVoiceKey: 'win_shape_multi',
    slots: [
      { slotId: 'trk-cab', acceptShape: 'square', hintColorHex: '#f97316', xPct: 26, yPct: 44, sizeScale: 0.84, labelVi: 'Đầu xe' },
      { slotId: 'trk-cargo', acceptShape: 'rectangle', hintColorHex: '#22c55e', xPct: 66, yPct: 42, labelVi: 'Thùng xe' },
      { slotId: 'trk-w1', acceptShape: 'circle', hintColorHex: '#334155', xPct: 28, yPct: 78, sizeScale: 0.74, labelVi: 'Bánh trước' },
      { slotId: 'trk-w2', acceptShape: 'circle', hintColorHex: '#334155', xPct: 70, yPct: 78, sizeScale: 0.74, labelVi: 'Bánh sau' },
    ],
    pieces: [
      makePiece('p-trk-sq', 'square', '#f97316', '#c2410c'),
      makePiece('p-trk-rect', 'rectangle', '#22c55e', '#15803d'),
      makePiece('p-trk-c1', 'circle', '#334155', '#0f172a'),
      makePiece('p-trk-c2', 'circle', '#334155', '#0f172a'),
    ],
  },
  windmill: {
    id: 'windmill',
    titleVi: 'Cối Xay Gió',
    titleEn: 'Happy Windmill',
    emoji: '🏡',
    promptVi: 'Bé kéo các khối hình xây Cối Xay Gió nhé!',
    promptEn: 'Drag the shapes to build the Happy Windmill!',
    successVi: 'Hoan hô! Cối Xay Gió quay đều trong gió!',
    successEn: 'Hooray! The Happy Windmill is spinning!',
    promptVoiceKey: 'prompt_shape_multi',
    successVoiceKey: 'win_shape_multi',
    slots: [
      { slotId: 'wm-vane', acceptShape: 'star', hintColorHex: '#eab308', xPct: 22, yPct: 28, sizeScale: 0.82, labelVi: 'Cánh quạt' },
      { slotId: 'wm-roof', acceptShape: 'triangle', hintColorHex: '#ef4444', xPct: 58, yPct: 24, sizeScale: 0.84, labelVi: 'Mái nhà' },
      { slotId: 'wm-tower', acceptShape: 'rectangle', hintColorHex: '#a855f7', xPct: 58, yPct: 68, labelVi: 'Thân tháp' },
    ],
    pieces: [
      makePiece('p-wm-star', 'star', '#eab308', '#a16207'),
      makePiece('p-wm-tri', 'triangle', '#ef4444', '#b91c1c'),
      makePiece('p-wm-rect', 'rectangle', '#a855f7', '#7e22ce'),
    ],
  },
};
