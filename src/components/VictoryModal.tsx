import { useEffect } from 'react';
import { audioEngine } from '../audio/AudioEngine';
import type { LanguageMode, LevelConfig } from '../types/game';
import { ConfettiOverlay } from './ConfettiOverlay';

interface VictoryModalProps {
  level: LevelConfig;
  nextLevel: LevelConfig | null;
  stars: 1 | 2 | 3;
  language: LanguageMode;
  onNextLevel: () => void;
  onBackToMap: () => void;
}

export function VictoryModal({
  level,
  nextLevel,
  stars,
  language,
  onNextLevel,
  onBackToMap,
}: VictoryModalProps) {
  useEffect(() => {
    audioEngine.playSfx('victory');
    const t = window.setTimeout(() => {
      void audioEngine.speakKey(
        'victory',
        `Hoan hô! Bé giỏi quá! Bé đã hoàn thành màn ${level.orderInWorld} thật xuất sắc!`,
        `Hooray! You completed level ${level.orderInWorld}!`,
        language,
      );
    }, 550);
    return () => window.clearTimeout(t);
  }, [language, level.orderInWorld]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-sky-950/65 p-4">
      <ConfettiOverlay active />
      <div className="animate-pop-in relative z-50 flex w-full max-w-md flex-col items-center rounded-[2rem] border-8 border-amber-300 bg-white p-6 text-center shadow-2xl md:p-8">
        <span className="rounded-full bg-amber-100 px-4 py-1 text-sm font-black text-amber-800">
          🎉 HOÀN THÀNH MÀN {level.orderInWorld} 🎉
        </span>
        <h2 className="mt-2 text-3xl font-black text-slate-900 md:text-4xl">Bé Giỏi Quá!</h2>
        <p className="mt-1 text-base font-bold text-slate-500">{level.titleVi}</p>

        {/* Big Golden Stars */}
        <div className="my-6 flex items-center justify-center gap-3">
          {[1, 2, 3].map((s) => (
            <span
              key={s}
              className={`text-6xl md:text-7xl ${
                s <= stars ? 'animate-bounce-soft opacity-100' : 'opacity-25 grayscale'
              }`}
              style={{ animationDelay: `${s * 0.18}s` }}
            >
              ⭐
            </span>
          ))}
        </div>

        <div className="flex w-full flex-col gap-3">
          {nextLevel && (
            <button
              type="button"
              onClick={onNextLevel}
              className="toy-btn min-h-[70px] w-full rounded-full border-4 border-white border-b-8 border-b-emerald-700 bg-gradient-to-b from-emerald-400 to-green-500 text-2xl font-black text-white shadow-xl"
            >
              ▶ Màn Tiếp Theo ({nextLevel.orderInWorld})
            </button>
          )}
          <button
            type="button"
            onClick={onBackToMap}
            className="toy-btn min-h-[60px] w-full rounded-full border-4 border-sky-200 border-b-4 border-b-sky-400 bg-sky-100 text-xl font-black text-sky-900"
          >
            🗺️ Về Bản Đồ
          </button>
        </div>
      </div>
    </div>
  );
}
