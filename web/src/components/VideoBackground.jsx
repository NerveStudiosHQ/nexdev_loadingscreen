import { useEffect, useRef, useState } from 'react';

// Background gradient + (optional) per-track MP4 video on top.
//
// CEF is picky about cross-origin video. The combination that actually
// works in FiveM:
//   - <source src=… type="video/mp4"> instead of src on <video>
//   - crossOrigin="anonymous"
//   - muted set imperatively AND as attribute (autoplay gate)
//   - .play() retried on loadeddata + canplay + canplaythrough
//
// The dark vignette / gradient overlays on top of the video are kept
// translucent enough that the video reads through them. The previous
// `from-black/40 via-black/55 to-black/85` was nearly opaque at the
// bottom and made the video look like it wasn't playing.
export default function VideoBackground({ src }) {
    // No z-index — DOM order (rendered first in LoadingScreen) keeps this
    // behind the header / main / bottom dock. Some CEF builds skip
    // painting negative-z-index elements above the body's CSS background,
    // which is why the video appeared invisible even when it was playing.
    return (
        <div className="absolute inset-0 overflow-hidden bg-black">
            {/* Always-on gradient — the true fallback under the video. */}
            <div
                className="absolute inset-0"
                style={{
                    background: [
                        'radial-gradient(ellipse at 20% 30%, rgba(255, 255, 255, 0.10) 0%, transparent 55%)',
                        'radial-gradient(ellipse at 80% 70%, rgba(200, 200, 200, 0.08) 0%, transparent 55%)',
                        'radial-gradient(ellipse at 50% 50%, rgba(60, 60, 60, 0.25) 0%, transparent 70%)',
                        'linear-gradient(135deg, #0a0a0a 0%, #1c1c1c 40%, #050505 100%)',
                    ].join(', '),
                }}
            />

            {src && <BackgroundVideo src={src} />}

            {/* Aurora colour wash + softer vignette over whatever's below.
                Kept light so the video reads through. */}
            <div
                className="aurora-layer absolute inset-[-20%] opacity-20"
                style={{
                    background: [
                        'radial-gradient(ellipse at 30% 30%, var(--brand-primary) 0%, transparent 50%)',
                        'radial-gradient(ellipse at 70% 70%, var(--brand-secondary) 0%, transparent 50%)',
                    ].join(', '),
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/25 to-black/55" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.65)_100%)]" />
        </div>
    );
}

function BackgroundVideo({ src }) {
    const ref = useRef(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const v = ref.current;
        if (!v) return;
        setFailed(false);
        // Force the autoplay-gate attributes imperatively too — CEF treats
        // attributes-vs-properties inconsistently across versions.
        v.muted        = true;
        v.defaultMuted = true;
        v.playsInline  = true;
        v.loop         = true;
        v.autoplay     = true;

        const tryPlay = () => { v.play().catch(() => {}); };
        const onError = () => setFailed(true);

        // Try at every reasonable readiness signal — different CEF builds
        // fire different events first.
        v.addEventListener('loadedmetadata', tryPlay);
        v.addEventListener('loadeddata',     tryPlay);
        v.addEventListener('canplay',        tryPlay);
        v.addEventListener('canplaythrough', tryPlay);
        v.addEventListener('error',          onError);
        // And fire one immediately in case the metadata is already there.
        tryPlay();

        return () => {
            v.removeEventListener('loadedmetadata', tryPlay);
            v.removeEventListener('loadeddata',     tryPlay);
            v.removeEventListener('canplay',        tryPlay);
            v.removeEventListener('canplaythrough', tryPlay);
            v.removeEventListener('error',          onError);
        };
    }, [src]);

    if (failed) return null;

    return (
        <video
            key={src}
            ref={ref}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            crossOrigin="anonymous"
            disablePictureInPicture
            className="absolute inset-0 h-full w-full object-cover"
            style={{ opacity: 1 }}
        >
            {/* Explicit <source> with type="video/mp4" is required for some
                CEF builds — they don't sniff the src attribute. */}
            <source src={src} type="video/mp4" />
        </video>
    );
}
