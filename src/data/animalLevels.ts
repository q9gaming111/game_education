import { ANIMALS, ANIMALS_BY_ID } from './animals';
import type {
  AnimalHabitat,
  AnimalId,
  FoodGroupId,
  LevelConfig,
  MiniGameType,
  RoundOption,
  RoundQuestion,
} from '../types/game';

export interface AnimalChapterMeta {
  id: number;
  startOrder: number;
  endOrder: number;
  titleVi: string;
  titleEn: string;
  emoji: string;
  bannerBg: string;
  accentHex: string;
}

export const ANIMAL_CHAPTERS: AnimalChapterMeta[] = [
  { id: 1, startOrder: 1, endOrder: 10, titleVi: 'Nông Trại Thân Quen', titleEn: 'Friendly Farm', emoji: '🏡', bannerBg: 'bg-emerald-600', accentHex: '#059669' },
  { id: 2, startOrder: 11, endOrder: 20, titleVi: 'Thảo Nguyên Rộng Lớn', titleEn: 'Wild Savanna', emoji: '🦁', bannerBg: 'bg-amber-600', accentHex: '#d97706' },
  { id: 3, startOrder: 21, endOrder: 30, titleVi: 'Rừng Xanh Bí Ẩn', titleEn: 'Mysterious Forest', emoji: '🌳', bannerBg: 'bg-green-700', accentHex: '#15803d' },
  { id: 4, startOrder: 31, endOrder: 40, titleVi: 'Bạn Nhỏ Đáng Yêu', titleEn: 'Cute Woodland Friends', emoji: '🐨', bannerBg: 'bg-teal-600', accentHex: '#0d9488' },
  { id: 5, startOrder: 41, endOrder: 50, titleVi: 'Đôi Cánh Bầu Trời', titleEn: 'Wings of the Sky', emoji: '🦜', bannerBg: 'bg-sky-600', accentHex: '#0284c7' },
  { id: 6, startOrder: 51, endOrder: 60, titleVi: 'Khám Phá Đại Dương', titleEn: 'Deep Blue Ocean', emoji: '🐬', bannerBg: 'bg-blue-600', accentHex: '#2563eb' },
  { id: 7, startOrder: 61, endOrder: 70, titleVi: 'Rạn San Hô & Bờ Biển', titleEn: 'Coral Reef & Shore', emoji: '🐙', bannerBg: 'bg-cyan-600', accentHex: '#0891b2' },
  { id: 8, startOrder: 71, endOrder: 80, titleVi: 'Khu Vườn Côn Trùng', titleEn: 'Garden Bugs & Reptiles', emoji: '🦋', bannerBg: 'bg-lime-600', accentHex: '#65a30d' },
  { id: 9, startOrder: 81, endOrder: 90, titleVi: 'Ai Sống Ở Đâu & Ăn Gì?', titleEn: 'Habitats & Favorite Foods', emoji: '🥕', bannerBg: 'bg-orange-600', accentHex: '#ea580c' },
  { id: 10, startOrder: 91, endOrder: 100, titleVi: 'Nhà Thám Hiểm Muôn Loài', titleEn: 'Grand Animal Safari', emoji: '🏆', bannerBg: 'bg-purple-600', accentHex: '#9333ea' },
];

export const HABITAT_CLUES: Record<
  AnimalHabitat,
  { id: AnimalHabitat; titleVi: string; titleEn: string; emoji: string; bgClass: string; promptVi: string; promptEn: string }
