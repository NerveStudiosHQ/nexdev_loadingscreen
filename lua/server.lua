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
    local src = source
    pushAll()
    -- Burst-push directly to the joining player for ~3s. Their loading-screen
    -- client's net session may not be receivable on the *first* push, so we
    -- keep firing every 100ms — whichever push lands first fills the panel
    -- instantly instead of waiting for the next 5s periodic broadcast.
    CreateThread(function()
        for _ = 1, 30 do
            Wait(100)
            if GetPlayerName(src) then
                pushOne(src)
            else
                return
            end
        end
    end)
end)

AddEventHandler('playerDropped', function()
    pushAll()
end)

-- Loading-screen clients also explicitly ask for stats once their NUI is
-- ready. Redundant with the burst above, but covers reconnects and the case
-- where a push lands before the client.lua's RegisterNetEvent is wired.
RegisterNetEvent('nex:requestStats', function()
    pushOne(source)
end)
