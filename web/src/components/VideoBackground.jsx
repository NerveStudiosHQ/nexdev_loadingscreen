import { useEffect, useRef, useState } from 'react';

// Per-track MP4 video background. Nothing is layered on top of it — no
// tint, no vignette, no colour wash. The video plays clean, edge to edge.
//
// CEF is picky about cross-origin video. The combination that actually
// works in FiveM:
//   - <source src=… type="video/mp4"> instead of src on <video>
//   - crossOrigin="anonymous"
//   - muted set imperatively AND as attribute (autoplay gate)
//   - .play() retried on loadeddata + canplay + canplaythrough
export default function VideoBackground({ src }) {
    // No z-index — DOM order (rendered first in LoadingScreen) keeps this
    // behind the header / main / bottom dock. Some CEF builds skip
    // painting negative-z-index elements above the body's CSS background,
    // which is why the video appeared invisible even when it was playing.
    return (
        <div className="absolute inset-0 overflow-hidden bg-black">
            {src && <BackgroundVideo src={src} />}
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
