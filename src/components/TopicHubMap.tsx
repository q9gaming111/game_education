import { useRef, useState } from 'react';
import { getLevelsForWorld, WORLDS } from '../data/levels';
import { getTotalStars, getWorldStars, TOTAL_LEVELS } from '../storage/progressStorage';
import type { PersistedGameData, WorldId } from '../types/game';
import { AssetImage } from './AssetImage';

interface TopicHubMapProps {
  progress: PersistedGameData;
  onSelectWorld: (worldId: WorldId) => void;
  onOpenExplore: () => void;
  onOpenParentGate: () => void;
  onToggleVisualStyle: () => void;
  onToggleSound: () => void;
}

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
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-gradient-to-b from-sky-400 via-sky-300 to-cyan-300">
      {/* Crisp Solid Top HUD (zero backdrop-blur for 60fps iPad/iPhone) */}
      <header className="z-30 shrink-0 border-b-4 border-sky-200 bg-white shadow-md pt-safe px-safe pb-2.5">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 rounded-full border-2 border-amber-300 bg-amber-100 px-3 py-1.5 shadow-sm md:px-4 md:py-2">
            <span className="text-xl md:text-2xl">⭐</span>
            <span className="text-base font-black text-amber-800 md:text-xl">
              {totalStars}
              <span className="text-xs font-bold text-amber-600 md:text-sm">/{maxStars}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleVisualStyle}
            aria-label="Đổi kiểu hình ảnh"
            className={`toy-btn flex min-h-[44px] items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-black shadow-sm md:min-h-[50px] md:px-4 md:text-base ${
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
              className="toy-btn flex min-h-[44px] items-center gap-1 rounded-full border-2 border-purple-400 bg-purple-500 px-3 py-1.5 text-xs font-black text-white shadow md:min-h-[50px] md:px-4 md:text-base"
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

      {/* Panoramic Title */}
      <div className="shrink-0 px-4 pt-4 text-center md:pt-6">
        <span className="inline-block rounded-full bg-white/90 px-4 py-1 text-xs font-black text-sky-800 shadow-sm md:text-sm">
          🗺️ BẢN ĐỒ PHIÊU LƯU CHỦ ĐỀ
        </span>
        <h1 className="mt-1.5 text-2xl font-black text-white md:text-4xl">
          Bé Muốn Khám Phá Đảo Nào?
        </h1>
      </div>

      {/* Horizontal Topic Islands Map (Swipeable on iPhone 13 Pro Max, Panoramic Side-by-Side on iPad) */}
      <main className="relative flex min-h-0 flex-1 items-center">
        <div
          ref={scrollerRef}
          className="no-scrollbar relative flex h-full w-full snap-x snap-mandatory items-center overflow-x-auto overflow-y-hidden px-8 md:px-10"
        >
          <div className="relative mx-auto flex items-center gap-6 py-4 md:gap-8 lg:gap-10">
            {/* Horizontal dashed ocean sea-route connecting the 3 Topic Islands */}
            <svg
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-1/2 left-12 right-12 h-24 w-[calc(100%-6rem)] -translate-y-1/2"
              aria-hidden="true"
            >
              <path
                d="M 0 60 Q 250 10, 500 60 T 1000 60"
                fill="none"
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="10"
                strokeDasharray="18 16"
                strokeLinecap="round"
              />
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
                  className={`toy-btn relative z-10 flex w-[308px] shrink-0 snap-center flex-col items-center justify-between rounded-[2.25rem] border-4 border-white border-b-8 border-b-sky-800/30 bg-gradient-to-b ${world.cardGradient} p-5 text-center text-white shadow-xl md:w-[320px] lg:w-[336px] md:p-6`}
                >
                  {/* Island Index + Level Progress Pill */}
                  <div className="flex w-full items-center justify-between">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-black text-slate-800 shadow-sm md:text-sm">
                      {world.badgeEmoji} Đảo {idx + 1}
                    </span>
                    <span className="rounded-full bg-amber-300 px-3 py-1 text-xs font-black text-amber-950 shadow-sm md:text-sm">
                      ⭐ {worldStars}/{worldMaxStars}
                    </span>
                  </div>

                  {/* Preview Showcase Grid */}
                  <div className="my-4 grid grid-cols-2 gap-3 rounded-3xl bg-white/25 p-3.5 md:my-5">
                    {world.id === 'numbers' ? (
                      [
                        { n: '1', bg: 'bg-red-500' },
                        { n: '2', bg: 'bg-orange-500' },
                        { n: '3', bg: 'bg-amber-400' },
                        { n: '10', bg: 'bg-emerald-500' },
                      ].map((chip) => (
                        <div
                          key={chip.n}
                          className={`flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white ${chip.bg} text-4xl font-black text-white shadow md:h-22 md:w-22`}
                        >
                          {chip.n}
                        </div>
                      ))
                    ) : (
                      world.previewIcons.map((src, i) => (
                        <div
                          key={i}
                          className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-white bg-white p-2 shadow md:h-22 md:w-22"
                        >
                          <AssetImage
                            cartoonSrc={src}
                            emoji={world.badgeEmoji}
                            alt={world.titleVi}
                            visualStyle="cartoon"
                            className="h-14 w-14 md:h-16 md:w-16"
                          />
                        </div>
                      ))
                    )}
                  </div>

                  {/* Island Name & Subtitle */}
                  <h2 className="text-2xl font-black tracking-tight md:text-3xl">{world.titleVi}</h2>
                  <p className="mt-1 min-h-[38px] text-xs font-bold text-white/95 md:text-sm">
                    {world.subtitleVi}
                  </p>

                  {/* Play CTA inside Island */}
                  <div className="mt-4 flex w-full items-center justify-between rounded-full border-2 border-white bg-white px-4 py-2.5 text-slate-900 shadow-md">
                    <span className="text-xs font-extrabold text-slate-600 md:text-sm">
                      Mở {unlockedInWorld}/{worldLevels.length} màn
                    </span>
                    <span className="rounded-full bg-amber-400 px-3.5 py-1 text-sm font-black text-amber-950">
                      Vào Chơi ▶
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Bottom Quick-Jump Horizontal Topic Pills (super handy on iPhone 13 Pro Max) */}
      <footer className="z-20 shrink-0 px-safe pb-safe pt-1">
        <div className="mx-auto flex max-w-md items-center justify-center gap-2 rounded-full border-2 border-white bg-white/95 p-1.5 shadow-lg">
          {WORLDS.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => scrollToWorld(w.id)}
              className={`toy-btn flex-1 rounded-full py-2 text-xs font-black transition-colors md:text-sm ${
                focusedWorld === w.id
                  ? `${w.headerBg} text-white shadow`
                  : 'bg-slate-100 text-slate-700'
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
