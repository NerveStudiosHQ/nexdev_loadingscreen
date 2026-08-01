-- ════════════════════════════════════════════════════════════════════════════
--   NEX.dev Loading Screen — Localization
-- ════════════════════════════════════════════════════════════════════════════
--   Loads locales/<Config.Locale>.json and exposes:
--     • L(key, ...)      global accessor with dot-separated keys and English
--                        fallback ("stats.playersOnline", "tips", ...)
--     • Locale           the deep-merged (en ← active) locale table. This is
--                        what ships to the NUI so the React bundle can resolve
--                        keys without the Lua fallback chain.
--     • BuildUIPayload() config + locale resolved into the exact table shape
--                        the React UI expects. Used by BOTH server.lua (the
--                        web/build/config.js snapshot) and client.lua (the
--                        `nexdev_loadingscreen:config` loading-screen message) so the two
--                        delivery paths can never drift apart.
--
--   Add a language by dropping a new locales/<code>.json next to en.json and
--   pointing Config.Locale at its code.
-- ════════════════════════════════════════════════════════════════════════════

local Locale_Active   = {}
local Locale_Fallback = {}

local function LoadLocale(code)
    if not code or code == "" then return nil end
    local raw = LoadResourceFile(GetCurrentResourceName(), ("locales/%s.json"):format(code))
    if not raw then return nil end
    local ok, decoded = pcall(json.decode, raw)
    if not ok or type(decoded) ~= "table" then return nil end
    return decoded
end

Locale_Fallback = LoadLocale("en") or {}

local requested = (Config and Config.Locale) or "en"
Locale_Active   = LoadLocale(requested)
if not Locale_Active then
    if requested ~= "en" then
        print(("^1[nexdev_loadingscreen]^7 Locale '%s' not found in locales/ — falling back to 'en'."):format(tostring(requested)))
    end
    Locale_Active = Locale_Fallback
end

-- Resolve a dot-separated key ("stats.playersOnline") against a decoded table.
local function Lookup(tbl, key)
    local node = tbl
    for part in string.gmatch(key, "[^.]+") do
        if type(node) ~= "table" then return nil end
        node = node[part]
    end
    return node
end

-- Global translation accessor.
--   L("ui.enterButton")       → "Enter Server"
--   L("tips")                 → { "Press F1 in-game...", ... } (raw passthrough)
-- Missing keys fall back to English, then to the key string itself so nothing
-- ever renders as nil. Extra args are string.format'd into string values.
function L(key, ...)
    local val = Lookup(Locale_Active, key)
    if val == nil then val = Lookup(Locale_Fallback, key) end
    if val == nil then return key end
    if type(val) == "string" and select("#", ...) > 0 then
        local ok, formatted = pcall(string.format, val, ...)
        if ok then return formatted end
    end
    return val
end

-- Deep-merge the active locale over the English fallback so the table shipped
-- to the NUI is always complete even when a translation is missing keys.
-- Arrays (list-like tables) are replaced whole — mixing en tips into an es
-- tips list would produce a bilingual mess.
local function MergeLocale(base, over)
    local out = {}
    for k, v in pairs(base) do out[k] = v end
    for k, v in pairs(over) do
        local existing = out[k]
        if type(v) == "table" and type(existing) == "table"
            and v[1] == nil and existing[1] == nil then
            out[k] = MergeLocale(existing, v)
        else
            out[k] = v
        end
    end
    return out
end

Locale = MergeLocale(Locale_Fallback, Locale_Active)

-- ════════════════════════════════════════════════════════════════════════════
--   UI payload builder
-- ════════════════════════════════════════════════════════════════════════════
-- Resolves Config + Locale into the shape the React UI consumes. Per-row
-- config text (link labels, feature card copy) may still be overridden inline
-- in config.lua; anything not overridden comes from the locale file.
function BuildUIPayload()
    -- Server identity: name/version straight from config, tagline from the
    -- locale (override by setting Config.Server.tagline explicitly).
    local server = {}
    for k, v in pairs(Config.Server or {}) do server[k] = v end
    if server.tagline == nil then server.tagline = L("server.tagline") end

    -- Social links: label from locale by row key unless the row sets its own.
    local links = {}
    for i, link in ipairs(Config.Links or {}) do
        local row = {}
        for k, v in pairs(link) do row[k] = v end
        if row.label == nil then
            local translated = type(Locale.links) == "table" and row.key and Locale.links[row.key] or nil
            row.label = translated or row.key or ""
        end
        links[i] = row
    end

    -- Feature cards: icon + key from config, text from locale (or inline
    -- title/subtitle/description overrides on the row).
    local features = {}
    for k, v in pairs(Config.Features or {}) do features[k] = v end
    local items = {}
    for i, item in ipairs((Config.Features and Config.Features.items) or {}) do
        local text = type(Locale.features) == "table" and item.key and Locale.features[item.key] or nil
        if type(text) ~= "table" then text = {} end
        items[i] = {
            icon        = item.icon,
            title       = item.title or text.title or item.key,
            subtitle    = item.subtitle or text.subtitle,
            description = item.description or text.description,
        }
    end
    features.items = items

    local tips = L("tips")
    if type(tips) ~= "table" then tips = {} end

    return {
        server       = server,
        theme        = Config.Theme,
        links        = links,
        strings      = Locale.ui or {},   -- loadingLabel / enterButton / createdBy
        assets       = Config.Assets,
        songs        = Config.Songs,
        tips         = tips,
        stats        = Config.Stats,
        features     = features,
        ui           = Config.UI,
        requireClick = Config.RequireClick,
        locale       = Locale,            -- full merged table for the web t() helper
    }
end
