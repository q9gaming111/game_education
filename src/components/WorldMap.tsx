import { useEffect, useMemo, useRef } from 'react';
import { getLevelsForWorld, WORLD_CHAPTERS, WORLDS, type WorldChapterMeta } from '../data/levels';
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

interface MapSection {
  key: string;
  chapter?: WorldChapterMeta;
  levels: LevelConfig[];
}

const SCENERY_BY_WORLD: Record<WorldId, string[]> = {
  animals: ['🌴', '🌳', '🏡', '🌻', '🍄', '🪵', '🏕️', '🌿'],
  colors: ['🌈', '🌸', '🎈', '🎨', '🌷', '☀️'],
  numbers: ['🚂', '⭐', '🚩', '☁️', '🏆', '🎈'],
  shapes: ['🏰', '🧱', '📐', '⭐', '🚀', '🎨'],
};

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
  const chapterRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const world = WORLDS.find((w) => w.id === worldId) ?? WORLDS[0];
  const worldLevels = useMemo(() => getLevelsForWorld(worldId), [worldId]);
  const unlockedOrder = progress.unlockedByWorld[worldId] ?? 1;
  const worldStars = getWorldStars(progress, worldId);
  const worldMaxStars = worldLevels.length * 3;
  const { visualStyle, soundEnabled } = progress.settings;

  const chapters = WORLD_CHAPTERS[worldId] ?? [];
  const isMultiChapter = worldLevels.length > 15 && chapters.length > 1;

  const sections: MapSection[] = useMemo(() => {
    if (!isMultiChapter) {
      return [{ key: worldId, levels: worldLevels }];
    }
    return chapters
      .map((ch) => ({
        key: `${worldId}-ch-${ch.id}`,
        chapter: ch,
        levels: worldLevels.filter((l) => l.orderInWorld >= ch.startOrder && l.orderInWorld <= ch.endOrder),
      }))
      .filter((s) => s.levels.length > 0);
  }, [chapters, isMultiChapter, worldId, worldLevels]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      activeNodeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 160);
    return () => window.clearTimeout(timer);
  }, [worldId, unlockedOrder]);

  const scrollToChapter = (chapterId: number) => {
    chapterRefs.current[chapterId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const rowHeight = 164;
  const sceneryProps = SCENERY_BY_WORLD[worldId];

  return (
    <div className={`relative flex h-[100dvh] w-full flex-col overflow-hidden bg-gradient-to-b ${world.bgGradient}`}>
      {/* Solid Crisp Top HUD (zero backdrop-blur) */}
      <header className="z-30 shrink-0 border-b-4 border-amber-300 bg-white shadow-md pt-safe px-safe pb-2">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-2">
          {/* Back to Horizontal Cartoon Archipelago Map */}
          <button
            type="button"
            onClick={onBackToHub}
            aria-label="Quay về bản đồ chủ đề"
            className="toy-btn flex min-h-[44px] items-center gap-1 rounded-full border-2 border-rose-300 bg-rose-500 px-3 py-1.5 text-xs font-black text-white shadow md:min-h-[48px] md:px-4 md:text-base"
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

        {/* Sticky Quick Chapter Jump Bar for Multi-Chapter Maps */}
        {isMultiChapter && (
          <div className="no-scrollbar mx-auto mt-2 flex max-w-4xl items-center gap-1.5 overflow-x-auto pb-0.5">
            {chapters.map((ch) => {
              const isCurrentCh = unlockedOrder >= ch.startOrder && unlockedOrder <= ch.endOrder;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToChapter(ch.id)}
                  className={`toy-btn shrink-0 rounded-full border-2 px-3 py-1 text-xs font-black shadow-sm ${
                    isCurrentCh
                      ? `${ch.bannerBg} border-amber-300 text-white`
                      : 'border-slate-200 bg-slate-100 text-slate-700'
                  }`}
                >
                  {ch.emoji} {ch.startOrder}–{ch.endOrder}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Scrollable Cartoon Winding Adventure Trail Map */}
      <main className="relative flex-1 overflow-y-auto overscroll-contain pb-safe">
        <div className="mx-auto max-w-3xl px-4 pt-5 pb-24">
          {/* Cartoon Wooden Map Banner */}
          <div className="relative z-10 mx-auto mb-6 flex max-w-md flex-col items-center rounded-[2rem] border-4 border-amber-300 border-b-8 border-b-amber-700/50 bg-amber-50 px-5 py-3 text-center shadow-lg">
            <span
              className={`rounded-full ${world.headerBg} px-4 py-1 text-sm font-black text-white shadow-sm md:text-base`}
            >
              {world.badgeEmoji} {world.titleVi} ({worldLevels.length} màn)
            </span>
            <p className="mt-1 text-xs font-bold text-slate-700 md:text-sm">{world.subtitleVi}</p>
          </div>

          {/* Chunked Cartoon Trail Sections (<= 1640px per SVG for locked 60fps on iOS Safari) */}
          <div className="flex flex-col gap-6">
            {sections.map((section, sIdx) => {
              const svgHeight = section.levels.length * rowHeight;

              return (
                <div
                  key={section.key}
                  ref={(el) => {
                    if (section.chapter) {
                      chapterRefs.current[section.chapter.id] = el;
                    }
                  }}
                  className="relative"
                >
                  {/* Cartoon Chapter Milestone Archway */}
                  {section.chapter && (
                    <div className="relative z-10 mx-auto mb-3 flex max-w-sm items-center justify-center gap-2 rounded-2xl border-4 border-white border-b-6 border-b-amber-800/35 bg-white px-4 py-2 text-center shadow-md">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${section.chapter.bannerBg} text-lg text-white shadow`}
                      >
                        {section.chapter.emoji}
                      </span>
                      <div className="text-left">
                        <div className="text-xs font-black uppercase tracking-wide text-amber-700">
                          Chặng {section.chapter.id} • Màn {section.chapter.startOrder}–{section.chapter.endOrder}
                        </div>
                        <div className="text-sm font-black text-slate-900 md:text-base">
                          {section.chapter.titleVi}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Vertical Winding Double-Layer Cartoon Dirt/Sand Road + Level Stepping Stones */}
                  <div className="relative mx-auto w-full max-w-lg" style={{ height: `${svgHeight}px` }}>
                    <svg
                      viewBox={`0 0 100 ${svgHeight}`}
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      aria-hidden="true"
                    >
                      {section.levels.slice(0, -1).map((lvl, idx) => {
                        const next = section.levels[idx + 1];
                        const y1 = idx * rowHeight + rowHeight / 2;
                        const y2 = (idx + 1) * rowHeight + rowHeight / 2;
                        const midY = (y1 + y2) / 2;
                        const isPathUnlocked = isLevelUnlocked(progress, next);
                        const d = `M ${lvl.mapX} ${y1} C ${lvl.mapX} ${midY}, ${next.mapX} ${midY}, ${next.mapX} ${y2}`;

                        return (
                          <g key={lvl.id}>
                            {/* Outer warm cartoon earth/border track */}
                            <path
                              d={d}
                              fill="none"
                              stroke={isPathUnlocked ? 'rgba(180, 83, 9, 0.48)' : 'rgba(100, 116, 139, 0.25)'}
                              strokeWidth="8.5"
                              strokeLinecap="round"
                            />
                            {/* Inner sandy cartoon trail */}
                            <path
                              d={d}
                              fill="none"
                              stroke={isPathUnlocked ? '#fef3c7' : 'rgba(255,255,255,0.45)'}
                              strokeWidth="5.2"
                              strokeLinecap="round"
                            />
                            {/* Center dashed adventure stepping guide */}
                            <path
                              d={d}
                              fill="none"
                              stroke={isPathUnlocked ? '#f59e0b' : 'rgba(255,255,255,0.55)'}
                              strokeWidth="1.8"
                              strokeDasharray="5 7"
                              strokeLinecap="round"
                            />
                          </g>
                        );
                      })}
                    </svg>

                    {/* Decorative Cartoon Scenery Props placed safely opposite each curve */}
                    {section.levels.map((lvl, idx) => {
                      if (idx % 2 !== 0) return null;
                      const propEmoji = sceneryProps[(sIdx * 3 + idx) % sceneryProps.length];
                      const propX = lvl.mapX < 50 ? 82 : 18;
                      const topY = idx * rowHeight + rowHeight / 2;
                      return (
                        <div
                          key={`prop-${lvl.id}`}
                          aria-hidden="true"
                          style={{ left: `${propX}%`, top: `${topY}px` }}
                          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 select-none"
                        >
                          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/70 bg-white/45 text-3xl shadow-sm">
                            {propEmoji}
                          </div>
                        </div>
                      );
                    })}

                    {/* Level Stepping-Stone Island Nodes */}
                    {section.levels.map((lvl, idx) => {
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
                                🧭 Chơi màn này!
                              </div>
                            )}

                            {/* 3D Cartoon Island Stepping-Stone Base */}
                            <button
                              ref={isCurrent ? activeNodeRef : undefined}
                              type="button"
                              disabled={!unlocked}
                              onClick={() => onSelectLevel(lvl)}
                              aria-label={`Màn ${lvl.orderInWorld}: ${lvl.titleVi}`}
                              className={`toy-btn relative flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-amber-100 shadow-[0_8px_0_rgba(120,53,15,0.28)] md:h-28 md:w-28 ${
                                unlocked
                                  ? `bg-gradient-to-b ${world.nodeBg} border-b-8 ${world.nodeBorder}`
                                  : 'bg-slate-300 border-b-8 border-slate-500 opacity-85'
                              } ${isCurrent ? 'animate-pulse-ring ring-4 ring-amber-300' : ''}`}
                            >
                              <span
                                className={`absolute -top-2 -left-1 flex h-8 min-w-[2rem] items-center justify-center rounded-full border-2 border-white px-1 text-xs font-black shadow md:h-9 md:min-w-[2.25rem] md:text-sm ${
                                  unlocked ? 'bg-amber-400 text-amber-950' : 'bg-slate-500 text-white'
                                }`}
                              >
                                {lvl.orderInWorld}
                              </span>

                              {stars === 3 && (
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute -top-3 -right-1 text-xl drop-shadow"
                                >
                                  👑
                                </span>
                              )}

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
                              <span className="mt-1 max-w-[172px] rounded-xl border-2 border-amber-200 bg-white px-2.5 py-0.5 text-center text-xs font-extrabold text-slate-800 shadow-sm md:max-w-[210px] md:text-sm">
                                {lvl.titleVi}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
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
