import { Clock, Users, Timer } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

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

// Renders server.lua's `uptimeSeconds` into a "Nd Nh / Nh Nm" string. We tick
// the local timestamp every second so the minute counter ticks up between
// server broadcasts (which only happen every 5s).
function useUptime(serverSeconds) {
    const [base] = useState(() => ({ at: Date.now(), value: serverSeconds || 0 }));
    const [, setTick] = useState(0);

    // Reset the local baseline whenever the server sends a fresh value.
    useEffect(() => {
        base.at = Date.now();
        base.value = serverSeconds || 0;
    }, [serverSeconds, base]);

    useEffect(() => {
        const id = setInterval(() => setTick((t) => t + 1), 1000);
        return () => clearInterval(id);
    }, []);

    const elapsed = base.value + Math.floor((Date.now() - base.at) / 1000);
    return elapsed;
}

function formatUptime(totalSeconds) {
    if (!totalSeconds || totalSeconds < 0) return '—';
    const d = Math.floor(totalSeconds / 86400);
    const h = Math.floor((totalSeconds % 86400) / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    if (d > 0) return `${d}d ${h}h`;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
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

export default function ServerStats({ stats }) {
    const now = useNow();
    const uptime = useUptime(stats?.uptimeSeconds);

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
                    label="Players Online"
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
                    label={`Your Time${stats.timezone ? ` · ${stats.timezone}` : ''}`}
                    value={formatClock(now)}
                />
            )}
            {stats.showUptime && (
                <StatRow
                    icon={Timer}
                    label="Server Uptime"
                    value={stats.live ? formatUptime(uptime) : '—'}
                />
            )}

            {!stats.live && (
                <p className="-mt-1 text-[9px] font-bold uppercase tracking-[0.3em] text-white/40">
                    waiting for server…
                </p>
            )}
        </motion.div>
    );
}
