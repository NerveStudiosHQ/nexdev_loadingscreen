import { useEffect, useState } from 'react';
import {
    defaultServer,
    defaultTheme,
    defaultLinks,
    defaultStrings,
    defaultAssets,
    defaultUI,
    defaultTips,
    defaultSongs,
    defaultStats,
    defaultFeatures,
} from '../config.js';

// Single source of truth for everything the loading screen needs. Receives
// the `nex:config` message from client.lua and merges each section over the
// defaults, so any missing key just falls back gracefully.
//
// Also applies Config.Theme as CSS custom properties on <html> so every
// gradient / glow in the UI re-skins live when the theme changes.
export function useFivemBridge() {
    const [progress, setProgress] = useState(0);
    const [server, setServer]     = useState(defaultServer);
    const [theme, setTheme]       = useState(defaultTheme);
    const [links, setLinks]       = useState(defaultLinks);
    const [strings, setStrings]   = useState(defaultStrings);
    const [assets, setAssets]     = useState(defaultAssets);
    const [ui, setUI]             = useState(defaultUI);
    const [tips, setTips]         = useState(defaultTips);
    const [songs, setSongs]       = useState(defaultSongs);
    const [stats, setStats]       = useState(defaultStats);
    const [features, setFeatures] = useState(defaultFeatures);
    const [ready, setReady]       = useState(false);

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
                    if (total > 0) setProgress(Math.min(0.45, (data.idx / total) * 0.45));
                    break;
                case 'startDataFileEntries':
                    mapTotal = data.count || 0;
                    mapCount = 0;
                    break;
                case 'performMapLoadFunction':
                    mapCount += 1;
                    if (mapTotal > 0) {
                        setProgress(0.45 + Math.min(0.5, (mapCount / mapTotal) * 0.5));
                    }
                    break;
                case 'loadProgress':
                    if (typeof data.loadFraction === 'number') setProgress(data.loadFraction);
                    break;
                case 'nex:config':
                    if (data.server)  setServer((s) => ({ ...s, ...data.server }));
                    if (data.theme)   setTheme((t) => ({ ...t, ...data.theme }));
                    if (Array.isArray(data.links) && data.links.length) setLinks(data.links);
                    if (data.strings) setStrings((s) => ({ ...s, ...data.strings }));
                    if (data.assets)  setAssets((a) => ({ ...a, ...data.assets }));
                    if (data.ui)      setUI((u) => ({ ...u, ...data.ui }));
                    if (Array.isArray(data.tips)  && data.tips.length)  setTips(data.tips);
                    if (Array.isArray(data.songs) && data.songs.length) setSongs(data.songs);
                    if (data.stats)    setStats((s) => ({ ...s, ...data.stats }));
                    if (data.features) setFeatures((f) => ({ ...f, ...data.features }));
                    break;
                case 'nex:stats':
                    // Live data pushed from server.lua — player count, max
                    // players, uptime in seconds. Merges over the static
                    // placeholder values from Config.Stats.
                    if (data.stats) setStats((s) => ({ ...s, ...data.stats, live: true }));
                    break;
                case 'nex:ready':
                    setProgress(1);
                    setReady(true);
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('message', onMessage);
        return () => window.removeEventListener('message', onMessage);
    }, []);

    // Apply theme colors as CSS custom properties so every gradient/glow in
    // the UI re-skins the moment Lua sends a new palette.
    useEffect(() => {
        const r = document.documentElement.style;
        r.setProperty('--brand-primary',   theme.primary);
        r.setProperty('--brand-secondary', theme.secondary);
        r.setProperty('--brand-tertiary',  theme.tertiary);
        r.setProperty('--brand-text',      theme.text);
        r.setProperty('--brand-glow',      theme.glow);
        r.setProperty('--brand-card-tint', theme.cardTint);
        r.setProperty('--brand-card-deep', theme.cardDeep);
    }, [theme]);

    return { progress, server, theme, links, strings, assets, ui, tips, songs, stats, features, ready };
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
    const resName = (window.GetParentResourceName && window.GetParentResourceName()) || 'nex_loadingscreen';
    return fetch(`https://${resName}/nex:enter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{}',
    }).catch(() => {});
}
