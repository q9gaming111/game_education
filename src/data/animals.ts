import type { AnimalHabitat, AnimalId, AnimalItem } from '../types/game';

function makeAnimal(
  id: AnimalId,
  nameVi: string,
  nameEn: string,
  cryVi: string,
  cryEn: string,
  emoji: string,
  habitat: AnimalHabitat,
  accentHex: string,
  ext: 'mp3' | 'wav' = 'mp3',
): AnimalItem {
  return {
    id,
    nameVi,
    nameEn,
    cryVi,
    cryEn,
    emoji,
    cartoonSrc: `/assets/animals/cartoon/${id}.svg`,
    realSrc: `/assets/animals/real/${id}.jpg`,
    soundSrc: `/assets/audio/animals/${id}.${ext}`,
    habitat,
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    accentHex,
  };
}

export const ANIMALS: AnimalItem[] = [
  // Farm & Pets (9)
  makeAnimal('dog', 'Con Chó', 'Dog', 'Gâu gâu!', 'Woof woof!', '🐶', 'farm', '#f59e0b', 'mp3'),
  makeAnimal('cat', 'Con Mèo', 'Cat', 'Meo meo!', 'Meow!', '🐱', 'farm', '#fb923c', 'mp3'),
  makeAnimal('chicken', 'Con Gà', 'Chicken', 'Ò ó o!', 'Cock-a-doodle-doo!', '🐔', 'farm', '#f43f5e', 'mp3'),
  makeAnimal('duck', 'Con Vịt', 'Duck', 'Quạc quạc!', 'Quack quack!', '🦆', 'farm', '#eab308', 'mp3'),
  makeAnimal('cow', 'Con Bò', 'Cow', 'Ùm bò!', 'Moooo!', '🐮', 'farm', '#10b981', 'mp3'),
  makeAnimal('pig', 'Con Heo', 'Pig', 'Ủn ỉn!', 'Oink oink!', '🐷', 'farm', '#ec4899', 'mp3'),
  makeAnimal('horse', 'Con Ngựa', 'Horse', 'Hí hí!', 'Neigh!', '🐴', 'farm', '#b45309', 'mp3'),
  makeAnimal('sheep', 'Con Cừu', 'Sheep', 'Be be!', 'Baa baa!', '🐑', 'farm', '#64748b', 'mp3'),
  makeAnimal('rabbit', 'Con Thỏ', 'Rabbit', 'Chít khịt!', 'Squeak!', '🐰', 'farm', '#f472b6', 'wav'),

  // Wild Land (9)
  makeAnimal('lion', 'Sư Tử', 'Lion', 'Gầm vang!', 'Roar!', '🦁', 'wild', '#d97706', 'mp3'),
  makeAnimal('tiger', 'Con Hổ', 'Tiger', 'Gào gừm!', 'Roar!', '🐯', 'wild', '#ea580c', 'wav'),
  makeAnimal('elephant', 'Con Voi', 'Elephant', 'Pa-uuu!', 'Toot toot!', '🐘', 'wild', '#0ea5e9', 'mp3'),
  makeAnimal('monkey', 'Con Khỉ', 'Monkey', 'Khẹc khẹc!', 'Ooh ooh aah!', '🐵', 'wild', '#92400e', 'wav'),
  makeAnimal('panda', 'Gấu Trúc', 'Panda', 'Chíp be!', 'Bleat!', '🐼', 'wild', '#334155', 'mp3'),
  makeAnimal('bear', 'Con Gấu', 'Bear', 'Gừ gừ!', 'Growl!', '🐻', 'wild', '#78350f', 'mp3'),
  makeAnimal('giraffe', 'Hươu Cao Cổ', 'Giraffe', 'Ừm khịt!', 'Grunt!', '🦒', 'wild', '#ca8a04', 'wav'),
  makeAnimal('zebra', 'Ngựa Vằn', 'Zebra', 'Hí gâu!', 'Bray!', '🦓', 'wild', '#475569', 'wav'),
  makeAnimal('fox', 'Con Cáo', 'Fox', 'Ắng ắng!', 'Yip yip!', '🦊', 'wild', '#f97316', 'wav'),

  // Sky / Birds (4)
  makeAnimal('bird', 'Con Chim', 'Bird', 'Chíp chíp!', 'Tweet tweet!', '🐦', 'sky', '#06b6d4', 'mp3'),
  makeAnimal('owl', 'Chim Cú Mèo', 'Owl', 'Cú cú!', 'Hoot hoot!', '🦉', 'sky', '#854d0e', 'mp3'),
  makeAnimal('parrot', 'Con Vẹt', 'Parrot', 'Chào bé!', 'Squawk!', '🦜', 'sky', '#16a34a', 'wav'),
  makeAnimal('penguin', 'Chim Cánh Cụt', 'Penguin', 'Chíp píp!', 'Peep peep!', '🐧', 'sky', '#1d4ed8', 'wav'),

  // Sea & Water (8)
  makeAnimal('fish', 'Con Cá', 'Fish', 'Bõm bõm!', 'Splash splash!', '🐠', 'water', '#2563eb', 'wav'),
  makeAnimal('dolphin', 'Cá Heo', 'Dolphin', 'Chít chít!', 'Whistle click!', '🐬', 'water', '#0284c7', 'wav'),
  makeAnimal('whale', 'Cá Voi', 'Whale', 'Ù uuu!', 'Whooo!', '🐳', 'water', '#1e40af', 'mp3'),
  makeAnimal('shark', 'Cá Mập', 'Shark', 'Ào ào!', 'Swoosh!', '🦈', 'water', '#475569', 'wav'),
  makeAnimal('octopus', 'Bạch Tuộc', 'Octopus', 'Ục ục!', 'Blub blub!', '🐙', 'water', '#9333ea', 'wav'),
  makeAnimal('crab', 'Con Cua', 'Crab', 'Lách cách!', 'Click clack!', '🦀', 'water', '#dc2626', 'wav'),
  makeAnimal('turtle', 'Con Rùa', 'Turtle', 'Bõm nhẹ!', 'Splash!', '🐢', 'water', '#15803d', 'wav'),
  makeAnimal('frog', 'Con Ếch', 'Frog', 'Ộp ộp!', 'Ribbit ribbit!', '🐸', 'water', '#65a30d', 'mp3'),

  // Insects & Garden Bugs (6)
  makeAnimal('bee', 'Con Ong', 'Bee', 'Vo ve!', 'Buzz buzz!', '🐝', 'insect', '#eab308', 'mp3'),
  makeAnimal('butterfly', 'Con Bướm', 'Butterfly', 'Phập phồng!', 'Flutter!', '🦋', 'insect', '#3b82f6', 'wav'),
  makeAnimal('ladybug', 'Bọ Rùa', 'Ladybug', 'Vù nhẹ!', 'Bzzz!', '🐞', 'insect', '#ef4444', 'wav'),
  makeAnimal('ant', 'Con Kiến', 'Ant', 'Chăm chỉ!', 'March march!', '🐜', 'insect', '#7c2d12', 'wav'),
  makeAnimal('snail', 'Ốc Sên', 'Snail', 'Chậm rãi!', 'Bloop!', '🐌', 'insect', '#a16207', 'wav'),
  makeAnimal('caterpillar', 'Sâu Bướm', 'Caterpillar', 'Rột rột!', 'Munch!', '🐛', 'insect', '#22c55e', 'wav'),
];

export const ANIMALS_BY_ID: Record<AnimalId, AnimalItem> = Object.fromEntries(
  ANIMALS.map((a) => [a.id, a]),
) as Record<AnimalId, AnimalItem>;
