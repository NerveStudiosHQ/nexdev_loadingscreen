import { useFivemBridge } from './hooks/useFivemBridge.js';
import { useAudioPlayer } from './hooks/useAudioPlayer.js';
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
        progress, server, links, strings, assets,
        ui, tips, songs, stats, features, ready,
    } = useFivemBridge();
    const player = useAudioPlayer(songs, {
        autoplay: ui.autoplayMusic,
        initialVolume: ui.initialVolume,
    });

    return (
        <div className="relative h-full w-full overflow-hidden">
            <VideoBackground src={player.track?.video} />
            {ui.showParticles && <ParticleField count={28} />}

            <header className="absolute inset-x-0 top-0 z-20 flex items-start justify-between px-10 pt-8">
                {ui.showStats && stats?.enabled ? (
                    <ServerStats stats={stats} />
                ) : (
                    <div />
                )}
                {ui.showVersion && (
                    <div className="text-right">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-white/80">
                            {strings.versionLabel}
                        </p>
                        <p className="text-sm font-bold tabular-nums text-white">
                            v{server.version}
                        </p>
                    </div>
                )}
            </header>

            {/* Center stack — ServerHeader and FeatureCarousel share this
                column so enabling both stacks them vertically with a gap
                instead of overlapping in the middle of the screen. */}
            <main className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-full flex-col items-center justify-center gap-10 px-10 pb-64 pt-32">
                <ServerHeader server={server} logo={assets.serverLogo} ui={ui} />
                {ui.showFeatures && features?.enabled && (
                    <FeatureCarousel features={features} />
                )}
            </main>

            <div className="absolute inset-x-0 bottom-0 z-20">
                <div className="grid grid-cols-3 items-end gap-8 px-10 pb-10">
                    <div className="flex justify-start">
                        {ui.showSocialLinks && <SocialLinks links={links} />}
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        {ui.showMusicPlayer && (
                            <MusicPlayer
                                player={player}
                                showVisualizer={ui.showVisualizer}
                            />
                        )}
                        {ui.showTips && (
                            <RotatingTips tips={tips} intervalMs={ui.tipIntervalMs} />
                        )}
                    </div>
                    <div className="flex justify-end">
                        {ui.showBrandLogo && (
                            <BrandLogo createdByLabel={strings.createdBy} />
                        )}
                    </div>
                </div>
                <ProgressBar progress={progress} />
            </div>

            <EnterServer ready={ready} label={strings.enterButton} />
        </div>
    );
}
