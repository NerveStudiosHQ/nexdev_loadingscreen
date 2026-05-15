import { AnimatePresence, motion } from 'framer-motion';

export default function VideoBackground({ src }) {
    return (
        <div className="absolute inset-0 -z-10 overflow-hidden bg-black">
            <AnimatePresence mode="wait">
                {src ? (
                    <motion.video
                        key={src}
                        src={src}
                        autoPlay
                        muted
                        loop
                        playsInline
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                ) : (
                    <motion.div
                        key="fallback"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0"
                        style={{
                            background: [
                                'radial-gradient(ellipse at 20% 30%, rgba(255, 255, 255, 0.10) 0%, transparent 55%)',
                                'radial-gradient(ellipse at 80% 70%, rgba(200, 200, 200, 0.08) 0%, transparent 55%)',
                                'radial-gradient(ellipse at 50% 50%, rgba(60, 60, 60, 0.25) 0%, transparent 70%)',
                                'linear-gradient(135deg, #0a0a0a 0%, #1c1c1c 40%, #050505 100%)',
                            ].join(', '),
                        }}
                    />
                )}
            </AnimatePresence>
            {/* Slow aurora wash on top of the video. No mix-blend-mode —
                blend modes force a full viewport recomposite every frame,
                which is the main lag culprit. Plain opacity is GPU-cheap. */}
            <div
                className="aurora-layer absolute inset-[-20%] opacity-25"
                style={{
                    background: [
                        'radial-gradient(ellipse at 30% 30%, var(--brand-primary) 0%, transparent 50%)',
                        'radial-gradient(ellipse at 70% 70%, var(--brand-secondary) 0%, transparent 50%)',
                    ].join(', '),
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/55 to-black/85" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.85)_100%)]" />
        </div>
    );
}
