fx_version 'cerulean'
game 'gta5'

name 'nexdev_loadingscreen'
author 'NEX.dev (donk)'
description 'NEX.dev Loading Screen — premium FiveM loading experience'
version '1.0.1'

loadscreen 'web/build/index.html'
loadscreen_manual_shutdown 'yes'
loadscreen_cursor 'yes'

client_script 'lua/client.lua'
server_scripts {
    'lua/server.lua',
    'lua/version_check.lua',
}

shared_scripts {
    'lua/config.lua',
    'lua/locale.lua',   -- reads Config.Locale — must load after lua/config.lua
}

files {
    'web/build/index.html',
    'web/build/main.js',
    'web/build/main.css',
    'web/build/config.js',     -- snapshot of lua/config.lua, written at resource start
    'web/build/assets/**/*',
    'locales/*.json',
}

escrow_ignore {
    'lua/config.lua'
}