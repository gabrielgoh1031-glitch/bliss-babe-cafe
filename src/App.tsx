import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AmbientCanvas } from './components/common/AmbientCanvas';
import { FloatingHUD } from './components/common/FloatingHUD';
import { ToastNotification } from './components/common/ToastNotification';
import { DroneDescent } from './components/intro/DroneDescent';
import { BaristaGlowGame } from './components/minigames/BaristaGlowGame';
import { PitmasterGame } from './components/minigames/PitmasterGame';
import { HillsideMapNav } from './components/world/HillsideMapNav';
import { Zone1EntryStaircase } from './components/zones/Zone1EntryStaircase';
import { Zone2Smokehouse } from './components/zones/Zone2Smokehouse';
import { Zone3WaterfallBridge } from './components/zones/Zone3WaterfallBridge';
import { Zone4CoralTerrace } from './components/zones/Zone4CoralTerrace';
import { Zone5CampsiteLake } from './components/zones/Zone5CampsiteLake';
import { Zone6CounterHub } from './components/zones/Zone6CounterHub';
import { useQuestState } from './hooks/useQuestState';
import type { ZoneId } from './types/cafe';
import { soundEngine } from './utils/soundEngine';

export function App() {
  const {
    state,
    toast,
    dismissToast,
    collectStar,
    toggleMood,
    toggleMute,
    completeIntro,
    replayIntro,
    markVoucherCopied,
    incrementDuckFeeds,
    resetQuest,
  } = useQuestState();

  const [activeZone, setActiveZone] = useState<ZoneId>('zone-1');
  const [pitmasterOpen, setPitmasterOpen] = useState(false);
  const [baristaOpen, setBaristaOpen] = useState(false);

  // Subtle ambient crossfade & active hillside trail tracking via IntersectionObserver
  useEffect(() => {
    if (!state.introCompleted) return;
    const sections = document.querySelectorAll<HTMLElement>('section[data-zone]');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.getAttribute('data-zone') as ZoneId | null;
          if (id) {
            setActiveZone(id);
            soundEngine.setZone(id);
          }
        }
      },
      { threshold: [0.25, 0.5, 0.7] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [state.introCompleted]);

  // Smooth jump helper
  const jumpToElement = useCallback((elementId: string) => {
    soundEngine.unlock();
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleJumpToZone = useCallback(
    (zoneId: ZoneId) => {
      setActiveZone(zoneId);
      soundEngine.setZone(zoneId);
      jumpToElement(zoneId);
    },
    [jumpToElement]
  );

  const handleSkipToMenu = useCallback(() => {
    if (!state.introCompleted) {
      completeIntro();
      window.setTimeout(() => jumpToElement('cafe-menu'), 320);
    } else {
      jumpToElement('cafe-menu');
    }
  }, [state.introCompleted, completeIntro, jumpToElement]);

  const handleJumpToReward = useCallback(() => {
    jumpToElement('reward-stamp-card');
  }, [jumpToElement]);

  const handleEnterQuest = useCallback(() => {
    completeIntro();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [completeIntro]);

  const handlePitmasterWin = useCallback(() => {
    collectStar(
      2,
      'Star #2 Earned! Pitmaster Flame',
      'Smoked Beef (12-hr) & Smoked Lamb cooked to perfection!'
    );
  }, [collectStar]);

  const handleBaristaWin = useCallback(() => {
    collectStar(
      4,
      'Star #4 Earned! Barista Glow',
      'Glow Meter +100% — crafted fresh on the coral-pink terrace!'
    );
  }, [collectStar]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Persistent 60fps ambient leaf, sparkle & dusk firefly canvas */}
      <AmbientCanvas mood={state.mood} />

      {/* Subtle dusk tint overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 transition-colors duration-700"
        style={{ backgroundColor: 'var(--ambient-tint)' }}
      />

      {/* Simulated Aerial Drone Descent Landing Experience */}
      <AnimatePresence>
        {!state.introCompleted && (
          <DroneDescent
            mood={state.mood}
            onEnterQuest={handleEnterQuest}
            onSkipToMenu={handleSkipToMenu}
          />
        )}
      </AnimatePresence>

      {/* Main Explorable Hillside World */}
      <FloatingHUD
        collectedStars={state.collectedStars}
        mood={state.mood}
        muted={state.muted}
        onToggleMood={toggleMood}
        onToggleMute={toggleMute}
        onReplayDrone={replayIntro}
        onSkipToMenu={handleSkipToMenu}
        onJumpToReward={handleJumpToReward}
      />

      <HillsideMapNav
        activeZone={activeZone}
        collectedStars={state.collectedStars}
        onJumpToZone={handleJumpToZone}
      />

      <ToastNotification toast={toast} onDismiss={dismissToast} />

      <main className="relative z-10">
        <Zone1EntryStaircase
          mood={state.mood}
          hasStar={state.collectedStars.includes(1)}
          onCollectStar={collectStar}
          onNextZone={() => handleJumpToZone('zone-2')}
        />

        <Zone2Smokehouse
          mood={state.mood}
          hasStar={state.collectedStars.includes(2)}
          onOpenPitmaster={() => setPitmasterOpen(true)}
          onNextZone={() => handleJumpToZone('zone-3')}
        />

        <Zone3WaterfallBridge
          mood={state.mood}
          hasStar={state.collectedStars.includes(3)}
          onCollectStar={collectStar}
          onNextZone={() => handleJumpToZone('zone-4')}
        />

        <Zone4CoralTerrace
          mood={state.mood}
          hasStar={state.collectedStars.includes(4)}
          onOpenBarista={() => setBaristaOpen(true)}
          onNextZone={() => handleJumpToZone('zone-5')}
        />

        <Zone5CampsiteLake
          mood={state.mood}
          hasStar={state.collectedStars.includes(5)}
          duckFeeds={state.duckFeeds}
          onFeedDucks={incrementDuckFeeds}
          onCollectStar={collectStar}
          onNextZone={() => handleJumpToZone('zone-6')}
        />

        <Zone6CounterHub
          mood={state.mood}
          collectedStars={state.collectedStars}
          voucherCopied={state.voucherCopied}
          onCopyVoucher={markVoucherCopied}
          onJumpToZone={handleJumpToZone}
          onResetQuest={resetQuest}
          onReplayDrone={replayIntro}
        />
      </main>

      {/* Interactive Mini-Game Modals */}
      <PitmasterGame
        open={pitmasterOpen}
        alreadyWon={state.collectedStars.includes(2)}
        onClose={() => setPitmasterOpen(false)}
        onWin={handlePitmasterWin}
      />

      <BaristaGlowGame
        open={baristaOpen}
        alreadyWon={state.collectedStars.includes(4)}
        onClose={() => setBaristaOpen(false)}
        onWin={handleBaristaWin}
      />
    </div>
  );
}

export default App;
