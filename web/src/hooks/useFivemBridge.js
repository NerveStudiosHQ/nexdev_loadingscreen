import { useEffect, useRef, useState } from 'react';

// `window.__nexConfig` is injected by config.js — a snapshot of
// lua/config.lua (web/build/config.js, rewritten by server.lua at every
// resource start; web/public/config.js during dev) loaded by index.html
// BEFORE the React bundle. So when this module first evaluates,
// every config value is already in memory. That's how the loading screen
// paints the full UI on its very first frame instead of waiting for
// client.lua's pushConfig() (which can't fire until the resource is past
// the asset-download phase, sometimes many seconds in).
const BOOT = (typeof window !== 'undefined' && window.__nexConfig) || null;

// Shallow merge that returns the previous reference when nothing actually
// changed. Lets React.memo skip re-renders for the LoadingScreen subtree
// when client.lua re-pushes the same nexdev_loadingscreen:config 120 times during boot.
function shallowMerge(prev, incoming) {
    if (!incoming) return prev;
    let changed = false;
    for (const k in incoming) {
        if (prev[k] !== incoming[k]) { changed = true; break; }
    }
    return changed ? { ...prev, ...incoming } : prev;
}
function arrayEqual(a, b) {
    if (a === b) return true;
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] === b[i]) continue;
        // Lua's redundant re-pushes serialize fresh objects with identical
        // data each time. Compare one level deep so we treat structurally
        // equal entries as the same — otherwise songs[]/tips[]/features
        // would churn references on every push, busting React.memo on
        // LoadingScreen and indirectly forcing the audio + video to restart.
        if (typeof a[i] !== 'object' || typeof b[i] !== 'object' || !a[i] || !b[i]) return false;
        const ak = Object.keys(a[i]);
        const bk = Object.keys(b[i]);
        if (ak.length !== bk.length) return false;
        for (const k of ak) if (a[i][k] !== b[i][k]) return false;
    }
    return true;
}

