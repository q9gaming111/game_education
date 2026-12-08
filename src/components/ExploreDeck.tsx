import { useRef, useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';
import { ANIMALS } from '../data/animals';
import { COLORS } from '../data/colors';
import { NUMBERS } from '../data/numbers';
import { SHAPES } from '../data/shapes';
import type { AnimalHabitat, AnimalItem, GameSettings } from '../types/game';
import { AssetImage } from './AssetImage';
import { ShapeGraphic } from './ShapeGraphic';

interface ExploreDeckProps {
  settings: GameSettings;
  onClose: () => void;
  onToggleVisualStyle: () => void;
}

type TabId = 'animals' | 'colors' | 'numbers' | 'shapes';
type HabitatFilter = 'all' | AnimalHabitat;

const HABITAT_COUNTS: Record<HabitatFilter, number> = {
  all: ANIMALS.length,
  farm: ANIMALS.filter((a) => a.habitat === 'farm').length,
  wild: ANIMALS.filter((a) => a.habitat === 'wild').length,
  water: ANIMALS.filter((a) => a.habitat === 'water').length,
  sky: ANIMALS.filter((a) => a.habitat === 'sky').length,
  insect: ANIMALS.filter((a) => a.habitat === 'insect').length,
};

const HABITAT_FILTERS: { id: HabitatFilter; label: string }[] = [
  { id: 'all', label: `🐾 Tất cả (${HABITAT_COUNTS.all})` },
  { id: 'farm', label: `🏡 Nông trại (${HABITAT_COUNTS.farm})` },
  { id: 'wild', label: `🦁 Rừng xanh (${HABITAT_COUNTS.wild})` },
  { id: 'water', label: `🌊 Dưới biển (${HABITAT_COUNTS.water})` },
  { id: 'sky', label: `🦜 Chim trời (${HABITAT_COUNTS.sky})` },
  { id: 'insect', label: `🦋 Côn trùng (${HABITAT_COUNTS.insect})` },
];

export function ExploreDeck({ settings, onClose, onToggleVisualStyle }: ExploreDeckProps) {
  const [tab, setTab] = useState<TabId>('animals');
  const [habitat, setHabitat] = useState<HabitatFilter>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const tapSeqRef = useRef(0);
  const { language, visualStyle } = settings;

  const filteredAnimals =
    habitat === 'all' ? ANIMALS : ANIMALS.filter((a) => a.habitat === habitat);

  const pulseCard = (id: string) => {
    setActiveId(id);
    window.setTimeout(() => {
      setActiveId((curr) => (curr === id ? null : curr));
    }, 600);
  };

  const handleAnimalTap = async (animal: AnimalItem) => {
    tapSeqRef.current += 1;
    const seq = tapSeqRef.current;
    pulseCard(animal.id);
    audioEngine.stopAllActiveAudio();
    await audioEngine.playAnimalSound(animal);
    if (seq !== tapSeqRef.current) return;
    await audioEngine.speakKey(`card_animal_${animal.id}`, animal.nameVi, animal.nameEn, language);
  };

  return (
    <div className="fixed inset-0 z-40 flex h-[100dvh] w-full flex-col overflow-hidden bg-gradient-to-b from-purple-200 via-sky-100 to-emerald-100">
      {/* Crisp Solid Header (zero backdrop-blur) */}
      <header className="shrink-0 border-b-4 border-white bg-white shadow-md pt-safe px-safe pb-3">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              tapSeqRef.current += 1;
              audioEngine.stopAllActiveAudio();
              onClose();
            }}
            aria-label="Đóng thẻ học"
            className="toy-btn flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-rose-300 bg-rose-500 text-2xl font-black text-white shadow md:h-14 md:w-14"
          >
            ⬅
          </button>

          <h2 className="text-lg font-black text-purple-900 md:text-2xl">📖 Thẻ Học Tự Do</h2>

          <button
            type="button"
            onClick={onToggleVisualStyle}
            className={`toy-btn flex min-h-[44px] items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-black shadow md:px-4 md:text-base ${
              visualStyle === 'real'
                ? 'border-indigo-400 bg-indigo-100 text-indigo-800'
                : 'border-emerald-400 bg-emerald-100 text-emerald-800'
            }`}
          >
            <span>{visualStyle === 'real' ? '📷 Ảnh thật' : '🎨 Hoạt hình'}</span>
          </button>
        </div>

        {/* 4 Big Topic Tabs */}
        <div className="mx-auto mt-3 grid max-w-3xl grid-cols-4 gap-1.5 sm:gap-2">
          {(
            [
              { id: 'animals', label: '🐾 Động Vật', active: 'bg-emerald-500 border-emerald-700 text-white' },
              { id: 'colors', label: '🎨 Màu Sắc', active: 'bg-pink-500 border-pink-700 text-white' },
              { id: 'numbers', label: '🔢 Chữ Số', active: 'bg-sky-500 border-sky-700 text-white' },
              { id: 'shapes', label: '🔷 Hình Khối', active: 'bg-violet-500 border-violet-700 text-white' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                audioEngine.playSfx('tap');
                setTab(t.id);
              }}
              className={`toy-btn min-h-[46px] rounded-2xl border-b-4 px-1.5 py-2 text-xs font-black shadow sm:text-sm md:text-base ${
                tab === t.id ? t.active : 'border-slate-300 bg-slate-50 text-slate-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Habitat Filter Strip for 100 Animals */}
        {tab === 'animals' && (
          <div className="no-scrollbar mx-auto mt-2.5 flex max-w-4xl items-center gap-2 overflow-x-auto pb-0.5">
            {HABITAT_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  audioEngine.playSfx('tap');
                  setHabitat(f.id);
                }}
                className={`toy-btn shrink-0 rounded-full border-2 px-3.5 py-1.5 text-xs font-black md:text-sm ${
                  habitat === f.id
                    ? 'border-emerald-600 bg-emerald-500 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-100 text-slate-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Scrollable Card Grid */}
      <main className="flex-1 overflow-y-auto px-safe py-4 pb-safe">
        <div className="mx-auto max-w-4xl">
          {tab === 'animals' && (
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 md:gap-5">
              {filteredAnimals.map((animal) => (
                <button
                  key={animal.id}
                  type="button"
                  onClick={() => void handleAnimalTap(animal)}
                  className={`toy-btn cv-auto flex flex-col items-center justify-center gap-1.5 rounded-3xl border-4 border-white border-b-8 border-b-slate-300 bg-white p-3 shadow-md md:p-4 ${
                    activeId === animal.id ? 'scale-105 ring-4 ring-amber-400' : ''
                  }`}
                >
                  <AssetImage
                    cartoonSrc={animal.cartoonSrc}
                    realSrc={animal.realSrc}
                    emoji={animal.emoji}
                    alt={animal.nameVi}
                    visualStyle={visualStyle}
                    className="h-24 w-24 md:h-28 md:w-28"
                  />
                  <span className="text-base font-black text-slate-900 md:text-lg">
                    {language === 'en' ? animal.nameEn : animal.nameVi}
                  </span>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-amber-800">
                    🔊 {language === 'en' ? animal.cryEn : animal.cryVi}
                  </span>
                </button>
              ))}
            </div>
          )}

          {tab === 'colors' && (
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 md:gap-5">
              {COLORS.map((color) => (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => {
                    pulseCard(color.id);
                    audioEngine.playSfx('pop');
                    void audioEngine.speakKey(
                      `card_color_${color.id}`,
                      `${color.nameVi}. ${color.objectVi}`,
                      `${color.nameEn}. ${color.objectEn}`,
                      language,
                    );
                  }}
                  style={{ backgroundColor: color.hex, borderBottomColor: color.darkHex }}
                  className={`toy-btn cv-auto flex min-h-[164px] flex-col items-center justify-center gap-2 rounded-3xl border-4 border-white border-b-8 p-4 shadow-md ${
                    activeId === color.id ? 'scale-105 ring-4 ring-amber-300' : ''
                  }`}
                >
                  <AssetImage
                    cartoonSrc={color.objectIconSrc}
                    emoji={color.objectEmoji}
                    alt={color.objectVi}
                    visualStyle="cartoon"
                    className="h-18 w-18 md:h-22 md:w-22"
                  />
                  <span className="rounded-full bg-white px-3 py-1 text-base font-black text-slate-900 shadow">
                    {language === 'en' ? color.nameEn : color.nameVi}
                  </span>
                </button>
              ))}
            </div>
          )}

          {tab === 'numbers' && (
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5 md:gap-5">
              {NUMBERS.map((num) => (
                <button
                  key={num.value}
                  type="button"
                  onClick={() => {
                    pulseCard(String(num.value));
                    audioEngine.playCountNote(num.value);
                    void audioEngine.speakKey(
                      `card_num_${num.value}`,
                      num.wordVi,
                      `Number ${num.wordEn}`,
                      language,
                    );
                  }}
                  style={{ backgroundColor: num.colorHex, borderBottomColor: num.darkHex }}
                  className={`toy-btn cv-auto flex min-h-[164px] flex-col items-center justify-center gap-2 rounded-3xl border-4 border-white border-b-8 p-4 shadow-md ${
                    activeId === String(num.value) ? 'scale-105 ring-4 ring-amber-300' : ''
                  }`}
                >
                  <span className="text-7xl font-black leading-none text-white md:text-8xl">
                    {num.value}
                  </span>
                  <span className="rounded-full bg-white px-3 py-0.5 text-sm font-black text-slate-900 md:text-base">
                    {language === 'en' ? num.wordEn : num.wordVi}
                  </span>
                </button>
              ))}
            </div>
          )}

          {tab === 'shapes' && (
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 md:gap-5">
              {SHAPES.map((shape) => (
                <button
                  key={shape.id}
                  type="button"
                  onClick={() => {
                    pulseCard(shape.id);
                    audioEngine.playSfx('pop');
                    void audioEngine.speakKey(
                      `card_shape_${shape.id}`,
                      shape.nameVi,
                      shape.nameEn,
                      language,
                    );
                  }}
                  style={{ backgroundColor: shape.lightBg, borderBottomColor: shape.darkHex }}
                  className={`toy-btn cv-auto flex min-h-[172px] flex-col items-center justify-center gap-2 rounded-3xl border-4 border-white border-b-8 p-4 shadow-md ${
                    activeId === shape.id ? 'scale-105 ring-4 ring-amber-400' : ''
                  }`}
                >
                  <ShapeGraphic
                    shape={shape.id}
                    colorHex={shape.colorHex}
                    darkHex={shape.darkHex}
                    variant="block"
                    className="h-20 w-20 md:h-24 md:w-24"
                  />
                  <span className="rounded-full bg-white px-3 py-0.5 text-base font-black text-slate-900 shadow-sm">
                    {language === 'en' ? shape.nameEn : shape.nameVi}
                  </span>
                  <span className="text-xs font-extrabold text-slate-600">
                    {language === 'en' ? shape.exampleEn : shape.exampleVi}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