> = {
  farm: {
    id: 'farm',
    titleVi: 'Nông Trại Vui Vẻ',
    titleEn: 'Happy Farm',
    emoji: '🏡',
    bgClass: 'bg-amber-200 border-amber-500 text-amber-950',
    promptVi: 'Đố bé, bạn thú nào sống ở Nông Trại nhỉ?',
    promptEn: 'Which animal lives on the Farm?',
  },
  wild: {
    id: 'wild',
    titleVi: 'Rừng Xanh Hoang Dã',
    titleEn: 'Wild Forest',
    emoji: '🌳',
    bgClass: 'bg-emerald-200 border-emerald-600 text-emerald-950',
    promptVi: 'Đố bé, bạn thú nào sống ở Rừng Xanh nhỉ?',
    promptEn: 'Which animal lives in the Wild Forest?',
  },
  water: {
    id: 'water',
    titleVi: 'Đại Dương Xanh',
    titleEn: 'Blue Ocean',
    emoji: '🌊',
    bgClass: 'bg-sky-200 border-sky-600 text-sky-950',
    promptVi: 'Đố bé, bạn nào sống ở Dưới Biển nhỉ?',
    promptEn: 'Which animal lives in the Ocean?',
  },
  sky: {
    id: 'sky',
    titleVi: 'Bầu Trời Cao',
    titleEn: 'High Sky',
    emoji: '☁️',
    bgClass: 'bg-indigo-200 border-indigo-500 text-indigo-950',
    promptVi: 'Đố bé, bạn nào bay lượn trên Bầu Trời nhỉ?',
    promptEn: 'Which bird lives in the Sky?',
  },
  insect: {
    id: 'insect',
    titleVi: 'Vườn Hoa Nhỏ',
    titleEn: 'Flower Garden',
    emoji: '🌸',
    bgClass: 'bg-lime-200 border-lime-600 text-lime-950',
    promptVi: 'Đố bé, bạn côn trùng nào sống trong Vườn Hoa nhỉ?',
    promptEn: 'Which little bug lives in the Garden?',
  },
};

export const FOOD_CLUES: Record<
  FoodGroupId,
  { id: FoodGroupId; titleVi: string; titleEn: string; emoji: string; promptVi: string; promptEn: string }
> = {
  bone: { id: 'bone', titleVi: 'Khúc Xương Ngon', titleEn: 'Tasty Bone', emoji: '🦴', promptVi: 'Bạn thú nào rất thích gặm khúc xương nhỉ?', promptEn: 'Which animal loves chewing a bone?' },
  carrot: { id: 'carrot', titleVi: 'Củ Cà Rốt Giòn', titleEn: 'Crunchy Carrot', emoji: '🥕', promptVi: 'Bạn thú nào thích ăn củ cà rốt giòn ngọt nhỉ?', promptEn: 'Which animal loves crunchy carrots?' },
  banana: { id: 'banana', titleVi: 'Quả Chuối Vàng', titleEn: 'Sweet Banana', emoji: '🍌', promptVi: 'Bạn thú nào thích ăn quả chuối vàng thơm nhỉ?', promptEn: 'Which animal loves yummy bananas?' },
  bamboo: { id: 'bamboo', titleVi: 'Lá Tre Trúc Xanh', titleEn: 'Green Bamboo', emoji: '🎋', promptVi: 'Bạn thú nào thích gặm lá tre trúc xanh nhỉ?', promptEn: 'Which animal loves eating bamboo?' },
  honey: { id: 'honey', titleVi: 'Mật Hoa Ngọt', titleEn: 'Sweet Honey', emoji: '🍯', promptVi: 'Bạn nào thích mật hoa ngọt lịm nhỉ?', promptEn: 'Which animal loves sweet honey?' },
  grass: { id: 'grass', titleVi: 'Cỏ Non Xanh', titleEn: 'Fresh Grass', emoji: '🌿', promptVi: 'Bạn thú nào thích ăn cỏ non xanh mướt nhỉ?', promptEn: 'Which animal loves eating fresh green grass?' },
  fish: { id: 'fish', titleVi: 'Cá Tươi Ngon', titleEn: 'Fresh Fish', emoji: '🐟', promptVi: 'Bạn nào thích ăn cá tươi ngon nhỉ?', promptEn: 'Which animal loves eating fresh fish?' },
  seed: { id: 'seed', titleVi: 'Hạt Thóc Vàng', titleEn: 'Golden Seeds', emoji: '🌾', promptVi: 'Bạn nào thích mổ hạt thóc và hạt ngũ cốc nhỉ?', promptEn: 'Which animal loves pecking seeds and grains?' },
};

