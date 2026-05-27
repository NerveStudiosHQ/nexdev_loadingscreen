-- NEX Loading Screen — shared config
-- Everything in this file is forwarded to the React UI at runtime so you can
-- customize the loading screen without ever rebuilding the bundle.

Config = {}

-- ─────────────────────────────────────────────────────────────────────────────
--  Server identity
-- ─────────────────────────────────────────────────────────────────────────────
Config.Server = {
    name    = 'NEX RP',
    tagline = 'Where the city never sleeps.',
    version = '1.0.0',
}

-- ─────────────────────────────────────────────────────────────────────────────
--  Theme colors  (any valid CSS color: hex, rgb, rgba, hsl…)
--
--  primary / secondary drive every gradient (music player play button, progress
--  bar, "Enter Server" button, drop-shadows). Change these two and the whole
--  screen re-skins.
-- ─────────────────────────────────────────────────────────────────────────────
Config.Theme = {
    primary    = '#3b82f6',                    -- main accent (vivid blue)
    secondary  = '#1e40af',                    -- gradient companion (deep navy)
    tertiary   = '#93c5fd',                    -- subtle highlights (icy light blue)
    text       = '#ffffff',                    -- body text color (kept white for legibility)
    glow       = 'rgba(59, 130, 246, 0.45)',   -- soft blue glow under cards / buttons
    cardTint   = 'rgba(20, 30, 50, 0.82)',     -- top color of glass cards (subtle blue tint)
    cardDeep   = 'rgba(5,  10, 25, 0.92)',     -- bottom color of glass cards (deep navy)
}

-- ─────────────────────────────────────────────────────────────────────────────
--  Social links / redirects shown bottom-left
--
--  `enabled = false` hides a row. `label` is the visible button text — rename
--  it to anything (e.g. 'Join the Discord', 'Forums', 'Rules').
-- ─────────────────────────────────────────────────────────────────────────────
Config.Links = {
    { key = 'discord', icon = 'discord', enabled = true,  label = 'Discord', url = 'https://discord.gg/nexdev' },
    { key = 'store',   icon = 'store',   enabled = true,  label = 'Store',   url = 'https://nexdevelopment.tebex.io/' },
    { key = 'website', icon = 'globe',   enabled = true,  label = 'Website', url = 'https://nexdevelopment.xyz' },
    -- Add as many extra rows as you like. Available icons:
    -- 'discord' | 'store' | 'globe' | 'twitter' | 'youtube' | 'instagram' | 'github' | 'link'
}

-- ─────────────────────────────────────────────────────────────────────────────
--  Static UI strings — translate / rebrand freely
-- ─────────────────────────────────────────────────────────────────────────────
Config.Strings = {
    versionLabel = 'Version',
    loadingLabel = 'Loading the city…',
    enterButton  = 'Enter Server',
    createdBy    = 'Created by',
}

