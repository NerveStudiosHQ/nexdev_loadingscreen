import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export function useAudioPlayer(songs, { autoplay = true, initialVolume = 0.5 } = {}) {
    const audioRef = useRef(null);
    const [index, setIndex] = useState(() =>
        songs.length ? Math.floor(Math.random() * songs.length) : 0,
    );
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(initialVolume);

    const track = songs[index] || null;

    useEffect(() => {
        if (!audioRef.current) {
            audioRef.current = new Audio();
            audioRef.current.preload = 'auto';
        }
        const a = audioRef.current;
        a.volume = volume;
        return () => {
            a.pause();
        };
        // we intentionally only run mount/unmount here
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const a = audioRef.current;
        if (!a) return;
        a.volume = volume;
    }, [volume]);

    useEffect(() => {
        const a = audioRef.current;
        if (!a || !track) return;
        a.src = track.song;
        a.currentTime = 0;
        if (autoplay) {
            a.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        }
        const onTime = () => setCurrentTime(a.currentTime);
        const onDur = () => setDuration(a.duration || 0);
        const onEnd = () => setIndex((i) => (i + 1) % songs.length);
        a.addEventListener('timeupdate', onTime);
        a.addEventListener('loadedmetadata', onDur);
        a.addEventListener('ended', onEnd);
        return () => {
            a.removeEventListener('timeupdate', onTime);
            a.removeEventListener('loadedmetadata', onDur);
            a.removeEventListener('ended', onEnd);
        };
    }, [index, track, songs.length, autoplay]);

    const toggle = useCallback(() => {
        const a = audioRef.current;
        if (!a) return;
        if (a.paused) {
            a.play().then(() => setIsPlaying(true)).catch(() => {});
        } else {
            a.pause();
            setIsPlaying(false);
        }
    }, []);

    const next = useCallback(() => setIndex((i) => (i + 1) % songs.length), [songs.length]);
    const prev = useCallback(
        () => setIndex((i) => (i - 1 + songs.length) % songs.length),
        [songs.length],
    );

    useEffect(() => {
        const onKey = (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                toggle();
            } else if (e.code === 'ArrowRight') {
                next();
            } else if (e.code === 'ArrowLeft') {
                prev();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [toggle, next, prev]);

    const progress = useMemo(
        () => (duration ? currentTime / duration : 0),
        [currentTime, duration],
    );

    return {
        track,
        isPlaying,
        currentTime,
        duration,
        volume,
        progress,
        toggle,
        next,
        prev,
        setVolume,
    };
}

export function formatTime(seconds) {
    if (!isFinite(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' + s : s}`;
}
