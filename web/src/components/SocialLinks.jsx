import {
    Globe,
    Github,
    Instagram,
    Link as LinkIcon,
    MessageCircle,
    ShoppingBag,
    Twitter,
    Youtube,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { openLink } from '../hooks/useFivemBridge.js';

// Maps the `icon` string from Config.Links to a Lucide icon component.
const ICONS = {
    discord:   MessageCircle,
    store:     ShoppingBag,
    globe:     Globe,
    website:   Globe,
    twitter:   Twitter,
    youtube:   Youtube,
    instagram: Instagram,
    github:    Github,
    link:      LinkIcon,
};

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
            {visible.map((link, i) => {
                const Icon = ICONS[link.icon] || LinkIcon;
                return (
                    <button
                        key={link.key || `${link.label}-${i}`}
                        onClick={() => openLink(link.url)}
                        className="glass group flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition hover:brightness-125"
                    >
                        <Icon size={16} className="brand-text-2 transition group-hover:scale-110" />
                        {link.label}
                    </button>
                );
            })}
        </motion.div>
    );
}
