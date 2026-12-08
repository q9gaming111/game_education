import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';
import { ANIMALS_BY_ID } from '../data/animals';
import { COLORS_BY_ID } from '../data/colors';
import { generateRoundsForLevel } from '../data/levels';
import { NUMBERS } from '../data/numbers';
import type { GameSettings, LevelConfig, RoundOption, RoundQuestion } from '../types/game';
import { AssetImage } from './AssetImage';
import { ConfettiOverlay } from './ConfettiOverlay';
import { ShapeDragStage } from './ShapeDragStage';

interface GameStageProps {
  level: LevelConfig;
  settings: GameSettings;
  onExit: () => void;
  onToggleVisualStyle: () => void;
  onComplete: (stars: 1 | 2 | 3) => void;
}

function waitMs(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export function GameStage({
  level,
  settings,
  onExit,
  onToggleVisualStyle,
  onComplete,
}: GameStageProps) {
  const rounds = useMemo(() => generateRoundsForLevel(level.id), [level.id]);
  const [roundIndex, setRoundIndex] = useState(0);
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [roundMistakes, setRoundMistakes] = useState(0);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);

  const mountedRef = useRef(true);
  const sequenceTokenRef = useRef(0);

  const round: RoundQuestion | undefined = rounds[roundIndex];
  const { language, visualStyle } = settings;

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      sequenceTokenRef.current += 1;
      audioEngine.stopAllActiveAudio();
    };
  }, []);

  /**
   * Plays target animal sound FIRST on direct animal-recognition rounds,
   * then reads the question aloud. On riddle rounds (habitat/food/trait),
   * reads the riddle directly so the sound doesn't spoil the clue.
   */
  const playRoundPrompt = useCallback(
    async (q: RoundQuestion) => {
      sequenceTokenRef.current += 1;
      const token = sequenceTokenRef.current;
      audioEngine.stopAllActiveAudio();

      const playSoundBeforePrompt =
        q.targetAnimalId &&
        (q.kind === 'find-animal' ||
          q.kind === 'animal-sound-quiz' ||
          q.kind === 'animal-shadow' ||
          q.kind === 'animal-match-card');

      if (playSoundBeforePrompt && q.targetAnimalId) {
        const animal = ANIMALS_BY_ID[q.targetAnimalId];
        await audioEngine.playAnimalSound(animal);
        if (!mountedRef.current || token !== sequenceTokenRef.current) return;
        await waitMs(180);
        if (!mountedRef.current || token !== sequenceTokenRef.current) return;
      }

      await audioEngine.speakKey(q.promptVoiceKey, q.promptVi, q.promptEn, language);
    },
    [language],
  );

  useEffect(() => {
    if (!round) return;
    setRoundMistakes(0);
    setWrongId(null);
    setSolved(false);

    const t = window.setTimeout(() => {
      void playRoundPrompt(round);
    }, 200);

    return () => {
      window.clearTimeout(t);
      sequenceTokenRef.current += 1;
      audioEngine.stopAllActiveAudio();
    };
  }, [round, playRoundPrompt]);

  /**
   * Plays reward chime -> waits for animal cry to finish -> waits for narrator
   * answer explanation to finish -> brief breathing pause -> advances round.
   */
  const finishRound = useCallback(
    async (q: RoundQuestion) => {
      sequenceTokenRef.current += 1;
      const token = sequenceTokenRef.current;
      audioEngine.stopAllActiveAudio();
      setSolved(true);

      if (q.kind === 'color-balloons' || q.kind === 'number-balloons') {
        audioEngine.playSfx('pop');
      } else if (q.targetNumber) {
        audioEngine.playCountNote(q.targetNumber);
      } else {
        audioEngine.playSfx('correct');
      }

      await waitMs(220);
      if (!mountedRef.current || token !== sequenceTokenRef.current) return;

      if (q.targetAnimalId) {
        const animal = ANIMALS_BY_ID[q.targetAnimalId];
        await audioEngine.playAnimalSound(animal);
        if (!mountedRef.current || token !== sequenceTokenRef.current) return;
        await waitMs(200);
        if (!mountedRef.current || token !== sequenceTokenRef.current) return;
      }

      await audioEngine.speakKey(q.successVoiceKey, q.successVi, q.successEn, language);
      if (!mountedRef.current || token !== sequenceTokenRef.current) return;

      await waitMs(650);
      if (!mountedRef.current || token !== sequenceTokenRef.current) return;

      if (roundIndex + 1 >= rounds.length) {
        const stars: 1 | 2 | 3 = totalMistakes <= 2 ? 3 : totalMistakes <= 5 ? 2 : 1;
        onComplete(stars);
      } else {
        setRoundIndex((prev) => prev + 1);
      }
    },
    [language, onComplete, roundIndex, rounds.length, totalMistakes],
  );

  const handleOptionTap = (opt: RoundOption) => {
    if (!round || solved) return;
    if (opt.id === round.targetId) {
      void finishRound(round);
    } else {
      audioEngine.playSfx('wrong');
      setWrongId(opt.id);
      setRoundMistakes((m) => m + 1);
      setTotalMistakes((m) => m + 1);
      window.setTimeout(() => setWrongId(null), 450);
    }
  };

  if (!round) return null;

  const worldBg =
    level.world === 'animals'
      ? 'from-emerald-300 via-green-200 to-amber-100'
      : level.world === 'colors'
        ? 'from-pink-200 via-yellow-100 to-sky-200'
        : level.world === 'shapes'
          ? 'from-violet-300 via-fuchsia-100 to-amber-100'
          : 'from-sky-300 via-cyan-100 to-indigo-200';

  const showHintGlow = !solved && roundMistakes >= 2;
  const targetAnimal = round.targetAnimalId ? ANIMALS_BY_ID[round.targetAnimalId] : undefined;
  const targetColor = round.targetColorId ? COLORS_BY_ID[round.targetColorId] : undefined;
  const targetNumberItem = round.targetNumber ? NUMBERS[round.targetNumber - 1] : undefined;
  const promptText = language === 'en' ? round.promptEn : round.promptVi;

  const isBalloonRound = round.kind === 'color-balloons' || round.kind === 'number-balloons';
  const isNumberCardRound = round.kind === 'find-number' || round.kind === 'match-number-face';

  return (
    <div
      className={`relative flex h-[100dvh] w-full flex-col justify-between overflow-hidden bg-gradient-to-b ${worldBg} pt-safe pb-safe px-safe`}
    >
      <ConfettiOverlay active={solved} />

      {/* Top HUD Bar */}
      <header className="z-20 mx-auto flex w-full max-w-4xl shrink-0 items-center justify-between gap-2 pb-2">
        <button
          type="button"
          onClick={() => {
            sequenceTokenRef.current += 1;
            audioEngine.stopAllActiveAudio();
            onExit();
          }}
          aria-label="Quay về bản đồ màn chơi"
          className="toy-btn flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-rose-500 text-2xl font-black text-white shadow-lg md:h-16 md:w-16 md:text-3xl"
        >
          ⬅
        </button>

        {/* Star Round Progress */}
        <div className="flex flex-1 flex-col items-center gap-1">
          <div className="flex items-center gap-1.5 rounded-full border-2 border-white bg-white px-3 py-1.5 shadow-sm md:gap-2.5 md:px-5">
            {rounds.map((_, idx) => (
              <span
                key={idx}
                className={`text-xl transition-transform md:text-2xl ${
                  idx < roundIndex || (idx === roundIndex && solved)
                    ? 'scale-110 opacity-100'
                    : idx === roundIndex
                      ? 'scale-105 opacity-70'
                      : 'opacity-25 grayscale'
                }`}
              >
                ⭐
              </span>
            ))}
          </div>
          <span className="text-xs font-extrabold text-slate-700 md:text-sm">
            Màn {level.orderInWorld}: {level.titleVi}
          </span>
        </div>

        {/* Visual style button on animal levels + Speaker repeat */}
        <div className="flex shrink-0 items-center gap-2">
          {level.world === 'animals' && (
            <button
              type="button"
              onClick={onToggleVisualStyle}
              aria-label="Đổi hình hoạt hình hoặc ảnh thật"
              className="toy-btn flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-white bg-indigo-500 text-2xl text-white shadow-lg md:h-16 md:w-16"
            >
              {visualStyle === 'real' ? '📷' : '🎨'}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (!solved) void playRoundPrompt(round);
            }}
            aria-label="Nghe lại câu hỏi"
            className="toy-btn animate-pulse-ring flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-white bg-amber-400 text-3xl text-amber-950 shadow-lg md:h-16 md:w-16"
          >
            🔊
          </button>
        </div>
      </header>

      {/* Prompt Card */}
      <section className="z-10 mx-auto my-1 w-full max-w-2xl shrink-0">
        <button
          type="button"
          onClick={() => {
            if (!solved) void playRoundPrompt(round);
          }}
          className="toy-btn flex w-full items-center justify-center gap-3 rounded-3xl border-4 border-white bg-white px-4 py-3 text-center shadow-lg md:py-4"
        >
          {targetColor && (
            <span
              className="h-10 w-10 shrink-0 rounded-full border-4 border-white shadow-md md:h-12 md:w-12"
              style={{ backgroundColor: targetColor.hex }}
            />
          )}
          <span className="text-lg font-black text-slate-800 sm:text-xl md:text-3xl">
            {solved ? (language === 'en' ? round.successEn : round.successVi) : promptText}
          </span>
        </button>
      </section>

      {/* Main Interactive Stage */}
      <main className="z-10 mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col items-center justify-center gap-3 py-2 md:gap-5">
        {/* Interactive Shape Drag-and-Drop Stage */}
        {round.shapePuzzle && (
          <ShapeDragStage
            puzzle={round.shapePuzzle}
            language={language}
            solved={solved}
            showHintGlow={showHintGlow}
            onMistake={() => {
              setRoundMistakes((m) => m + 1);
              setTotalMistakes((m) => m + 1);
            }}
            onPuzzleSolved={() => {
              if (!solved) void finishRound(round);
            }}
          />
        )}

        {/* Clue Box: Sound Quiz */}
        {round.kind === 'animal-sound-quiz' && targetAnimal && (
          <button
            type="button"
            onClick={() => void audioEngine.playAnimalSound(targetAnimal)}
            className="toy-btn flex items-center gap-3 rounded-full border-4 border-white bg-amber-300 px-6 py-2.5 text-xl font-black text-amber-950 shadow-lg md:px-8 md:py-3 md:text-2xl"
          >
            <span className="text-3xl">🎵</span>
            <span>"{language === 'en' ? targetAnimal.cryEn : targetAnimal.cryVi}"</span>
          </button>
        )}

        {/* Clue Box: Animal Shadow Match */}
        {round.kind === 'animal-shadow' && targetAnimal && (
          <button
            type="button"
            onClick={() => void audioEngine.playAnimalSound(targetAnimal)}
            className="toy-btn flex h-28 w-28 items-center justify-center rounded-3xl border-4 border-white bg-white p-3 shadow-xl md:h-36 md:w-36"
          >
            <AssetImage
              cartoonSrc={targetAnimal.cartoonSrc}
              realSrc={targetAnimal.realSrc}
              emoji={targetAnimal.emoji}
              alt="Chiếc bóng"
              visualStyle={solved ? visualStyle : 'cartoon'}
              silhouette={!solved}
              className="h-20 w-20 md:h-28 md:w-28"
            />
          </button>
        )}

        {/* Clue Box: Animal Habitat Quiz */}
        {round.kind === 'animal-habitat-quiz' && round.habitatClue && (
          <div
            className={`flex items-center gap-3 rounded-3xl border-4 px-6 py-2.5 shadow-lg md:px-8 md:py-3.5 ${round.habitatClue.bgClass}`}
          >
            <span className="text-4xl md:text-5xl">{round.habitatClue.emoji}</span>
            <span className="text-lg font-black md:text-2xl">
              {language === 'en' ? round.habitatClue.titleEn : round.habitatClue.titleVi}
            </span>
          </div>
        )}

        {/* Clue Box: Animal Favorite Food Quiz */}
        {round.kind === 'animal-food-quiz' && round.foodClue && (
          <div className="flex items-center gap-3 rounded-3xl border-4 border-white bg-amber-100 px-6 py-2.5 text-amber-950 shadow-lg md:px-8 md:py-3.5">
            <span className="text-4xl md:text-5xl">{round.foodClue.emoji}</span>
            <span className="text-lg font-black md:text-2xl">
              {language === 'en' ? round.foodClue.titleEn : round.foodClue.titleVi}
            </span>
          </div>
        )}

        {/* Clue Box: Animal Trait Riddle */}
        {round.kind === 'animal-trait-quiz' && round.traitClue && (
          <div className="flex items-center gap-3 rounded-3xl border-4 border-white bg-indigo-100 px-6 py-2.5 text-indigo-950 shadow-lg md:px-8 md:py-3.5">
            <span className="text-4xl md:text-5xl">{round.traitClue.emoji}</span>
            <span className="text-lg font-black md:text-2xl">
              {language === 'en' ? round.traitClue.titleEn : round.traitClue.titleVi}
            </span>
          </div>
        )}

        {/* Clue Box: Animal Match Card */}
        {round.kind === 'animal-match-card' && targetAnimal && (
          <button
            type="button"
            onClick={() => void audioEngine.playAnimalSound(targetAnimal)}
            className="toy-btn flex h-28 w-28 items-center justify-center rounded-3xl border-4 border-dashed border-emerald-500 bg-white p-2.5 shadow-xl md:h-36 md:w-36"
          >
            <AssetImage
              cartoonSrc={targetAnimal.cartoonSrc}
              realSrc={targetAnimal.realSrc}
              emoji={targetAnimal.emoji}
              alt="Hình mẫu"
              visualStyle={visualStyle === 'cartoon' ? 'real' : 'cartoon'}
              className="h-22 w-22 md:h-28 md:w-28"
            />
          </button>
        )}

        {/* Sample Numeral Face Board */}
        {round.kind === 'match-number-face' && targetNumberItem && (
          <button
            type="button"
            onClick={() => {
              audioEngine.playCountNote(targetNumberItem.value);
              void audioEngine.speakKey(
                `card_num_${targetNumberItem.value}`,
                targetNumberItem.wordVi,
                `Number ${targetNumberItem.wordEn}`,
                language,
              );
            }}
            className={`toy-btn flex h-32 w-32 flex-col items-center justify-center rounded-[2rem] border-4 border-dashed shadow-xl transition-transform md:h-40 md:w-40 ${
              solved
                ? 'border-solid border-white bg-emerald-500 text-white scale-105'
                : 'border-amber-500 bg-white text-slate-800'
            }`}
          >
            <span className="text-7xl font-black leading-none md:text-8xl">
              {targetNumberItem.value}
            </span>
          </button>
        )}

        {/* Floating Balloons */}
        {isBalloonRound && (
          <div className="grid w-full max-w-2xl grid-cols-2 place-items-center gap-4 md:grid-cols-4 md:gap-6">
            {round.options.map((opt, idx) => {
              const isCorrect = opt.id === round.targetId;
              const isWrong = wrongId === opt.id;
              const isPopped = solved && isCorrect;
              const isNumBalloon = round.kind === 'number-balloons';
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleOptionTap(opt)}
                  style={{ animationDelay: `${idx * 0.25}s` }}
                  className={`toy-btn relative flex flex-col items-center ${
                    isWrong ? 'animate-wobble' : 'animate-float-slow'
                  } ${isPopped ? 'scale-125 opacity-0 transition-all duration-300' : ''}`}
                >
                  <div
                    className={`relative flex h-36 w-32 flex-col items-center justify-center rounded-[50%_50%_48%_48%/54%_54%_46%_46%] border-4 border-white shadow-xl md:h-44 md:w-36 ${
                      showHintGlow && isCorrect ? 'animate-pulse-ring ring-8 ring-amber-300' : ''
                    }`}
                    style={{
                      background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.65) 0%, ${opt.colorHex} 42%, ${opt.darkHex} 100%)`,
                    }}
                  >
                    {isNumBalloon ? (
                      <span className="text-6xl font-black text-white md:text-7xl">
                        {opt.numberValue}
                      </span>
                    ) : (
                      <span className="rounded-full bg-white px-3 py-1 text-sm font-black text-slate-900 shadow md:text-base">
                        {language === 'en' ? opt.labelEn : opt.labelVi.replace('Màu ', '')}
                      </span>
                    )}
                  </div>
                  <div className="h-8 w-1 rounded-full bg-white/80" />
                </button>
              );
            })}
          </div>
        )}

        {/* Standard Oversized Answer Grid */}
        {round.options.length > 0 && !isBalloonRound && (
          <div
            className={`grid w-full max-w-3xl gap-3.5 md:gap-6 ${
              round.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {round.options.map((opt) => {
              const isCorrect = opt.id === round.targetId;
              const isWrong = wrongId === opt.id;
              const isWinner = solved && isCorrect;
              const isColorSwatch = round.kind === 'find-color';

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleOptionTap(opt)}
                  style={
                    (isColorSwatch || isNumberCardRound) && opt.colorHex
                      ? {
                          backgroundColor: opt.colorHex,
                          borderBottomColor: opt.darkHex,
                        }
                      : undefined
                  }
                  className={`toy-btn relative flex min-h-[152px] flex-col items-center justify-center gap-2 rounded-3xl border-4 border-white border-b-8 p-3 shadow-xl md:min-h-[208px] md:p-5 ${
                    !isColorSwatch && !isNumberCardRound
                      ? 'bg-white border-b-slate-300'
                      : ''
                  } ${isWrong ? 'animate-wobble' : ''} ${
                    isWinner
                      ? 'scale-105 ring-8 ring-emerald-400'
                      : showHintGlow && isCorrect
                        ? 'animate-pulse-ring ring-8 ring-amber-300'
                        : ''
                  }`}
                >
                  {isNumberCardRound ? (
                    <>
                      <span className="text-7xl font-black leading-none text-white md:text-8xl">
                        {opt.numberValue}
                      </span>
                      <span className="mt-1 rounded-full bg-white px-3 py-0.5 text-sm font-black text-slate-900 md:text-base">
                        {language === 'en' ? opt.labelEn : opt.labelVi}
                      </span>
                    </>
                  ) : isColorSwatch ? (
                    <>
                      <AssetImage
                        cartoonSrc={opt.cartoonSrc}
                        emoji={opt.emoji}
                        alt={opt.labelVi}
                        visualStyle="cartoon"
                        className="h-18 w-18 md:h-24 md:w-24"
                      />
                      <span className="rounded-full bg-white px-3 py-1 text-base font-black text-slate-900 shadow md:text-lg">
                        {language === 'en' ? opt.labelEn : opt.labelVi}
                      </span>
                    </>
                  ) : (
                    <>
                      <AssetImage
                        cartoonSrc={opt.cartoonSrc}
                        realSrc={opt.realSrc}
                        emoji={opt.emoji}
                        alt={opt.labelVi}
                        visualStyle={opt.realSrc ? visualStyle : 'cartoon'}
                        className="h-24 w-24 md:h-32 md:w-32"
                      />
                      <span className="rounded-full bg-slate-100 px-3 py-0.5 text-sm font-black text-slate-800 md:text-lg">
                        {language === 'en' ? opt.labelEn : opt.labelVi}
                      </span>
                    </>
                  )}

                  {isWinner && (
                    <span className="animate-pop-in absolute -top-3 -right-2 flex h-11 w-11 items-center justify-center rounded-full border-4 border-white bg-emerald-500 text-2xl text-white shadow-lg">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
