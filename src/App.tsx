/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import type { GameMode, TopicId } from './data/learningConfig';
import { StorybookBackdrop } from './abc/StorybookBackdrop';
import { HomeScreen } from './abc/HomeScreen';
import { TopNavBar } from './abc/TopNavBar';
import { ExploreView } from './abc/ExploreView';
import { QuizView } from './abc/QuizView';
import { ToddlerSoundEngine } from './abc/soundEngine';

const STARS_STORAGE_KEY = 'toddler_learning_stars_v1';

function loadSavedStars(): number {
  try {
    const raw = window.localStorage.getItem(STARS_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export default function App() {
  const [screen, setScreen] = useState<'home' | 'topic'>('home');
  const [topic, setTopic] = useState<TopicId>('abc');
  const [mode, setMode] = useState<GameMode>('explore');
  const [stars, setStars] = useState<number>(loadSavedStars);
  const [starPopKey, setStarPopKey] = useState<number>(0);
  const [muted, setMuted] = useState<boolean>(false);

  const soundRef = useRef<ToddlerSoundEngine | null>(null);
  if (!soundRef.current) {
    soundRef.current = new ToddlerSoundEngine();
  }
  const sound = soundRef.current;

  const replayHandlerRef = useRef<() => void>(() => {});

  const handleRegisterReplay = useCallback((fn: () => void) => {
    replayHandlerRef.current = fn;
  }, []);

  // Persist accumulated stars in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STARS_STORAGE_KEY, String(stars));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }, [stars]);

  // Prevent iPad Safari pinch/double-tap gestures, unlock Web Audio on first tap, and stop audio on unmount
  useEffect(() => {
    const preventGesture = (e: Event) => e.preventDefault();
    const unlockOnTap = () => sound.unlockAudio();
    document.addEventListener('gesturestart', preventGesture);
    document.addEventListener('gesturechange', preventGesture);
    window.addEventListener('pointerdown', unlockOnTap, { passive: true });
    return () => {
      document.removeEventListener('gesturestart', preventGesture);
      document.removeEventListener('gesturechange', preventGesture);
      window.removeEventListener('pointerdown', unlockOnTap);
      sound.stopAll();
    };
  }, [sound]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      sound.setMuted(next);
      return next;
    });
  }, [sound]);

  const handleSelectTopic = useCallback(
    (topicId: TopicId) => {
      sound.stopAll();
      sound.playButtonBoing(topicId === 'abc' ? 0 : 2);
      setTopic(topicId);
      setMode('explore');
      setScreen('topic');
    },
    [sound]
  );

  const handleGoHome = useCallback(() => {
    sound.stopAll();
    sound.playButtonBoing(6);
    setScreen('home');
  }, [sound]);

  const handleChangeMode = useCallback(
    (nextMode: GameMode) => {
      if (nextMode === mode) return;
      sound.stopAll();
      sound.playButtonBoing(nextMode === 'explore' ? 1 : 5);
      setMode(nextMode);
    },
    [mode, sound]
  );

  const handleReplayAudio = useCallback(() => {
    replayHandlerRef.current();
  }, []);

  const handleEarnStar = useCallback(() => {
    setStars((prev) => prev + 1);
    setStarPopKey((prev) => prev + 1);
  }, []);

  const handleResetStars = useCallback(() => {
    setStars(0);
    setStarPopKey(0);
    sound.playSoftRetract();
  }, [sound]);

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden select-none flex flex-col">
      <StorybookBackdrop />

      {screen === 'home' ? (
        <HomeScreen
          stars={stars}
          muted={muted}
          onToggleMute={handleToggleMute}
          onResetStars={handleResetStars}
          onSelectTopic={handleSelectTopic}
        />
      ) : (
        <div className="relative z-10 w-full h-full flex flex-col">
          <TopNavBar
            topic={topic}
            mode={mode}
            stars={stars}
            starPopKey={starPopKey}
            muted={muted}
            onGoHome={handleGoHome}
            onChangeMode={handleChangeMode}
            onReplayAudio={handleReplayAudio}
            onResetStars={handleResetStars}
            onToggleMute={handleToggleMute}
          />

          {mode === 'explore' ? (
            <ExploreView
              topic={topic}
              sound={sound}
              onRegisterReplay={handleRegisterReplay}
            />
          ) : (
            <QuizView
              topic={topic}
              sound={sound}
              onEarnStar={handleEarnStar}
              onRegisterReplay={handleRegisterReplay}
            />
          )}
        </div>
      )}
    </div>
  );
}