export interface TraitRiddleDef {
  key: string;
  targetId: AnimalId;
  emoji: string;
  titleVi: string;
  titleEn: string;
  promptVi: string;
  promptEn: string;
  excludeIds?: AnimalId[];
}

export const TRAIT_RIDDLES: TraitRiddleDef[] = [
  { key: 'neck', targetId: 'giraffe', emoji: '🌳', titleVi: 'Cổ siêu dài', titleEn: 'Super Long Neck', promptVi: 'Bạn thú nào có cái cổ thật dài vươn tới ngọn cây?', promptEn: 'Which animal has a super long neck?', excludeIds: ['ostrich', 'flamingo', 'swan'] },
  { key: 'trunk', targetId: 'elephant', emoji: '💦', titleVi: 'Vòi phun nước', titleEn: 'Water Trunk', promptVi: 'Bạn thú nào có cái vòi dài phun nước rất vui?', promptEn: 'Which animal has a long trunk to spray water?' },
  { key: 'stripes', targetId: 'zebra', emoji: '🦓', titleVi: 'Áo sọc đen trắng', titleEn: 'Black & White Stripes', promptVi: 'Bạn thú nào mặc áo sọc đen trắng thật nổi bật?', promptEn: 'Which animal has black and white stripes?', excludeIds: ['tiger', 'skunk', 'panda'] },
  { key: 'mane', targetId: 'lion', emoji: '👑', titleVi: 'Chúa tể rừng xanh', titleEn: 'Jungle King', promptVi: 'Bạn nào có bờm lớn là chúa tể rừng xanh?', promptEn: 'Which animal has a big mane as king of the jungle?', excludeIds: ['tiger', 'leopard'] },
  { key: 'pouch', targetId: 'kangaroo', emoji: '🦘', titleVi: 'Túi trước bụng', titleEn: 'Belly Pouch', promptVi: 'Bạn nào có chiếc túi trước bụng và nhảy lò cò?', promptEn: 'Which animal has a pouch and hops high?', excludeIds: ['rabbit', 'frog'] },
  { key: 'eight_arms', targetId: 'octopus', emoji: '🌊', titleVi: 'Tám chiếc xúc tu', titleEn: 'Eight Arms', promptVi: 'Bạn biển nào có tám cái xúc tu mềm mại?', promptEn: 'Which ocean animal has eight wiggly arms?', excludeIds: ['squid', 'jellyfish'] },
  { key: 'pink_bird', targetId: 'flamingo', emoji: '🩰', titleVi: 'Lông hồng đứng 1 chân', titleEn: 'Pink & One Leg', promptVi: 'Bạn chim nào có bộ lông màu hồng đứng một chân?', promptEn: 'Which pink bird stands on one leg?', excludeIds: ['swan', 'peacock'] },
  { key: 'fan_tail', targetId: 'peacock', emoji: '🦚', titleVi: 'Đuôi xòe như quạt', titleEn: 'Fan Tail', promptVi: 'Bạn chim nào xòe đuôi rực rỡ như chiếc quạt?', promptEn: 'Which bird spreads a colorful fan tail?', excludeIds: ['turkey', 'parrot'] },
  { key: 'spines', targetId: 'hedgehog', emoji: '🌰', titleVi: 'Lông gai tròn xoe', titleEn: 'Spiky Back', promptVi: 'Bạn nhỏ nào có bộ lông gai tròn xoe trên lưng?', promptEn: 'Which little animal has spiky quills on its back?' },
  { key: 'hump', targetId: 'camel', emoji: '🏜️', titleVi: 'Bướu trên sa mạc', titleEn: 'Desert Hump', promptVi: 'Bạn nào có chiếc bướu trên lưng đi trên sa mạc?', promptEn: 'Which animal has a hump and walks in the desert?', excludeIds: ['llama', 'horse'] },
  { key: 'slow', targetId: 'sloth', emoji: '😴', titleVi: 'Chậm rãi trên cây', titleEn: 'Slow Climber', promptVi: 'Bạn nào treo mình bò thật chậm trên cành cây?', promptEn: 'Which sleepy animal moves very slowly in trees?', excludeIds: ['snail', 'turtle', 'koala'] },
  { key: 'color_change', targetId: 'chameleon', emoji: '🎨', titleVi: 'Biết đổi màu da', titleEn: 'Color Changer', promptVi: 'Bạn nào có tài đổi màu da giống màu lá cây?', promptEn: 'Which lizard can change its skin color?', excludeIds: ['frog', 'snake', 'crocodile'] },
  { key: 'glow', targetId: 'firefly', emoji: '✨', titleVi: 'Đuôi phát sáng', titleEn: 'Glowing Tail', promptVi: 'Bạn côn trùng nào có chiếc đuôi phát sáng ban đêm?', promptEn: 'Which bug glows brightly at night?', excludeIds: ['bee', 'dragonfly'] },
  { key: 'tusks', targetId: 'walrus', emoji: '❄️', titleVi: 'Hai ngà trắng dài', titleEn: 'Long White Tusks', promptVi: 'Bạn biển nào có hai chiếc ngà trắng dài ở vùng băng?', promptEn: 'Which sea animal has two long white tusks?', excludeIds: ['elephant', 'seal', 'boar'] },
  { key: 'woodpecker', targetId: 'woodpecker', emoji: '🪵', titleVi: 'Gõ mỏ cốc cốc', titleEn: 'Tree Tapper', promptVi: 'Bạn chim nào gõ mỏ cốc cốc vào thân cây?', promptEn: 'Which bird taps on tree trunks with its beak?', excludeIds: ['toucan', 'parrot'] },
  { key: 'pincers', targetId: 'crab', emoji: '🏖️', titleVi: 'Hai càng đi ngang', titleEn: 'Sideways Claws', promptVi: 'Bạn biển nào có hai chiếc càng kẹp đi ngang?', promptEn: 'Which sea animal walks sideways with two claws?', excludeIds: ['lobster', 'scorpion', 'shrimp'] },
  { key: 'web', targetId: 'spider', emoji: '🕸️', titleVi: 'Giăng mạng tơ tròn', titleEn: 'Silky Web', promptVi: 'Bạn nhỏ nào biết giăng tơ tạo thành mạng tròn?', promptEn: 'Which little critter spins a silky web?' },
  { key: 'big_beak', targetId: 'toucan', emoji: '🌈', titleVi: 'Chiếc mỏ cam siêu to', titleEn: 'Giant Orange Beak', promptVi: 'Bạn chim rừng nào có chiếc mỏ cam vàng siêu lớn?', promptEn: 'Which tropical bird has a giant bright orange beak?', excludeIds: ['parrot', 'duck'] },
  { key: 'arctic_bear', targetId: 'polar_bear', emoji: '🧊', titleVi: 'Gấu trắng Bắc Cực', titleEn: 'White Arctic Bear', promptVi: 'Bạn gấu nào có bộ lông trắng muốt sống ở Bắc Cực?', promptEn: 'Which white bear lives on the icy Arctic snow?', excludeIds: ['bear', 'panda', 'koala'] },
  { key: 'bamboo_bear', targetId: 'panda', emoji: '🎋', titleVi: 'Gấu đen trắng ăn trúc', titleEn: 'Bamboo Bear', promptVi: 'Bạn gấu nào có bộ lông đen trắng rất thích ăn tre trúc?', promptEn: 'Which black and white bear loves bamboo?', excludeIds: ['bear', 'polar_bear', 'red_panda'] },
];

