import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Cloud,
  Compass,
  Feather,
  Flame,
  Flower2,
  Gem,
  Heart,
  Infinity as InfinityIcon,
  Mail,
  Music,
  Shield,
  Smile,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import {
  FIVE_STARS,
  THE_PERSONAL_LETTER,
  TREASURE_WISHES,
} from '../data/saknilContent';
import { TreasureIconName } from '../types/saknil';
import { audioEngine } from '../utils/audioEngine';

interface LevelBaseProps {
  onNext: () => void;
  onUnlockBadge: (badgeId: string) => void;
}

/* ============================================================================
   LEVEL 6 — COLLECT FIVE STARS
   ============================================================================ */
export function Level6FiveStars({ onNext, onUnlockBadge }: LevelBaseProps) {
  const [collectedIds, setCollectedIds] = useState<number[]>([]);
  const [activeStarId, setActiveStarId] = useState<number | null>(null);

  const collectStar = (id: number) => {
    if (!collectedIds.includes(id)) {
      const next = [...collectedIds, id];
      setCollectedIds(next);
      audioEngine.playChime(id + 2);
      if (next.length === FIVE_STARS.length) {
        onUnlockBadge('star_collector');
        audioEngine.playCelebration();
      }
    } else {
      audioEngine.playSparkle();
    }
    setActiveStarId(id);
  };

  const activeStar = FIVE_STARS.find((s) => s.id === activeStarId) || null;
  const allCollected = collectedIds.length === FIVE_STARS.length;

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-pink-300">Chapter 06 · Constellation of Memories</p>
          <h2 className="font-serif-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
            Collect Five Stars
          </h2>
          <p className="mt-1.5 text-sm text-purple-100/80">
            Touch each glowing star in the night sky to light up its memory.
          </p>
        </div>

        <span className="tabular-nums text-sm font-medium text-pink-200">
          {collectedIds.length} / 5 Stars Lit
        </span>
      </div>

      {/* Constellation Canvas */}
      <div className="saknil-glass relative mt-6 h-[340px] w-full overflow-hidden rounded-3xl sm:h-[400px]">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-55"
          style={{ backgroundImage: 'url(/src/assets/images/saknil_starlit_sky_1797545797018.jpg)' }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07060b]/40 via-transparent to-[#07060b]/75" />

        {/* Constellation connecting lines */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {FIVE_STARS.slice(0, -1).map((star, idx) => {
            const nextStar = FIVE_STARS[idx + 1];
            const lit = collectedIds.includes(star.id) && collectedIds.includes(nextStar.id);
            return (
              <line
                key={star.id}
                x1={star.x}
                y1={star.y}
                x2={nextStar.x}
                y2={nextStar.y}
                stroke={lit ? 'rgba(244, 114, 182, 0.75)' : 'rgba(255, 255, 255, 0.14)'}
                strokeWidth={lit ? '0.45' : '0.25'}
                strokeDasharray={lit ? undefined : '1.2 1.2'}
              />
            );
          })}
        </svg>

        {FIVE_STARS.map((star) => {
          const isLit = collectedIds.includes(star.id);
          const isActive = activeStarId === star.id;
          return (
            <button
              key={star.id}
              type="button"
              onClick={() => collectStar(star.id)}
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="group absolute z-20 flex flex-col items-center p-2"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 ${
                  isLit
                    ? 'border-pink-200 bg-pink-500/30 text-pink-100 shadow-[0_0_28px_rgba(244,114,182,0.75)]'
                    : 'border-purple-200/35 bg-black/50 text-purple-200 hover:scale-110 hover:border-pink-300'
                } ${isActive ? 'scale-110 ring-2 ring-pink-300/60' : ''}`}
              >
                <Star className={`h-5 w-5 ${isLit ? 'fill-pink-200 text-pink-100' : ''}`} />
              </span>
              <span className="mt-2 whitespace-nowrap text-[11px] font-medium text-purple-100/90 drop-shadow">
                {star.theme}
              </span>
            </button>
          );
        })}
      </div>

      {/* Star message or finale line */}
      <div className="saknil-glass mt-6 rounded-2xl p-6 sm:p-8">
        {activeStar ? (
          <div>
            <p className="text-xs font-medium text-pink-300">
              Star {activeStar.id} · {activeStar.theme}
            </p>
            <h3 className="font-serif-display mt-1 text-2xl font-semibold text-white">
              {activeStar.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-purple-50/90 sm:text-base">
              {activeStar.message}
            </p>
          </div>
        ) : (
          <p className="text-sm text-purple-200/80">
            Select any star above to uncover its message.
          </p>
        )}

        {allCollected && (
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
            <p className="font-handwritten text-xl text-pink-200 sm:text-2xl">
              “Some memories are not measured by time. They are remembered by the feelings they
              leave behind.”
            </p>
            <button
              type="button"
              onClick={() => {
                audioEngine.playChime(6);
                onNext();
              }}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-pink-500/20 hover:brightness-110"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ============================================================================
   LEVEL 7 — THE TREASURE OF MEMORIES (30 CARDS)
   ============================================================================ */
function renderTreasureIcon(icon: TreasureIconName) {
  const cls = 'h-4 w-4 text-pink-300';
  switch (icon) {
    case 'heart':
      return <Heart className={cls} />;
    case 'sun':
      return <Sun className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'feather':
      return <Feather className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'star':
      return <Star className={cls} />;
    case 'flower':
      return <Flower2 className={cls} />;
    case 'music':
      return <Music className={cls} />;
    case 'shield':
      return <Shield className={cls} />;
    case 'smile':
      return <Smile className={cls} />;
    case 'cloud':
      return <Cloud className={cls} />;
    case 'gem':
      return <Gem className={cls} />;
    case 'flame':
      return <Flame className={cls} />;
    case 'book':
      return <BookOpen className={cls} />;
    case 'infinity':
      return <InfinityIcon className={cls} />;
  }
}

export function Level7Treasure({ onNext, onUnlockBadge }: LevelBaseProps) {
  const [chestOpen, setChestOpen] = useState(false);
  const [filterGroup, setFilterGroup] = useState<'all' | 'joy' | 'strength' | 'future'>('all');

  const handleOpenChest = () => {
    setChestOpen(true);
    audioEngine.playCelebration();
    onUnlockBadge('treasure_keeper');
  };

  const filteredWishes = useMemo(() => {
    if (filterGroup === 'all') return TREASURE_WISHES;
    if (filterGroup === 'joy') {
      return TREASURE_WISHES.filter((w) =>
        ['Happiness', 'Peace', 'Good Health', 'Laughter', 'Friendships'].includes(w.category)
      );
    }
    if (filterGroup === 'strength') {
      return TREASURE_WISHES.filter((w) =>
        ['Confidence', 'Self-Belief', 'Personal Growth', 'Inner Strength', 'Success'].includes(
          w.category
        )
      );
    }
    return TREASURE_WISHES.filter((w) =>
      ['Dreams', 'New Beginnings', 'Memories', 'Adventures', 'Bright Future'].includes(w.category)
    );
  }, [filterGroup]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {!chestOpen ? (
        <div className="saknil-glass mx-auto my-8 flex max-w-xl flex-col items-center rounded-3xl p-8 text-center sm:p-12">
          <p className="text-xs font-medium text-pink-300">Chapter 07 · The Treasure Chest</p>
          <h2 className="font-serif-display mt-2 text-3xl font-semibold text-white sm:text-4xl">
            The Treasure of Memories
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-purple-100/80">
            Inside this chest are thirty different birthday wishes—for your peace, your dreams,
            your strength, and every chapter still ahead of you.
          </p>

          <button
            type="button"
            onClick={handleOpenChest}
            className="group mt-8 flex flex-col items-center rounded-2xl border border-pink-400/30 bg-gradient-to-b from-purple-900/40 to-pink-900/20 px-10 py-8 shadow-[0_0_50px_rgba(244,114,182,0.2)] transition-transform duration-200 hover:scale-[1.03]"
          >
            {/* Glowing SVG treasure chest */}
            <svg viewBox="0 0 120 96" className="h-28 w-36 drop-shadow-[0_0_24px_rgba(244,114,182,0.45)]">
              <path
                d="M16 40 C16 20, 104 20, 104 40 Z"
                fill="url(#chestLid)"
                stroke="#f9a8d4"
                strokeWidth="2"
              />
              <rect
                x="14"
                y="40"
                width="92"
                height="44"
                rx="8"
                fill="#1f1235"
                stroke="#c084fc"
                strokeWidth="2"
              />
              <rect x="28" y="40" width="8" height="44" fill="#f472b6" fillOpacity="0.45" />
              <rect x="84" y="40" width="8" height="44" fill="#f472b6" fillOpacity="0.45" />
              <rect
                x="51"
                y="34"
                width="18"
                height="20"
                rx="4"
                fill="#fbcfe8"
                stroke="#f472b6"
                strokeWidth="2"
              />
              <circle cx="60" cy="44" r="3" fill="#3b0764" />
              <defs>
                <linearGradient id="chestLid" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#9333ea" />
                  <stop offset="100%" stopColor="#db2777" />
                </linearGradient>
              </defs>
            </svg>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-pink-100">
              <Sparkles className="h-4 w-4 text-pink-300" />
              <span>Open the Treasure Chest</span>
            </span>
          </button>
        </div>
      ) : (
        <div>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-pink-300">
                Chapter 07 · 30 Heartfelt Wishes Unlocked
              </p>
              <h2 className="font-serif-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
                The Treasure of Memories
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                audioEngine.playChime(7);
                onNext();
              }}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-pink-500/20 hover:brightness-110 sm:self-auto"
            >
              <span>Continue to Birthday Cake</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Clean segmented filter tabs */}
          <div className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#120e1f] p-1">
            {[
              { id: 'all', label: 'All 30 Wishes' },
              { id: 'joy', label: 'Joy & Peace' },
              { id: 'strength', label: 'Strength & Growth' },
              { id: 'future', label: 'Dreams & Future' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterGroup(tab.id as typeof filterGroup)}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  filterGroup === tab.id
                    ? 'bg-pink-500/25 text-white'
                    : 'text-purple-200/75 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWishes.map((item) => (
              <article
                key={item.id}
                className="saknil-glass-soft flex flex-col justify-between rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-pink-400/35"
              >
                <div className="flex items-center justify-between text-xs text-purple-200/75">
                  <span className="flex items-center gap-2 font-medium text-pink-200">
                    {renderTreasureIcon(item.icon)}
                    <span>{item.category}</span>
                  </span>
                  <span className="tabular-nums text-purple-300/60">
                    {String(item.id).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-purple-50/90">{item.message}</p>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/* ============================================================================
   LEVEL 8 — THE BIRTHDAY CAKE
   ============================================================================ */
interface Level8CakeProps extends LevelBaseProps {
  onTriggerCelebration: () => void;
}

const CANDLE_WISH_LABELS = ['Peace', 'Smiles', 'Dreams', 'Health', 'Warmth'];

export function Level8Cake({
  onNext,
  onUnlockBadge,
  onTriggerCelebration,
}: Level8CakeProps) {
  const [litCandles, setLitCandles] = useState<number[]>([]);
  const allLit = litCandles.length === CANDLE_WISH_LABELS.length;

  const lightCandle = (idx: number) => {
    if (litCandles.includes(idx)) return;
    const next = [...litCandles, idx];
    setLitCandles(next);
    audioEngine.playChime(idx + 3);

    if (next.length === CANDLE_WISH_LABELS.length) {
      audioEngine.playCelebration();
      onUnlockBadge('birthday_wish');
      onTriggerCelebration();
    }
  };

  const lightAll = () => {
    setLitCandles([0, 1, 2, 3, 4]);
    audioEngine.playCelebration();
    onUnlockBadge('birthday_wish');
    onTriggerCelebration();
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-112px)] max-w-4xl flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
      <div className="saknil-glass w-full rounded-3xl px-6 py-10 sm:px-12 sm:py-12">
        <p className="text-xs font-medium text-pink-300">Chapter 08 · 19 December</p>
        <h2 className="font-serif-display mt-2 text-3xl font-semibold tracking-wide text-white sm:text-5xl">
          HAPPY BIRTHDAY SAKSHI ❤️
        </h2>
        <p className="mt-2 text-sm text-purple-100/80">
          {allLit
            ? 'Every candle is glowing for you.'
            : 'Click each candle on the cake to light it.'}
        </p>

        {/* Interactive Candles + Tiered Cake */}
        <div className="mx-auto mt-8 flex max-w-md flex-col items-center">
          {/* 5 Interactive Candles */}
          <div className="relative z-20 -mb-2 flex items-end justify-center gap-5 sm:gap-7">
            {CANDLE_WISH_LABELS.map((label, idx) => {
              const isLit = litCandles.includes(idx);
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => lightCandle(idx)}
                  aria-label={isLit ? `${label} candle lit` : `Light ${label} candle`}
                  className="group flex flex-col items-center focus-visible:outline-pink-400"
                >
                  {/* Flame */}
                  <div className="flex h-8 items-end justify-center">
                    {isLit ? (
                      <div className="animate-candle relative flex items-center justify-center">
                        <span className="absolute -inset-2 rounded-full bg-amber-300/35 blur-md" />
                        <svg viewBox="0 0 24 34" className="relative h-7 w-5">
                          <path
                            d="M12 2 C19 13, 21 22, 12 31 C3 22, 5 13, 12 2 Z"
                            fill="#fbbf24"
                          />
                          <path
                            d="M12 12 C16 18, 16 24, 12 29 C8 24, 8 18, 12 12 Z"
                            fill="#fef3c7"
                          />
                        </svg>
                      </div>
                    ) : (
                      <span className="mb-1 h-2.5 w-0.5 rounded-full bg-purple-200/60 transition-colors group-hover:bg-pink-300" />
                    )}
                  </div>

                  {/* Candle Wax Body */}
                  <div
                    className={`h-14 w-3.5 rounded-t-md border border-white/20 transition-all sm:w-4 ${
                      idx % 2 === 0
                        ? 'bg-gradient-to-b from-pink-300 to-rose-500'
                        : 'bg-gradient-to-b from-purple-300 to-violet-600'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Two-Tier Cake */}
          <svg viewBox="0 0 320 175" className="w-full max-w-[320px] drop-shadow-[0_18px_40px_rgba(244,114,182,0.28)]">
            {/* Top Tier */}
            <rect x="75" y="18" width="170" height="58" rx="14" fill="#3b1b4a" stroke="#f472b6" strokeOpacity="0.45" />
            <path
              d="M75 30 Q95 45 115 30 T155 30 T195 30 T235 30 L245 30 L245 18 Q245 10 235 10 L85 10 Q75 10 75 18 Z"
              fill="#f472b6"
            />
            {/* Bottom Tier */}
            <rect x="40" y="72" width="240" height="74" rx="16" fill="#251238" stroke="#c084fc" strokeOpacity="0.45" />
            <path
              d="M40 86 Q68 104 96 86 T152 86 T208 86 T264 86 L280 86 L280 72 Q280 64 270 64 L50 64 Q40 64 40 72 Z"
              fill="#c084fc"
            />
            {/* Decorative Pearls */}
            {[64, 96, 128, 160, 192, 224, 256].map((cx) => (
              <circle key={cx} cx={cx} cy="134" r="4" fill="#fbcfe8" />
            ))}
            {/* Cake Plate */}
            <ellipse cx="160" cy="152" rx="145" ry="12" fill="rgba(255,255,255,0.14)" />
          </svg>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-purple-200/75">
          <span className="tabular-nums">Candles Lit: {litCandles.length} / 5</span>
          {!allLit && (
            <button
              type="button"
              onClick={lightAll}
              className="text-pink-200 underline underline-offset-4 hover:text-white"
            >
              Light All Candles
            </button>
          )}
        </div>

        {allLit && (
          <div className="mt-8 space-y-5 border-t border-white/10 pt-6">
            <p className="font-handwritten text-2xl text-pink-100 sm:text-3xl">
              “May this new chapter of your life bring you everything beautiful that your heart
              deserves.”
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onTriggerCelebration}
                className="rounded-xl border border-pink-300/35 bg-pink-500/15 px-5 py-3 text-sm font-medium text-pink-100 hover:bg-pink-500/25"
              >
                More Fireworks
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playChime(8);
                  onNext();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-pink-500/20 hover:brightness-110"
              >
                <span>Open Punil’s Letter</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ============================================================================
   LEVEL 9 — THE LETTER FROM PUNIL
   ============================================================================ */
interface Level9LetterProps extends LevelBaseProps {
  onOpenGulluEgg: () => void;
  onSetIntenseHearts: (active: boolean) => void;
  onStartMusicIfIdle: () => void;
}

export function Level9Letter({
  onNext,
  onUnlockBadge,
  onOpenGulluEgg,
  onSetIntenseHearts,
  onStartMusicIfIdle,
}: Level9LetterProps) {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [revealedChars, setRevealedChars] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    onSetIntenseHearts(envelopeOpen);
    return () => onSetIntenseHearts(false);
  }, [envelopeOpen, onSetIntenseHearts]);

  useEffect(() => {
    if (!envelopeOpen || paused) return;
    if (revealedChars >= THE_PERSONAL_LETTER.length) return;

    const timer = window.setInterval(() => {
      setRevealedChars((prev) => {
        const next = Math.min(THE_PERSONAL_LETTER.length, prev + 3);
        return next;
      });
    }, 28);

    return () => window.clearInterval(timer);
  }, [envelopeOpen, paused, revealedChars]);

  const handleOpenEnvelope = () => {
    setEnvelopeOpen(true);
    onStartMusicIfIdle();
    audioEngine.playCelebration();
    onUnlockBadge('letter_reader');
  };

  const displayedText = THE_PERSONAL_LETTER.slice(0, revealedChars);
  const isFinished = revealedChars >= THE_PERSONAL_LETTER.length;

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      {!envelopeOpen ? (
        <div className="saknil-glass mx-auto my-6 max-w-2xl rounded-3xl px-6 py-12 text-center sm:px-12">
          <p className="text-xs font-medium text-pink-300">Chapter 09 · Personal Letter</p>
          <h2 className="font-serif-display mt-2 text-3xl font-semibold text-white sm:text-4xl">
            One Last Thing, Sakshi...
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-purple-100/85 sm:text-base">
            “Some words are difficult to say in an ordinary conversation. So I decided to put a few
            of them here.”
          </p>

          {/* Animated Sealed Envelope */}
          <button
            type="button"
            onClick={handleOpenEnvelope}
            className="group relative mx-auto mt-9 flex h-52 w-72 flex-col items-center justify-center rounded-2xl border border-pink-300/35 bg-gradient-to-br from-[#231538] via-[#170f28] to-[#110a1e] shadow-[0_0_55px_rgba(244,114,182,0.28)] transition-transform duration-300 hover:scale-[1.03] sm:w-80"
          >
            {/* Envelope Flap Triangle */}
            <svg viewBox="0 0 320 120" className="absolute inset-x-0 top-0 w-full">
              <path
                d="M0 0 L160 95 L320 0"
                fill="rgba(192, 132, 252, 0.14)"
                stroke="rgba(244, 114, 182, 0.4)"
                strokeWidth="1.5"
              />
            </svg>

            {/* Pink Glowing Heart Wax Seal */}
            <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-pink-200/50 bg-gradient-to-br from-pink-500 to-rose-600 shadow-[0_0_30px_rgba(244,114,182,0.7)] transition-transform duration-300 group-hover:scale-110">
              <Heart className="h-7 w-7 fill-white text-white" />
            </span>

            <span className="relative z-10 mt-6 inline-flex items-center gap-2 text-xs font-medium tracking-wider text-pink-100 uppercase">
              <Mail className="h-3.5 w-3.5" />
              <span>Tap to Break Seal &amp; Read</span>
            </span>
          </button>
        </div>
      ) : (
        <div className="saknil-glass rounded-3xl p-6 sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="text-xs font-medium text-pink-300">A Letter From Punil · For Sakshi</p>
              <h2 className="font-serif-display mt-1 text-2xl font-semibold text-white sm:text-3xl">
                Written From the Heart
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!isFinished && (
                <>
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-purple-100 hover:bg-white/10"
                  >
                    {paused ? 'Resume' : 'Pause'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRevealedChars(THE_PERSONAL_LETTER.length)}
                    className="rounded-lg bg-pink-500/20 px-3.5 py-2 text-xs font-medium text-pink-100 ring-1 ring-pink-400/35 hover:bg-pink-500/30"
                  >
                    Read Full Letter
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Handwritten Letter Body */}
          <div className="mt-8 space-y-5 whitespace-pre-line font-handwritten text-xl leading-relaxed text-purple-50/95 sm:text-2xl sm:leading-relaxed">
            {displayedText}
            {!isFinished && (
              <span className="ml-1 inline-block h-6 w-0.5 animate-pulse bg-pink-300 align-middle" />
            )}
          </div>

          {/* Subtle GULLU Easter Egg invitation & Continue button */}
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onOpenGulluEgg}
              className="inline-flex items-center gap-2 self-start text-xs text-pink-200/80 underline-offset-4 hover:text-pink-100 hover:underline"
            >
              <Sparkles className="h-3.5 w-3.5 text-pink-300" />
              <span>A small memory about “Gullu”</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playCelebration();
                onUnlockBadge('saknil_world');
                onNext();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-pink-500/20 hover:brightness-110"
            >
              <span>Enter the SAKNIL Galaxy</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

/* ============================================================================
   FINAL LEVEL 10 — A LITTLE WORLD CALLED SAKNIL
   ============================================================================ */
interface Level10FinaleProps {
  onOpenGallery: () => void;
  onOpenNotes: () => void;
  onOpenGulluEgg: () => void;
  onReplay: () => void;
  onTriggerCelebration: () => void;
}

export function Level10SaknilGalaxy({
  onOpenGallery,
  onOpenNotes,
  onOpenGulluEgg,
  onReplay,
  onTriggerCelebration,
}: Level10FinaleProps) {
  return (
    <section className="relative flex min-h-[calc(100vh-112px)] items-center justify-center overflow-hidden px-4 py-12 sm:px-6">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: 'url(/src/assets/images/saknil_starlit_sky_1797545797018.jpg)' }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07060b]/70 via-[#0e071a]/55 to-[#07060b]/90" />

      <div className="saknil-glass relative z-20 mx-auto max-w-3xl rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
        <p className="text-xs font-medium tracking-widest text-pink-300 uppercase">
          Final Chapter · Our Little Galaxy
        </p>

        <h1 className="font-serif-display mt-4 text-3xl font-semibold text-white sm:text-5xl">
          SAKSHUU, THIS LITTLE WORLD IS YOURS. ❤️
        </h1>

        <p className="mx-auto mt-5 max-w-xl font-handwritten text-xl leading-relaxed text-purple-100/90 sm:text-2xl">
          “Some names become memories, some memories become stories, and some stories always
          remain special.”
        </p>

        {/* Animated SAK + NIL = SAKNIL Reveal */}
        <div className="mx-auto my-9 max-w-md rounded-2xl border border-pink-400/25 bg-black/45 px-6 py-7 shadow-[0_0_50px_rgba(192,132,252,0.22)]">
          <div className="flex items-center justify-center gap-3 font-serif-display text-4xl font-semibold tracking-widest sm:text-5xl">
            <span className="text-pink-300">SAK</span>
            <span className="text-xl text-purple-300/70">+</span>
            <span className="text-purple-300">NIL</span>
          </div>
          <div className="mt-2 font-serif-display text-5xl font-semibold tracking-[0.2em] text-white sm:text-6xl">
            SAKNIL
          </div>
          <p className="mt-3 text-xs tracking-wider text-purple-200/80 sm:text-sm">
            SAK — Sakshi <span aria-hidden="true">|</span> NIL — Punil
          </p>
        </div>

        <p className="text-sm text-purple-100/85 sm:text-base">
          Made with love, memories, and countless heartfelt wishes by Punil.
        </p>

        <div className="mt-6 space-y-1.5">
          <p className="font-serif-display text-3xl font-semibold text-pink-200 sm:text-4xl">
            🎉 HAPPY BIRTHDAY SAKSHI! 🎂
          </p>
          <p className="text-sm text-purple-200/85">
            19 December — A beautiful day for a beautiful person.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onTriggerCelebration}
            className="rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-pink-500/25 hover:brightness-110"
          >
            Celebrate With Fireworks
          </button>
          <button
            type="button"
            onClick={onOpenGallery}
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-purple-100 hover:bg-white/10"
          >
            Open Memory Gallery
          </button>
          <button
            type="button"
            onClick={onOpenNotes}
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-purple-100 hover:bg-white/10"
          >
            Personal Notes
          </button>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-white/10 pt-5 text-xs text-purple-200/70">
          <button
            type="button"
            onClick={onReplay}
            className="underline-offset-4 hover:text-white hover:underline"
          >
            Start Journey Again
          </button>
          <button
            type="button"
            onClick={onOpenGulluEgg}
            className="inline-flex items-center gap-1.5 text-pink-200/75 underline-offset-4 hover:text-pink-100 hover:underline"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Hidden Star (Gullu)</span>
          </button>
        </div>
      </div>
    </section>
  );
}
