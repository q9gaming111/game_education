import { useRef, useState } from 'react';
import { getLevelsForWorld, WORLDS } from '../data/levels';
import { getTotalStars, getWorldStars, TOTAL_LEVELS } from '../storage/progressStorage';
import type { PersistedGameData, ShapeId, WorldId } from '../types/game';
import { AssetImage } from './AssetImage';
import { ShapeGraphic } from './ShapeGraphic';

interface TopicHubMapProps {
  progress: PersistedGameData;
  onSelectWorld: (worldId: WorldId) => void;
  onOpenExplore: () => void;
  onOpenParentGate: () => void;
  onToggleVisualStyle: () => void;
  onToggleSound: () => void;
}

/** Custom illustrated cartoon landmark sitting atop each sculpted map island */
function IslandBiomeCrown({ worldId }: { worldId: WorldId }) {
  if (worldId === 'animals') {
    return (
      <svg viewBox="0 0 200 54" className="pointer-events-none h-11 w-44 md:h-12 md:w-48" aria-hidden="true">
        {/* Rolling jungle hills */}
        <path d="M12 52 Q50 18 96 48 Q144 16 188 52 Z" fill="#15803d" />
        <path d="M35 52 Q85 26 140 52 Z" fill="#22c55e" />
        {/* Swaying Palm Tree Left */}
        <g className="animate-sway">
          <path d="M44 48 Q40 30 46 18" stroke="#92400e" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M46 18 Q28 12 22 24 Q34 22 46 18 Z" fill="#16a34a" />
          <path d="M46 18 Q58 6 70 16 Q56 18 46 18 Z" fill="#22c55e" />
          <path d="M46 18 Q36 4 26 10 Q38 14 46 18 Z" fill="#4ade80" />
        </g>
        {/* Safari Hut Center */}
        <rect x="85" y="34" width="30" height="16" rx="3" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
        <polygon points="80,35 100,18 120,35" fill="#f59e0b" stroke="#b45309" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="96" y="40" width="8" height="10" rx="2" fill="#92400e" />
        {/* Pine Tree Right */}
        <g className="animate-sway" style={{ animationDelay: '0.7s' }}>
          <rect x="151" y="38" width="6" height="12" rx="2" fill="#78350f" />
          <polygon points="154,10 139,34 169,34" fill="#16a34a" />
          <polygon points="154,20 142,40 166,40" fill="#22c55e" />
        </g>
      </svg>
    );
  }

  if (worldId === 'colors') {
    return (
      <svg viewBox="0 0 200 54" className="pointer-events-none h-11 w-44 md:h-12 md:w-48" aria-hidden="true">
        {/* Arched Cartoon Rainbow */}
        <path d="M42 50 A58 44 0 0 1 158 50" fill="none" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
        <path d="M50 50 A50 37 0 0 1 150 50" fill="none" stroke="#facc15" strokeWidth="7" strokeLinecap="round" />
        <path d="M58 50 A42 30 0 0 1 142 50" fill="none" stroke="#22c55e" strokeWidth="7" strokeLinecap="round" />
        <path d="M66 50 A34 23 0 0 1 134 50" fill="none" stroke="#3b82f6" strokeWidth="7" strokeLinecap="round" />
        {/* Fluffy Clouds at Rainbow Feet */}
        <g fill="#ffffff" stroke="#fbcfe8" strokeWidth="2">
          <circle cx="38" cy="44" r="10" />
          <circle cx="50" cy="46" r="8" />
          <circle cx="150" cy="46" r="8" />
          <circle cx="162" cy="44" r="10" />
        </g>
        {/* Blooming Flowers */}
        <circle cx="100" cy="42" r="5" fill="#ec4899" />
        <circle cx="100" cy="42" r="2.2" fill="#fef08a" />
        <circle cx="80" cy="47" r="4" fill="#f97316" />
        <circle cx="120" cy="47" r="4" fill="#a855f7" />
      </svg>
    );
  }

  if (worldId === 'numbers') {
    return (
      <svg viewBox="0 0 200 54" className="pointer-events-none h-11 w-44 md:h-12 md:w-48" aria-hidden="true">
        {/* Sky Island Hills */}
        <path d="M18 52 Q65 24 115 52 Z" fill="#38bdf8" />
        <path d="M85 52 Q135 20 184 52 Z" fill="#0284c7" />
        {/* Cartoon Lighthouse */}
        <polygon points="88,50 93,18 107,18 112,50" fill="#ffffff" stroke="#1e40af" strokeWidth="2.5" />
        <rect x="91" y="27" width="18" height="7" fill="#ef4444" />
        <rect x="89.5" y="39" width="21" height="6" fill="#ef4444" />
        <rect x="93" y="12" width="14" height="7" rx="2" fill="#fde047" stroke="#b45309" strokeWidth="2" />
        <polygon points="90,13 100,4 110,13" fill="#ef4444" stroke="#991b1b" strokeWidth="2" strokeLinejoin="round" />
        {/* Twinkling Stars */}
        <circle cx="52" cy="18" r="4" fill="#fde047" />
        <circle cx="148" cy="16" r="4.5" fill="#fde047" />
        <circle cx="165" cy="28" r="3" fill="#ffffff" />
      </svg>
    );
  }

  // shapes: Geometric Toy Block Castle
  return (
    <svg viewBox="0 0 200 54" className="pointer-events-none h-11 w-44 md:h-12 md:w-48" aria-hidden="true">
      {/* Left Tower */}
      <rect x="42" y="26" width="26" height="24" rx="4" fill="#3b82f6" stroke="#ffffff" strokeWidth="2.5" />
      <polygon points="38,27 55,10 72,27" fill="#f59e0b" stroke="#ffffff" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Center Main Castle */}
      <rect x="74" y="20" width="52" height="30" rx="5" fill="#a855f7" stroke="#ffffff" strokeWidth="2.5" />
      <polygon points="78,20 100,4 122,20" fill="#ec4899" stroke="#ffffff" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="100" cy="35" r="7" fill="#fde047" stroke="#ffffff" strokeWidth="2" />
      {/* Right Tower */}
      <rect x="132" y="26" width="26" height="24" rx="4" fill="#22c55e" stroke="#ffffff" strokeWidth="2.5" />
      <polygon points="128,27 145,10 162,27" fill="#ef4444" stroke="#ffffff" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

const SHAPE_PREVIEW_BLOCKS: { id: ShapeId; hex: string; dark: string }[] = [
  { id: 'triangle', hex: '#f59e0b', dark: '#b45309' },
  { id: 'square', hex: '#3b82f6', dark: '#1d4ed8' },
  { id: 'circle', hex: '#ef4444', dark: '#b91c1c' },
  { id: 'star', hex: '#eab308', dark: '#a16207' },
];

export function TopicHubMap({
  progress,
  onSelectWorld,
  onOpenExplore,
  onOpenParentGate,
  onToggleVisualStyle,
  onToggleSound,
}: TopicHubMapProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<WorldId, HTMLButtonElement | null>>({
    animals: null,
    colors: null,
    numbers: null,
    shapes: null,
  });
  const [focusedWorld, setFocusedWorld] = useState<WorldId>('animals');

  const totalStars = getTotalStars(progress);
  const maxStars = TOTAL_LEVELS * 3;
  const { visualStyle, soundEnabled } = progress.settings;

  const scrollToWorld = (id: WorldId) => {
    setFocusedWorld(id);
    cardRefs.current[id]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-gradient-to-b from-sky-300 via-cyan-400 to-teal-500">
      {/* Animated Cartoon Sky & Living Ocean Backdrop (GPU-only, pointer-events-none) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Sunlit upper horizon sky band */}
        <div className="h-[28%] w-full bg-gradient-to-b from-sky-300 via-sky-200/80 to-transparent" />

        {/* Smiling Cartoon Sun top-right */}
        <div className="animate-float-slow absolute top-16 right-6 hidden h-16 w-16 rounded-full border-4 border-amber-200 bg-amber-300 shadow-lg md:flex md:items-center md:justify-center">
          <span className="text-2xl">☀️</span>
        </div>

        {/* Drifting Fluffy Cartoon Clouds */}
        <svg
          viewBox="0 0 180 60"
          className="animate-cloud-drift absolute top-18 left-6 h-12 w-32 opacity-90"
        >
          <path
            d="M32 48 H144 C156 48 164 40 164 31 C164 22 155 15 144 16 C139 7 128 2 115 4 C105 5 97 10 92 17 C85 11 72 10 62 16 C54 20 50 26 48 31 C36 30 24 36 24 42 C24 46 28 48 32 48 Z"
            fill="#ffffff"
          />
        </svg>
        <svg
          viewBox="0 0 180 60"
          className="animate-cloud-drift absolute top-22 right-24 hidden h-10 w-28 opacity-85 md:block"
          style={{ animationDelay: '3.2s' }}
        >
          <path
            d="M32 48 H144 C156 48 164 40 164 31 C164 22 155 15 144 16 C139 7 128 2 115 4 C105 5 97 10 92 17 C85 11 72 10 62 16 C54 20 50 26 48 31 C36 30 24 36 24 42 C24 46 28 48 32 48 Z"
            fill="#ffffff"
          />
        </svg>

        {/* Animated Ocean Wave Crests */}
        <svg
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
          className="animate-wave-drift absolute bottom-28 left-[-40px] h-28 w-[calc(100%+80px)] opacity-45"
        >
          <path
            d="M0 40 Q 60 15, 120 40 T 240 40 T 360 40 T 480 40 T 600 40 T 720 40 T 840 40 T 960 40 T 1080 40 T 1200 40"
            fill="none"
            stroke="#ffffff"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M40 110 Q 100 88, 160 110 T 280 110 T 400 110 T 520 110 T 640 110 T 760 110 T 880 110 T 1000 110 T 1120 110 T 1240 110"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>

        {/* Bobbing Cartoon Sailing Ship */}
        <svg
          viewBox="0 0 80 72"
          className="animate-boat-bob absolute bottom-20 left-5 hidden h-14 w-16 md:block"
        >
          <path d="M12 48 L68 48 L58 62 L22 62 Z" fill="#b45309" stroke="#78350f" strokeWidth="3" strokeLinejoin="round" />
          <rect x="38" y="14" width="4" height="34" fill="#78350f" />
          <polygon points="42,16 66,42 42,42" fill="#ef4444" stroke="#ffffff" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="38,20 18,42 38,42" fill="#fde047" stroke="#ffffff" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M8 64 Q 24 58, 40 64 T 72 64" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        </svg>

        {/* Cartoon Compass Rose in bottom-right ocean corner */}
        <svg
          viewBox="0 0 80 80"
          className="animate-compass absolute right-5 bottom-20 hidden h-16 w-16 drop-shadow md:block"
        >
          <circle cx="40" cy="40" r="34" fill="#fef3c7" stroke="#b45309" strokeWidth="5" />
          <circle cx="40" cy="40" r="27" fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="4 4" />
          <polygon points="40,12 47,40 40,36 33,40" fill="#ef4444" />
          <polygon points="40,68 47,40 40,44 33,40" fill="#0284c7" />
          <circle cx="40" cy="40" r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
        </svg>
      </div>

      {/* Crisp Solid Top HUD (zero backdrop-blur for 60fps iPad/iPhone) */}
      <header className="z-30 shrink-0 border-b-4 border-amber-300 bg-white shadow-md pt-safe px-safe pb-2">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 rounded-full border-2 border-amber-400 bg-amber-100 px-3 py-1.5 shadow-sm md:px-4 md:py-1.5">
            <span className="text-xl md:text-2xl">⭐</span>
            <span className="text-base font-black text-amber-900 md:text-xl">
              {totalStars}
              <span className="text-xs font-bold text-amber-700 md:text-sm">/{maxStars}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleVisualStyle}
            aria-label="Đổi kiểu hình ảnh"
            className={`toy-btn flex min-h-[44px] items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-black shadow-sm md:min-h-[48px] md:px-4 md:text-base ${
              visualStyle === 'real'
                ? 'border-indigo-400 bg-indigo-100 text-indigo-800'
                : 'border-emerald-400 bg-emerald-100 text-emerald-800'
            }`}
          >
            <span className="text-lg md:text-xl">{visualStyle === 'real' ? '📷' : '🎨'}</span>
            <span>{visualStyle === 'real' ? 'Ảnh thật' : 'Hoạt hình'}</span>
          </button>

          <div className="flex items-center gap-1.5 md:gap-2.5">
            <button
              type="button"
              onClick={onOpenExplore}
              aria-label="Mở thẻ học tự do"
              className="toy-btn flex min-h-[44px] items-center gap-1 rounded-full border-2 border-purple-400 bg-purple-500 px-3 py-1.5 text-xs font-black text-white shadow md:min-h-[48px] md:px-4 md:text-base"
            >
              <span className="text-lg">📖</span>
              <span className="hidden xs:inline sm:inline">Thẻ Học</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              className={`toy-btn flex h-11 w-11 items-center justify-center rounded-full border-2 text-xl shadow md:h-12 md:w-12 ${
                soundEnabled
                  ? 'border-sky-400 bg-sky-100 text-sky-800'
                  : 'border-slate-300 bg-slate-200 text-slate-500'
              }`}
            >
              {soundEnabled ? '🔊' : '🔇'}
            </button>

            <button
              type="button"
              onClick={onOpenParentGate}
              aria-label="Cài đặt Phụ huynh"
              className="toy-btn flex h-11 w-11 items-center justify-center rounded-full border-2 border-slate-300 bg-slate-100 text-xl shadow md:h-12 md:w-12"
            >
              ⚙️
            </button>
          </div>
        </div>
      </header>

      {/* Cartoon Map Scroll Ribbon Title */}
      <div className="z-20 shrink-0 px-4 pt-2.5 text-center md:pt-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-amber-400 bg-amber-100 px-4 py-0.5 text-xs font-black text-amber-950 shadow-sm md:text-sm">
          🧭 BẢN ĐỒ KHO BÁU PHIÊU LƯU
        </span>
        <h1 className="mt-1 text-2xl font-black text-white drop-shadow-[0_3px_0_rgba(14,116,144,0.85)] md:text-3xl">
          Bé Muốn Khám Phá Đảo Nào?
        </h1>
      </div>

      {/* Horizontal Cartoon Archipelago Islands (Swipeable on iPhone, All 4 Side-by-Side on iPad Landscape) */}
      <main className="relative z-10 flex min-h-0 flex-1 items-center">
        <div
          ref={scrollerRef}
          className="no-scrollbar relative flex h-full w-full snap-x snap-mandatory items-center overflow-x-auto overflow-y-hidden px-6 lg:px-5"
        >
          <div className="relative mx-auto flex items-center gap-6 py-3 lg:gap-4">
            {/* Winding Cartoon Treasure Sea-Route connecting all 4 Islands */}
            <svg
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-1/2 left-10 right-10 h-28 w-[calc(100%-5rem)] -translate-y-1/2"
              aria-hidden="true"
            >
              {/* Soft ocean wake under-stroke */}
              <path
                d="M 0 70 Q 200 10, 400 70 T 800 70 T 1200 70"
                fill="none"
                stroke="rgba(12, 74, 110, 0.28)"
                strokeWidth="18"
                strokeLinecap="round"
              />
              {/* Animated golden treasure sea-route dashes */}
              <path
                d="M 0 70 Q 200 10, 400 70 T 800 70 T 1200 70"
                fill="none"
                stroke="#fef08a"
                strokeWidth="9"
                strokeDasharray="20 14"
                strokeLinecap="round"
                className="animate-route-flow"
              />
              {/* Red/White Floating Sea Buoys between islands */}
              <circle cx="300" cy="46" r="9" fill="#ef4444" stroke="#ffffff" strokeWidth="3" />
              <circle cx="600" cy="94" r="9" fill="#f59e0b" stroke="#ffffff" strokeWidth="3" />
              <circle cx="900" cy="46" r="9" fill="#ef4444" stroke="#ffffff" strokeWidth="3" />
            </svg>

            {WORLDS.map((world, idx) => {
              const worldLevels = getLevelsForWorld(world.id);
              const worldStars = getWorldStars(progress, world.id);
              const worldMaxStars = worldLevels.length * 3;
              const unlockedInWorld = progress.unlockedByWorld[world.id] ?? 1;

              return (
                <button
                  key={world.id}
                  ref={(el) => {
                    cardRefs.current[world.id] = el;
                  }}
                  type="button"
                  onClick={() => onSelectWorld(world.id)}
                  aria-label={`Chọn chủ đề ${world.titleVi}`}
                  className="toy-btn group relative z-10 flex w-[296px] shrink-0 snap-center flex-col items-center pt-7 text-center lg:w-[252px]"
                >
                  {/* Cartoon Biome Landmark Crown protruding above island */}
                  <div className="pointer-events-none absolute top-0 left-1/2 z-20 -translate-x-1/2">
                    <IslandBiomeCrown worldId={world.id} />
                  </div>

                  {/* Sculpted 3D Sandy Beach & Water-Foam Island Landmass */}
                  <div
                    className={`relative flex w-full flex-col items-center justify-between rounded-[2.4rem] border-4 border-amber-200 border-b-[10px] border-b-amber-700/70 bg-gradient-to-b ${world.cardGradient} px-4 pt-6 pb-4 text-white shadow-[0_14px_0_rgba(14,116,144,0.35)] ring-4 ring-white/80 lg:px-3.5 lg:pt-5 lg:pb-3.5`}
                  >
                    {/* Island Index + Star Progress */}
                    <div className="flex w-full items-center justify-between gap-1">
                      <span className="rounded-full border-2 border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-black text-amber-950 shadow-sm">
                        {world.badgeEmoji} Đảo {idx + 1}
                      </span>
                      <span className="rounded-full border-2 border-white bg-amber-300 px-2.5 py-0.5 text-xs font-black text-amber-950 shadow-sm">
                        ⭐ {worldStars}/{worldMaxStars}
                      </span>
                    </div>

                    {/* Preview Showcase Grid on Warm Island Map Inset */}
                    <div className="my-3 grid grid-cols-2 gap-2.5 rounded-[1.5rem] border-2 border-white/60 bg-white/25 p-2.5 lg:my-2.5 lg:gap-2 lg:p-2">
                      {world.id === 'numbers' ? (
                        [
                          { n: '1', bg: 'bg-red-500' },
                          { n: '2', bg: 'bg-orange-500' },
                          { n: '3', bg: 'bg-amber-400' },
                          { n: '10', bg: 'bg-emerald-500' },
                        ].map((chip) => (
                          <div
                            key={chip.n}
                            className={`flex h-16 w-16 items-center justify-center rounded-2xl border-3 border-white ${chip.bg} text-3xl font-black text-white shadow lg:h-15 lg:w-15`}
                          >
                            {chip.n}
                          </div>
                        ))
                      ) : world.id === 'shapes' ? (
                        SHAPE_PREVIEW_BLOCKS.map((sh) => (
                          <div
                            key={sh.id}
                            className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-white bg-white p-1.5 shadow lg:h-15 lg:w-15"
                          >
                            <ShapeGraphic
                              shape={sh.id}
                              colorHex={sh.hex}
                              darkHex={sh.dark}
                              variant="block"
                              className="h-12 w-12"
                            />
                          </div>
                        ))
                      ) : (
                        world.previewIcons.map((src, i) => (
                          <div
                            key={i}
                            className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-white bg-white p-1.5 shadow lg:h-15 lg:w-15"
                          >
                            <AssetImage
                              cartoonSrc={src}
                              emoji={world.badgeEmoji}
                              alt={world.titleVi}
                              visualStyle="cartoon"
                              className="h-12 w-12"
                            />
                          </div>
                        ))
                      )}
                    </div>

                    {/* Parchment Ribbon Title Plaque */}
                    <div className="w-full rounded-2xl border-2 border-amber-300 bg-amber-50 px-2.5 py-1.5 text-slate-900 shadow-sm">
                      <h2 className="text-lg font-black leading-tight tracking-tight text-slate-900 lg:text-base">
                        {world.titleVi}
                      </h2>
                      <p className="mt-0.5 line-clamp-2 min-h-[28px] text-[11px] font-bold leading-snug text-slate-600">
                        {world.subtitleVi}
                      </p>
                    </div>

                    {/* Beach Dock Play CTA */}
                    <div className="mt-2.5 flex w-full items-center justify-between rounded-full border-2 border-white bg-white px-3 py-1.5 text-slate-900 shadow-md">
                      <span className="text-xs font-extrabold text-slate-700">
                        Mở {unlockedInWorld}/{worldLevels.length} màn
                      </span>
                      <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-amber-950 shadow-sm">
                        Vào Chơi ▶
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Wooden Map Legend Quick-Jump Dock (4 Islands) */}
      <footer className="z-20 shrink-0 px-safe pb-safe pt-1">
        <div className="mx-auto flex max-w-xl items-center justify-center gap-1.5 rounded-full border-4 border-amber-300 bg-amber-50 p-1.5 shadow-lg">
          {WORLDS.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => scrollToWorld(w.id)}
              className={`toy-btn flex-1 truncate rounded-full px-2 py-2 text-[11px] font-black transition-colors sm:text-xs md:text-sm ${
                focusedWorld === w.id
                  ? `${w.headerBg} text-white shadow`
                  : 'bg-white text-slate-700'
              }`}
            >
              {w.badgeEmoji} {w.shortTitleVi}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}
