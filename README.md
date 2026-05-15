# NEX Loading Screen

A premium FiveM loading screen built with **React 18 + Vite + Tailwind CSS** on the
front end and a small **Lua** client bridge on the FiveM side. Source files compile
into an obfuscated single-file bundle so you can ship the resource without giving
away your source.

> Made by **NEX Development** | **Donk**

## Features

- Animated video backgrounds that cross-fade with each track
- Glassmorphic music player (Play / Pause / Skip / Volume / Seek bar)
- Server header with animated logo and tagline
- Real-time progress bar wired into FiveM's `initFunctionInvoking` / `performMapLoadFunction` events
- Rotating tips footer (configurable from Lua)
- Social link buttons (Discord / Store / Website) using the `openUrl` native
- "Enter Server" overlay that appears once the player has spawned (optional)
- Keyboard shortcuts: `Space` to play/pause, `←` / `→` to skip tracks

## File structure

```
nex_loadingscreen/
├── fxmanifest.lua          # FiveM manifest
├── config.lua              # Server-side config (forwarded to the UI)
├── client.lua              # Lua bridge — pushes config, listens for "Enter"
├── README.md
├── web/                    # React/Vite/Tailwind source — dev-only, never shipped
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html          # Vite entry template
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── config.js       # default songs/links (overridden by Lua at runtime)
│       ├── components/
│       │   ├── VideoBackground.jsx
│       │   ├── ServerHeader.jsx
│       │   ├── MusicPlayer.jsx
│       │   ├── ProgressBar.jsx
│       │   ├── RotatingTips.jsx
│       │   ├── SocialLinks.jsx
│       │   └── EnterServer.jsx
│       └── hooks/
│           ├── useFivemBridge.js
│           └── useAudioPlayer.js
└── html/                   # Build output — THIS is what FiveM loads
    ├── index.html
    ├── main.js             # minified + obfuscated bundle
    ├── main.css
    └── assets/             # audio/, images/, logo.png, etc.
```

## Installation

1. Drop the folder into your server resources (path can stay `[nex]/nex_loadingscreen`).
2. Add `ensure nex_loadingscreen` to your `server.cfg`.
3. Restart the server. The pre-built bundle in `html/` is shipped, so you don't
   need Node installed on the game server.

## Customising

> **Everything is configured in `config.lua`. No rebuild ever required.**
> The one thing that's not configurable is the small "Created by NEX Development"
> watermark in the bottom-right — that's the author signature.

`config.lua` exposes every screen-visible knob as a single table. Edit, restart
the resource, you're done.

| Section            | What it controls                                                  |
| ------------------ | ----------------------------------------------------------------- |
| `Config.Server`    | Server name, tagline, version number shown top-right              |
| `Config.Theme`     | All colors — primary/secondary gradients, glow, card tint, text   |
| `Config.Links`     | Bottom-left social buttons — label, URL, icon, enabled/hidden     |
| `Config.Strings`   | UI text — "Version", "Loading the city…", "Enter Server", etc.    |
| `Config.Assets`    | Path to the center server logo                                    |
| `Config.Songs`     | Track list (audio + cover art + optional background video)        |
| `Config.Tips`      | Rotating tip lines at the bottom                                  |
| `Config.UI`        | Show/hide each section, autoplay, initial volume, tip interval    |
| `Config.RequireClick` / `Config.ReadyDelay` | Auto-dismiss vs "click to enter"          |

### Re-skinning the entire loading screen

Change two colors and the whole UI re-themes — gradients, glow, progress bar,
buttons, volume slider, the lot:

```lua
Config.Theme = {
    primary   = '#22d3ee',                    -- cyan accent
    secondary = '#3b82f6',                    -- blue gradient pair
    glow      = 'rgba(34, 211, 238, 0.50)',
    -- ...
}
```

### Adding / removing social buttons

```lua
Config.Links = {
    { key = 'discord',  icon = 'discord',  enabled = true, label = 'Join Discord',
      url = 'https://discord.gg/yours' },
    { key = 'youtube',  icon = 'youtube',  enabled = true, label = 'YouTube',
      url = 'https://youtube.com/yours' },
    { key = 'rules',    icon = 'link',     enabled = true, label = 'Rules',
      url = 'https://yours.com/rules' },
}
```

