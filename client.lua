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
