import React, { useState } from 'react';
import { Award, CheckCircle2, Heart, Lock, Music, Sparkles, Upload, Volume2, VolumeX, X } from 'lucide-react';
import { ACHIEVEMENTS, LEVELS } from '../data/saknilContent';
import { LevelId } from '../types/saknil';
import { getCustomPasscode, setCustomPasscode } from '../utils/localVault';

/* ============================================================================
   ACHIEVEMENT BADGES MODAL
   ============================================================================ */
interface BadgesModalProps {
  open: boolean;
  unlockedIds: string[];
  onClose: () => void;
}

export function BadgesModal({ open, unlockedIds, onClose }: BadgesModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SAKNIL Achievement Badges"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <div className="saknil-glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close badges"
          className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-xs font-medium text-pink-300">
          Journey Milestones · {unlockedIds.length} of {ACHIEVEMENTS.length} Unlocked
        </p>
        <h2 className="font-serif-display mt-1 text-3xl font-semibold text-white">
          Collected Moments &amp; Badges
        </h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {ACHIEVEMENTS.map((badge) => {
            const unlocked = unlockedIds.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-4 transition-colors ${
                  unlocked
                    ? 'border-pink-400/40 bg-pink-500/10'
                    : 'border-white/10 bg-black/30 opacity-65'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-medium text-white">
                    {unlocked ? (
                      <CheckCircle2 className="h-4 w-4 text-pink-300" />
                    ) : (
                      <Award className="h-4 w-4 text-purple-300/60" />
                    )}
                    <span>{badge.secret && !unlocked ? 'Hidden Secret' : badge.title}</span>
                  </span>
                  <span className={unlocked ? 'text-pink-300' : 'text-purple-300/50'}>
                    {unlocked ? 'Unlocked' : 'Locked'}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-purple-100/80">
                  {badge.secret && !unlocked
                    ? 'Look closely for a special nickname Sakshi once gave Punil.'
                    : badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   ALL CHAPTERS NAVIGATOR MODAL
   ============================================================================ */
interface ChaptersModalProps {
  open: boolean;
  currentLevel: LevelId;
  onSelectLevel: (id: LevelId) => void;
  onClose: () => void;
}

export function ChaptersModal({
  open,
  currentLevel,
  onSelectLevel,
  onClose,
}: ChaptersModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="All Chapters"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <div className="saknil-glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chapters"
          className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-xs font-medium text-pink-300">SAKNIL Story Map</p>
        <h2 className="font-serif-display mt-1 text-3xl font-semibold text-white">
          Jump to Any Chapter
        </h2>

        <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {LEVELS.map((lvl) => {
            const active = lvl.id === currentLevel;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => {
                  onSelectLevel(lvl.id);
                  onClose();
                }}
                className={`flex flex-col rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? 'border-pink-400/60 bg-pink-500/15'
                    : 'border-white/10 bg-black/35 hover:border-purple-300/40 hover:bg-white/5'
                }`}
              >
                <span className="tabular-nums text-xs font-medium text-pink-300">
                  Chapter {String(lvl.id).padStart(2, '0')}
                </span>
                <span className="font-serif-display mt-1 text-xl font-semibold text-white">
                  {lvl.fullTitle}
                </span>
                <span className="mt-1 text-xs text-purple-200/75">{lvl.subtitle}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   AUDIO, LOCAL MP3 & PASSCODE SETTINGS MODAL
   ============================================================================ */
interface AudioSettingsModalProps {
  open: boolean;
  musicPlaying: boolean;
  sfxEnabled: boolean;
  customTrackName: string | null;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onUploadMp3: (file: File) => void;
  onClearMp3: () => void;
  onClose: () => void;
}

export function AudioSettingsModal({
  open,
  musicPlaying,
  sfxEnabled,
  customTrackName,
  onToggleMusic,
  onToggleSfx,
  onUploadMp3,
  onClearMp3,
  onClose,
}: AudioSettingsModalProps) {
  const [passInput, setPassInput] = useState(getCustomPasscode() || '');
  const [passSaved, setPassSaved] = useState('');

  if (!open) return null;

  const handleSavePasscode = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomPasscode(passInput);
    setPassSaved(
      passInput.trim()
        ? 'Custom local key saved for this device.'
        : 'Reset to default keys (SAKNIL / 1912).'
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Audio and Privacy Settings"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <div className="saknil-glass relative w-full max-w-lg rounded-3xl p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close settings"
          className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-xs font-medium text-pink-300">Atmosphere &amp; Privacy</p>
        <h2 className="font-serif-display mt-1 text-3xl font-semibold text-white">
          Sound &amp; Vault Controls
        </h2>

        <div className="mt-6 space-y-4">
          {/* Background Music Toggle */}
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/35 p-4">
            <div className="flex items-center gap-3">
              <Music className="h-5 w-5 text-pink-300" />
              <div>
                <p className="text-sm font-medium text-white">Background Music</p>
                <p className="text-xs text-purple-200/75">
                  {customTrackName ? `Playing local track: ${customTrackName}` : 'Soft built-in ambient melody'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleMusic}
              className={`rounded-xl px-4 py-2 text-xs font-medium ${
                musicPlaying ? 'bg-pink-500 text-white' : 'bg-white/10 text-purple-100'
              }`}
            >
              {musicPlaying ? 'On' : 'Off'}
            </button>
          </div>

          {/* Sound Effects Toggle */}
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/35 p-4">
            <div className="flex items-center gap-3">
              {sfxEnabled ? (
                <Volume2 className="h-5 w-5 text-purple-300" />
              ) : (
                <VolumeX className="h-5 w-5 text-purple-300/60" />
              )}
              <div>
                <p className="text-sm font-medium text-white">Gentle Sound Effects</p>
                <p className="text-xs text-purple-200/75">Chimes for gifts, stars, candles &amp; letter</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleSfx}
              className={`rounded-xl px-4 py-2 text-xs font-medium ${
                sfxEnabled ? 'bg-purple-500 text-white' : 'bg-white/10 text-purple-100'
              }`}
            >
              {sfxEnabled ? 'On' : 'Off'}
            </button>
          </div>

          {/* Local MP3 Upload */}
          <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
            <p className="text-sm font-medium text-white">Use Your Own Local MP3 Song</p>
            <p className="mt-1 text-xs text-purple-200/75">
              Choose an MP3/audio file from this device to play during the experience. If none is
              selected, the soft built-in melody plays automatically.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-pink-400/35 bg-pink-500/15 px-4 py-2 text-xs font-medium text-pink-100 hover:bg-pink-500/25">
                <Upload className="h-3.5 w-3.5" />
                <span>Choose Local MP3</span>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) onUploadMp3(f);
                  }}
                  className="sr-only"
                />
              </label>
              {customTrackName && (
                <button
                  type="button"
                  onClick={onClearMp3}
                  className="text-xs text-purple-200 underline underline-offset-4 hover:text-white"
                >
                  Revert to Built-in Melody
                </button>
              )}
            </div>
          </div>

          {/* Custom Local Entry Passcode */}
          <form onSubmit={handleSavePasscode} className="rounded-2xl border border-white/10 bg-black/35 p-4">
            <div className="flex items-center gap-2 text-sm font-medium text-white">
              <Lock className="h-4 w-4 text-pink-300" />
              <span>Customize Local Entry Key</span>
            </div>
            <div className="mt-2.5 flex gap-2">
              <input
                type="text"
                value={passInput}
                onChange={(e) => {
                  setPassInput(e.target.value);
                  setPassSaved('');
                }}
                placeholder="Optional custom passcode..."
                className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white placeholder-purple-300/40 focus:border-pink-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/20"
              >
                Save
              </button>
            </div>
            {passSaved && <p className="mt-2 text-xs text-pink-200">{passSaved}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   HIDDEN "GULLU" EASTER EGG MODAL
   ============================================================================ */
interface GulluModalProps {
  open: boolean;
  onClose: () => void;
}

export function GulluEasterEggModal({ open, onClose }: GulluModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Gullu Secret Memory"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
    >
      <div className="saknil-glass relative w-full max-w-lg rounded-3xl p-8 text-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close secret note"
          className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-pink-300/35 bg-pink-500/15 text-pink-200 shadow-[0_0_30px_rgba(244,114,182,0.4)]">
          <Heart className="h-6 w-6 fill-pink-300/50" />
        </div>

        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-pink-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Hidden Memory Found</span>
        </p>

        <h2 className="font-serif-display mt-2 text-3xl font-semibold text-white">
          “Gullu”
        </h2>

        <div className="mt-4 space-y-3 font-handwritten text-xl leading-relaxed text-purple-50/90">
          <p>
            Some nicknames aren’t just words—they are quiet reminders of the warmth and ease you
            brought into my life.
          </p>
          <p>
            Whenever I hear or remember the name you once gave me, it still brings an effortless
            smile. Thank you for giving me a small memory like that to keep forever.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-7 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-2.5 text-sm font-medium text-white hover:brightness-110"
        >
          Keep This Close
        </button>
      </div>
    </div>
  );
}
