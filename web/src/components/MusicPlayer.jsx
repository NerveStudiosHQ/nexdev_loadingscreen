import { Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatTime } from '../hooks/useAudioPlayer.js';
import AudioVisualizer from './AudioVisualizer.jsx';

export default function MusicPlayer({ player, showVisualizer = true, t }) {
    const { track, isPlaying, currentTime, duration, volume, progress, toggle, next, prev, setVolume } = player;
    if (!track) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass w-[560px] rounded-2xl px-5 py-4"
        >
            <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                    <img
                        src={track.image}
                        alt={track.name}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                        }}
                    />
                    <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
                </div>

                {showVisualizer && (
                    <div className="shrink-0">
                        <AudioVisualizer active={isPlaying} bars={5} />
                    </div>
                )}

                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-white">{track.name}</p>
                    <p className="truncate text-xs font-semibold text-white/85">{track.artist}</p>

                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/15">
                        <div
                            className="brand-gradient h-full rounded-full transition-all"
                            style={{ width: `${Math.round(progress * 100)}%` }}
                        />
                    </div>
                    <div className="mt-1 flex justify-between text-[10px] font-semibold tabular-nums text-white/80">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                    </div>
                </div>

                <div className="flex items-center gap-1">
                    <button
                        onClick={prev}
                        className="rounded-lg p-2 text-white/85 transition hover:bg-white/10 hover:text-white"
                        aria-label={t('player.previous')}
                    >
                        <SkipBack size={18} />
                    </button>
                    <button
                        onClick={toggle}
                        className="brand-gradient brand-shadow rounded-full p-3 text-white transition hover:scale-105"
                        aria-label={isPlaying ? t('player.pause') : t('player.play')}
                    >
                        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                    </button>
                    <button
                        onClick={next}
                        className="rounded-lg p-2 text-white/85 transition hover:bg-white/10 hover:text-white"
                        aria-label={t('player.next')}
                    >
                        <SkipForward size={18} />
                    </button>
                </div>
            </div>

            <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
                <Volume2 size={14} className="text-white/85" />
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="flex-1"
                />
                <span className="w-9 text-right text-[10px] font-semibold tabular-nums text-white/85">
                    {Math.round(volume * 100)}%
                </span>
            </div>
        </motion.div>
    );
}