const CHAPTER_SPECIES: Record<number, AnimalId[]> = {
  1: ['dog', 'cat', 'chicken', 'duck', 'cow', 'pig', 'horse', 'sheep', 'rabbit', 'goat', 'rooster', 'chick', 'turkey', 'goose', 'donkey', 'buffalo', 'camel', 'llama', 'hamster', 'mouse'],
  2: ['lion', 'tiger', 'elephant', 'giraffe', 'zebra', 'cheetah', 'leopard', 'rhino', 'hippo', 'camel', 'horse', 'donkey'],
  3: ['monkey', 'gorilla', 'orangutan', 'panda', 'red_panda', 'bear', 'polar_bear', 'fox', 'wolf', 'deer', 'moose', 'boar'],
  4: ['koala', 'kangaroo', 'sloth', 'otter', 'beaver', 'raccoon', 'skunk', 'badger', 'squirrel', 'hedgehog', 'hamster', 'mouse', 'rabbit'],
  5: ['bird', 'owl', 'parrot', 'penguin', 'eagle', 'swan', 'flamingo', 'peacock', 'dove', 'crow', 'bat', 'toucan', 'ostrich', 'woodpecker'],
  6: ['fish', 'dolphin', 'whale', 'shark', 'blowfish', 'stingray', 'seahorse', 'seal', 'walrus', 'jellyfish', 'turtle'],
  7: ['octopus', 'squid', 'crab', 'shrimp', 'lobster', 'turtle', 'frog', 'starfish', 'oyster', 'crocodile', 'otter'],
  8: ['bee', 'butterfly', 'ladybug', 'ant', 'snail', 'caterpillar', 'cricket', 'beetle', 'spider', 'scorpion', 'worm', 'dragonfly', 'firefly', 'snake', 'chameleon'],
  9: ANIMALS.map((a) => a.id),
  10: ANIMALS.map((a) => a.id),
};

