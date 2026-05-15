import { motion } from 'framer-motion';

// The NEX Development author watermark. This is the ONE thing in this resource
// that is intentionally not server-owner configurable — the URL, the caption,
// and the placement are all locked in. Server owners customize everything else.
const BRAND_LOGO =
    'https://r2.fivemanage.com/R7IAid9kRm2Lfcw4iVs2o/ZEX-dev-banner-1000x1000-removebg-preview.png';

export default function BrandLogo({ createdByLabel = 'Created by' }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col items-end gap-1.5"
        >
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/85">
                {createdByLabel}
            </p>
            <img
                src={BRAND_LOGO}
                alt="NEX Development"
                className="brand-drop h-24 w-auto"
            />
        </motion.div>
    );
}
