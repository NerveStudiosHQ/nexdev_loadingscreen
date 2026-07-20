import {
    Globe,
    Github,
    Instagram,
    Link as LinkIcon,
    Twitter,
    Youtube,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { openLink } from '../hooks/useFivemBridge.js';

// `discord` and `store` render the brand SVGs that ship in web/public/assets/.
// Everything else falls back to a Lucide icon component.
const SVG_ICONS = {
    discord: './assets/discord.svg',
    store:   './assets/store.svg',
};

const LUCIDE_ICONS = {
    globe:     Globe,
    website:   Globe,
    twitter:   Twitter,
    youtube:   Youtube,
    instagram: Instagram,
    github:    Github,
    link:      LinkIcon,
};

function LinkIconRender({ icon }) {
    const svg = SVG_ICONS[icon];
    if (svg) {
        return (
            <img
                src={svg}
                alt=""
                aria-hidden="true"
                className="h-4 w-4 transition group-hover:scale-110"
            />
        );
    }
    const Icon = LUCIDE_ICONS[icon] || LinkIcon;
    return <Icon size={16} className="brand-text-2 transition group-hover:scale-110" />;
}

export default function SocialLinks({ links }) {
    const visible = (links || []).filter((l) => l && l.enabled !== false && l.url);
    if (!visible.length) return null;

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col gap-2"
        >
            {visible.map((link, i) => (
                <button
                    key={link.key || `${link.label}-${i}`}
                    onClick={() => openLink(link.url)}
                    className="glass group flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-125"
                >
                    <LinkIconRender icon={link.icon} />
                    {link.label}
                </button>
            ))}
        </motion.div>
    );
}
