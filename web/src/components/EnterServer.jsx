import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { enterServer } from '../hooks/useFivemBridge.js';

export default function EnterServer({ ready, label }) {
    return (
        <AnimatePresence>
            {ready && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 z-30 flex items-center justify-center bg-black/85"
                >
                    <motion.button
                        initial={{ scale: 0.85, y: 10 }}
                        animate={{ scale: 1, y: 0 }}
                        transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                        onClick={enterServer}
                        className="brand-gradient brand-shadow-lg group flex items-center gap-3 rounded-2xl px-10 py-5 text-xl font-extrabold uppercase tracking-[0.25em] text-white transition hover:scale-[1.03]"
                    >
                        {label}
                        <ArrowRight
                            size={22}
                            className="transition-transform group-hover:translate-x-1"
                        />
                    </motion.button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
