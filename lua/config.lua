-- NEX Loading Screen — shared config
-- Everything in this file is forwarded to the React UI at runtime so you can
-- customize the loading screen without ever rebuilding the bundle.

Config = {}

-- ─────────────────────────────────────────────────────────────────────────────
--  Language
--
--  Every player-visible string on the loading screen — headings, stats labels,
--  button text, tips, feature-card copy — lives in locales/<Locale>.json.
--  To add a language: copy locales/en.json to e.g. locales/de.json, translate
--  the values (keep the keys), and set Config.Locale = 'de'. Unknown or
--  invalid locales fall back to English. es.json ships out of the box.
-- ─────────────────────────────────────────────────────────────────────────────
Config.Locale = 'en'

-- ─────────────────────────────────────────────────────────────────────────────
--  Server identity
--
--  The tagline shown under the server name lives in the locale file
--  (`server.tagline`). Set `tagline = '...'` here to override it for every
--  language.
-- ─────────────────────────────────────────────────────────────────────────────
Config.Server = {
    name    = 'NEX RP',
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
    primary    = '#ffffff',                    -- main accent (white)
    secondary  = '#a3a3a3',                    -- gradient companion (mid gray)
    tertiary   = '#e5e5e5',                    -- subtle highlights (light gray)
    text       = '#ffffff',                    -- body text color
    glow       = 'rgba(255, 255, 255, 0.35)',  -- soft white glow under cards / buttons
    cardTint   = 'rgba(30, 30, 30, 0.82)',     -- top color of glass cards (charcoal)
    cardDeep   = 'rgba(8,  8,  8,  0.92)',     -- bottom color of glass cards (near black)
}

-- ─────────────────────────────────────────────────────────────────────────────
--  Social links / redirects shown bottom-left
--
--  `enabled = false` hides a row. The visible button text comes from the
--  locale file (`links.<key>` in locales/<Locale>.json) so it translates with
--  the rest of the UI — add a `label = 'Anything'` field on a row to override
--  it for every language (e.g. 'Join the Discord', 'Forums', 'Rules').
-- ─────────────────────────────────────────────────────────────────────────────
Config.Links = {
    { key = 'discord', icon = 'discord', enabled = true, url = 'https://discord.gg/nexdev' },
    { key = 'store',   icon = 'store',   enabled = true, url = 'https://nexdev.store/' },
    { key = 'website', icon = 'globe',   enabled = true, url = 'https://nexdev.store' },
    -- Add as many extra rows as you like. Available icons:
    -- 'discord' | 'store' | 'globe' | 'twitter' | 'youtube' | 'instagram' | 'github' | 'link'
}

-- Static UI strings (version label, "Enter Server" button, "Created by", …)
-- moved to locales/<Locale>.json under `ui` — edit them there.

-- ─────────────────────────────────────────────────────────────────────────────
--  Asset paths — relative to web/build/ (the folder the resource serves).
--  Source files live in web/public/assets/ and are copied into web/build/
--  by `bun run build`.
-- ─────────────────────────────────────────────────────────────────────────────
Config.Assets = {
    serverLogo = './assets/logo.png',           -- big server logo in the center
}

-- ─────────────────────────────────────────────────────────────────────────────
--  Music
--
--  Drop .mp3 files into web/public/assets/audio and cover art into
--  web/public/assets/images, run `bun run build`, then reference them here. `video` is optional — a remote URL or a local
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
--  features. Each card is an icon + a `key`: the visible text (title,
--  subtitle, description) lives in locales/<Locale>.json under
--  `features.<key>` so it translates with the rest of the UI. You can still
--  put `title = '...'`, `subtitle = '...'` and/or `description = '...'`
--  directly on a row to override the locale for every language.
--
--  Available icons:
--   'car' | 'home' | 'briefcase' | 'users' | 'sparkles' | 'shield' |
--   'gift' | 'gamepad' | 'crown' | 'zap' | 'heart' | 'map'
-- ─────────────────────────────────────────────────────────────────────────────
Config.Features = {
    enabled    = false,
    intervalMs = 6500,
    items = {
        { icon = 'car',       key = 'vehicles'   },
        { icon = 'home',      key = 'realEstate' },
        { icon = 'briefcase', key = 'careers'    },
        { icon = 'shield',    key = 'staff'      },
        { icon = 'sparkles',  key = 'events'     },
        { icon = 'users',     key = 'community'  },
    },
}

-- The rotating tips shown at the bottom moved to locales/<Locale>.json under
-- `tips` — add / remove / translate them there.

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
    showBrandLogo   = false,   -- "Created by NEX.dev" watermark (bottom-right)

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
Config.RequireClick = false
