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
                                'radial-gradient(ellipse at 20% 30%, rgba(168, 85, 247, 0.45) 0%, transparent 55%)',
                                'radial-gradient(ellipse at 80% 70%, rgba(217, 70, 239, 0.35) 0%, transparent 55%)',
                                'radial-gradient(ellipse at 50% 50%, rgba(88, 28, 135, 0.30) 0%, transparent 70%)',
                                'linear-gradient(135deg, #0a0414 0%, #1a0b2e 40%, #050308 100%)',
                            ].join(', '),
                        }}
                    />
                )}
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/55 to-black/85" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.85)_100%)]" />
        </div>
    );
}
