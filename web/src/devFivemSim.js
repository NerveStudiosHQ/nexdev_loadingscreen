// Dev-only FiveM simulator — dynamically imported from main.jsx behind
// `import.meta.env.DEV`, so it is dropped entirely from production builds.
//
// In-game, FiveM's loading process posts progress events into the page and
// client.lua pushes `nexdev_loadingscreen:ready` once the player can spawn. In a plain
// browser none of that exists, so the progress bar would sit at 0 and the
// Enter button would never appear. This replays a believable boot sequence
// over ~8s so the full loading screen can be previewed at localhost.
export function startDevSim() {
    // Real FiveM CEF exposes these — never simulate on top of the real thing.
    if (typeof window.invokeNative === 'function'
        || typeof window.GetParentResourceName === 'function') return;

    console.info('[nexdev] dev preview: simulating FiveM load progress');

    let fraction = 0;
    const timer = setInterval(() => {
        // Uneven increments so the bar moves like a real asset download
        // (bursts and stalls) instead of a linear sweep.
        fraction = Math.min(1, fraction + 0.004 + Math.random() * 0.022);
        window.postMessage({ eventName: 'loadProgress', loadFraction: fraction }, '*');
        if (fraction >= 1) {
            clearInterval(timer);
            // Mirror client.lua: `nexdev_loadingscreen:ready` (which arms the Enter overlay)
            // only fires when Config.RequireClick is on — otherwise the
            // screen auto-dismisses in-game and the overlay never exists.
            if (window.__nexConfig?.requireClick) {
                setTimeout(() => window.postMessage({ eventName: 'nexdev_loadingscreen:ready' }, '*'), 500);
            }
        }
    }, 100);
}
