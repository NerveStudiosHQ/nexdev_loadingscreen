fx_version 'cerulean'
game 'gta5'

name 'nex_loadingscreen'
author 'NEX Development | Donk'
description 'NEX Loading Screen — premium FiveM loading experience'
version '1.0.0'

loadscreen 'html/index.html'
loadscreen_manual_shutdown 'yes'
loadscreen_cursor 'yes'

client_script 'client.lua'
server_script 'server.lua'

shared_script 'config.lua'

files {
    'html/index.html',
    'html/main.js',
    'html/main.css',
    'html/assets/**/*',
}

escrow_ignore {
    'config.lua'
}