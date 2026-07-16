// Tiny dependency-free locale lookup for the loading screen.
//
// The Lua side (lua/locale.lua) merges locales/<Config.Locale>.json over
// locales/en.json and ships the result as `locale` inside the same payload as
// the rest of the config — baked into window.__nexConfig by server.lua's
// html/config.js snapshot, and re-pushed live via the `nex:config`
// loading-screen message from client.lua.
//
// EN below is the last-resort default map: it only renders when no locale
// object has reached the UI at all (very first server boot before the
// snapshot exists, a stale cached config.js from a pre-locale build, or
// dev-mode outside FiveM) or when a key is missing from the shipped table.

const EN = {
    ui: {
        versionLabel: 'Version',
        loadingLabel: 'Loading the city…',
        enterButton: 'Enter Server',
        createdBy: 'Created by',
    },
    stats: {
        playersOnline: 'Players Online',
        yourTime: 'Your Time',
        serverUptime: 'Server Uptime',
        waitingForServer: 'waiting for server…',
        dayShort: 'd',
        hourShort: 'h',
        minuteShort: 'm',
    },
    player: {
        previous: 'Previous',
        play: 'Play',
        pause: 'Pause',
        next: 'Next',
    },
};

function lookup(obj, key) {
    let node = obj;
    for (const part of key.split('.')) {
        if (!node || typeof node !== 'object') return undefined;
        node = node[part];
    }
    return node;
}

// Build a translate function bound to a locale table. Resolution order:
// shipped locale → embedded English defaults → the key itself (never
// undefined, so nothing ever renders blank).
export function makeT(locale) {
    return (key) => {
        const v = locale ? lookup(locale, key) : undefined;
        if (typeof v === 'string') return v;
        const d = lookup(EN, key);
        return typeof d === 'string' ? d : key;
    };
}
