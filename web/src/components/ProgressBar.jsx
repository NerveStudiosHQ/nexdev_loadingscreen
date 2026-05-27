import { motion } from 'framer-motion';

export default function ProgressBar({ progress }) {
    const pct = Math.round(progress * 100);
    return (
        <div>
            <div className="flex items-center justify-end gap-6 px-10 pb-4">
                <p className="text-stroke text-6xl font-black tabular-nums leading-none text-white">
                    {pct}<span className="text-3xl font-bold text-white/65">%</span>
                </p>
            </div>
            <div className="relative h-1.5 w-full overflow-hidden bg-white/5">
                <motion.div
                    className="brand-gradient-tri absolute left-0 top-0 h-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                />
                <div className="shimmer-bar absolute inset-0 animate-shimmer opacity-60" />
            </div>
        </div>
    );
}
