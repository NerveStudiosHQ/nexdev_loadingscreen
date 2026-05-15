import { motion } from 'framer-motion';

export default function ProgressBar({ progress, label }) {
    const pct = Math.round(progress * 100);
    return (
        <div>
            <div className="flex items-center justify-between px-10 pb-2 text-xs font-bold uppercase tracking-[0.3em] text-white">
                <span>{label}</span>
                <span className="tabular-nums">{pct}%</span>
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
