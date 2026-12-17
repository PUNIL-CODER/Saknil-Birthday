import { useCallback, useEffect, useRef, useState } from 'react';
import { Award, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { AmbientCanvas } from './components/AmbientCanvas';
import { LoadingScreen, PrivateEntryScreen } from './components/LoadingAndLock';
import { TopBar } from './components/TopBar';
import {
  Level1Welcome,
  Level2Door,
  Level3TenSurprises,
  Level4Butterflies,
  Level5Balloons,
} from './components/LevelsPartOne';
import {
  Level6FiveStars,
  Level7Treasure,
  Level8Cake,
  Level9Letter,
  Level10SaknilGalaxy,
} from './components/LevelsPartTwo';
import { MemoryGallery, PersonalNotesVault } from './components/MemoriesVault';
import {
  AudioSettingsModal,
  BadgesModal,
  ChaptersModal,
  GulluEasterEggModal,
} from './components/Overlays';
import { ACHIEVEMENTS, TEN_SURPRISES } from './data/saknilContent';
import { AppSection, LevelId, PersonalNote } from './types/saknil';
import { audioEngine } from './utils/audioEngine';
import {
  isSessionUnlocked,
  loadAchievements,
  loadNotes,
  loadOpenedGifts,
  loadSavedLevel,
  saveAchievements,
  saveLevelProgress,
  saveNotes,
  saveOpenedGifts,
  setSessionUnlocked,
} from './utils/localVault';

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false);
  const [unlocked, setUnlocked] = useState<boolean>(() => isSessionUnlocked());

  const [activeSection, setActiveSection] = useState<AppSection>('journey');
  const [currentLevel, setCurrentLevel] = useState<LevelId>(() => loadSavedLevel().current);
  const [maxLevelReached, setMaxLevelReached] = useState<LevelId>(() => loadSavedLevel().maxReached);

  const [openedGifts, setOpenedGifts] = useState<number[]>(() => loadOpenedGifts());
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(() => loadAchievements());
  const [notes, setNotes] = useState<PersonalNote[]>(() => loadNotes());

  const [musicPlaying, setMusicPlaying] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [customTrackName, setCustomTrackName] = useState<string | null>(null);

  const [celebrationBurstKey, setCelebrationBurstKey] = useState(0);
  const [intenseHearts, setIntenseHearts] = useState(false);

  const [showBadgesModal, setShowBadgesModal] = useState(false);
  const [showChaptersModal, setShowChaptersModal] = useState(false);
  const [showAudioModal, setShowAudioModal] = useState(false);
  const [showGulluModal, setShowGulluModal] = useState(false);

  const [toastTitle, setToastTitle] = useState<string | null>(null);
  const keyBufferRef = useRef('');

  const unlockBadge = useCallback((badgeId: string) => {
    setUnlockedBadges((prev) => {
      if (prev.includes(badgeId)) return prev;
      const next = [...prev, badgeId];
      saveAchievements(next);
      const badge = ACHIEVEMENTS.find((b) => b.id === badgeId);
      if (badge) {
        setToastTitle(`Badge Unlocked: ${badge.title}`);
      }
      return next;
    });
  }, []);

  // Auto-hide toast
  useEffect(() => {
    if (!toastTitle) return;
    const t = window.setTimeout(() => setToastTitle(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastTitle]);

  // Secret keyboard sequence "gullu"
  useEffect(() => {
    if (!unlocked) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return;
      if (e.key.length === 1) {
        keyBufferRef.current = (keyBufferRef.current + e.key.toLowerCase()).slice(-5);
        if (keyBufferRef.current === 'gullu') {
          audioEngine.playCelebration();
          unlockBadge('gullu_secret');
          setShowGulluModal(true);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [unlocked, unlockBadge]);

  const goToLevel = useCallback((lvl: LevelId) => {
    setCurrentLevel(lvl);
    setActiveSection('journey');
    setMaxLevelReached((prev) => {
      const nextMax = (lvl > prev ? lvl : prev) as LevelId;
      saveLevelProgress(lvl, nextMax);
      return nextMax;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUnlock = ({ isGulluEgg }: { isGulluEgg: boolean }) => {
    setSessionUnlocked(true);
    setUnlocked(true);
    audioEngine.playChime(1);
    if (isGulluEgg) {
      unlockBadge('gullu_secret');
      setShowGulluModal(true);
    }
  };

  const handleLockSite = () => {
    setSessionUnlocked(false);
    setUnlocked(false);
    audioEngine.stopMusic();
    setMusicPlaying(false);
  };

  const handleToggleMusic = async () => {
    const playing = await audioEngine.toggleMusic();
    setMusicPlaying(playing);
  };

  const handleStartMusicIfIdle = async () => {
    if (!audioEngine.isMusicPlaying()) {
      await audioEngine.startMusic();
      setMusicPlaying(true);
    }
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    audioEngine.setSfxEnabled(next);
  };

  const handleUploadMp3 = async (file: File) => {
    const name = await audioEngine.loadLocalAudioFile(file);
    setCustomTrackName(name);
    if (!musicPlaying) {
      await audioEngine.startMusic();
      setMusicPlaying(true);
    }
  };

  const handleClearMp3 = () => {
    audioEngine.clearCustomAudio();
    setCustomTrackName(null);
  };

  const handleOpenGift = (id: number) => {
    setOpenedGifts((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      saveOpenedGifts(next);
      return next;
    });
  };

  const handleOpenAllGifts = () => {
    const allIds = TEN_SURPRISES.map((g) => g.id);
    setOpenedGifts(allIds);
    saveOpenedGifts(allIds);
    unlockBadge('ten_surprises');
  };

  const handleSaveNotes = (nextNotes: PersonalNote[]) => {
    setNotes(nextNotes);
    saveNotes(nextNotes);
  };

  const triggerCelebration = () => {
    setCelebrationBurstKey((k) => k + 1);
  };

  const openGulluEasterEgg = () => {
    audioEngine.playSparkle();
    unlockBadge('gullu_secret');
    setShowGulluModal(true);
  };

  if (!loadingDone) {
    return <LoadingScreen onComplete={() => setLoadingDone(true)} />;
  }

  if (!unlocked) {
    return <PrivateEntryScreen onUnlock={handleUnlock} />;
  }

  const renderLevel = () => {
    switch (currentLevel) {
      case 1:
        return (
          <Level1Welcome
            onNext={() => goToLevel(2)}
            onUnlockBadge={unlockBadge}
            onStartMusicIfIdle={() => void handleStartMusicIfIdle()}
          />
        );
      case 2:
        return <Level2Door onNext={() => goToLevel(3)} onUnlockBadge={unlockBadge} />;
      case 3:
        return (
          <Level3TenSurprises
            openedGifts={openedGifts}
            onOpenGift={handleOpenGift}
            onOpenAllGifts={handleOpenAllGifts}
            onNext={() => goToLevel(4)}
            onUnlockBadge={unlockBadge}
          />
        );
      case 4:
        return <Level4Butterflies onNext={() => goToLevel(5)} onUnlockBadge={unlockBadge} />;
      case 5:
        return <Level5Balloons onNext={() => goToLevel(6)} onUnlockBadge={unlockBadge} />;
      case 6:
        return <Level6FiveStars onNext={() => goToLevel(7)} onUnlockBadge={unlockBadge} />;
      case 7:
        return <Level7Treasure onNext={() => goToLevel(8)} onUnlockBadge={unlockBadge} />;
      case 8:
        return (
          <Level8Cake
            onNext={() => goToLevel(9)}
            onUnlockBadge={unlockBadge}
            onTriggerCelebration={triggerCelebration}
          />
        );
      case 9:
        return (
          <Level9Letter
            onNext={() => goToLevel(10)}
            onUnlockBadge={unlockBadge}
            onOpenGulluEgg={openGulluEasterEgg}
            onSetIntenseHearts={setIntenseHearts}
            onStartMusicIfIdle={() => void handleStartMusicIfIdle()}
          />
        );
      case 10:
        return (
          <Level10SaknilGalaxy
            onOpenGallery={() => setActiveSection('gallery')}
            onOpenNotes={() => setActiveSection('notes')}
            onOpenGulluEgg={openGulluEasterEgg}
            onReplay={() => goToLevel(1)}
            onTriggerCelebration={triggerCelebration}
          />
        );
    }
  };

  return (
    <div className="saknil-aurora relative flex min-h-screen flex-col">
      <AmbientCanvas
        celebrationBurstKey={celebrationBurstKey}
        continuousFireworks={activeSection === 'journey' && currentLevel === 10}
        intenseHearts={intenseHearts || (activeSection === 'journey' && currentLevel === 10)}
      />

      <TopBar
        activeSection={activeSection}
        onSelectSection={(sec) => {
          setActiveSection(sec);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        currentLevel={currentLevel}
        unlockedCount={unlockedBadges.length}
        totalBadges={ACHIEVEMENTS.length}
        musicPlaying={musicPlaying}
        onToggleMusic={() => void handleToggleMusic()}
        onOpenAudioDrawer={() => setShowAudioModal(true)}
        onOpenBadges={() => setShowBadgesModal(true)}
        onOpenChapters={() => setShowChaptersModal(true)}
        onLockSite={handleLockSite}
      />

      <main className="relative z-20 flex-1">
        {activeSection === 'journey' && (
          <>
            {renderLevel()}

            {/* Subtle Chapter Back / Forward Bar */}
            {currentLevel > 1 && (
              <div className="mx-auto flex max-w-6xl items-center justify-between px-4 pb-10 text-xs text-purple-200/75 sm:px-6">
                <button
                  type="button"
                  onClick={() => goToLevel((currentLevel - 1) as LevelId)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous Chapter</span>
                </button>

                {currentLevel < 10 && currentLevel < maxLevelReached && (
                  <button
                    type="button"
                    onClick={() => goToLevel((currentLevel + 1) as LevelId)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <span>Next Unlocked Chapter</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}
          </>
        )}

        {activeSection === 'gallery' && <MemoryGallery />}
        {activeSection === 'notes' && (
          <PersonalNotesVault notes={notes} onSaveNotes={handleSaveNotes} />
        )}
      </main>

      <footer className="relative z-20 border-t border-white/10 bg-[#07060b]/80 px-4 py-6 text-center text-xs text-purple-200/70 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p>
            SAKNIL — A World of Memories · Made for Sakshi (19 December) by Punil
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={openGulluEasterEgg}
              title="A quiet memory"
              className="inline-flex items-center gap-1 text-pink-200/65 transition-colors hover:text-pink-200"
            >
              <Sparkles className="h-3 w-3" />
              <span>Gullu</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAudioModal(true)}
              className="hover:text-white"
            >
              Audio &amp; Privacy
            </button>
          </div>
        </div>
      </footer>

      {/* Achievement Toast */}
      {toastTitle && (
        <div
          role="status"
          aria-live="polite"
          className="saknil-glass fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border-pink-400/40 px-4 py-3 text-xs font-medium text-white shadow-xl"
        >
          <Award className="h-4 w-4 text-pink-300" />
          <span>{toastTitle}</span>
        </div>
      )}

      {/* Modals */}
      <BadgesModal
        open={showBadgesModal}
        unlockedIds={unlockedBadges}
        onClose={() => setShowBadgesModal(false)}
      />
      <ChaptersModal
        open={showChaptersModal}
        currentLevel={currentLevel}
        onSelectLevel={goToLevel}
        onClose={() => setShowChaptersModal(false)}
      />
      <AudioSettingsModal
        open={showAudioModal}
        musicPlaying={musicPlaying}
        sfxEnabled={sfxEnabled}
        customTrackName={customTrackName}
        onToggleMusic={() => void handleToggleMusic()}
        onToggleSfx={handleToggleSfx}
        onUploadMp3={(file) => void handleUploadMp3(file)}
        onClearMp3={handleClearMp3}
        onClose={() => setShowAudioModal(false)}
      />
      <GulluEasterEggModal
        open={showGulluModal}
        onClose={() => setShowGulluModal(false)}
      />
    </div>
  );
}
