import { memo, useMemo } from 'react';
import { useFivemBridge } from './hooks/useFivemBridge.js';
import { useAudioPlayer } from './hooks/useAudioPlayer.js';
import { makeT } from './i18n.js';
import VideoBackground from './components/VideoBackground.jsx';
import ParticleField from './components/ParticleField.jsx';
import ServerHeader from './components/ServerHeader.jsx';
import ServerStats from './components/ServerStats.jsx';
import FeatureCarousel from './components/FeatureCarousel.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';
import ProgressBar from './components/ProgressBar.jsx';
import RotatingTips from './components/RotatingTips.jsx';
import SocialLinks from './components/SocialLinks.jsx';
import EnterServer from './components/EnterServer.jsx';
import BrandLogo from './components/BrandLogo.jsx';

export default function App() {
    const {
        progress, ready, configLoaded,
        server, theme, links, strings, assets,
        ui, tips, songs, stats, features, locale,
    } = useFivemBridge();

    // Translate helper bound to the locale table shipped from Lua. `locale`
    // is set at most once per boot, so `t` keeps a stable identity and never
    // busts the memoized LoadingScreen subtree.
    const t = useMemo(() => makeT(locale), [locale]);

    return (
        <div className="relative h-full w-full overflow-hidden">
            {/* LoadingScreen is memoized — it only re-renders when its
                config-driven props actually change (i.e. when lua/config.lua
                pushes new data). High-frequency events like loadProgress
                update `progress` in App without touching this subtree, so
                we don't blow ~50 framer-motion components through reconcile
                hundreds of times per second during asset download. */}
            {configLoaded && (
                <LoadingScreen
                    server={server}
                    theme={theme}
                    links={links}
                    strings={strings}
                    assets={assets}
                    ui={ui}
                    tips={tips}
                    songs={songs}
                    stats={stats}
                    features={features}
                    t={t}
                />
            )}

            {/* Progress bar lives in App, NOT LoadingScreen, so the constant
                stream of loadProgress events only re-renders the bar itself.
                `pointer-events-none` so the bar's hit area doesn't swallow
                clicks on the bottom-row social links sitting underneath it. */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
                <ProgressBar
                    progress={progress}
                    label={strings?.loadingLabel || t('ui.loadingLabel')}
                />
            </div>

            <EnterServer ready={ready} label={strings?.enterButton || t('ui.enterButton')} />
        </div>
    );
}

const LoadingScreen = memo(function LoadingScreen({
    server, links, strings, assets, ui, tips, songs, stats, features, t,
}) {
    const player = useAudioPlayer(songs, {
        autoplay: ui.autoplayMusic,
        initialVolume: ui.initialVolume,
    });

    return (
        <>
            <VideoBackground src={player.track?.video} />
            {ui.showParticles && <ParticleField count={28} />}

            <header className="absolute inset-x-0 top-0 z-20 flex items-start justify-between px-10 pt-8">
                {ui.showStats && stats?.enabled ? (
                    <ServerStats stats={stats} t={t} />
                ) : (
                    <div />
                )}
                {ui.showVersion && (
                    <div className="text-right">
                        <p className="text-xs font-medium text-white/60">
                            {strings.versionLabel || t('ui.versionLabel')}
                        </p>
                        <p className="text-sm font-semibold tabular-nums text-white">
                            v{server.version}
                        </p>
                    </div>
                )}
            </header>

            <main className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-full flex-col items-center justify-center gap-10 px-10 pb-64 pt-32">
                <ServerHeader server={server} logo={assets.serverLogo} ui={ui} />
                {ui.showFeatures && features?.enabled && (
                    <FeatureCarousel features={features} />
                )}
            </main>

            <div className="absolute inset-x-0 bottom-10 z-10">
                <div className="grid grid-cols-3 items-end gap-8 px-10">
                    <div className="flex justify-start">
                        {ui.showSocialLinks && <SocialLinks links={links} />}
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        {ui.showMusicPlayer && (
                            <MusicPlayer
                                player={player}
                                showVisualizer={ui.showVisualizer}
                                t={t}
                            />
                        )}
                        {ui.showTips && (
                            <RotatingTips tips={tips} intervalMs={ui.tipIntervalMs} />
                        )}
                    </div>
                    <div className="flex justify-end">
                        {ui.showBrandLogo && (
                            <BrandLogo createdByLabel={strings.createdBy || t('ui.createdBy')} />
                        )}
                    </div>
                </div>
            </div>
        </>
    );
});
