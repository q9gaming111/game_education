import { useEffect, useMemo, useRef, useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';
import type { LanguageMode, ShapePieceSpec, ShapePuzzleSpec, ShapeSlotSpec } from '../types/game';
import { ShapeGraphic } from './ShapeGraphic';

interface ShapeDragStageProps {
  puzzle: ShapePuzzleSpec;
  language: LanguageMode;
  solved: boolean;
  showHintGlow: boolean;
  onMistake: () => void;
  onPuzzleSolved: () => void;
}

interface DragState {
  pieceId: string;
  startX: number;
  startY: number;
  originCenterX: number;
  originCenterY: number;
  dx: number;
  dy: number;
  moved: boolean;
  hoveredSlotId: string | null;
}

interface CachedSlotRect {
  slotId: string;
  left: number;
  right: number;
  top: number;
  bottom: number;
  cx: number;
  cy: number;
}

function isPieceMatchingSlot(piece: ShapePieceSpec, slot: ShapeSlotSpec): boolean {
  if (piece.shape !== slot.acceptShape) return false;
  if (slot.acceptColorHex && piece.colorHex !== slot.acceptColorHex) return false;
  if (slot.acceptSize && piece.sizeTag !== slot.acceptSize) return false;
  return true;
}

export function ShapeDragStage({
  puzzle,
  language,
  solved,
  showHintGlow,
  onMistake,
  onPuzzleSolved,
}: ShapeDragStageProps) {
  const [filledBySlot, setFilledBySlot] = useState<Record<string, ShapePieceSpec>>({});
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);
  const [wrongSlotId, setWrongSlotId] = useState<string | null>(null);
  const [wrongPieceId, setWrongPieceId] = useState<string | null>(null);
  const [drag, setDrag] = useState<DragState | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const slotRectsRef = useRef<CachedSlotRect[]>([]);

  useEffect(() => {
    setFilledBySlot({});
    setSelectedPieceId(null);
    setWrongSlotId(null);
    setWrongPieceId(null);
    setDrag(null);
  }, [puzzle]);

  const placedPieceIds = useMemo(
    () => new Set(Object.values(filledBySlot).map((p) => p.pieceId)),
    [filledBySlot],
  );

  // Determine hint pair when child makes 2+ mistakes
  const hintPair = useMemo(() => {
    if (!showHintGlow || solved) return null;
    const nextSlot = puzzle.slots.find((s) => !filledBySlot[s.slotId]);
    if (!nextSlot) return null;
    const matchPiece = puzzle.pieces.find(
      (p) => !placedPieceIds.has(p.pieceId) && isPieceMatchingSlot(p, nextSlot),
    );
    if (!matchPiece) return null;
    return { slotId: nextSlot.slotId, pieceId: matchPiece.pieceId };
  }, [filledBySlot, placedPieceIds, puzzle.pieces, puzzle.slots, showHintGlow, solved]);

  const attemptPlacePiece = (piece: ShapePieceSpec, slot: ShapeSlotSpec) => {
    if (solved || filledBySlot[slot.slotId]) return;
    if (isPieceMatchingSlot(piece, slot)) {
      const nextFilled = { ...filledBySlot, [slot.slotId]: piece };
      setFilledBySlot(nextFilled);
      setSelectedPieceId(null);
      const placedCount = Object.keys(nextFilled).length;
      if (placedCount >= puzzle.slots.length) {
        onPuzzleSolved();
      } else {
        audioEngine.playSfx('pop');
        audioEngine.playCountNote(placedCount);
      }
    } else {
      audioEngine.playSfx('wrong');
      setWrongSlotId(slot.slotId);
      setWrongPieceId(piece.pieceId);
      onMistake();
      window.setTimeout(() => {
        setWrongSlotId(null);
        setWrongPieceId(null);
      }, 450);
    }
  };

  const cacheUnfilledSlotRects = () => {
    const container = stageRef.current;
    if (!container) return;
    const nodes = container.querySelectorAll<HTMLElement>('[data-slot-id]');
    const rects: CachedSlotRect[] = [];
    nodes.forEach((el) => {
      const slotId = el.dataset.slotId;
      if (!slotId || filledBySlot[slotId]) return;
      const r = el.getBoundingClientRect();
      rects.push({
        slotId,
        left: r.left,
        right: r.right,
        top: r.top,
        bottom: r.bottom,
        cx: r.left + r.width / 2,
        cy: r.top + r.height / 2,
      });
    });
    slotRectsRef.current = rects;
  };

  const findNearestSlot = (centerX: number, centerY: number): string | null => {
    let bestId: string | null = null;
    let bestDist = 96; // Generous toddler magnet snap radius in px
    for (const r of slotRectsRef.current) {
      const inside =
        centerX >= r.left - 18 &&
        centerX <= r.right + 18 &&
        centerY >= r.top - 18 &&
        centerY <= r.bottom + 18;
      const dist = Math.hypot(centerX - r.cx, centerY - r.cy);
      if (inside || dist < bestDist) {
        if (dist < bestDist || inside) {
          bestDist = Math.min(dist, bestDist);
          bestId = r.slotId;
        }
      }
    }
    return bestId;
  };

  const handlePiecePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    piece: ShapePieceSpec,
  ) => {
    if (solved || placedPieceIds.has(piece.pieceId)) return;
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic pointer events in tests may not have an active pointerId
    }
    cacheUnfilledSlotRects();
    const rect = e.currentTarget.getBoundingClientRect();
    audioEngine.playSfx('tap');
    setDrag({
      pieceId: piece.pieceId,
      startX: e.clientX,
      startY: e.clientY,
      originCenterX: rect.left + rect.width / 2,
      originCenterY: rect.top + rect.height / 2,
      dx: 0,
      dy: 0,
      moved: false,
      hoveredSlotId: null,
    });
  };

  const handlePiecePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const moved = drag.moved || Math.hypot(dx, dy) > 8;
    const hoveredSlotId = moved
      ? findNearestSlot(drag.originCenterX + dx, drag.originCenterY + dy)
      : null;
    setDrag((prev) => (prev ? { ...prev, dx, dy, moved, hoveredSlotId } : null));
  };

  const handlePiecePointerUp = (
    e: React.PointerEvent<HTMLButtonElement>,
    piece: ShapePieceSpec,
  ) => {
    if (!drag || drag.pieceId !== piece.pieceId) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const moved = drag.moved || Math.hypot(dx, dy) > 8;

    if (!moved) {
      // Tap-to-select accessibility assist for very young toddlers
      setSelectedPieceId((curr) => (curr === piece.pieceId ? null : piece.pieceId));
      setDrag(null);
      return;
    }

    const dropSlotId = findNearestSlot(drag.originCenterX + dx, drag.originCenterY + dy);
    setDrag(null);
    if (!dropSlotId) return; // Dropped in empty space — spring back with zero penalty

    const targetSlot = puzzle.slots.find((s) => s.slotId === dropSlotId);
    if (targetSlot) {
      attemptPlacePiece(piece, targetSlot);
    }
  };

  const handleSlotTap = (slot: ShapeSlotSpec) => {
    if (solved || filledBySlot[slot.slotId] || !selectedPieceId) return;
    const piece = puzzle.pieces.find((p) => p.pieceId === selectedPieceId);
    if (piece) {
      attemptPlacePiece(piece, slot);
    }
  };

  const isBlueprint = puzzle.boardLayout === 'blueprint';

  return (
    <div ref={stageRef} className="flex w-full max-w-3xl flex-col items-center gap-3 md:gap-5">
      {/* TARGET PUZZLE BOARD */}
      {isBlueprint ? (
        <div className="relative flex w-full max-w-[360px] flex-col items-center rounded-[2rem] border-4 border-amber-200 border-b-8 border-b-amber-600/50 bg-gradient-to-b from-sky-100 via-amber-50 to-emerald-100 p-3 shadow-xl md:max-w-[440px]">
          <div className="mb-1 flex items-center gap-1.5 rounded-full bg-white px-3.5 py-0.5 text-xs font-black text-violet-900 shadow-sm md:text-sm">
            <span>{puzzle.blueprintEmoji}</span>
            <span>{puzzle.blueprintTitleVi}</span>
          </div>
          <div className="relative h-[220px] w-full md:h-[260px]">
            {/* Decorative cartoon ground horizon */}
            <div className="pointer-events-none absolute right-2 bottom-1 left-2 h-8 rounded-2xl bg-emerald-300/60" />
            {puzzle.slots.map((slot) => {
              const filled = filledBySlot[slot.slotId];
              const isHovered = drag?.hoveredSlotId === slot.slotId;
              const isWrong = wrongSlotId === slot.slotId;
              const isHint = hintPair?.slotId === slot.slotId;
              const scale = slot.sizeScale ?? 1;

              return (
                <button
                  key={slot.slotId}
                  type="button"
                  data-slot-id={slot.slotId}
                  data-accept-shape={slot.acceptShape}
                  data-filled={Boolean(filled)}
                  onClick={() => handleSlotTap(slot)}
                  aria-label={`Khuôn ${slot.labelVi ?? slot.acceptShape}`}
                  style={{
                    left: `${slot.xPct ?? 50}%`,
                    top: `${slot.yPct ?? 50}%`,
                    transform: `translate(-50%, -50%) scale(${isHovered ? scale * 1.09 : scale})`,
                  }}
                  className={`absolute flex h-24 w-24 items-center justify-center rounded-2xl transition-transform md:h-28 md:w-28 ${
                    isWrong ? 'animate-wobble' : ''
                  } ${
                    isHovered
                      ? 'ring-4 ring-amber-400 bg-amber-100/60'
                      : isHint
                        ? 'animate-pulse-ring ring-8 ring-amber-300 bg-amber-100/50'
                        : ''
                  }`}
                >
                  {filled ? (
                    <div className="animate-pop-in relative">
                      <ShapeGraphic
                        shape={filled.shape}
                        colorHex={filled.colorHex}
                        darkHex={filled.darkHex}
                        variant="block"
                        className="h-20 w-20 md:h-24 md:w-24"
                      />
                    </div>
                  ) : (
                    <ShapeGraphic
                      shape={slot.acceptShape}
                      colorHex={slot.hintColorHex ?? '#64748b'}
                      variant="slot"
                      className="h-20 w-20 md:h-24 md:w-24"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="flex w-full max-w-2xl flex-wrap items-center justify-center gap-4 rounded-[2rem] border-4 border-amber-200 border-b-8 border-b-amber-700/45 bg-gradient-to-b from-amber-100 to-orange-100 px-4 py-4 shadow-xl md:gap-8 md:py-6">
          {puzzle.slots.map((slot) => {
            const filled = filledBySlot[slot.slotId];
            const isHovered = drag?.hoveredSlotId === slot.slotId;
            const isWrong = wrongSlotId === slot.slotId;
            const isHint = hintPair?.slotId === slot.slotId;
            const scale = slot.sizeScale ?? 1;

            return (
              <button
                key={slot.slotId}
                type="button"
                data-slot-id={slot.slotId}
                data-accept-shape={slot.acceptShape}
                data-filled={Boolean(filled)}
                onClick={() => handleSlotTap(slot)}
                aria-label={`Khuôn ${slot.labelVi ?? slot.acceptShape}`}
                className={`relative flex min-h-[124px] min-w-[124px] flex-col items-center justify-center gap-1 rounded-3xl border-4 border-dashed bg-white/70 p-3 shadow-inner transition-transform md:min-h-[154px] md:min-w-[154px] ${
                  isHovered
                    ? 'scale-105 border-amber-500 bg-amber-50 ring-4 ring-amber-300'
                    : isHint
                      ? 'animate-pulse-ring border-amber-500 ring-8 ring-amber-300'
                      : 'border-amber-400/80'
                } ${isWrong ? 'animate-wobble border-rose-500 bg-rose-50' : ''}`}
              >
                <div style={{ transform: `scale(${scale})` }}>
                  {filled ? (
                    <div className="animate-pop-in">
                      <ShapeGraphic
                        shape={filled.shape}
                        colorHex={filled.colorHex}
                        darkHex={filled.darkHex}
                        variant="block"
                        className="h-20 w-20 md:h-24 md:w-24"
                      />
                    </div>
                  ) : (
                    <ShapeGraphic
                      shape={slot.acceptShape}
                      colorHex={slot.hintColorHex ?? '#64748b'}
                      variant="slot"
                      className="h-20 w-20 md:h-24 md:w-24"
                    />
                  )}
                </div>

                {slot.acceptSize && (
                  <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-black text-amber-950">
                    {slot.acceptSize === 'lg' ? 'TO' : 'NHỎ'}
                  </span>
                )}
                {slot.acceptColorHex && !filled && (
                  <span
                    className="h-4 w-10 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: slot.acceptColorHex }}
                  />
                )}
                {filled && (
                  <span className="animate-pop-in absolute -top-2.5 -right-2 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-emerald-500 text-lg font-black text-white shadow">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* DRAGGABLE PIECE TRAY */}
      <div className="flex w-full max-w-2xl flex-wrap items-center justify-center gap-3 rounded-3xl border-4 border-white bg-white/85 px-3 py-3 shadow-lg md:gap-5 md:px-5 md:py-4">
        {puzzle.pieces.map((piece) => {
          const isPlaced = placedPieceIds.has(piece.pieceId);
          const isDragging = drag?.pieceId === piece.pieceId;
          const isSelected = selectedPieceId === piece.pieceId;
          const isWrong = wrongPieceId === piece.pieceId;
          const isHint = hintPair?.pieceId === piece.pieceId;
          const scale = piece.sizeScale ?? 1;

          return (
            <button
              key={piece.pieceId}
              type="button"
              disabled={isPlaced || solved}
              data-piece-id={piece.pieceId}
              data-shape={piece.shape}
              aria-label={language === 'en' ? piece.labelEn : piece.labelVi}
              onPointerDown={(e) => handlePiecePointerDown(e, piece)}
              onPointerMove={handlePiecePointerMove}
              onPointerUp={(e) => handlePiecePointerUp(e, piece)}
              onPointerCancel={() => setDrag(null)}
              style={{
                touchAction: 'none',
                transform: isDragging
                  ? `translate3d(${drag.dx}px, ${drag.dy}px, 0) scale(1.12)`
                  : undefined,
                zIndex: isDragging ? 60 : 10,
              }}
              className={`shape-piece-btn relative flex min-h-[104px] min-w-[104px] cursor-grab flex-col items-center justify-center gap-1 rounded-3xl border-4 border-white border-b-8 border-b-slate-300 bg-slate-50 p-2.5 shadow-md select-none active:cursor-grabbing md:min-h-[126px] md:min-w-[126px] md:p-3 ${
                isPlaced ? 'pointer-events-none scale-75 opacity-20' : ''
              } ${isWrong ? 'animate-wobble' : ''} ${
                isSelected ? 'ring-4 ring-violet-500 bg-violet-50' : ''
              } ${isHint ? 'animate-pulse-ring ring-8 ring-amber-300' : ''}`}
            >
              <div style={{ transform: `scale(${scale})` }}>
                <ShapeGraphic
                  shape={piece.shape}
                  colorHex={piece.colorHex}
                  darkHex={piece.darkHex}
                  variant="block"
                  className="h-16 w-16 md:h-20 md:w-20"
                />
              </div>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-black text-slate-800 shadow-sm md:text-sm">
                {language === 'en' ? piece.labelEn : piece.labelVi}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
