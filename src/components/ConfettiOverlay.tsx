const COLORS = ['#facc15', '#ef4444', '#22c55e', '#3b82f6', '#ec4899', '#a855f7', '#fb923c'];

const PIECES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 19) % 88)}%`,
  delay: `${(i % 5) * 0.06}s`,
  color: COLORS[i % COLORS.length],
  size: i % 3 === 0 ? 13 : 10,
  isCircle: i % 2 === 0,
}));

export function ConfettiOverlay({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {PIECES.map((p) => (
        <span
          key={p.id}
          className="animate-confetti absolute top-0 block"
          style={{
            left: p.left,
            animationDelay: p.delay,
            backgroundColor: p.color,
            width: `${p.size}px`,
            height: p.isCircle ? `${p.size}px` : `${p.size * 1.35}px`,
            borderRadius: p.isCircle ? '9999px' : '3px',
          }}
        />
      ))}
    </div>
  );
}