Available `icon` values: `discord`, `store`, `globe`, `twitter`, `youtube`,
`instagram`, `github`, `link`.

### Adding songs

Drop the `.mp3` and cover art into `html/assets/audio/` and `html/assets/images/`,
then add a row:

```lua
table.insert(Config.Songs, {
    name   = 'Track Name',
    artist = 'Artist',
    song   = './assets/audio/track.mp3',
    image  = './assets/images/cover.png',
    video  = './assets/videos/bg.mp4',   -- optional
})
```

### Server logo

Drop your logo into `html/assets/logo.png` (or anywhere under `html/assets/`)
and update `Config.Assets.serverLogo`.

### Hiding sections

```lua
-- Center hero (each piece can be flipped off independently)
Config.UI.showServerLogo    = false  -- hide the big center logo
Config.UI.showServerName    = false  -- hide the server name heading
Config.UI.showServerTagline = false  -- hide the tagline subtext

-- Bottom dock
Config.UI.showMusicPlayer = false    -- no music player
Config.UI.showTips        = false    -- no rotating tips
Config.UI.showSocialLinks = false    -- no Discord/Store buttons
Config.UI.showVersion     = false    -- no version badge
```

Set all three center toggles to `false` and the only thing left on screen is
the background, the bottom dock, and the watermark — clean minimal look.

### Auto-dismiss vs "Enter Server" button

```lua
Config.RequireClick = true   -- show the "Enter Server" overlay
Config.RequireClick = false  -- auto-dismiss after Config.ReadyDelay
```

---

## Advanced (rebuild required)

| Thing to change                  | File                            |
| -------------------------------- | ------------------------------- |
| Component layout / animations    | `web/src/components/**`         |
| New icon options for `Config.Links` | `web/src/components/SocialLinks.jsx` (`ICONS` map) |
| Adding new config sections       | `config.lua` + `client.lua` + `web/src/hooks/useFivemBridge.js` |

### Branding (no rebuild needed)

Edit `config.lua`. Values are pushed to the React UI on game-load via
`SendLoadingScreenMessage`, so you can change the server name, tagline,
Discord / store URLs and rotating tips without touching the build.

```lua
Config.Server = {
    name    = 'Your Server',
    tagline = 'Your tagline here.',
    discord = 'https://discord.gg/yours',
    store   = 'https://yours.tebex.io/',
    website = 'https://yours.com',
    version = '1.0.0',
}
```

### Tracks, layout, animations (rebuild required)

Tracks live in `web/src/config.js`. Component styling is in `web/src/components/**`.
After any change, `cd web && npm run build` and ship the updated `html/` folder.

```js
// web/src/config.js
export const songs = [
    { name: 'Track', artist: 'Artist',
      song: './assets/audio/file.mp3',
      image: './assets/images/cover.png',
      video: 'https://.../background.mp4' }, // optional
];
```

Drop your `.mp3` / `.png` files into `html/assets/audio` and
`html/assets/images` — these paths are preserved by the build (Vite's
`emptyOutDir: false`).

### Auto-dismiss vs "Enter Server" button

In `config.lua`:

```lua
Config.RequireClick = true   -- show the "Enter Server" overlay
Config.RequireClick = false  -- auto-dismiss after Config.ReadyDelay
```

## Development

```bash
cd web
npm install     # one-time
npm run dev     # hot-reload UI at http://localhost:5173 (outside FiveM)
npm run build   # produces obfuscated ../html/main.js + ../html/main.css
```

The build uses Terser (mangling + 3-pass compress) followed by
[javascript-obfuscator](https://github.com/javascript-obfuscator/javascript-obfuscator)
via `rollup-plugin-obfuscator` — string array with base64 encoding, control
flow flattening, dead-code injection, hexadecimal identifiers. Only the
contents of `html/` need to be distributed.

## Keyboard

| Key       | Action            |
| --------- | ----------------- |
| `Space`   | Play / pause song |
| `→`       | Next track        |
| `←`       | Previous track    |

## License

Released for use on your own FiveM server. Don't redistribute the source.
