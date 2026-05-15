import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import {
    Briefcase,
    Car,
    Crown,
    Gamepad2,
    Gift,
    Heart,
    Home,
    Map,
    Shield,
    Sparkles,
    Users,
    Zap,
} from 'lucide-react';

const ICONS = {
    car:       Car,
    home:      Home,
    briefcase: Briefcase,
    users:     Users,
    sparkles:  Sparkles,
    shield:    Shield,
    gift:      Gift,
    gamepad:   Gamepad2,
    crown:     Crown,
    zap:       Zap,
    heart:     Heart,
    map:       Map,
};

export default function FeatureCarousel({ features }) {
    const items = features?.items || [];
    const intervalMs = features?.intervalMs || 6500;
    const [i, setI] = useState(0);

    useEffect(() => {
        if (items.length < 2) return;
        const id = setInterval(() => setI((x) => (x + 1) % items.length), intervalMs);
        return () => clearInterval(id);
    }, [items.length, intervalMs]);

    if (!items.length) return null;
    const item = items[i];
    const Icon = ICONS[item.icon] || Sparkles;

    return (
        <div className="pointer-events-none relative h-[240px] w-[600px]">
            <AnimatePresence mode="wait">
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.96 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="glass absolute inset-0 flex flex-col items-center justify-center rounded-3xl px-12 py-8 text-center"
                >
                    <div
                        className="brand-gradient brand-shadow mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
                        aria-hidden="true"
                    >
                        <Icon size={32} strokeWidth={2.5} className="text-black" />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-white/70">
                        {item.subtitle}
                    </p>
                    <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white text-stroke">
                        {item.title}
                    </h2>
                    <p className="mt-3 max-w-md text-sm font-semibold leading-relaxed text-white/85">
                        {item.description}
                    </p>
                </motion.div>
            </AnimatePresence>

            {/* dot indicators */}
            <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 gap-1.5">
                {items.map((_, idx) => (
                    <span
                        key={idx}
                        className={`h-1.5 rounded-full transition-all ${
                            idx === i ? 'w-6 brand-gradient' : 'w-1.5 bg-white/30'
                        }`}
                    />
                ))}
            </div>
        </div>
    );
}
