import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Heart, Lock, Sparkles } from 'lucide-react';
import { validatePasscode } from '../utils/localVault';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 1400;
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        window.clearInterval(timer);
        window.setTimeout(onComplete, 220);
      }
    }, 30);

    return () => window.clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="saknil-aurora fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center">
      <div className="relative mb-8 flex h-24 w-24 items-center justify-center">
        <div
          className="animate-shimmer absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(244,114,182,0.28) 0%, rgba(168,85,247,0.08) 65%, transparent 100%)',
          }}
        />
        <svg viewBox="0 0 80 80" className="relative h-16 w-16" aria-hidden="true">
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="rgba(244, 114, 182, 0.22)"
            strokeWidth="1.5"
          />
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="#f472b6"
            strokeWidth="2"
            strokeDasharray={213.6}
            strokeDashoffset={213.6 - (213.6 * progress) / 100}
            strokeLinecap="round"
            transform="rotate(-90 40 40)"
          />
          <path
            d="M40 53 C28 44, 24 34, 31 27 C35 23, 39 26, 40 30 C41 26, 45 23, 49 27 C56 34, 52 44, 40 53 Z"
            fill="rgba(244, 114, 182, 0.85)"
          />
        </svg>
      </div>

      <p className="font-serif-display text-3xl tracking-wide text-white sm:text-4xl">
        SAKNIL
      </p>
      <p className="mt-2 text-sm text-purple-200/80">
        Preparing a quiet world of memories for Sakshi · 19 December
      </p>

      <div className="mt-6 w-56 overflow-hidden rounded-full bg-white/10 p-0.5">
        <div
          className="h-1.5 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="mt-6 text-xs text-purple-200/70 underline underline-offset-4 transition-colors hover:text-pink-200"
      >
        Enter now
      </button>
    </div>
  );
}

interface PrivateEntryScreenProps {
  onUnlock: (opts: { isGulluEgg: boolean }) => void;
}

export function PrivateEntryScreen({ onUnlock }: PrivateEntryScreenProps) {
  const [passcode, setPasscode] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validatePasscode(passcode);
    if (res.valid) {
      setError('');
      onUnlock({ isGulluEgg: res.isGulluEgg });
    } else {
      setError('That key did not match. Try SAKNIL or 1912.');
    }
  };

  return (
    <div className="saknil-aurora relative flex min-h-screen items-center justify-center px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/src/assets/images/saknil_hero_garden_1797545796476.jpg)' }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07060b]/85 via-[#07060b]/75 to-[#07060b]" />

      <div className="saknil-glass relative z-20 w-full max-w-md rounded-2xl p-8 sm:p-10">
        <div className="mb-6 flex items-center justify-between text-xs text-purple-200/80">
          <span>Private Birthday Space</span>
          <span aria-hidden="true">·</span>
          <span>19 December</span>
        </div>

        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-pink-400/25 bg-pink-500/10 text-pink-300">
          <Lock className="h-5 w-5" />
        </div>

        <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Made Privately for Sakshi
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-purple-100/80">
          Enter the private key to step inside SAKNIL — a little world of memories, wishes, and
          personal words kept by Punil.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="saknil-passcode" className="block text-xs font-medium text-purple-200/90">
              Private Key
            </label>
            <div className="relative mt-1.5">
              <input
                id="saknil-passcode"
                type={showPass ? 'text' : 'password'}
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter key (e.g. SAKNIL or 1912)"
                autoFocus
                className="w-full rounded-xl border border-purple-300/20 bg-black/45 px-4 py-3 pr-11 text-sm text-white placeholder-purple-300/40 transition-colors focus:border-pink-400/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? 'Hide passcode' : 'Show passcode'}
                className="absolute inset-y-0 right-2 flex items-center px-2 text-purple-200/70 hover:text-pink-200"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="mt-2 text-xs text-purple-200/65">
              Hint: Our shared word (<span className="text-pink-300">SAKNIL</span>) or her birthday
              date (<span className="text-pink-300">1912</span>).
            </p>
          </div>

          {error && (
            <p role="alert" className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-pink-500/20 transition-all duration-200 hover:brightness-110 active:scale-[0.99]"
          >
            <Sparkles className="h-4 w-4" />
            <span>Unlock SAKNIL</span>
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-purple-200/70">
          <span className="flex items-center gap-1.5">
            <Heart className="h-3.5 w-3.5 text-pink-400" />
            <span>Created by Punil</span>
          </span>
          <button
            type="button"
            onClick={() => onUnlock({ isGulluEgg: false })}
            className="text-pink-200/85 underline underline-offset-4 hover:text-pink-200"
          >
            Guest Preview
          </button>
        </div>
      </div>
    </div>
  );
}
