fx_version 'cerulean'
game 'gta5'

name 'nex_loadingscreen'
author 'NEX.dev (donk & wreckz)'
description 'NEX Loading Screen — premium FiveM loading experience'
version '1.0.6'

loadscreen 'html/index.html'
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
    'html/index.html',
    'html/main.js',
    'html/main.css',
    'html/config.js',          -- snapshot of lua/config.lua, written at resource start
    'html/assets/**/*',
    'locales/*.json',
}

escrow_ignore {
    'lua/config.lua'
}