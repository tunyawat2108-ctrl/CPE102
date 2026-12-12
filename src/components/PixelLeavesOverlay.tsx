import type { CSSProperties } from 'react';

export type LeafSeasonTone = 'autumn' | 'spring' | 'cyber' | 'mixed';

interface PixelLeavesOverlayProps {
  tone?: LeafSeasonTone;
  density?: 'subtle' | 'normal';
  className?: string;
}

interface LeafSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  variant: 0 | 1 | 2;
}

const SEASON_PALETTES: Record<LeafSeasonTone, string[]> = {
  autumn: ['#FB923C', '#F59E0B', '#F43F5E', '#FBBF24'],
  spring: ['#FB7185', '#F472B6', '#34D399', '#FBBF24'],
  cyber: ['#22D3EE', '#34D399', '#38BDF8', '#FB923C'],
  mixed: ['#FB923C', '#22D3EE', '#F43F5E', '#34D399', '#FBBF24'],
};

const LEAF_SPECS: LeafSpec[] = [
  { left: '6%', size: 15, duration: '17s', delay: '-2s', drift: '24px', opacity: 0.52, variant: 0 },
  { left: '28%', size: 14, duration: '20s', delay: '-9s', drift: '-18px', opacity: 0.42, variant: 1 },
  { left: '72%', size: 15, duration: '19s', delay: '-5s', drift: '20px', opacity: 0.44, variant: 2 },
  { left: '91%', size: 14, duration: '18s', delay: '-12s', drift: '-22px', opacity: 0.52, variant: 0 },
];

function PixelLeafSvg({ color, variant }: { color: string; variant: 0 | 1 | 2 }) {
  if (variant === 0) {
    // 8x8 Pixel Maple / Autumn Leaf
    return (
      <svg viewBox="0 0 8 8" className="h-full w-full pixelated" shapeRendering="crispEdges">
        <rect x="3" y="0" width="2" height="1" fill={color} />
        <rect x="2" y="1" width="4" height="1" fill={color} />
        <rect x="0" y="2" width="2" height="2" fill={color} />
        <rect x="2" y="2" width="4" height="3" fill={color} />
        <rect x="6" y="2" width="2" height="2" fill={color} />
        <rect x="1" y="4" width="6" height="1" fill={color} />
        <rect x="3" y="5" width="2" height="1" fill={color} />
        <rect x="3" y="6" width="1" height="2" fill="#92400E" />
      </svg>
    );
  }
  if (variant === 1) {
    // 8x8 Pixel Birch / Blossom Leaf
    return (
      <svg viewBox="0 0 8 8" className="h-full w-full pixelated" shapeRendering="crispEdges">
        <rect x="4" y="0" width="2" height="1" fill={color} />
        <rect x="3" y="1" width="4" height="2" fill={color} />
        <rect x="2" y="2" width="4" height="3" fill={color} />
        <rect x="1" y="4" width="3" height="2" fill={color} />
        <rect x="1" y="6" width="1" height="2" fill="#78350F" />
      </svg>
    );
  }
  // 8x8 Pixel Sprout / Diamond Leaf
  return (
    <svg viewBox="0 0 8 8" className="h-full w-full pixelated" shapeRendering="crispEdges">
      <rect x="3" y="1" width="2" height="1" fill={color} />
      <rect x="2" y="2" width="4" height="2" fill={color} />
      <rect x="1" y="3" width="6" height="1" fill={color} />
      <rect x="2" y="4" width="4" height="1" fill={color} />
      <rect x="3" y="5" width="2" height="1" fill={color} />
      <rect x="4" y="6" width="1" height="2" fill="#92400E" />
    </svg>
  );
}

export function PixelLeavesOverlay({
  tone = 'mixed',
  density = 'normal',
  className = '',
}: PixelLeavesOverlayProps) {
  const palette = SEASON_PALETTES[tone];
  const leaves = density === 'subtle' ? LEAF_SPECS.filter((_, idx) => idx % 2 === 0) : LEAF_SPECS;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {leaves.map((leaf, idx) => {
        const color = palette[idx % palette.length];
        const style = {
          left: leaf.left,
          top: '-32px',
          width: `${leaf.size}px`,
          height: `${leaf.size}px`,
          '--leaf-duration': leaf.duration,
          '--leaf-drift': leaf.drift,
          '--leaf-opacity': String(leaf.opacity),
          animationDelay: leaf.delay,
        } as CSSProperties;

        return (
          <div key={idx} className="animate-pixel-leaf absolute" style={style}>
            <PixelLeafSvg color={color} variant={leaf.variant} />
          </div>
        );
      })}
    </div>
  );
}