const WINDING_X = [30, 70, 32, 68, 30, 70, 34, 66, 32, 54];

interface LevelTemplate {
  miniGame: MiniGameType;
  titlePrefixVi: string;
  titleEn: string;
  subtitleVi: string;
}

const CHAPTER_TEMPLATES: LevelTemplate[] = [
  { miniGame: 'find-animal', titlePrefixVi: 'Làm Quen Bạn Mới', titleEn: 'Meet New Friends', subtitleVi: 'Nghe tên & chọn đúng bạn thú đáng yêu' },
  { miniGame: 'find-animal', titlePrefixVi: 'Khám Phá Thêm Bạn', titleEn: 'More Friends', subtitleVi: 'Mở rộng vốn từ với các loài vật mới' },
  { miniGame: 'animal-sound-quiz', titlePrefixVi: 'Ai Kêu Thế Nhỉ?', titleEn: 'Sound Quiz', subtitleVi: 'Lắng nghe tiếng kêu đoán đúng bạn thú' },
  { miniGame: 'animal-match-card', titlePrefixVi: 'Tìm Đôi Giống Nhau', titleEn: 'Match the Card', subtitleVi: 'Quan sát hình mẫu tìm đúng bạn thú tương ứng' },
  { miniGame: 'animal-food-quiz', titlePrefixVi: 'Món Ăn Yêu Thích', titleEn: 'Favorite Food', subtitleVi: 'Nhìn món ăn đoán bạn thú nào thích ăn' },
  { miniGame: 'find-animal', titlePrefixVi: 'Gọi Tên Nhanh Tay', titleEn: 'Quick Animal Find', subtitleVi: 'Luyện phản xạ nghe & nhận diện loài vật' },
  { miniGame: 'animal-habitat-quiz', titlePrefixVi: 'Nhà Bạn Ở Đâu?', titleEn: 'Animal Homes', subtitleVi: 'Tìm bạn thú sống đúng môi trường thiên nhiên' },
  { miniGame: 'animal-shadow', titlePrefixVi: 'Đoán Bóng Bí Ẩn', titleEn: 'Shadow Safari', subtitleVi: 'Nhìn chiếc bóng đen đoán đúng con vật' },
  { miniGame: 'animal-trait-quiz', titlePrefixVi: 'Đố Vui Đặc Điểm', titleEn: 'Fun Trait Riddles', subtitleVi: 'Nghe câu đố đặc điểm chọn bạn thú tài giỏi' },
  { miniGame: 'animal-shadow', titlePrefixVi: 'Thử Thách Về Đích', titleEn: 'Chapter Finale', subtitleVi: 'Ôn tập tổng hợp cuối chặng phiêu lưu' },
];

