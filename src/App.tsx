import { useState } from 'react';
import { AudioMuteButton, useAmbientAudio } from './audio/AmbientAudio';
import { GutterVine } from './components/GutterVine';
import { Scene0Gate } from './components/Scene0Gate';
import { Scene1Hero } from './components/Scene1Hero';
import { Scene2Invocation } from './components/Scene2Invocation';
import { Scene3Greeting } from './components/Scene3Greeting';
import { Scene4Couple } from './components/Scene4Couple';
import { Scene6Date } from './components/Scene6Date';
import { Scene7Programme } from './components/Scene7Programme';
import { Scene8Venue } from './components/Scene8Venue';
import { Scene11Finale } from './components/Scene11Finale';
import { ScrollTrigger } from './motion/gsapSetup';
import { PetalField } from './motion/primitives';
import { SmoothScroll } from './motion/SmoothScroll';

export default function App() {
  const { startFromTap, toggleMute, setVolume, isMuted, isPlaying } = useAmbientAudio();
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [gateKey, setGateKey] = useState(0);

  const handleWatchAgain = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setHeroRevealed(false);
    setUnlocked(false);
    setGateKey((k) => k + 1);
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 60);
  };

  return (
    <SmoothScroll>
      <div className="garden-backdrop">
        <main className="invitation-shell--engine">
          {/* Round brass mute button top-right inside safe area */}
          <AudioMuteButton
            isMuted={isMuted}
            isPlaying={isPlaying}
            visible={heroRevealed || unlocked}
            onToggle={toggleMute}
          />

          {/* S0: Opening Gate (UNTOUCHED animation & layers) */}
          <Scene0Gate
            key={gateKey}
            onTapStartAudio={startFromTap}
            onHeroReveal={() => setHeroRevealed(true)}
            onUnlocked={() => setUnlocked(true)}
          />

          {/* Canvas lotus petal field: max 12 petals, strictly BEHIND text */}
          <PetalField count={12} />

          {/* Symmetrical floating pietra dura SVG scroll vines on BOTH left & right edges */}
          <GutterVine side="left" />
          <GutterVine side="right" />

          <div className="engine-content">
            <Scene1Hero revealed={heroRevealed} unlocked={unlocked} />
            <Scene2Invocation />
            <Scene3Greeting />
            <Scene4Couple />
            <Scene6Date />
            <Scene7Programme onVolumeChange={setVolume} />
            <Scene8Venue />
            <Scene11Finale onWatchAgain={handleWatchAgain} />
          </div>
        </main>
      </div>
    </SmoothScroll>
  );
}
