-- NEX.dev Loading Screen — client bridge
-- Forwards every section of Config to the React UI, then shuts the loading
-- screen down once the player is fully spawned in the world.

-- Gate every NUI write on this flag so background threads (config replay,
-- stats poll, periodic broadcasts) stop the instant the loading screen is
-- shut down. Otherwise SendLoadingScreenMessage logs a "called while the
-- loading screen was shut down" warning in F8.
--
-- Seed it from the live session state. If this script (re)starts while the
-- player is already in the session — the normal "edit config.lua, restart the
-- resource" workflow on a live server — the loading screen is already gone and
-- playerSpawned will NEVER fire again, so nothing below would ever flip this
-- flag. Starting "already shut down" stops the replay loops and the 5s stats
-- broadcast from spamming SendLoadingScreenMessage into a dead loading screen.
local shutdown = NetworkIsSessionStarted()

local function sendUI(payload)
    if shutdown then return end
    SendLoadingScreenMessage(json.encode(payload))
end

local function shutdownLoadingScreen()
    if shutdown then return end
    shutdown = true
    ShutdownLoadingScreenNui()
end

local function pushConfig()
    -- BuildUIPayload (lua/locale.lua) resolves Config + the active locale
    -- into the exact shape the React UI expects — same builder server.lua
    -- uses for the web/build/config.js snapshot, so the two paths never drift.
    local payload = BuildUIPayload()
    payload.eventName = 'nexdev_loadingscreen:config'
    sendUI(payload)
end

-- Belt-and-braces config push for the rare edge case where the NUI loaded
-- BEFORE server.lua wrote web/build/config.js (very first server boot on a fresh
-- install). In the normal path, window.__nexConfig is already populated
-- from the snapshot file by the time React mounts, so these pushes are
-- merged-and-discarded by the React side's shallowMerge.
--
-- Keeping the cadence low (10x at 500 ms = 5 s) avoids hammering CEF with
-- redundant state updates that would otherwise re-render the loading
-- screen subtree hundreds of times during boot.
CreateThread(function()
    for _ = 1, 10 do
        if shutdown then return end
        pushConfig()
        Wait(500)
    end
end)

-- Listen for the React UI signalling the player clicked "Enter Server".
RegisterNUICallback('nexdev_loadingscreen:enter', function(_, cb)
    shutdownLoadingScreen()
    cb({ ok = true })
end)

-- Relay live server stats (player count + uptime) from server.lua into the
-- NUI. The React side merges this over the placeholder numbers in
-- Config.Stats so the moment real data arrives, the panel updates.
local cachedStats = nil

RegisterNetEvent('nexdev_loadingscreen:stats', function(stats)
    if type(stats) ~= 'table' then return end
    cachedStats = stats
    sendUI({ eventName = 'nexdev_loadingscreen:stats', stats = stats })
end)

-- Actively request stats during the loading window AND replay the cached
-- copy to the NUI on every tick. Two races to win:
--   1) The first request can drop if our net session isn't fully up yet,
--      so we retry rapidly to nail down the moment it becomes receivable.
--   2) Stats can arrive before React has mounted its message listener, so
--      replaying the cached value each tick guarantees the panel populates
--      within ~100ms of the UI being ready instead of waiting for the next
--      server broadcast.
-- Two phases: aggressive 100ms polling for the first 3s, then back off to
-- 500ms for another 10s — by then either the data has landed or the server's
-- 5s periodic broadcast covers steady-state.
CreateThread(function()
    for _ = 1, 30 do
        if shutdown then return end
        TriggerServerEvent('nexdev_loadingscreen:requestStats')
        if cachedStats then
            sendUI({ eventName = 'nexdev_loadingscreen:stats', stats = cachedStats })
        end
        Wait(100)
    end
    for _ = 1, 20 do
        if shutdown then return end
        TriggerServerEvent('nexdev_loadingscreen:requestStats')
        if cachedStats then
            sendUI({ eventName = 'nexdev_loadingscreen:stats', stats = cachedStats })
        end
        Wait(500)
    end
end)

-- Auto-dismiss path: when the player session is fully ready, either
-- shutdown immediately or arm the "click to enter" overlay.
AddEventHandler('playerSpawned', function()
    Wait(Config.ReadyDelay or 0)
    if Config.RequireClick then
        sendUI({ eventName = 'nexdev_loadingscreen:ready' })
    else
        shutdownLoadingScreen()
    end
end)
