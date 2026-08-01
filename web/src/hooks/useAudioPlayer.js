import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export function useAudioPlayer(songs, { autoplay = true, initialVolume = 0.5 } = {}) {
    const audioRef = useRef(null);
    const [index, setIndex] = useState(() =>
        songs.length ? Math.floor(Math.random() * songs.length) : 0,
    );
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(() => (typeof initialVolume === 'number' ? initialVolume : 0.5));

    // Keep songs.length in a ref so the mount-only listeners can read the
    // current value without re-subscribing. Same with autoplay so we can
    // honour live config flips without tearing down the audio element.
    const songsLenRef = useRef(songs.length);
    useEffect(() => { songsLenRef.current = songs.length; }, [songs.length]);
    const autoplayRef = useRef(autoplay);
    useEffect(() => { autoplayRef.current = autoplay; }, [autoplay]);

    // Clamp index when the songs list shrinks (e.g. dev edited config.lua
    // and removed a song before restart).
    const safeIndex = songs.length ? Math.min(index, songs.length - 1) : 0;
    useEffect(() => {
        if (safeIndex !== index) setIndex(safeIndex);
    }, [safeIndex, index]);
    const track = songs[safeIndex] || null;

    // Track the URL currently loaded into the <audio> element. If a redundant
    // nexdev_loadingscreen:config push from client.lua replaces `songs[]` with a new array of
    // semantically-identical objects, `track` becomes a new reference even
    // though the underlying audio file hasn't changed — we MUST NOT reset
    // a.src / a.currentTime in that case (that's what was making the song
    // restart from the beginning when the loading screen ended).
    const loadedSrc = useRef(null);

    // Mount once: create the <audio> element and attach listeners that read
    // the latest songs.length / setIndex via refs.
    useEffect(() => {
        const a = new Audio();
        a.preload = 'auto';
        a.volume = volume;
        audioRef.current = a;
        const onTime = () => setCurrentTime(a.currentTime);
        const onDur  = () => setDuration(a.duration || 0);
        const onEnd  = () => {
            const len = songsLenRef.current;
            if (len > 0) setIndex((i) => (i + 1) % len);
        };
        const onPlay  = () => setIsPlaying(true);
        const onPause = () => setIsPlaying(false);
        a.addEventListener('timeupdate', onTime);
        a.addEventListener('loadedmetadata', onDur);
        a.addEventListener('ended', onEnd);
        a.addEventListener('play', onPlay);
        a.addEventListener('pause', onPause);
        return () => {
            a.pause();
            a.removeEventListener('timeupdate', onTime);
            a.removeEventListener('loadedmetadata', onDur);
            a.removeEventListener('ended', onEnd);
            a.removeEventListener('play', onPlay);
            a.removeEventListener('pause', onPause);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Apply volume changes live.
    useEffect(() => {
        const a = audioRef.current;
        if (a) a.volume = volume;
    }, [volume]);

    // Swap to a new song ONLY when the actual file URL changes — depending on
    // `track?.song` (a string) instead of `track` (an object) means redundant
    // config re-pushes with the same data don't restart playback.
    useEffect(() => {
        const a = audioRef.current;
        if (!a || !track) return;
        if (loadedSrc.current === track.song) return;
        loadedSrc.current = track.song;
        a.src = track.song;
        a.currentTime = 0;
        if (autoplayRef.current) {
            a.play().catch(() => {});
        }
    }, [track?.song]);

    const toggle = useCallback(() => {
        const a = audioRef.current;
        if (!a) return;
        if (a.paused) a.play().catch(() => {});
        else          a.pause();
    }, []);

    const next = useCallback(() => {
        const len = songsLenRef.current;
        if (len > 0) setIndex((i) => (i + 1) % len);
    }, []);
    const prev = useCallback(() => {
        const len = songsLenRef.current;
        if (len > 0) setIndex((i) => (i - 1 + len) % len);
    }, []);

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
