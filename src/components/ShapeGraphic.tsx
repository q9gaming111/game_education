import type { ShapeId } from '../types/game';

interface ShapeGraphicProps {
  shape: ShapeId;
  colorHex?: string;
  darkHex?: string;
  variant?: 'block' | 'slot';
  showFace?: boolean;
  className?: string;
}

function renderShapeGeometry(
  shape: ShapeId,
  fill: string,
  stroke: string,
  strokeWidth: number,
  strokeDasharray?: string,
  yOffset = 0,
) {
  const common = {
    fill,
    stroke,
    strokeWidth,
    strokeDasharray,
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
  };

  if (shape === 'circle') {
    return <circle cx="32" cy={32 + yOffset} r="24" {...common} />;
  }
  if (shape === 'square') {
    return <rect x="9" y={9 + yOffset} width="46" height="46" rx="9" {...common} />;
  }
  if (shape === 'triangle') {
    return <polygon points={`32,${7 + yOffset} 57,${54 + yOffset} 7,${54 + yOffset}`} {...common} />;
  }
  if (shape === 'rectangle') {
    return <rect x="5" y={15 + yOffset} width="54" height="34" rx="8" {...common} />;
  }
  if (shape === 'star') {
    const pts = [
      [32, 6],
      [40, 22],
      [58, 25],
      [45, 37],
      [48, 55],
      [32, 46],
      [16, 55],
      [19, 37],
      [6, 25],
      [24, 22],
    ]
      .map(([x, y]) => `${x},${y + yOffset}`)
      .join(' ');
    return <polygon points={pts} {...common} />;
  }
  if (shape === 'heart') {
    return (
      <path
        d={`M32 ${55 + yOffset} C18 ${44 + yOffset}, 6 ${33 + yOffset}, 6 ${22 + yOffset} C6 ${13 + yOffset}, 13 ${7 + yOffset}, 21 ${7 + yOffset} C26 ${7 + yOffset}, 30 ${10 + yOffset}, 32 ${14 + yOffset} C34 ${10 + yOffset}, 38 ${7 + yOffset}, 43 ${7 + yOffset} C51 ${7 + yOffset}, 58 ${13 + yOffset}, 58 ${22 + yOffset} C58 ${33 + yOffset}, 46 ${44 + yOffset}, 32 ${55 + yOffset} Z`}
        {...common}
      />
    );
  }
  if (shape === 'diamond') {
    return (
      <polygon
        points={`32,${6 + yOffset} 56,${32 + yOffset} 32,${58 + yOffset} 8,${32 + yOffset}`}
        {...common}
      />
    );
  }
  // oval
  return <ellipse cx="32" cy={32 + yOffset} rx="20" ry="25" {...common} />;
}

export function ShapeGraphic({
  shape,
  colorHex = '#3b82f6',
  darkHex = '#1d4ed8',
  variant = 'block',
  showFace = true,
  className = 'h-20 w-20',
}: ShapeGraphicProps) {
  if (variant === 'slot') {
    const outline = colorHex ?? '#64748b';
    return (
      <svg viewBox="0 0 64 64" className={`${className} overflow-visible`} aria-hidden="true">
        {renderShapeGeometry(shape, 'rgba(15, 23, 42, 0.14)', outline, 3.2, '6 4', 0)}
      </svg>
    );
  }

  const eyeY = shape === 'triangle' ? 37 : shape === 'heart' ? 27 : 31;
  const mouthY = eyeY + 7;

  return (
    <svg viewBox="0 0 64 64" className={`${className} overflow-visible`} aria-hidden="true">
      {/* 3D Toy Block Bottom Shadow */}
      {renderShapeGeometry(shape, darkHex, darkHex, 2, undefined, 3)}
      {/* Main Glossy Block Face */}
      {renderShapeGeometry(shape, colorHex, '#ffffff', 2.8, undefined, -1)}
      {/* Cute highlight shine */}
      <ellipse
        cx="23"
        cy={shape === 'triangle' ? 25 : 20}
        rx="5"
        ry="2.6"
        transform={`rotate(-25 23 ${shape === 'triangle' ? 25 : 20})`}
        fill="#ffffff"
        opacity="0.42"
      />
      {showFace && (
        <>
          <circle cx="25" cy={eyeY} r="2.6" fill="#1e293b" />
          <circle cx="39" cy={eyeY} r="2.6" fill="#1e293b" />
          <circle cx="24.2" cy={eyeY - 0.8} r="0.9" fill="#ffffff" />
          <circle cx="38.2" cy={eyeY - 0.8} r="0.9" fill="#ffffff" />
          <path
            d={`M27 ${mouthY} Q32 ${mouthY + 4.5} 37 ${mouthY}`}
            stroke="#1e293b"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}
    </svg>
  );
}
