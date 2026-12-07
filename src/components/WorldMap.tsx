import { useEffect, useRef } from 'react';
import { getLevelsForWorld, WORLDS } from '../data/levels';
import { getWorldStars, isLevelUnlocked } from '../storage/progressStorage';
import type { LevelConfig, PersistedGameData, WorldId } from '../types/game';
import { AssetImage } from './AssetImage';

interface WorldMapProps {
  worldId: WorldId;
  progress: PersistedGameData;
  onBackToHub: () => void;
  onSelectLevel: (level: LevelConfig) => void;
  onOpenExplore: () => void;
  onOpenParentGate: () => void;
  onToggleVisualStyle: () => void;
  onToggleSound: () => void;
}

export function WorldMap({
  worldId,
  progress,
  onBackToHub,
  onSelectLevel,
  onOpenExplore,
  onOpenParentGate,
  onToggleVisualStyle,
  onToggleSound,
}: WorldMapProps) {
  const activeNodeRef = useRef<HTMLButtonElement | null>(null);
  const world = WORLDS.find((w) => w.id === worldId) ?? WORLDS[0];
  const worldLevels = getLevelsForWorld(worldId);
  const unlockedOrder = progress.unlockedByWorld[worldId] ?? 1;
  const worldStars = getWorldStars(progress, worldId);
  const worldMaxStars = worldLevels.length * 3;
  const { visualStyle, soundEnabled } = progress.settings;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      activeNodeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 160);
    return () => window.clearTimeout(timer);
  }, [worldId, unlockedOrder]);

  const rowHeight = 168;
  const svgHeight = worldLevels.length * rowHeight;

  return (
    <div className={`flex h-[100dvh] w-full flex-col overflow-hidden bg-gradient-to-b ${world.bgGradient}`}>
      {/* Solid Crisp Top HUD (zero backdrop-blur) */}
      <header className="z-30 shrink-0 border-b-4 border-white/80 bg-white shadow-md pt-safe px-safe pb-2.5">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-2">
          {/* Back to Horizontal Topic Hub */}
          <button
            type="button"
            onClick={onBackToHub}
            aria-label="Quay về bản đồ chủ đề"
            className="toy-btn flex min-h-[44px] items-center gap-1 rounded-full border-2 border-rose-300 bg-rose-500 px-3 py-1.5 text-xs font-black text-white shadow md:min-h-[50px] md:px-4 md:text-base"
          >
            <span className="text-lg">⬅</span>
            <span>Chủ Đề</span>
          </button>

          {/* World Stars Pill */}
          <div className="flex items-center gap-1 rounded-full border-2 border-amber-300 bg-amber-100 px-3 py-1.5 shadow-sm md:px-4">
            <span className="text-lg md:text-xl">⭐</span>
            <span className="text-sm font-black text-amber-800 md:text-lg">
              {worldStars}
              <span className="text-xs font-bold text-amber-600">/{worldMaxStars}</span>
            </span>
          </div>

          {/* Right action buttons */}
          <div className="flex items-center gap-1.5 md:gap-2">
            {worldId === 'animals' && (
              <button
                type="button"
                onClick={onToggleVisualStyle}
                aria-label="Đổi kiểu hình ảnh"
                className={`toy-btn flex min-h-[44px] items-center gap-1 rounded-full border-2 px-2.5 py-1.5 text-xs font-black shadow-sm md:px-3.5 md:text-sm ${
                  visualStyle === 'real'
                    ? 'border-indigo-400 bg-indigo-100 text-indigo-800'
                    : 'border-emerald-400 bg-emerald-100 text-emerald-800'
                }`}
              >
                <span className="text-base">{visualStyle === 'real' ? '📷' : '🎨'}</span>
                <span className="hidden sm:inline">
                  {visualStyle === 'real' ? 'Ảnh thật' : 'Hoạt hình'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenExplore}
              aria-label="Mở thẻ học tự do"
              className="toy-btn flex h-11 w-11 items-center justify-center rounded-full border-2 border-purple-400 bg-purple-500 text-xl text-white shadow md:h-12 md:w-12"
            >
              📖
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

      {/* Scrollable Vertical Winding Level Map for Selected Topic */}
      <main className="flex-1 overflow-y-auto overscroll-contain pb-safe">
        <div className="mx-auto max-w-3xl px-4 pt-6 pb-20">
          {/* Topic Banner */}
          <div className="relative z-10 mx-auto mb-8 flex max-w-md flex-col items-center rounded-3xl border-4 border-white bg-white px-5 py-3 text-center shadow-lg">
            <span
              className={`rounded-full ${world.headerBg} px-4 py-1 text-sm font-black text-white shadow-sm md:text-base`}
            >
              {world.badgeEmoji} {world.titleVi} ({worldLevels.length} màn)
            </span>
            <p className="mt-1 text-xs font-bold text-slate-600 md:text-sm">{world.subtitleVi}</p>
          </div>

          {/* Vertical Winding SVG Path + Level Nodes */}
          <div className="relative mx-auto w-full max-w-lg" style={{ height: `${svgHeight}px` }}>
            <svg
              viewBox={`0 0 100 ${svgHeight}`}
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {worldLevels.slice(0, -1).map((lvl, idx) => {
                const next = worldLevels[idx + 1];
                const y1 = idx * rowHeight + rowHeight / 2;
                const y2 = (idx + 1) * rowHeight + rowHeight / 2;
                const midY = (y1 + y2) / 2;
                const isPathUnlocked = isLevelUnlocked(progress, next);
                return (
                  <path
                    key={lvl.id}
                    d={`M ${lvl.mapX} ${y1} C ${lvl.mapX} ${midY}, ${next.mapX} ${midY}, ${next.mapX} ${y2}`}
                    fill="none"
                    stroke={isPathUnlocked ? '#ffffff' : 'rgba(255,255,255,0.5)'}
                    strokeWidth="3.2"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>

            {worldLevels.map((lvl, idx) => {
              const unlocked = isLevelUnlocked(progress, lvl);
              const isCurrent = lvl.orderInWorld === unlockedOrder;
              const stars = progress.starsByLevel[lvl.id] ?? 0;
              const topY = idx * rowHeight + rowHeight / 2;

              return (
                <div
                  key={lvl.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${lvl.mapX}%`, top: `${topY}px` }}
                >
                  <div className="relative flex flex-col items-center">
                    {isCurrent && (
                      <div className="animate-bounce-soft pointer-events-none absolute -top-9 rounded-full border-2 border-white bg-amber-400 px-3 py-0.5 text-xs font-black text-amber-950 shadow-md whitespace-nowrap">
                        👇 Chơi màn này!
                      </div>
                    )}

                    <button
                      ref={isCurrent ? activeNodeRef : undefined}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => onSelectLevel(lvl)}
                      aria-label={`Màn ${lvl.orderInWorld}: ${lvl.titleVi}`}
                      className={`toy-btn relative flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-white shadow-xl md:h-28 md:w-28 ${
                        unlocked
                          ? `bg-gradient-to-b ${world.nodeBg} border-b-8 ${world.nodeBorder}`
                          : 'bg-slate-300 border-b-8 border-slate-400 opacity-80'
                      } ${isCurrent ? 'animate-pulse-ring ring-4 ring-amber-300' : ''}`}
                    >
                      <span
                        className={`absolute -top-2 -left-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-sm font-black shadow md:h-9 md:w-9 md:text-base ${
                          unlocked ? 'bg-amber-400 text-amber-950' : 'bg-slate-500 text-white'
                        }`}
                      >
                        {lvl.orderInWorld}
                      </span>

                      {unlocked ? (
                        <AssetImage
                          cartoonSrc={lvl.iconSrc}
                          emoji={lvl.iconEmoji}
                          alt={lvl.titleVi}
                          visualStyle="cartoon"
                          className="h-14 w-14 md:h-16 md:w-16"
                        />
                      ) : (
                        <span className="text-4xl">🔒</span>
                      )}
                    </button>

                    <div className="mt-1.5 flex flex-col items-center">
                      <div className="flex items-center gap-0.5 text-base leading-none md:text-lg">
                        {[1, 2, 3].map((s) => (
                          <span
                            key={s}
                            className={s <= stars ? 'opacity-100' : 'opacity-30 grayscale'}
                          >
                            ⭐
                          </span>
                        ))}
                      </div>
                      <span className="mt-1 max-w-[165px] rounded-xl bg-white px-2.5 py-0.5 text-center text-xs font-extrabold text-slate-800 shadow-sm md:max-w-[200px] md:text-sm">
                        {lvl.titleVi}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
