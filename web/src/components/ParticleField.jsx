import { useMemo } from 'react';

// Floating ambient particles drifting behind the foreground content.
//
// Performance notes:
//   - count is capped at 16 (was 28) — each particle is a separate compositor
//     layer because of `will-change: transform`, more than ~20 starts hurting
//     fill rate on integrated GPUs.
//   - No box-shadow / no glow halo — animated box-shadows are the single most
//     expensive thing in browser rendering. Particles get their soft look from
//     a tiny `filter: blur()` applied once at element creation, which the
//     compositor caches.
//   - Movement uses `transform: translate3d()` so it stays on the GPU.
export default function ParticleField({ count = 16 }) {
    const particles = useMemo(
        () =>
            Array.from({ length: count }, (_, i) => ({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: 3 + Math.random() * 6,
                opacity: 0.25 + Math.random() * 0.45,
                duration: 18 + Math.random() * 18,
                delay: -Math.random() * 20,
                driftX: (Math.random() - 0.5) * 180,
                driftY: (Math.random() - 0.5) * 140,
                hue: Math.random() > 0.55 ? 'var(--brand-secondary)' : 'var(--brand-primary)',
            })),
        [count],
    );

    return (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            {particles.map((p) => (
                <div
                    key={p.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        background: p.hue,
                        opacity: p.opacity,
                        filter: 'blur(1px)',
                        willChange: 'transform',
                        animation: `particle-float ${p.duration}s ease-in-out ${p.delay}s infinite`,
                        '--drift-x': `${p.driftX}px`,
                        '--drift-y': `${p.driftY}px`,
                    }}
                />
            ))}
        </div>
    );
}
