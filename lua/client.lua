-- NEX Loading Screen — client bridge
-- Forwards every section of Config to the React UI, then shuts the loading
-- screen down once the player is fully spawned in the world.

local function sendUI(payload)
    SendLoadingScreenMessage(json.encode(payload))
end

local function pushConfig()
    sendUI({
        eventName    = 'nex:config',
        server       = Config.Server,
        theme        = Config.Theme,
        links        = Config.Links,
        strings      = Config.Strings,
        assets       = Config.Assets,
        songs        = Config.Songs,
        tips         = Config.Tips,
        stats        = Config.Stats,
        features     = Config.Features,
        ui           = Config.UI,
        requireClick = Config.RequireClick,
    })
end

-- Re-broadcast config every tick during early load so the React app picks it
-- up regardless of which mounts first.
CreateThread(function()
    for _ = 1, 30 do
        pushConfig()
        Wait(250)
    end
end)

-- Listen for the React UI signalling the player clicked "Enter Server".
RegisterNUICallback('nex:enter', function(_, cb)
    ShutdownLoadingScreenNui()
    cb({ ok = true })
end)

-- Relay live server stats (player count + uptime) from server.lua into the
-- NUI. The React side merges this over the placeholder numbers in
-- Config.Stats so the moment real data arrives, the panel updates.
RegisterNetEvent('nex:stats', function(stats)
    if type(stats) ~= 'table' then return end
    sendUI({ eventName = 'nex:stats', stats = stats })
end)

-- Actively request stats during the loading window. The server also
-- broadcasts on a 5s tick, but the very first request may drop if our net
-- session isn't fully up yet — retry a handful of times to guarantee the
-- panel populates promptly instead of sitting empty until the next tick.
CreateThread(function()
    for _ = 1, 10 do
        TriggerServerEvent('nex:requestStats')
        Wait(750)
    end
end)

-- Auto-dismiss path: when the player session is fully ready, either
-- shutdown immediately or arm the "click to enter" overlay.
AddEventHandler('playerSpawned', function()
    Wait(Config.ReadyDelay or 0)
    if Config.RequireClick then
        sendUI({ eventName = 'nex:ready' })
    else
        ShutdownLoadingScreenNui()
    end
end)
