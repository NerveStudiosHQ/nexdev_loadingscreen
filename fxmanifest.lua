fx_version 'cerulean'
game 'gta5'

name 'nex_loadingscreen'
author 'NEX.dev (donk & wreckz)'
description 'NEX Loading Screen — premium FiveM loading experience'
version '1.0.5'

loadscreen 'html/index.html'
loadscreen_manual_shutdown 'yes'
loadscreen_cursor 'yes'

client_script 'lua/client.lua'
server_scripts {
    'lua/server.lua',
    'lua/version_check.lua',
}

shared_script 'lua/config.lua'

files {
    'html/index.html',
    'html/main.js',
    'html/main.css',
    'html/config.js',          -- snapshot of lua/config.lua, written at resource start
    'html/assets/**/*',
}

escrow_ignore {
    'lua/config.lua'
}