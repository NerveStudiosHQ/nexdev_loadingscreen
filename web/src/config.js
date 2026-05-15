// Defaults that mirror the Lua Config table — used in `npm run dev` (no FiveM)
// and as fallbacks when a field isn't sent over. In production, Lua overrides
// every section through the `nex:config` event.

export const defaultServer = {
    name: 'NEX Roleplay',
    tagline: 'Where the city never sleeps.',
    version: '2.0.0',
};

export const defaultTheme = {
    primary:   '#a855f7',
    secondary: '#d946ef',
    tertiary:  '#c084fc',
    text:      '#ffffff',
    glow:      'rgba(168, 85, 247, 0.50)',
    cardTint:  'rgba(28, 14, 48, 0.78)',
    cardDeep:  'rgba(12,  6, 22, 0.88)',
};

export const defaultLinks = [
    { key: 'discord', icon: 'discord', enabled: true, label: 'Discord', url: 'https://discord.gg/sanctionedrp' },
    { key: 'store',   icon: 'store',   enabled: true, label: 'Store',   url: 'https://sanctioned-rp.tebex.io/'  },
    { key: 'website', icon: 'globe',   enabled: true, label: 'Website', url: 'https://nex-rp.com'                },
];

export const defaultStrings = {
    versionLabel: 'Version',
    loadingLabel: 'Loading the city…',
    enterButton:  'Enter Server',
    createdBy:    'Created by',
};

export const defaultAssets = {
    serverLogo: './assets/logo.png',
};

export const defaultUI = {
    showServerLogo:    true,
    showServerName:    true,
    showServerTagline: true,

    showMusicPlayer:   true,
    showTips:          true,
    showSocialLinks:   true,
    showVersion:       true,

    autoplayMusic:     true,
    initialVolume:     0.5,
    tipIntervalMs:     6000,
};

export const defaultTips = [
    'Press F1 in-game to open the player menu.',
    'Join the Discord for giveaways and event announcements.',
    'Need help? Open a ticket in the #support channel.',
    'Looking for a job? Visit the job center downtown.',
    'Report bugs in #bug-reports — screenshots help us a ton.',
    'Custom vehicles and clothing drop every Friday.',
];

export const defaultSongs = [
    {
        name: 'Drank in my cup',
        artist: 'Kirko Bangz',
        song: './assets/audio/MyCup.mp3',
        image: './assets/images/mycup.png',
        video: 'https://r2.fivemanage.com/lvXcypMkuDhLTqKTJpzoz/8be1a2ae-3532-401b-b922-7dd5edd2e1a8.mp4',
    },
    {
        name: 'For Me',
        artist: 'Loe Shimmy & Brent Faiyaz',
        song: './assets/audio/forme.mp3',
        image: './assets/images/forme.png',
        video: 'https://r2.fivemanage.com/lvXcypMkuDhLTqKTJpzoz/978cf8fa-cbb3-4ef2-a605-3a28ae341dc5.mp4',
    },
    {
        name: 'Real Big',
        artist: 'Mannie Fresh',
        song: './assets/audio/RealBig.mp3',
        image: './assets/images/RealBig.png',
        video: 'https://r2.fivemanage.com/lvXcypMkuDhLTqKTJpzoz/5fb94618-1cc3-417b-9e07-41e09ffcbd2f.mp4',
    },
    {
        name: 'Bunna Summa',
        artist: 'BunnaB',
        song: './assets/audio/BunnaSumma.mp3',
        image: './assets/images/BunnaSumma.png',
        video: 'https://r2.fivemanage.com/lvXcypMkuDhLTqKTJpzoz/715fe4a3-309c-4481-82d1-29fba9ff6c24.mp4',
    },
    { name: 'Wanna Be', artist: 'Various', song: './assets/audio/wanna_be.mp3', image: './assets/images/glo.png' },
    { name: 'Thought',  artist: 'Various', song: './assets/audio/thought.mp3',  image: './assets/images/est.jpg' },
    { name: 'Fam',      artist: 'Various', song: './assets/audio/fam.mp3',      image: './assets/images/fam.jpg' },
];