// Single source of truth for everything the loading screen needs.
//
// lua/config.lua is authoritative — there are NO JavaScript defaults. The
// React app starts with the BOOT snapshot from window.__nexConfig (also
// sourced from lua/config.lua) and then accepts live overrides via the
// `nexdev_loadingscreen:config` message from client.lua.
//
// Also applies Config.Theme as CSS custom properties on <html> so every
// gradient / glow in the UI re-skins live when the theme changes.
export function useFivemBridge() {
    const [progress, setProgress] = useState(0);
    const [server, setServer]     = useState(() => BOOT?.server   || {});
    const [theme, setTheme]       = useState(() => BOOT?.theme    || {});
    const [links, setLinks]       = useState(() => Array.isArray(BOOT?.links) ? BOOT.links : []);
    const [strings, setStrings]   = useState(() => BOOT?.strings  || {});
    const [assets, setAssets]     = useState(() => BOOT?.assets   || {});
    const [ui, setUI]             = useState(() => BOOT?.ui       || {});
    const [tips, setTips]         = useState(() => Array.isArray(BOOT?.tips)  ? BOOT.tips  : []);
    const [songs, setSongs]       = useState(() => Array.isArray(BOOT?.songs) ? BOOT.songs : []);
    const [stats, setStats]       = useState(() => BOOT?.stats    || {});
    const [features, setFeatures] = useState(() => BOOT?.features || {});
    // Merged locale table (locales/<Config.Locale>.json over en.json) built
    // by lua/locale.lua. Null until a payload carries it (e.g. a stale
    // cached config.js from a pre-locale build) — i18n.js falls back to its
    // embedded English defaults in that case.
    const [locale, setLocale]     = useState(() => BOOT?.locale   || null);
    const [ready, setReady]       = useState(false);
    // Already loaded if window.__nexConfig was present at bundle start.
    // Otherwise (very first server boot before server.lua has written the
    // snapshot file, or dev-mode with no FiveM) wait for the Lua push.
    const [configLoaded, setConfigLoaded] = useState(BOOT !== null);

    // Throttle high-frequency progress events. Without this, FiveM's
    // initFunctionInvoking + performMapLoadFunction can fire hundreds of
    // times per second during init/map load, and each setProgress triggers
    // a React re-render. Coalescing to one update per animation frame
    // keeps the progress bar smooth without burning CEF on reconcile.
    const pendingProgress = useRef(null);
    const queueProgress = (v) => {
        if (pendingProgress.current !== null) { pendingProgress.current = v; return; }
        pendingProgress.current = v;
        requestAnimationFrame(() => {
            const next = pendingProgress.current;
            pendingProgress.current = null;
            setProgress(next);
        });
    };

    useEffect(() => {
        let total = 0;
        let mapTotal = 0;
        let mapCount = 0;

        const onMessage = (e) => {
            const data = e.data || {};
            switch (data.eventName) {
                case 'startInitFunctionOrder':
                    total = data.count || 0;
                    break;
                case 'initFunctionInvoking':
                    if (total > 0) queueProgress(Math.min(0.45, (data.idx / total) * 0.45));
                    break;
                case 'startDataFileEntries':
                    mapTotal = data.count || 0;
                    mapCount = 0;
                    break;
                case 'performMapLoadFunction':
                    mapCount += 1;
                    if (mapTotal > 0) {
                        queueProgress(0.45 + Math.min(0.5, (mapCount / mapTotal) * 0.5));
                    }
                    break;
                case 'loadProgress':
                    if (typeof data.loadFraction === 'number') queueProgress(data.loadFraction);
                    break;
                case 'nexdev_loadingscreen:config':
                    // Every callback uses shallowMerge so when the data is
                    // unchanged (e.g. client.lua keeps re-pushing the same
                    // snapshot during its early-boot loop), setState is a
                    // no-op and the memoized LoadingScreen doesn't re-render.
                    if (data.server)   setServer((s)   => shallowMerge(s, data.server));
                    if (data.theme)    setTheme((t)    => shallowMerge(t, data.theme));
                    if (Array.isArray(data.links))   setLinks((l)   => arrayEqual(l, data.links) ? l : data.links);
                    if (data.strings)  setStrings((s)  => shallowMerge(s, data.strings));
                    if (data.assets)   setAssets((a)   => shallowMerge(a, data.assets));
                    if (data.ui)       setUI((u)       => shallowMerge(u, data.ui));
                    if (Array.isArray(data.tips))    setTips((t)    => arrayEqual(t, data.tips)  ? t : data.tips);
                    if (Array.isArray(data.songs))   setSongs((s)   => arrayEqual(s, data.songs) ? s : data.songs);
                    if (data.stats)    setStats((s)    => shallowMerge(s, data.stats));
                    if (data.features) setFeatures((f) => shallowMerge(f, data.features));
                    // Locale is static for the life of a resource run (changing
                    // Config.Locale requires a restart, which spawns a fresh
                    // loading screen), so set it once and keep the reference
                    // stable — client.lua's redundant re-pushes would otherwise
                    // serialize a fresh deep object every 500ms and bust the
                    // memoized LoadingScreen subtree.
                    if (data.locale)   setLocale((l)    => l || data.locale);
                    setConfigLoaded(true);
                    break;
                case 'nexdev_loadingscreen:stats':
                    // Live data pushed from server.lua — player count, max
                    // players, uptime in seconds. Merges over the static
                    // placeholder values from Config.Stats.
                    if (data.stats) setStats((s) => shallowMerge(s, { ...data.stats, live: true }));
                    break;
                case 'nexdev_loadingscreen:ready':
                    setProgress(1);
                    setReady(true);
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('message', onMessage);
        return () => window.removeEventListener('message', onMessage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Apply theme colors as CSS custom properties so every gradient/glow in
    // the UI re-skins the moment Lua sends a new palette.
    useEffect(() => {
        if (!theme) return;
        const r = document.documentElement.style;
        if (theme.primary)   r.setProperty('--brand-primary',   theme.primary);
        if (theme.secondary) r.setProperty('--brand-secondary', theme.secondary);
        if (theme.tertiary)  r.setProperty('--brand-tertiary',  theme.tertiary);
        if (theme.text)      r.setProperty('--brand-text',      theme.text);
        if (theme.glow)      r.setProperty('--brand-glow',      theme.glow);
        if (theme.cardTint)  r.setProperty('--brand-card-tint', theme.cardTint);
        if (theme.cardDeep)  r.setProperty('--brand-card-deep', theme.cardDeep);
    }, [theme]);

    return { progress, server, theme, links, strings, assets, ui, tips, songs, stats, features, locale, ready, configLoaded };
}

export function openLink(url) {
    if (!url) return;
    if (window.invokeNative) {
        window.invokeNative('openUrl', url);
    } else {
        window.open(url, '_blank', 'noopener');
    }
}

export function enterServer() {
    const resName = (window.GetParentResourceName && window.GetParentResourceName()) || 'nexdev_loadingscreen';
    return fetch(`https://${resName}/nexdev_loadingscreen:enter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{}',
    }).catch(() => {});
}
