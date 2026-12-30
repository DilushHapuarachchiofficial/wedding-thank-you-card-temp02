import { useCallback, useEffect, useRef, useState } from 'react';
import {
  COUPLE_PHOTO_SRC,
  PETAL_IMAGES,
  SWANS_BG_DESKTOP,
  SWANS_BG_MOBILE,
} from './constants/assets';
import { useReducedMotion } from './hooks/useReducedMotion';
import { weddingMusic } from './utils/weddingMusic';
import { FloralIntro } from './components/FloralIntro';
import { PetalTransition } from './components/PetalTransition';
import { LoveThanksReveal } from './components/LoveThanksReveal';
import { CouplePhotoReveal } from './components/CouplePhotoReveal';
import { FallingPetals } from './components/FallingPetals';
import { SoundToggle } from './components/SoundToggle';

export default function App() {
  // Ordered stages: intro -> transitioning -> message -> reveal
  const [stage, setStage] = useState('intro');
  const [showIntro, setShowIntro] = useState(true);
  const [showTransition, setShowTransition] = useState(false);
  const [tapOrigin, setTapOrigin] = useState({ x: 50, y: 50 }); // percentage coords
  const [musicStarted, setMusicStarted] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);
  const lockedRef = useRef(false);
  const timersRef = useRef([]);
  const reducedMotion = useReducedMotion();

  // Preload petal sprites, swan artwork, and the couple photo silently
  useEffect(() => {
    const urls = [...PETAL_IMAGES, SWANS_BG_DESKTOP, SWANS_BG_MOBILE, COUPLE_PHOTO_SRC];
    urls.forEach((url) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
    });

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      weddingMusic.dispose();
    };
  }, []);

  const handleIntroTap = useCallback(
    (origin) => {
      if (lockedRef.current || stage !== 'intro') return;
      lockedRef.current = true;

      if (origin && typeof origin.x === 'number' && typeof origin.y === 'number') {
        setTapOrigin(origin);
      }

      // Start romantic wedding soundtrack directly inside the user's tap gesture
      weddingMusic.start();
      setMusicStarted(true);

      setShowTransition(true);
      // Immediately transition state so the swan artwork mounts RIGHT UNDERNEATH
      // as the blush floral intro parts open — zero disconnected white flash!
      setStage('transitioning');

      const introCleanup = window.setTimeout(
        () => setShowIntro(false),
        reducedMotion ? 850 : 1950
      );
      const transitionCleanup = window.setTimeout(
        () => setShowTransition(false),
        reducedMotion ? 1200 : 2700
      );
      timersRef.current.push(introCleanup, transitionCleanup);
    },
    [reducedMotion, stage]
  );

  const handleToggleMusic = useCallback(() => {
    const muted = weddingMusic.toggleMute();
    setMusicMuted(muted);
  }, []);

  const handleMessageComplete = useCallback(() => {
    setStage((current) => (current === 'message' ? 'reveal' : current));
  }, []);

  // Keep the swan backdrop & LoveThanksReveal alive seamlessly during parting transition
  const showLoveThanks = stage === 'transitioning' || stage === 'message';
  const showPetalsBack = stage === 'transitioning' || stage === 'message' || stage === 'reveal';
  const showPetalsFront = stage === 'reveal';

  return (
    <main className="card-stage">
      {/* Rich luminous blush-champagne silk base */}
      <div className="card-stage__atmosphere" aria-hidden="true" />

      {/* Back petal rain layer (behind text and photograph, continuous without reset) */}
      <FallingPetals
        active={showPetalsBack}
        layer="back"
        density="normal"
        reducedMotion={reducedMotion}
      />

      {/* Stage 3: Pre-mounted under intro on tap so parting reveals the swans directly! */}
      <LoveThanksReveal
        active={showLoveThanks}
        isRevealing={stage === 'message'}
        reducedMotion={reducedMotion}
        onComplete={handleMessageComplete}
      />

      {/* Stages 4–6: Final couple photograph + Download Photo button */}
      <CouplePhotoReveal
        active={stage === 'reveal'}
        src={COUPLE_PHOTO_SRC}
        reducedMotion={reducedMotion}
      />

      {/* Front petal rain layer (delicate edge parallax in front of photograph) */}
      <FallingPetals
        active={showPetalsFront}
        layer="front"
        density="normal"
        reducedMotion={reducedMotion}
      />

      {/* Stage 1: Full-screen blush-champagne floral introduction */}
      {showIntro && (
        <FloralIntro
          isExiting={stage !== 'intro'}
          locked={stage !== 'intro'}
          onTap={handleIntroTap}
          reducedMotion={reducedMotion}
        />
      )}

      {/* Stage 2: Cohesive golden tap ripple + rose-gold sparks + sweeping petal breeze */}
      <PetalTransition
        active={showTransition}
        origin={tapOrigin}
        reducedMotion={reducedMotion}
        onComplete={() => {
          setStage((current) => (current === 'transitioning' ? 'message' : current));
        }}
      />

      {/* Subtle corner music toggle once soundtrack starts */}
      <SoundToggle
        visible={musicStarted}
        muted={musicMuted}
        onToggle={handleToggleMusic}
      />
    </main>
  );
}
