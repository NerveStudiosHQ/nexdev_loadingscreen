import { motion } from 'framer-motion';

export default function ProgressBar({ progress, label }) {
    const pct = Math.round(progress * 100);
    return (
        <div>
            {/* Right-aligned next to the percentage — the bottom-left corner
                belongs to the social link buttons and must stay clear. */}
            <div className="flex items-baseline justify-end gap-3 px-10 pb-4">
                {label && (
                    <p className="text-sm font-medium text-white/60">{label}</p>
                )}
                <p className="text-stroke text-6xl font-extrabold tabular-nums leading-none text-white">
                    {pct}<span className="ml-1 text-3xl font-medium text-white/60">%</span>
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
