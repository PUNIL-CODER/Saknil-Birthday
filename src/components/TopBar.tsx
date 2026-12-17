import { Award, Volume2, VolumeX } from 'lucide-react';
import { AppSection, LevelId } from '../types/saknil';
import { LEVELS } from '../data/saknilContent';

interface TopBarProps {
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  currentLevel: LevelId;
  unlockedCount: number;
  totalBadges: number;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  onOpenAudioDrawer: () => void;
  onOpenBadges: () => void;
  onOpenChapters: () => void;
  onLockSite: () => void;
}

export function TopBar({
  activeSection,
  onSelectSection,
  currentLevel,
  unlockedCount,
  totalBadges,
  musicPlaying,
  onToggleMusic,
  onOpenAudioDrawer,
  onOpenBadges,
  onOpenChapters,
  onLockSite,
}: TopBarProps) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07060b]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => onSelectSection('journey')}
            className="font-serif-display shrink-0 whitespace-nowrap text-xl font-semibold tracking-wider text-white transition-colors hover:text-pink-200 sm:text-2xl"
          >
            SAKNIL
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav aria-label="Primary" className="flex items-center gap-4 text-xs font-medium text-purple-100/80 sm:gap-6 sm:text-sm">
            <button
              type="button"
              onClick={() => onSelectSection('journey')}
              className={`shrink-0 whitespace-nowrap border-b-2 py-1 transition-colors ${
                activeSection === 'journey'
                  ? 'border-pink-400 text-white'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Journey
            </button>
            <button
              type="button"
              onClick={() => onSelectSection('gallery')}
              className={`shrink-0 whitespace-nowrap border-b-2 py-1 transition-colors ${
                activeSection === 'gallery'
                  ? 'border-pink-400 text-white'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Memories
            </button>
            <button
              type="button"
              onClick={() => onSelectSection('notes')}
              className={`shrink-0 whitespace-nowrap border-b-2 py-1 transition-colors ${
                activeSection === 'notes'
                  ? 'border-pink-400 text-white'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Notes
            </button>
            <button
              type="button"
              onClick={onOpenBadges}
              className="hidden shrink-0 whitespace-nowrap border-b-2 border-transparent py-1 transition-colors hover:text-white sm:inline-flex sm:items-center sm:gap-1.5"
            >
              <span>Badges</span>
              <span className="tabular-nums text-xs text-pink-300">
                {unlockedCount}/{totalBadges}
              </span>
            </button>
          </nav>

          {/* Zone 3: 1 primary audio action */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleMusic}
              onContextMenu={(e) => {
                e.preventDefault();
                onOpenAudioDrawer();
              }}
              aria-label={musicPlaying ? 'Pause background music' : 'Play background music'}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                musicPlaying
                  ? 'bg-pink-500/20 text-pink-100 ring-1 ring-pink-400/40 hover:bg-pink-500/30'
                  : 'bg-white/10 text-purple-100 hover:bg-white/15'
              }`}
            >
              {musicPlaying ? <Volume2 className="h-3.5 w-3.5 text-pink-300" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{musicPlaying ? 'Music On' : 'Music Off'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Non-sticky slim journey ribbon (keeps mobile sticky header well under 15% height) */}
      {activeSection === 'journey' && (
        <div className="relative z-30 border-b border-white/5 bg-[#0c0916]/60">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-xs text-purple-200/80 sm:px-6">
            <div className="flex min-w-0 items-center gap-2">
              <span className="tabular-nums font-medium text-pink-300">
                Chapter {currentLevel} of {LEVELS.length}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate text-purple-100/90">
                {LEVELS[currentLevel - 1]?.fullTitle}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={onOpenChapters}
                className="whitespace-nowrap text-purple-200/80 underline-offset-4 hover:text-white hover:underline"
              >
                All Chapters
              </button>
              <button
                type="button"
                onClick={onOpenAudioDrawer}
                className="whitespace-nowrap text-purple-200/80 underline-offset-4 hover:text-white hover:underline"
              >
                Audio Settings
              </button>
              <button
                type="button"
                onClick={onOpenBadges}
                className="inline-flex items-center gap-1 whitespace-nowrap text-pink-200/90 hover:text-pink-100 sm:hidden"
              >
                <Award className="h-3.5 w-3.5" />
                <span className="tabular-nums">{unlockedCount}</span>
              </button>
              <button
                type="button"
                onClick={onLockSite}
                className="hidden whitespace-nowrap text-purple-300/60 hover:text-purple-100 sm:inline"
              >
                Lock
              </button>
            </div>
          </div>

          <div className="h-0.5 w-full bg-white/5">
            <div
              className="h-full bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 transition-all duration-500"
              style={{ width: `${(currentLevel / LEVELS.length) * 100}%` }}
            />
          </div>
        </div>
      )}
    </>
  );
}
