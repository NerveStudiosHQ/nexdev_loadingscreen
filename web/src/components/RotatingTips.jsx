import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Lightbulb } from 'lucide-react';

export default function RotatingTips({ tips, intervalMs = 6000 }) {
    const [i, setI] = useState(0);

    useEffect(() => {
        if (!tips || tips.length === 0) return;
        const id = setInterval(() => setI((x) => (x + 1) % tips.length), intervalMs);
        return () => clearInterval(id);
    }, [tips, intervalMs]);

    if (!tips || tips.length === 0) return null;

    return (
        <div className="glass pointer-events-none flex max-w-xl items-center gap-3 rounded-full px-5 py-2.5 text-sm font-medium text-white/90">
            <Lightbulb size={16} className="brand-text-2 shrink-0" />
            <AnimatePresence mode="wait">
                <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.4 }}
                    className="whitespace-nowrap"
                >
                    {tips[i]}
                </motion.span>
            </AnimatePresence>
        </div>
    );
}
