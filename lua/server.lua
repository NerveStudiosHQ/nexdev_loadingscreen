-- NEX Loading Screen — server bridge
-- Pushes live server stats (player count, max players, uptime) to every
-- connected client so the loading-screen UI shows real data instead of the
-- placeholder numbers in config.lua.

local startTime = os.time()

local function collectStats()
    return {
        playerCount   = #GetPlayers(),
        maxPlayers    = tonumber(GetConvar('sv_maxClients', '32')) or 32,
        uptimeSeconds = os.time() - startTime,
    }
end

local function pushAll()
    TriggerClientEvent('nex:stats', -1, collectStats())
end

local function pushOne(source)
    TriggerClientEvent('nex:stats', source, collectStats())
end

-- Periodic broadcast keeps every client (including loading ones) in sync.
-- 5s is a sane default — fast enough to feel live, slow enough not to spam.
local pollMs = (Config.Stats and Config.Stats.poll) or 5000
CreateThread(function()
    while true do
        Wait(pollMs)
        pushAll()
    end
end)

-- React immediately to player count changes so the number jumps the moment
-- someone joins or leaves rather than waiting for the next tick.
AddEventHandler('playerJoining', function()
    pushAll()
end)

AddEventHandler('playerDropped', function()
    pushAll()
end)

-- When a player starts connecting, fire stats at their source as soon as
-- their NUI is likely ready (a small defer to let client.lua wire up).
AddEventHandler('playerConnecting', function(_, _, _)
    local src = source
    SetTimeout(750, function()
        pushOne(src)
    end)
end)
