import { useEffect, useRef, useState } from 'react';
import { TOTAL_LEVELS } from '../storage/progressStorage';
import type { GameSettings, LanguageMode, VisualStyle } from '../types/game';

interface ParentGateModalProps {
  settings: GameSettings;
  unlockedTotalCount: number;
  onUpdateSettings: (partial: Partial<GameSettings>) => void;
  onUnlockAll: () => void;
  onResetProgress: () => void;
  onClose: () => void;
}

const HOLD_MS = 1500;

export function ParentGateModal({
  settings,
  unlockedTotalCount,
  onUpdateSettings,
  onUnlockAll,
  onResetProgress,
  onClose,
}: ParentGateModalProps) {
  const [unlockedGate, setUnlockedGate] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const timerRef = useRef<number | null>(null);

  const cancelHold = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsHolding(false);
  };

  useEffect(() => cancelHold, []);

  const startHold = () => {
    if (unlockedGate) return;
    cancelHold();
    setIsHolding(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setIsHolding(false);
      setUnlockedGate(true);
    }, HOLD_MS);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4">
      <div className="animate-pop-in w-full max-w-md rounded-3xl border-4 border-white bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900">
            {unlockedGate ? '⚙️ Cài Đặt Phụ Huynh' : '🔒 Góc Phụ Huynh'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="toy-btn flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-lg font-black text-slate-700"
          >
            ✕
          </button>
        </div>

        {!unlockedGate ? (
          <div className="mt-5 flex flex-col items-center text-center">
            <p className="text-sm font-bold text-slate-600">
              Nhấn và giữ nút bên dưới trong 2 giây để mở Cài đặt (tránh bé chạm nhầm):
            </p>
            <button
              type="button"
              onPointerDown={startHold}
              onPointerUp={cancelHold}
              onPointerLeave={cancelHold}
              onPointerCancel={cancelHold}
              onContextMenu={(e) => e.preventDefault()}
              className="relative mt-5 flex min-h-[72px] w-full items-center justify-center overflow-hidden rounded-2xl border-4 border-sky-300 bg-sky-100 text-lg font-black text-sky-950 shadow-md select-none"
            >
              <div
                className={`pointer-events-none absolute inset-y-0 left-0 bg-sky-400/75 ${
                  isHolding ? 'w-full transition-[width] duration-[1500ms] ease-linear' : 'w-0 transition-none'
                }`}
              />
              <span className="relative z-10">
                {isHolding ? 'Đang mở khóa...' : '👆 Nhấn & Giữ 2 giây để mở'}
              </span>
            </button>
          </div>
        ) : (
          <div className="mt-4 flex flex-col gap-4">
            {/* Language Selection */}
            <div>
              <p className="mb-1.5 text-sm font-extrabold text-slate-700">🗣️ Ngôn ngữ giọng đọc</p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'vi', label: 'Tiếng Việt' },
                    { id: 'en', label: 'English' },
                    { id: 'bilingual', label: 'Song ngữ' },
                  ] as { id: LanguageMode; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onUpdateSettings({ language: item.id })}
                    className={`toy-btn min-h-[46px] rounded-xl border-2 px-2 text-sm font-black ${
                      settings.language === item.id
                        ? 'border-sky-600 bg-sky-500 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Style Selection */}
            <div>
              <p className="mb-1.5 text-sm font-extrabold text-slate-700">🖼️ Kiểu hình ảnh động vật</p>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'cartoon', label: '🎨 Hoạt hình (Cartoon)' },
                    { id: 'real', label: '📷 Ảnh thật ngoài đời' },
                  ] as { id: VisualStyle; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onUpdateSettings({ visualStyle: item.id })}
                    className={`toy-btn min-h-[48px] rounded-xl border-2 px-2 text-sm font-black ${
                      settings.visualStyle === item.id
                        ? 'border-indigo-600 bg-indigo-500 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Audio switches */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
                className={`toy-btn min-h-[48px] rounded-xl border-2 text-sm font-black ${
                  settings.soundEnabled
                    ? 'border-emerald-500 bg-emerald-100 text-emerald-900'
                    : 'border-slate-200 bg-slate-100 text-slate-500'
                }`}
              >
                {settings.soundEnabled ? '🔊 Âm thanh: BẬT' : '🔇 Âm thanh: TẮT'}
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ bgmEnabled: !settings.bgmEnabled })}
                className={`toy-btn min-h-[48px] rounded-xl border-2 text-sm font-black ${
                  settings.bgmEnabled
                    ? 'border-amber-500 bg-amber-100 text-amber-900'
                    : 'border-slate-200 bg-slate-100 text-slate-500'
                }`}
              >
                {settings.bgmEnabled ? '🎵 Nhạc nền: BẬT' : '🎵 Nhạc nền: TẮT'}
              </button>
            </div>

            {/* Map progress controls */}
            <div className="flex flex-col gap-2 border-t border-slate-200 pt-3">
              <button
                type="button"
                disabled={unlockedTotalCount >= TOTAL_LEVELS}
                onClick={onUnlockAll}
                className="toy-btn min-h-[48px] rounded-xl bg-amber-400 px-4 text-sm font-black text-amber-950 shadow disabled:opacity-50"
              >
                🔓 Mở khóa tất cả {TOTAL_LEVELS} màn (Hiện tại: {unlockedTotalCount}/{TOTAL_LEVELS})
              </button>
              <button
                type="button"
                onClick={onResetProgress}
                className="toy-btn min-h-[44px] rounded-xl border-2 border-rose-200 bg-rose-50 px-4 text-sm font-black text-rose-700"
              >
                🗑️ Xóa tiến độ lưu trong localStorage
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
