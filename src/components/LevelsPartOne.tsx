import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Gift, Heart, Sparkles } from 'lucide-react';
import {
  BALLOON_WISHES,
  BUTTERFLY_MESSAGES,
  TEN_SURPRISES,
} from '../data/saknilContent';
import { audioEngine } from '../utils/audioEngine';

interface LevelBaseProps {
  onNext: () => void;
  onUnlockBadge: (badgeId: string) => void;
}

/* ============================================================================
   LEVEL 1 — A WORLD MADE FOR SAKSHI
   ============================================================================ */
interface Level1Props extends LevelBaseProps {
  onStartMusicIfIdle: () => void;
}

export function Level1Welcome({ onNext, onUnlockBadge, onStartMusicIfIdle }: Level1Props) {
  const [revealSecondLine, setRevealSecondLine] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setRevealSecondLine(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const handleEnter = () => {
    audioEngine.playChime(2);
    onStartMusicIfIdle();
    onUnlockBadge('first_step');
    onNext();
  };

  return (
    <section className="relative flex min-h-[calc(100vh-112px)] items-center justify-center overflow-hidden px-4 py-12 sm:px-6">
      {/* Cinematic botanical backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: 'url(/src/assets/images/saknil_hero_garden_1797545796476.jpg)' }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07060b]/75 via-[#07060b]/55 to-[#07060b]" />

      <div className="saknil-glass relative z-20 mx-auto max-w-3xl rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
        <p className="text-xs font-medium tracking-widest text-pink-200/80 uppercase">
          19 December · For Sakshi
        </p>

        {/* Delicate glowing botanical ornament */}
        <div className="mx-auto my-6 flex h-14 w-14 items-center justify-center rounded-full border border-pink-400/25 bg-pink-500/10">
          <Heart className="h-6 w-6 text-pink-300" />
        </div>

        <p className="font-handwritten text-xl text-purple-100/90 sm:text-2xl">
          “Some people make life beautiful just by being in it...”
        </p>

        <h1
          className={`font-serif-display mt-5 text-3xl leading-tight font-semibold text-white transition-all duration-700 sm:text-5xl ${
            revealSecondLine ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          Today, this little world belongs to you, Sakshi. ❤️
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-purple-100/85 sm:text-lg">
          Welcome to SAKNIL — A Little World of Memories.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleEnter}
            className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 px-8 py-4 text-sm font-medium text-white shadow-[0_0_35px_rgba(244,114,182,0.38)] transition-all duration-200 hover:scale-[1.02] hover:brightness-110 active:scale-[0.99] sm:text-base"
          >
            <span>Open Your Little World ✨</span>
          </button>
          <p className="text-xs text-purple-200/65">
            Made with love and quiet gratitude by Punil
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   LEVEL 2 — THE MAGICAL DOOR
   ============================================================================ */
export function Level2Door({ onNext, onUnlockBadge }: LevelBaseProps) {
  const [doorOpen, setDoorOpen] = useState(false);

  const handleOpenDoor = () => {
    if (doorOpen) return;
    setDoorOpen(true);
    audioEngine.playSparkle();
    onUnlockBadge('door_opener');
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-112px)] max-w-5xl flex-col items-center justify-center px-4 py-10 sm:px-6">
      <div className="grid w-full items-center gap-10 lg:grid-cols-2">
        {/* Interactive glowing doorway */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={handleOpenDoor}
            aria-label={doorOpen ? 'The magical door is open' : 'Click to open the magical door'}
            className="group relative flex h-[340px] w-[240px] items-end justify-center rounded-t-full border border-pink-300/30 bg-[#0d0919] p-3 shadow-[0_0_60px_rgba(192,132,252,0.22)] transition-transform duration-300 hover:scale-[1.015] focus-visible:outline-pink-400 sm:h-[380px] sm:w-[270px]"
            style={{ perspective: '900px' }}
          >
            {/* Inner portal radiance */}
            <div
              className="absolute inset-3 rounded-t-full transition-opacity duration-700"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(244,114,182,0.65) 0%, rgba(168,85,247,0.35) 50%, rgba(12,9,22,0.95) 95%)',
                opacity: doorOpen ? 1 : 0.35,
              }}
            />

            {/* Floating hearts inside portal */}
            {doorOpen && (
              <div className="pointer-events-none relative z-10 mb-20 flex flex-col items-center gap-3 text-pink-100">
                <Sparkles className="h-7 w-7 animate-pulse text-pink-200" />
                <span className="font-handwritten text-xl text-white">Welcome inside</span>
              </div>
            )}

            {/* Swinging wooden/velvet celestial door panel */}
            <div
              className="relative z-20 flex h-full w-full origin-left flex-col items-center justify-center rounded-t-full border border-purple-300/30 bg-gradient-to-b from-[#23163b] via-[#170e29] to-[#0f091b] transition-transform duration-700 ease-out"
              style={{
                transform: doorOpen ? 'rotateY(-102deg)' : 'rotateY(0deg)',
                backfaceVisibility: 'hidden',
              }}
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-pink-300/35 bg-pink-500/10 text-pink-200 shadow-[0_0_25px_rgba(244,114,182,0.28)]">
                <Heart className="h-8 w-8" />
              </div>
              <span className="mt-5 text-xs tracking-widest text-purple-200/80 uppercase">
                {doorOpen ? 'Opened' : 'Tap to Open'}
              </span>
              <span className="absolute right-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-pink-300 shadow-[0_0_12px_#f472b6]" />
            </div>
          </button>

          <p className="mt-4 text-xs text-purple-200/75">
            {doorOpen ? 'The doorway is open for you.' : 'Click the glowing door to reveal what lies behind it'}
          </p>
        </div>

        {/* Message reveal panel */}
        <div className="saknil-glass rounded-3xl p-7 sm:p-10">
          <p className="text-xs font-medium text-pink-300">Chapter 02 · The Threshold</p>
          <h2 className="font-serif-display mt-2 text-3xl font-semibold text-white sm:text-4xl">
            The Magical Door
          </h2>

          {!doorOpen ? (
            <div className="mt-6 space-y-4">
              <p className="text-sm leading-relaxed text-purple-100/80 sm:text-base">
                Behind this quiet doorway is a small space built from moments, gratitude, and
                birthday wishes. Tap the door when you are ready to step inside.
              </p>
              <button
                type="button"
                onClick={handleOpenDoor}
                className="inline-flex items-center gap-2 rounded-xl border border-pink-400/35 bg-pink-500/15 px-5 py-2.5 text-sm font-medium text-pink-100 transition-colors hover:bg-pink-500/25"
              >
                <Sparkles className="h-4 w-4" />
                <span>Open the Door</span>
              </button>
            </div>
          ) : (
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-purple-50/90 sm:text-base">
              <p>
                “Some surprises are made with gifts, some with flowers, and some with feelings that
                words cannot completely explain.
              </p>
              <p>This little world is something I wanted to create especially for you.</p>
              <p className="font-medium text-pink-200">
                Welcome, Sakshi. This is a small collection of moments, wishes, and words from
                Punil.”
              </p>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playChime(3);
                    onNext();
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-pink-500/20 transition-all hover:brightness-110"
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   LEVEL 3 — TEN LITTLE SURPRISES
   ============================================================================ */
interface Level3Props extends LevelBaseProps {
  openedGifts: number[];
  onOpenGift: (id: number) => void;
  onOpenAllGifts: () => void;
}

export function Level3TenSurprises({
  openedGifts,
  onOpenGift,
  onOpenAllGifts,
  onNext,
  onUnlockBadge,
}: Level3Props) {
  const [selectedGiftId, setSelectedGiftId] = useState<number | null>(
    openedGifts.length > 0 ? openedGifts[openedGifts.length - 1] : null
  );

  useEffect(() => {
    if (openedGifts.length === TEN_SURPRISES.length) {
      onUnlockBadge('ten_surprises');
    }
  }, [openedGifts.length, onUnlockBadge]);

  const activeGift = useMemo(
    () => TEN_SURPRISES.find((g) => g.id === selectedGiftId) || null,
    [selectedGiftId]
  );

  const handleGiftClick = (id: number) => {
    const alreadyOpened = openedGifts.includes(id);
    if (!alreadyOpened) {
      onOpenGift(id);
      audioEngine.playChime(id);
    } else {
      audioEngine.playSparkle();
    }
    setSelectedGiftId(id);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-pink-300">Chapter 03 · Ten Little Surprises</p>
          <h2 className="font-serif-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
            Ten Wishes Wrapped for Sakshi
          </h2>
          <p className="mt-2 max-w-xl text-sm text-purple-100/75">
            Tap each floating gift box to unwrap a different wish.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-purple-100/80">
          <span className="tabular-nums font-medium text-pink-200">
            {openedGifts.length} / {TEN_SURPRISES.length} Unwrapped
          </span>
          {openedGifts.length < TEN_SURPRISES.length && (
            <button
              type="button"
              onClick={() => {
                onOpenAllGifts();
                setSelectedGiftId(10);
                audioEngine.playCelebration();
              }}
              className="text-purple-200 underline underline-offset-4 hover:text-pink-200"
            >
              Unwrap All
            </button>
          )}
        </div>
      </div>

      {/* 10 Floating Gift Boxes */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
        {TEN_SURPRISES.map((gift) => {
          const isOpen = openedGifts.includes(gift.id);
          const isSelected = selectedGiftId === gift.id;
          return (
            <button
              key={gift.id}
              type="button"
              onClick={() => handleGiftClick(gift.id)}
              style={{
                animationDelay: gift.floatDelay,
                boxShadow: isSelected
                  ? `0 0 32px ${gift.glowColor}`
                  : isOpen
                    ? `0 10px 24px ${gift.glowColor}`
                    : undefined,
              }}
              className={`animate-float-slow group relative flex min-h-[136px] flex-col items-center justify-center rounded-2xl border p-4 text-center transition-all duration-200 hover:-translate-y-1 ${
                isSelected
                  ? 'border-pink-300/70 bg-white/10'
                  : isOpen
                    ? 'border-purple-300/35 bg-white/[0.06]'
                    : 'border-white/10 bg-[#140f24]/80 hover:border-pink-400/40'
              }`}
            >
              {/* Gift box visual */}
              <div
                className={`relative flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${gift.boxGradient} shadow-lg transition-transform duration-300 ${
                  isOpen ? 'scale-95 opacity-90' : 'group-hover:scale-105'
                }`}
              >
                {/* Ribbon cross */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-1/2 w-2 -translate-x-1/2 opacity-80"
                  style={{ backgroundColor: gift.ribbonColor }}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 opacity-80"
                  style={{ backgroundColor: gift.ribbonColor }}
                />
                <Gift className="relative z-10 h-6 w-6 text-white drop-shadow" />
              </div>

              <span className="mt-3 text-xs font-medium text-white">{gift.theme}</span>
              <span className="mt-1 text-[11px] text-purple-200/70">
                {isOpen ? 'Opened' : `Surprise ${gift.id}`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Revealed wish glass card */}
      <div className="saknil-glass mt-8 rounded-2xl p-6 sm:p-8">
        {activeGift ? (
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs text-pink-300">
                <span>Surprise {activeGift.id}</span>
                <span aria-hidden="true">·</span>
                <span>{activeGift.theme}</span>
              </div>
              <h3 className="font-serif-display mt-1 text-2xl font-semibold text-white sm:text-3xl">
                {activeGift.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-purple-50/90 sm:text-base">
                {activeGift.message}
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playChime(4);
                  onNext();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-pink-500/20 transition-all hover:brightness-110"
              >
                <span>Enter Butterfly Garden</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm text-purple-100/80">
              Select any floating gift box above to reveal its birthday wish for Sakshi.
            </p>
            <button
              type="button"
              onClick={() => {
                audioEngine.playChime(4);
                onNext();
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-purple-100 hover:bg-white/10"
            >
              <span>Next Chapter</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ============================================================================
   LEVEL 4 — THE BUTTERFLY OF WISHES
   ============================================================================ */
interface ButterflyEntity {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  accent: string;
}

interface SparkBurst {
  id: number;
  x: number;
  y: number;
}

const BUTTERFLY_COLORS = [
  { color: '#f472b6', accent: '#fbcfe8' },
  { color: '#c084fc', accent: '#e9d5ff' },
  { color: '#fb7185', accent: '#ffe4e6' },
  { color: '#a855f7', accent: '#f3e8ff' },
  { color: '#f9a8d4', accent: '#fdf2f8' },
];

export function Level4Butterflies({ onNext, onUnlockBadge }: LevelBaseProps) {
  const [caughtCount, setCaughtCount] = useState(0);
  const [revealedWishes, setRevealedWishes] = useState<string[]>([]);
  const [bursts, setBursts] = useState<SparkBurst[]>([]);
  const [butterflies, setButterflies] = useState<ButterflyEntity[]>(() =>
    Array.from({ length: 7 }, (_, i) => ({
      id: i + 1,
      x: 12 + ((i * 13) % 76),
      y: 16 + ((i * 19) % 66),
      vx: (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 3) * 0.08),
      vy: (i % 3 === 0 ? 1 : -1) * (0.22 + (i % 2) * 0.08),
      color: BUTTERFLY_COLORS[i % BUTTERFLY_COLORS.length].color,
      accent: BUTTERFLY_COLORS[i % BUTTERFLY_COLORS.length].accent,
    }))
  );

  // Smooth organic flight loop
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setButterflies((prev) =>
        prev.map((b) => {
          let nx = b.x + b.vx;
          let ny = b.y + b.vy + Math.sin(Date.now() * 0.003 + b.id) * 0.14;
          let nvx = b.vx;
          let nvy = b.vy;

          if (nx < 7 || nx > 91) {
            nvx = -nvx;
            nx = Math.max(7, Math.min(91, nx));
          }
          if (ny < 10 || ny > 85) {
            nvy = -nvy;
            ny = Math.max(10, Math.min(85, ny));
          }
          return { ...b, x: nx, y: ny, vx: nvx, vy: nvy };
        })
      );
    }, 32);

    return () => window.clearInterval(interval);
  }, []);

  const catchButterfly = (b: ButterflyEntity) => {
    audioEngine.playSparkle();
    const nextCount = caughtCount + 1;
    setCaughtCount(nextCount);

    const nextWish = BUTTERFLY_MESSAGES[(nextCount - 1) % BUTTERFLY_MESSAGES.length];
    setRevealedWishes((prev) => [nextWish, ...prev].slice(0, 4));

    const burstId = Date.now() + Math.random();
    setBursts((prev) => [...prev, { id: burstId, x: b.x, y: b.y }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item.id !== burstId));
    }, 650);

    // Respawn butterfly gently elsewhere
    setButterflies((prev) =>
      prev.map((item) =>
        item.id === b.id
          ? {
              ...item,
              x: 12 + Math.random() * 76,
              y: 14 + Math.random() * 70,
              vx: (Math.random() > 0.5 ? 1 : -1) * (0.28 + Math.random() * 0.18),
              vy: (Math.random() > 0.5 ? 1 : -1) * (0.2 + Math.random() * 0.16),
            }
          : item
      )
    );

    if (nextCount >= 5) {
      onUnlockBadge('butterfly_whisperer');
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-pink-300">Chapter 04 · Magical Night Garden</p>
          <h2 className="font-serif-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
            The Butterfly of Wishes
          </h2>
          <p className="mt-1.5 text-sm text-purple-100/80">
            Tap the glowing butterflies gliding through the garden. Catch at least 5 to unlock the
            next chapter.
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <span className="tabular-nums font-medium text-pink-200">
            Caught: {caughtCount} / 5
          </span>
          {caughtCount >= 5 && (
            <button
              type="button"
              onClick={() => {
                audioEngine.playChime(5);
                onNext();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-2.5 text-xs font-medium text-white shadow-lg shadow-pink-500/20 hover:brightness-110 sm:text-sm"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Butterfly Garden Arena */}
      <div className="saknil-glass relative mt-6 h-[380px] w-full overflow-hidden rounded-3xl sm:h-[430px]">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: 'url(/src/assets/images/saknil_memory_bloom_1797545796763.jpg)' }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07060b]/85 via-transparent to-[#07060b]/50" />

        {butterflies.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => catchButterfly(b)}
            aria-label="Catch wish butterfly"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute z-20 flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-150 hover:scale-110 active:scale-90"
          >
            <svg viewBox="0 0 64 64" className="h-11 w-11 drop-shadow-[0_0_12px_rgba(244,114,182,0.65)]">
              <g className="animate-wing-left">
                <path
                  d="M32 32 C22 14, 6 16, 10 30 C13 39, 25 38, 32 34 Z"
                  fill={b.color}
                  fillOpacity="0.9"
                />
                <path
                  d="M32 35 C23 36, 14 45, 20 51 C26 56, 30 46, 32 37 Z"
                  fill={b.accent}
                  fillOpacity="0.85"
                />
              </g>
              <g className="animate-wing-right">
                <path
                  d="M32 32 C42 14, 58 16, 54 30 C51 39, 39 38, 32 34 Z"
                  fill={b.color}
                  fillOpacity="0.9"
                />
                <path
                  d="M32 35 C41 36, 50 45, 44 51 C38 56, 34 46, 32 37 Z"
                  fill={b.accent}
                  fillOpacity="0.85"
                />
              </g>
              <rect x="30.5" y="23" width="3" height="20" rx="1.5" fill="#fff" fillOpacity="0.9" />
            </svg>
          </button>
        ))}

        {/* Sparkle bursts */}
        {bursts.map((burst) => (
          <div
            key={burst.id}
            aria-hidden="true"
            style={{ left: `${burst.x}%`, top: `${burst.y}%`, transform: 'translate(-50%, -50%)' }}
            className="pointer-events-none absolute z-30 flex items-center justify-center"
          >
            <Sparkles className="h-10 w-10 animate-ping text-pink-300" />
          </div>
        ))}
      </div>

      {/* Captured compliment feed */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {revealedWishes.length > 0 ? (
          revealedWishes.map((wish, idx) => (
            <div
              key={`${wish}-${idx}`}
              className={`saknil-glass-soft rounded-xl px-5 py-4 transition-all ${
                idx === 0 ? 'border-pink-400/45 text-white' : 'text-purple-100/80'
              }`}
            >
              <p className="font-handwritten text-xl leading-snug">{wish}</p>
            </div>
          ))
        ) : (
          <div className="saknil-glass-soft rounded-xl px-5 py-4 text-sm text-purple-200/75 sm:col-span-2">
            Catch a butterfly to read a hidden message written for you.
          </div>
        )}
      </div>
    </section>
  );
}

/* ============================================================================
   LEVEL 5 — A SKY FULL OF WISHES
   ============================================================================ */
interface BalloonItem {
  id: number;
  x: number;
  y: number;
  speed: number;
  swayOffset: number;
  tone: 'pink' | 'lavender' | 'pearl';
  wishIndex: number;
}

export function Level5Balloons({ onNext, onUnlockBadge }: LevelBaseProps) {
  const [poppedCount, setPoppedCount] = useState(0);
  const [latestWish, setLatestWish] = useState<string>(
    'Click any floating balloon in the night sky to release its wish.'
  );
  const [usedIndices, setUsedIndices] = useState<number[]>([]);
  const [balloons, setBalloons] = useState<BalloonItem[]>(() =>
    Array.from({ length: 10 }, (_, idx) => ({
      id: idx + 1,
      x: 9 + ((idx * 9) % 82),
      y: 20 + ((idx * 17) % 72),
      speed: 0.18 + (idx % 4) * 0.06,
      swayOffset: idx * 0.9,
      tone: idx % 3 === 0 ? 'pink' : idx % 3 === 1 ? 'lavender' : 'pearl',
      wishIndex: idx % BALLOON_WISHES.length,
    }))
  );

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      const now = Date.now() * 0.0015;
      setBalloons((prev) =>
        prev.map((b) => {
          let ny = b.y - b.speed;
          if (ny < -12) ny = 108;
          const nx = Math.max(7, Math.min(93, b.x + Math.sin(now + b.swayOffset) * 0.08));
          return { ...b, x: nx, y: ny };
        })
      );
    }, 34);

    return () => window.clearInterval(timer);
  }, []);

  const popBalloon = (balloon: BalloonItem) => {
    audioEngine.playPop();

    // Pick a fresh non-repeating wish index
    let nextWishIdx = usedIndices.length % BALLOON_WISHES.length;
    for (let i = 0; i < BALLOON_WISHES.length; i++) {
      if (!usedIndices.includes(i)) {
        nextWishIdx = i;
        break;
      }
    }
    const nextUsed =
      usedIndices.length >= BALLOON_WISHES.length ? [nextWishIdx] : [...usedIndices, nextWishIdx];
    setUsedIndices(nextUsed);
    setLatestWish(BALLOON_WISHES[nextWishIdx]);

    const nextPopped = poppedCount + 1;
    setPoppedCount(nextPopped);
    if (nextPopped >= 6) {
      onUnlockBadge('sky_of_wishes');
    }

    // Respawn balloon smoothly from bottom of sky
    setBalloons((prev) =>
      prev.map((item) =>
        item.id === balloon.id
          ? {
              ...item,
              x: 10 + Math.random() * 80,
              y: 105 + Math.random() * 14,
              tone:
                Math.random() < 0.34
                  ? 'pink'
                  : Math.random() < 0.68
                    ? 'lavender'
                    : 'pearl',
            }
          : item
      )
    );
  };

  const getBalloonColors = (tone: BalloonItem['tone']) => {
    if (tone === 'pink') return { fill: '#f472b6', highlight: '#fbcfe8' };
    if (tone === 'lavender') return { fill: '#c084fc', highlight: '#f3e8ff' };
    return { fill: '#f5f3ff', highlight: '#ffffff' };
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-pink-300">Chapter 05 · Night Sky of Wishes</p>
          <h2 className="font-serif-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
            A Sky Full of Wishes
          </h2>
          <p className="mt-1.5 text-sm text-purple-100/80">
            Click the rising pink, lavender, and white balloons. Pop 6 balloons to continue.
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <span className="tabular-nums font-medium text-pink-200">
            Wishes Released: {poppedCount} / 6
          </span>
          {poppedCount >= 6 && (
            <button
              type="button"
              onClick={() => {
                audioEngine.playChime(6);
                onNext();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-2.5 text-xs font-medium text-white shadow-lg shadow-pink-500/20 hover:brightness-110 sm:text-sm"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Night Sky Stage */}
      <div className="saknil-glass relative mt-6 h-[380px] w-full overflow-hidden rounded-3xl sm:h-[430px]">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: 'url(/src/assets/images/saknil_starlit_sky_1797545797018.jpg)' }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07060b]/50 via-transparent to-[#07060b]/85" />

        {balloons.map((b) => {
          const colors = getBalloonColors(b.tone);
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => popBalloon(b)}
              aria-label="Pop wish balloon"
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute z-20 flex h-20 w-14 flex-col items-center justify-center transition-transform duration-150 hover:scale-110 active:scale-75"
            >
              <svg viewBox="0 0 48 76" className="h-20 w-12 drop-shadow-[0_6px_18px_rgba(244,114,182,0.35)]">
                <ellipse
                  cx="24"
                  cy="24"
                  rx="18"
                  ry="22"
                  fill={colors.fill}
                  fillOpacity="0.88"
                />
                <ellipse
                  cx="17"
                  cy="16"
                  rx="4.5"
                  ry="8"
                  fill={colors.highlight}
                  fillOpacity="0.65"
                  transform="rotate(-18 17 16)"
                />
                <polygon points="21,46 27,46 24,50" fill={colors.fill} />
                <path
                  d="M24 50 Q20 58 25 65 T23 75"
                  fill="none"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1.2"
                />
              </svg>
            </button>
          );
        })}
      </div>

      {/* Latest Balloon Wish */}
      <div className="saknil-glass mt-5 rounded-2xl px-6 py-5 text-center">
        <p className="font-handwritten text-2xl text-pink-100 sm:text-3xl">“{latestWish}”</p>
      </div>
    </section>
  );
}
