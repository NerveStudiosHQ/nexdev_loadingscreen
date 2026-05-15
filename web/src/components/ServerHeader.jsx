import { motion } from 'framer-motion';

export default function ServerHeader({ server, logo, ui }) {
    const showLogo    = ui?.showServerLogo    !== false;
    const showName    = ui?.showServerName    !== false;
    const showTagline = ui?.showServerTagline !== false;

    if (!showLogo && !showName && !showTagline) return null;

    return (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-full flex-col items-center justify-center pb-72">
            {showLogo && logo && (
                <motion.img
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    src={logo}
                    alt={server.name}
                    className="brand-drop h-40 w-auto animate-float"
                />
            )}
            {showName && server.name && (
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.2 }}
                    className={`text-stroke text-5xl font-extrabold tracking-tight text-white ${showLogo ? 'mt-6' : ''}`}
                >
                    {server.name}
                </motion.h1>
            )}
            {showTagline && server.tagline && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.4 }}
                    className={`text-sm font-semibold uppercase tracking-[0.35em] text-white/90 ${showName ? 'mt-3' : showLogo ? 'mt-6' : ''}`}
                >
                    {server.tagline}
                </motion.p>
            )}
        </div>
    );
}
