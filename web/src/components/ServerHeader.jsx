import { motion } from 'framer-motion';

export default function ServerHeader({ server, logo, ui }) {
    const showLogo    = ui?.showServerLogo    !== false;
    const showName    = ui?.showServerName    !== false;
    const showTagline = ui?.showServerTagline !== false;

    if (!showLogo && !showName && !showTagline) return null;

    return (
        <div className="pointer-events-none flex flex-col items-center">
            {showLogo && logo && (
                <motion.img
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    src={logo}
                    alt={server.name}
                    className="brand-drop h-32 w-auto animate-float"
                />
            )}
            {showName && server.name && (
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.2 }}
                    className={`text-stroke text-4xl font-extrabold tracking-tight text-white ${showLogo ? 'mt-5' : ''}`}
                >
                    {server.name}
                </motion.h1>
            )}
            {showTagline && server.tagline && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.4 }}
                    className={`text-xs font-semibold uppercase tracking-[0.35em] text-white/90 ${showName ? 'mt-2.5' : showLogo ? 'mt-5' : ''}`}
                >
                    {server.tagline}
                </motion.p>
            )}
        </div>
    );
}
