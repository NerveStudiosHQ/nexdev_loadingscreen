# NEX Loading Screen

> Premium FiveM loading screen by **NEX.dev** | **Donk**.

## Install

1. Drop the folder into your server's `resources/` directory.
2. Add `ensure nexdev_loadingscreen` to your `server.cfg`.
3. Restart the server.

That's it. The loading screen will appear the next time a player connects.

## Customise everything in `config.lua`

`config.lua` is the only file you ever need to touch. Every text string,
color, link, song, tip, and toggle on the loading screen is in there.

After editing `config.lua`, restart the resource:

```
restart nexdev_loadingscreen
```

## Quick recipes

### Server name, tagline, version

```lua
Config.Server = {
    name    = 'Your Server',
    tagline = 'Your tagline here.',
    version = '1.0.0',
}
```

### Re-skin the whole UI with two colors

```lua
Config.Theme.primary   = '#22d3ee'                 -- main accent
Config.Theme.secondary = '#3b82f6'                 -- gradient pair
Config.Theme.glow      = 'rgba(34, 211, 238, 0.5)' -- soft glow
```

Every button, progress bar fill, icon accent and floating particle re-tints
automatically.

### Social buttons (bottom-left)

```lua
Config.Links = {
    { key = 'discord', icon = 'discord', enabled = true,
      label = 'Discord', url = 'https://discord.gg/yours' },
    { key = 'store',   icon = 'store',   enabled = true,
      label = 'Store',   url = 'https://yours.tebex.io/' },
    { key = 'website', icon = 'globe',   enabled = true,
      label = 'Website', url = 'https://yours.com' },
}
```

Available icons: `discord`, `store`, `globe`, `twitter`, `youtube`,
`instagram`, `github`, `link`. Set `enabled = false` to hide a row.

### Music

Drop `.mp3` files into `web/public/assets/audio/` and cover art into
`web/public/assets/images/`, run `bun run build` in `web/`, then list them:

```lua
Config.Songs = {
    {
        name   = 'Track Name',
        artist = 'Artist',
        song   = './assets/audio/track.mp3',
        image  = './assets/images/cover.png',
        video  = 'https://your-cdn/background.mp4',  -- optional video bg
    },
}
```

### Server logo

Replace `web/public/assets/logo.png` with your own image (then `bun run
build` in `web/`), or change the path:

```lua
Config.Assets.serverLogo = './assets/my-logo.png'
```

### Hide pieces you don't want

```lua
-- Center hero
Config.UI.showServerLogo    = false
Config.UI.showServerName    = false
Config.UI.showServerTagline = false

-- Bottom dock
Config.UI.showMusicPlayer = false
Config.UI.showTips        = false
Config.UI.showSocialLinks = false
Config.UI.showVersion     = false
Config.UI.showBrandLogo   = false   -- "Created by NEX" watermark (bottom-right)

-- Decorations
Config.UI.showStats      = false   -- top-left stats panel
Config.UI.showFeatures   = false   -- center rotating cards
Config.UI.showParticles  = false   -- floating ambient particles
Config.UI.showVisualizer = false   -- audio bars in the music player
```

### Feature carousel (center)

```lua
Config.Features.items = {
    { icon = 'car',  title = '200+ Vehicles',
      subtitle = 'Street to supercars',
      description = 'Exclusive rides you won\'t find elsewhere.' },
    -- add as many as you like
}
```

Available icons: `car`, `home`, `briefcase`, `users`, `sparkles`, `shield`,
`gift`, `gamepad`, `crown`, `zap`, `heart`, `map`.

### Tips that rotate at the bottom

```lua
Config.Tips = {
    'Press F1 to open the menu.',
    'Join our Discord for events.',
    -- as many as you want
}
```

### Auto-dismiss vs "Enter Server" button

```lua
Config.RequireClick = true   -- player clicks "Enter Server" to start
Config.RequireClick = false  -- auto-dismiss when the game is ready
```

## Live data (no setup required)

The stats panel in the top-left automatically pulls:

- **Players online** — from `GetPlayers()` + `sv_maxClients`
- **Server uptime** — from when this resource started
- **Player's real-world clock** — from their machine

No external script or database needed. The numbers update live as players
join and leave.

## Keyboard shortcuts (while loading)

| Key      | Action            |
| -------- | ----------------- |
| `Space`  | Play / pause song |
| `→`      | Next track        |
| `←`      | Previous track    |

## Support

Issues, custom theming, or feature requests — reach out to **NEX.dev**
on Discord.

---

Made by **NEX.dev** | **Donk**
