import { Clock, Users, Timer } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

// Live wall-clock that ticks once per second.
function useNow() {
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(id);
    }, []);
    return now;
}

function formatClock(d) {
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Resolves a live server uptime in seconds, ticking once per second so the
// counter advances smoothly between the server's 5s broadcasts.
//
// Two sources, in priority order:
//   1) `uptimeSeconds` — the authoritative value server.lua sends over net
//      events. Skew-free (it's the server's own clock). We anchor it to a
//      local timestamp and count up from there.
//   2) `serverStartEpoch` — the absolute unix start time baked into the
//      config.js snapshot. ALWAYS present on the very first frame (no net
//      session required) and CONSTANT, so it stays correct even if the
//      snapshot a connecting client receives is stale/cached. We derive
//      uptime as `now - serverStartEpoch` from the player's own clock.
//
// So uptime is correct immediately from (2) during the resource-download
// phase of the loading screen, then transparently upgrades to the skew-free
// (1) the moment the first net event lands. Returns null when neither source
// is available yet (genuine first-ever boot before any snapshot exists).
function useUptime(uptimeSeconds, serverStartEpoch) {
    // Anchored baseline from the last authoritative net-event value.
    const base = useRef({ at: Date.now(), value: null });
    const [, setTick] = useState(0);

    useEffect(() => {
        if (typeof uptimeSeconds === 'number') {
            base.current = { at: Date.now(), value: uptimeSeconds };
        }
    }, [uptimeSeconds]);

    useEffect(() => {
        const id = setInterval(() => setTick((t) => t + 1), 1000);
        return () => clearInterval(id);
    }, []);

    if (base.current.value !== null) {
        return base.current.value + Math.floor((Date.now() - base.current.at) / 1000);
    }
    if (typeof serverStartEpoch === 'number') {
        return Math.floor(Date.now() / 1000) - serverStartEpoch;
    }
    return null;
}

function formatUptime(totalSeconds, t) {
    if (!totalSeconds || totalSeconds < 0) return '—';
    const d = Math.floor(totalSeconds / 86400);
    const h = Math.floor((totalSeconds % 86400) / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const ds = t('stats.dayShort');
    const hs = t('stats.hourShort');
    const ms = t('stats.minuteShort');
    if (d > 0) return `${d}${ds} ${h}${hs}`;
    if (h > 0) return `${h}${hs} ${m}${ms}`;
    return `${m}${ms}`;
}

function StatRow({ icon: Icon, label, value }) {
    return (
        <div className="flex items-center gap-3">
            <div className="brand-gradient flex h-7 w-7 shrink-0 items-center justify-center rounded-lg">
                <Icon size={14} strokeWidth={2.5} className="text-black" />
            </div>
            <div className="flex flex-col">
                <p className="text-[9px] font-bold uppercase tracking-[0.35em] text-white/65">
                    {label}
                </p>
                <p className="text-sm font-bold tabular-nums leading-tight text-white">
                    {value}
                </p>
            </div>
        </div>
    );
}

export default function ServerStats({ stats, t }) {
    const now = useNow();
    const uptime = useUptime(stats?.uptimeSeconds, stats?.serverStartEpoch);

    if (!stats || stats.enabled === false) return null;

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="glass flex flex-col gap-3 rounded-2xl px-5 py-4"
        >
            {stats.showPlayerCount && (
                <StatRow
                    icon={Users}
                    label={t('stats.playersOnline')}
                    value={
                        stats.live
                            ? `${stats.playerCount} / ${stats.maxPlayers}`
                            : '— / —'
                    }
                />
            )}
            {stats.showClock && (
                <StatRow
                    icon={Clock}
                    label={`${t('stats.yourTime')}${stats.timezone ? ` · ${stats.timezone}` : ''}`}
                    value={formatClock(now)}
                />
            )}
            {stats.showUptime && (
                <StatRow
                    icon={Timer}
                    label={t('stats.serverUptime')}
                    // formatUptime returns '—' for null/negative, so this shows
                    // the real uptime as soon as serverStartEpoch is known (the
                    // very first frame) without waiting for a net broadcast.
                    value={formatUptime(uptime, t)}
                />
            )}

            {!stats.live && (
                <p className="-mt-1 text-[9px] font-bold uppercase tracking-[0.3em] text-white/40">
                    {t('stats.waitingForServer')}
                </p>
            )}
        </motion.div>
    );
}
