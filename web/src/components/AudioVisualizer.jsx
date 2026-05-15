import { useMemo } from 'react';

// Faux audio bars next to the music player's track art. Pure CSS animation —
// not tied to real audio analysis, but pulses convincingly enough that the
// music player feels alive. Each bar has a slightly different speed/phase so
// it doesn't look mechanical.
export default function AudioVisualizer({ active = true, bars = 5 }) {
    const items = useMemo(
        () =>
            Array.from({ length: bars }, (_, i) => ({
                duration: 0.55 + Math.random() * 0.65,
                delay: -Math.random() * 1.2,
                minH: 18 + Math.random() * 12,
                maxH: 60 + Math.random() * 32,
            })),
        [bars],
    );

    return (
        <div className="flex h-12 items-end gap-[3px]">
            {items.map((b, i) => (
                <div
                    key={i}
                    className="brand-gradient w-[3px] rounded-full"
                    style={{
                        height: active ? undefined : '18%',
                        animation: active
                            ? `viz-pulse ${b.duration}s ease-in-out ${b.delay}s infinite alternate`
                            : 'none',
                        '--viz-min': `${b.minH}%`,
                        '--viz-max': `${b.maxH}%`,
                    }}
                />
            ))}
        </div>
    );
}
