import { ANIMALS_BY_ID } from '../data/animals';
import type { VisualStyle } from '../types/game';
import { AssetImage } from './AssetImage';

interface SplashScreenProps {
  visualStyle: VisualStyle;
  onStart: () => void;
}

export function SplashScreen({ visualStyle, onStart }: SplashScreenProps) {
  const mascots = [
    ANIMALS_BY_ID.lion,
    ANIMALS_BY_ID.dolphin,
    ANIMALS_BY_ID.butterfly,
    ANIMALS_BY_ID.dog,
  ];

  return (
    <div className="relative flex h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-sky-400 via-sky-300 to-emerald-300 px-safe pt-safe pb-safe">
      {/* Decorative soft clouds */}
      <div className="pointer-events-none absolute top-10 left-6 h-14 w-28 rounded-full bg-white/75 blur-[1px] animate-float-slow" />
      <div
        className="pointer-events-none absolute top-20 right-6 h-16 w-36 rounded-full bg-white/70 blur-[1px] animate-float-slow"
        style={{ animationDelay: '1.1s' }}
      />
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[135%] -translate-x-1/2 rounded-[100%] bg-emerald-400 border-t-8 border-emerald-200/80" />

      {/* Top badge */}
      <div className="z-10 mt-4 flex flex-col items-center text-center md:mt-8">
        <span className="rounded-full bg-white/85 px-5 py-1.5 text-sm font-extrabold text-sky-700 shadow-sm md:text-base">
          ✨ Dành cho bé 2 – 5 tuổi ✨
        </span>
        <h1 className="mt-4 text-4xl font-black tracking-tight text-white drop-shadow-[0_4px_0_rgba(14,116,144,0.65)] sm:text-5xl md:text-6xl">
          Đảo Nhí Phiêu Lưu
        </h1>
        <p className="mt-2 text-base font-extrabold text-sky-950/85 sm:text-lg md:text-2xl">
          🐾 Động Vật • 🎨 Màu Sắc • 🔢 Chữ Số • 🔷 Hình Khối
        </p>
      </div>

      {/* Cute mascots showcase */}
      <div className="z-10 my-2 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4 md:gap-8">
        {mascots.map((animal, i) => (
          <div
            key={animal.id}
            className="animate-bounce-soft flex h-28 w-28 items-center justify-center rounded-3xl border-4 border-white bg-white/85 p-2 shadow-xl md:h-36 md:w-36"
            style={{ animationDelay: `${i * 0.25}s` }}
          >
            <AssetImage
              cartoonSrc={animal.cartoonSrc}
              realSrc={animal.realSrc}
              emoji={animal.emoji}
              alt={animal.nameVi}
              visualStyle={visualStyle}
              className="h-20 w-20 md:h-28 md:w-28"
            />
          </div>
        ))}
      </div>

      {/* Giant iOS Audio-Unlock Play CTA */}
      <div className="z-10 mb-6 flex w-full max-w-sm flex-col items-center gap-3 md:mb-10">
        <button
          type="button"
          onClick={onStart}
          className="toy-btn animate-pulse-ring flex min-h-[86px] w-full items-center justify-center gap-3 rounded-full border-4 border-white border-b-8 border-b-orange-700 bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 px-10 text-3xl font-black text-white shadow-2xl md:min-h-[96px] md:text-4xl"
        >
          <span className="text-4xl">▶</span>
          <span>CHƠI NGAY</span>
        </button>
        <p className="text-sm font-bold text-emerald-950/80 md:text-base">
          🔊 Chạm nút lớn để bật âm thanh & bắt đầu đi map!
        </p>
      </div>
    </div>
  );
}