-- ─────────────────────────────────────────────────────────────────────────────
--  Asset paths — relative to html/ (the resource's loaded folder)
-- ─────────────────────────────────────────────────────────────────────────────
Config.Assets = {
    serverLogo = './assets/logo.png',           -- big server logo in the center
}

-- ─────────────────────────────────────────────────────────────────────────────
--  Music
--
--  Drop .mp3 files into html/assets/audio and cover art into html/assets/images,
--  then reference them here. `video` is optional — a remote URL or a local
--  ./assets/videos/foo.mp4 to play as the background while that track is on.
-- ─────────────────────────────────────────────────────────────────────────────
Config.Songs = {
    {
        name   = 'Drank in my cup',
        artist = 'Kirko Bangz',
        song   = './assets/audio/MyCup.mp3',
        image  = './assets/images/mycup.png',
        video  = 'https://r2.fivemanage.com/lvXcypMkuDhLTqKTJpzoz/8be1a2ae-3532-401b-b922-7dd5edd2e1a8.mp4',
    },
    -- {
    --     name   = 'For Me',
    --     artist = 'Loe Shimmy & Brent Faiyaz',
    --     song   = './assets/audio/forme.mp3',
    --     image  = './assets/images/forme.png',
    --     video  = 'https://r2.fivemanage.com/lvXcypMkuDhLTqKTJpzoz/978cf8fa-cbb3-4ef2-a605-3a28ae341dc5.mp4',
    -- },
    {
        name   = 'Real Big',
        artist = 'Mannie Fresh',
        song   = './assets/audio/RealBig.mp3',
        image  = './assets/images/RealBig.png',
        video  = 'https://r2.fivemanage.com/lvXcypMkuDhLTqKTJpzoz/5fb94618-1cc3-417b-9e07-41e09ffcbd2f.mp4',
    },
    {
        name   = 'Bunna Summa',
        artist = 'BunnaB',
        song   = './assets/audio/BunnaSumma.mp3',
        image  = './assets/images/BunnaSumma.png',
        video  = 'https://r2.fivemanage.com/lvXcypMkuDhLTqKTJpzoz/715fe4a3-309c-4481-82d1-29fba9ff6c24.mp4',
    },
    -- { name = 'Wanna Be', artist = 'Various', song = './assets/audio/wanna_be.mp3', image = './assets/images/glo.png' },
    -- { name = 'Thought',  artist = 'Various', song = './assets/audio/thought.mp3',  image = './assets/images/est.jpg' },
    -- { name = 'Fam',      artist = 'Various', song = './assets/audio/fam.mp3',      image = './assets/images/fam.jpg' },
}

-- ─────────────────────────────────────────────────────────────────────────────
--  Server stats panel (top-left)
--
--  All numbers here are LIVE — server.lua pushes real player count, max slots
--  (from sv_maxClients) and uptime (from when the resource started) to every
--  connecting client. You just decide which rows to show and how often to
--  refresh.
-- ─────────────────────────────────────────────────────────────────────────────
Config.Stats = {
    enabled         = true,
    showClock       = true,   -- real-world time on the player's machine
    showUptime      = true,   -- server uptime ("N days N hours")
    showPlayerCount = true,   -- live count from GetPlayers() + sv_maxClients
    poll            = 5000,   -- ms between server-side broadcasts
    timezone        = 'EST',  -- label shown next to the real-world clock
}

-- ─────────────────────────────────────────────────────────────────────────────
--  Rotating feature cards (center of screen)
--
--  Replace the empty middle with a rotating showcase of your server's
--  features. Each card has an icon, title, subtitle, description.
--
--  Available icons:
--   'car' | 'home' | 'briefcase' | 'users' | 'sparkles' | 'shield' |
--   'gift' | 'gamepad' | 'crown' | 'zap' | 'heart' | 'map'
-- ─────────────────────────────────────────────────────────────────────────────
Config.Features = {
    enabled    = false,
    intervalMs = 6500,
    items = {
        { icon = 'car',       title = '200+ Custom Vehicles', subtitle = 'Test Supercars', description = 'Drive exclusive rides built just for NEX.' },
        { icon = 'home',      title = 'Real Estate',          subtitle = 'Buy, sell, decorate',          description = 'Own apartments, mansions and businesses across the city.' },
        { icon = 'briefcase', title = '40+ Careers',          subtitle = 'Jobs & businesses',            description = 'Mechanic, surgeon, racer, CEO — pick your hustle.' },
        { icon = 'shield',    title = 'Active Staff',         subtitle = 'Support 24/7',                 description = 'Real humans on call to keep the city running smooth.' },
        { icon = 'sparkles',  title = 'Weekly Events',        subtitle = 'Heists, races, drops',         description = 'New events drop every Friday at 8 PM EST.' },
        { icon = 'users',     title = 'Active Community',     subtitle = '64+ players nightly',          description = 'Always something happening, day or night.' },
    },
}

-- ─────────────────────────────────────────────────────────────────────────────
--  Tips that rotate at the bottom
-- ─────────────────────────────────────────────────────────────────────────────
Config.Tips = {
    'Press F1 in-game to open the player menu.',
    'Join the Discord for giveaways and event announcements.',
    'Need help? Open a ticket in the #support channel.',
    'Looking for a job? Visit the job center downtown.',
    'Report bugs in #bug-reports — screenshots help us a ton.',
    'Custom vehicles and clothing drop every Friday.',
}

-- ─────────────────────────────────────────────────────────────────────────────
--  UI toggles & behavior
-- ─────────────────────────────────────────────────────────────────────────────
Config.UI = {
    -- Center hero — flip any of these off if you'd rather not show them
    showServerLogo    = false,
    showServerName    = false,
    showServerTagline = false,

    -- Bottom dock
    showMusicPlayer = true,
    showTips        = true,
    showSocialLinks = true,
    showVersion     = true,
    showBrandLogo   = false,   -- "Created by NEX Development" watermark (bottom-right)

    -- Visual layers
    showStats       = true,   -- top-left server stats panel
    showFeatures    = true,   -- center rotating feature cards
    showParticles   = true,   -- floating ambient particles behind everything
    showVisualizer  = true,   -- audio bars next to track art in the music player

    -- Music player behavior
    autoplayMusic = true,
    initialVolume = 0.5,
    tipIntervalMs = 6000,
}

-- How long (ms) to keep the loading screen up after the game reports ready.
-- A small delay lets the "Enter Server" overlay animate in cleanly.
Config.ReadyDelay = 1500

-- Whether the player must click "Enter Server" or the screen auto-dismisses.
Config.RequireClick = true
