import { motion } from 'framer-motion';

// The NEX Development author watermark. Visibility is controlled by
// Config.UI.showBrandLogo — App.jsx skips rendering this component when off.
const BRAND_LOGO =
    'https://r2.fivemanage.com/R7IAid9kRm2Lfcw4iVs2o/ZEX-dev-banner-1000x1000-removebg-preview.png';

// `createdByLabel` comes from the locale file (ui.createdBy) via App.jsx.
export default function BrandLogo({ createdByLabel }) {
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