function build100AnimalLevels(): LevelConfig[] {
  const levels: LevelConfig[] = [
    // Preserve exact Levels 1, 2, 3 for familiar progression & automated test stability
    {
      id: 1,
      world: 'animals',
      orderInWorld: 1,
      chapter: 1,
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
      chapter: 1,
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
      chapter: 1,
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
  ];

  // Generate Levels 4..100 cleanly across Chapters 1..10
  for (let order = 4; order <= 100; order++) {
    const chapterIdx = Math.floor((order - 1) / 10); // 0..9
    const chapter = ANIMAL_CHAPTERS[chapterIdx];
    const slotInChapter = (order - 1) % 10; // 0..9
    const tpl = CHAPTER_TEMPLATES[slotInChapter];
    const chapterPool = CHAPTER_SPECIES[chapter.id];

    // Slice a rich 6-10 species subset so every species in the chapter gets featured
    const windowSize = Math.min(8, chapterPool.length);
    const offset = (slotInChapter * 2) % chapterPool.length;
    const poolIds: AnimalId[] = [];
    for (let k = 0; k < windowSize; k++) {
      const candidate = chapterPool[(offset + k) % chapterPool.length];
      if (!poolIds.includes(candidate)) poolIds.push(candidate);
    }

    // Chapter 9 specializes in habitat, food & trait quizzes; Chapter 10 is grand mixed mastery
    let miniGame: MiniGameType = tpl.miniGame;
    if (chapter.id === 9) {
      const ch9Modes: MiniGameType[] = [
        'animal-habitat-quiz',
        'animal-food-quiz',
        'animal-trait-quiz',
        'animal-habitat-quiz',
        'animal-food-quiz',
        'animal-sound-quiz',
        'animal-trait-quiz',
        'animal-habitat-quiz',
        'animal-food-quiz',
        'animal-trait-quiz',
      ];
      miniGame = ch9Modes[slotInChapter];
    } else if (chapter.id === 10) {
      const ch10Modes: MiniGameType[] = [
        'find-animal',
        'animal-sound-quiz',
        'animal-shadow',
        'animal-match-card',
        'animal-habitat-quiz',
        'animal-food-quiz',
        'animal-trait-quiz',
        'animal-shadow',
        'animal-sound-quiz',
        'find-animal',
      ];
      miniGame = ch10Modes[slotInChapter];
    }

    const iconAnimal = ANIMALS_BY_ID[poolIds[0]];
    const titleVi =
      slotInChapter === 0
        ? chapter.titleVi
        : slotInChapter === 9
          ? `Về Đích ${chapter.titleVi}`
          : `${tpl.titlePrefixVi} ${order}`;

    levels.push({
      id: order,
      world: 'animals',
      orderInWorld: order,
      chapter: chapter.id,
      titleVi,
      titleEn: `${chapter.titleEn} #${order}`,
      subtitleVi: tpl.subtitleVi,
      miniGame,
      roundsCount: 5,
      iconSrc: iconAnimal.cartoonSrc,
      iconEmoji: iconAnimal.emoji,
      mapX: WINDING_X[slotInChapter],
      poolIds,
    });
  }

  return levels;
}

export const ANIMAL_LEVELS: LevelConfig[] = build100AnimalLevels();

function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function animalToOption(id: AnimalId): RoundOption {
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
}

export function buildHabitatQuestion(targetId: AnimalId): RoundQuestion {
  const target = ANIMALS_BY_ID[targetId];
  const habitat = HABITAT_CLUES[target.habitat];
  const distractors = shuffle(ANIMALS.filter((a) => a.habitat !== target.habitat))
    .slice(0, 3)
    .map((a) => a.id);
  const options = shuffle([target.id, ...distractors]).map(animalToOption);

  return {
    kind: 'animal-habitat-quiz',
    promptVi: habitat.promptVi,
    promptEn: habitat.promptEn,
    promptVoiceKey: `prompt_habitat_${target.habitat}`,
    targetId: target.id,
    targetAnimalId: target.id,
    habitatClue: {
      id: habitat.id,
      titleVi: habitat.titleVi,
      titleEn: habitat.titleEn,
      emoji: habitat.emoji,
      bgClass: habitat.bgClass,
    },
    options,
    successVi: `Đúng rồi! Đây là ${target.nameVi}!`,
    successEn: `That is right! It is a ${target.nameEn}!`,
    successVoiceKey: `win_animal_${target.id}`,
  };
}

export function buildFoodQuestion(preferredPool?: AnimalId[]): RoundQuestion {
  const foodAnimals = ANIMALS.filter((a) => Boolean(a.foodGroup));
  const poolMatches = preferredPool
    ? foodAnimals.filter((a) => preferredPool.includes(a.id))
    : foodAnimals;
  const candidates = poolMatches.length > 0 ? poolMatches : foodAnimals;
  const target = candidates[Math.floor(Math.random() * candidates.length)];
  const foodId = target.foodGroup!;
  const food = FOOD_CLUES[foodId];

  const distractors = shuffle(ANIMALS.filter((a) => a.foodGroup !== foodId && a.id !== target.id))
    .slice(0, 3)
    .map((a) => a.id);
  const options = shuffle([target.id, ...distractors]).map(animalToOption);

  return {
    kind: 'animal-food-quiz',
    promptVi: food.promptVi,
    promptEn: food.promptEn,
    promptVoiceKey: `prompt_food_${foodId}`,
    targetId: target.id,
    targetAnimalId: target.id,
    foodClue: {
      id: food.id,
      titleVi: food.titleVi,
      titleEn: food.titleEn,
      emoji: food.emoji,
    },
    options,
    successVi: `Đúng rồi! Đây là ${target.nameVi}!`,
    successEn: `That is right! It is a ${target.nameEn}!`,
    successVoiceKey: `win_animal_${target.id}`,
  };
}

export function buildTraitQuestion(riddle: TraitRiddleDef): RoundQuestion {
  const target = ANIMALS_BY_ID[riddle.targetId];
  const excluded = new Set<AnimalId>([riddle.targetId, ...(riddle.excludeIds ?? [])]);
  const distractors = shuffle(ANIMALS.filter((a) => !excluded.has(a.id)))
    .slice(0, 3)
    .map((a) => a.id);
  const options = shuffle([target.id, ...distractors]).map(animalToOption);

  return {
    kind: 'animal-trait-quiz',
    promptVi: riddle.promptVi,
    promptEn: riddle.promptEn,
    promptVoiceKey: `prompt_trait_${riddle.key}`,
    targetId: target.id,
    targetAnimalId: target.id,
    traitClue: {
      key: riddle.key,
      titleVi: riddle.titleVi,
      titleEn: riddle.titleEn,
      emoji: riddle.emoji,
    },
    options,
    successVi: `Đúng rồi! Đây là ${target.nameVi}!`,
    successEn: `That is right! It is a ${target.nameEn}!`,
    successVoiceKey: `win_animal_${target.id}`,
  };
}

export function buildAnimalMatchQuestion(targetId: AnimalId, pool: AnimalId[]): RoundQuestion {
  const target = ANIMALS_BY_ID[targetId];
  const others = shuffle(pool.filter((id) => id !== targetId)).slice(0, 3);
  const options = shuffle([targetId, ...others]).map(animalToOption);

  return {
    kind: 'animal-match-card',
    promptVi: 'Bé hãy tìm bạn thú giống với hình mẫu ở trên nhé!',
    promptEn: 'Find the animal that matches the picture on top!',
    promptVoiceKey: 'prompt_match_animal',
    targetId: target.id,
    targetAnimalId: target.id,
    options,
    successVi: `Đúng rồi! Đây là ${target.nameVi}!`,
    successEn: `That is right! It is a ${target.nameEn}!`,
    successVoiceKey: `win_animal_${target.id}`,
  };
}
