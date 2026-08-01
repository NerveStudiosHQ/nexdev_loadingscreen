-- NEX.dev Loading Screen — server bridge
-- Pushes live server stats (player count, max players, uptime) to every
-- connected client so the loading-screen UI shows real data instead of the
-- placeholder numbers in config.lua.

local startTime = os.time()

-- Live server stats. Player count from GetPlayers(), max slots from
-- sv_maxClients, uptime from when this resource started.
--
-- `serverStartEpoch` is the absolute unix time this resource started. It is
-- CONSTANT for the life of the resource, which is what lets the UI show a
-- correct uptime on its very first frame even when the config.js snapshot a
-- connecting client receives is stale/cached (FiveM caches loadscreen files
-- by hash and mid-run rewrites don't always reach a connecting client). The
-- UI computes `now - serverStartEpoch` from the player's own clock, so a
-- frozen snapshot still yields the right number. `uptimeSeconds` is the
-- skew-free authoritative value the UI switches to once net events flow.
local function collectStats()
    return {
        playerCount      = #GetPlayers(),
        maxPlayers       = tonumber(GetConvar('sv_maxClients', '32')) or 32,
        uptimeSeconds    = os.time() - startTime,
        serverStartEpoch = startTime,
    }
end

-- Snapshot lua/config.lua into web/build/config.js at every resource start
-- AND whenever the live stats change.
--
-- This is the key to instant-paint: the loadscreen HTML loads inside CEF
-- BEFORE the client_script Lua side has had a chance to run (asset
-- download happens in between), and net events (nexdev_loadingscreen:stats) can't reliably
-- reach a client whose network session isn't up yet — which is exactly the
-- case during the loading screen. Without this snapshot, the React app
-- would see nothing config-driven until client.lua's pushConfig() finally
-- fires, and would show "— / —" for player count + uptime until the player
-- had actually loaded into the session.
--
-- So we bake the live numbers straight into the snapshot. index.html
-- includes <script src="./config.js"> BEFORE main.js, so when main.js
-- evaluates, `window.__nexConfig` already carries the player count, the
-- server start epoch and live = true — the stats panel paints real data on
-- its very first frame, no net session required. The UI derives uptime from
-- the (constant) start epoch using the player's own clock, then net events
-- take over with the skew-free authoritative figures once the session is up.
--
-- Server owners edit lua/config.lua and restart the resource; this snapshot
-- regenerates automatically. No build step, no rebuilt bundle.
local function writeConfigSnapshot()
    -- BuildUIPayload (lua/locale.lua) resolves Config + the active locale —
    -- link labels, feature-card copy, tips, the merged `locale` table — into
    -- the exact shape the React UI expects. Same builder client.lua uses for
    -- its nexdev_loadingscreen:config push, so the two paths never drift.
    local payload = BuildUIPayload()

    -- Merge the static Config.Stats (enabled/showClock/timezone/…) with the
    -- live numbers so the snapshot is the same shape the UI already expects.
    -- (Copy first: payload.stats references Config.Stats directly.)
    local live = collectStats()
    local stats = {}
    if payload.stats then
        for k, v in pairs(payload.stats) do stats[k] = v end
    end
    stats.live             = true
    stats.playerCount      = live.playerCount
    stats.maxPlayers       = live.maxPlayers
    -- Deliberately bake serverStartEpoch (constant, cache-proof) but NOT
    -- uptimeSeconds: a snapshot's uptimeSeconds goes stale the moment the
    -- file is cached, and the UI treats uptimeSeconds as authoritative. The
    -- UI derives uptime from serverStartEpoch until a live net event delivers
    -- a fresh uptimeSeconds. playerCount can only be best-effort here (it
    -- varies) — net events correct it once the session is up.
    stats.serverStartEpoch = live.serverStartEpoch
    payload.stats          = stats

    local body =
        '// AUTO-GENERATED at resource start from lua/config.lua. Do not edit.\n'
        .. 'window.__nexConfig = ' .. json.encode(payload) .. ';\n'
    SaveResourceFile(GetCurrentResourceName(), 'web/build/config.js', body, -1)
end

AddEventHandler('onResourceStart', function(resource)
    if resource == GetCurrentResourceName() then
        writeConfigSnapshot()
    end
end)
-- Also write on script load so the very first start after a fresh server
-- boot has the snapshot ready before onResourceStart fires for late joiners.
writeConfigSnapshot()

local function pushAll()
    TriggerClientEvent('nexdev_loadingscreen:stats', -1, collectStats())
end

local function pushOne(source)
    TriggerClientEvent('nexdev_loadingscreen:stats', source, collectStats())
end

-- Periodic broadcast keeps every already-connected client in sync via net
-- events. No snapshot rewrite here: serverStartEpoch is constant (uptime
-- needs no refresh) and playerCount only changes on join/drop, which re-bake
-- the snapshot themselves — so a 5s rewrite would be pointless disk churn.
-- 5s is a sane default — fast enough to feel live, slow enough not to spam.
local pollMs = (Config.Stats and Config.Stats.poll) or 5000
CreateThread(function()
    while true do
        Wait(pollMs)
        pushAll()
    end
end)

-- React immediately to player count changes so the number jumps the moment
-- someone joins or leaves rather than waiting for the next tick. Re-bake the
-- snapshot too so a player connecting right now reads the up-to-date count.
AddEventHandler('playerJoining', function()
    local src = source
    writeConfigSnapshot()
    pushAll()
    -- Burst-push directly to the joining player for ~3s. Their loading-screen
    -- client's net session may not be receivable on the *first* push, so we
    -- keep firing every 100ms — whichever push lands first fills the panel
    -- instantly instead of waiting for the next 5s periodic broadcast. (The
    -- baked snapshot already covers the first paint; this keeps it live.)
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
    writeConfigSnapshot()
    pushAll()
end)

-- Loading-screen clients also explicitly ask for stats once their NUI is
-- ready. Redundant with the burst above, but covers reconnects and the case
-- where a push lands before the client.lua's RegisterNetEvent is wired.
RegisterNetEvent('nexdev_loadingscreen:requestStats', function()
    pushOne(source)
end)
