import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Coffee, RotateCcw, Sparkles, Star, X } from 'lucide-react';
import { CAFE_CONFIG } from '../../config/cafeData';
import { soundEngine } from '../../utils/soundEngine';

interface BaristaGlowGameProps {
  open: boolean;
  alreadyWon: boolean;
  onClose: () => void;
  onWin: () => void;
}

type RecipeId = 'coffee' | 'waffle' | 'bingsu';

interface Recipe {
  id: RecipeId;
  title: string;
  subtitle: string;
  image: string;
  accent: string;
  steps: { label: string; emoji: string; note: string }[];
}

const RECIPES: Recipe[] = [
  {
    id: 'coffee',
    title: 'Collagen Coffee',
    subtitle: 'Checkered Cup or Red Latte Art',
    image: CAFE_CONFIG.media.collagenCoffee,
    accent: '#D6333D',
    steps: [
      { label: 'Pick Signature Cup', emoji: '🥤', note: 'Red-and-blue checkered cup' },
      { label: 'Pull Double Espresso', emoji: '☕', note: 'Rich forest-roast crema' },
      { label: 'Swirl Collagen Peptides', emoji: '✨', note: 'Silky beauty glow boost' },
      { label: 'Pour Heart Latte Art', emoji: '💗', note: 'Ready for the terrace!' },
    ],
  },
  {
    id: 'waffle',
    title: 'Big Breakfast Waffle',
    subtitle: 'Freshly Made Belgian Waffle',
    image: CAFE_CONFIG.media.bigBreakfastWaffle,
    accent: '#EE7B73',
    steps: [
      { label: 'Press Golden Waffle', emoji: '🧇', note: 'Crisp & warm from iron' },
      { label: 'Add Sunny-Side Eggs', emoji: '🍳', note: 'Two farm-fresh yolks' },
      { label: 'Grill Herbs & Sausage', emoji: '🍅', note: 'With button mushrooms' },
      { label: 'Finish Wild Greens', emoji: '🌿', note: 'Light maple drizzle' },
    ],
  },
  {
    id: 'bingsu',
    title: 'Summer Bingsu',
    subtitle: 'Purple Sweet or Mango Sensation',
    image: CAFE_CONFIG.media.summerBingsu,
    accent: '#8B5FA8',
    steps: [
      { label: 'Shave Fluffy Snow Ice', emoji: '❄️', note: 'Milky cloud-soft mound' },
      { label: 'Choose Purple or Mango', emoji: '🥭', note: 'Sweet yam or golden mango' },
      { label: 'Crown Velvet Cream', emoji: '🍦', note: 'With chewy taro pearls' },
      { label: 'Sprinkle Forest Petals', emoji: '🌸', note: 'Summer chill perfected!' },
    ],
  },
];

export function BaristaGlowGame({ open, alreadyWon, onClose, onWin }: BaristaGlowGameProps) {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [completedSteps, setCompletedSteps] = useState<number>(0);

  const reset = () => {
    setSelectedRecipe(null);
    setCompletedSteps(0);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handlePickRecipe = (recipe: Recipe) => {
    soundEngine.unlock();
    soundEngine.playChime(523.25);
    setSelectedRecipe(recipe);
    setCompletedSteps(0);
  };

  const handleStepTap = (idx: number) => {
    if (!selectedRecipe || idx !== completedSteps) return;
    const pitches = [587.33, 659.25, 783.99, 1046.5];
    soundEngine.playChime(pitches[idx] ?? 880);
    const next = completedSteps + 1;
    setCompletedSteps(next);
    if (next === selectedRecipe.steps.length) {
      onWin();
    }
  };

  const isComplete = selectedRecipe && completedSteps === selectedRecipe.steps.length;
  const glowPercent = selectedRecipe ? Math.round((completedSteps / selectedRecipe.steps.length) * 100) : 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1B14]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Barista Glow Lab mini-game"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#F7C5C2]/45 bg-[#FCF9F2] text-[#1E2224] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#1D3B2A]/10 bg-[#F7C5C2]/45 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1D3B2A] text-[#F4C453]">
                  <Coffee className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold leading-tight text-[#1D3B2A]">
                    Barista Glow Lab
                  </h3>
                  <p className="text-[11px] text-[#46544B]">Zone 4 • Craft a Signature Order</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close Barista Glow Lab"
                className="rounded-lg p-1.5 text-[#1D3B2A]/70 transition hover:bg-[#1D3B2A]/10 hover:text-[#1D3B2A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              {!selectedRecipe && (
                <div>
                  <p className="mb-4 text-center text-sm text-[#46544B]">
                    Choose one Bliss Babe signature to craft on the coral-pink terrace and fill your <strong>Glow Meter to 100%</strong>!
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {RECIPES.map((recipe) => (
                      <button
                        key={recipe.id}
                        type="button"
                        onClick={() => handlePickRecipe(recipe)}
                        id={`barista-pick-${recipe.id}`}
                        className="group overflow-hidden rounded-2xl border border-[#1D3B2A]/12 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#EE7B73] hover:shadow-md"
                      >
                        <img
                          src={recipe.image}
                          alt={recipe.title}
                          className="h-28 w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                        <div className="p-3">
                          <p className="font-display text-sm font-semibold text-[#1D3B2A]">
                            {recipe.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#46544B]">{recipe.subtitle}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                  {alreadyWon && (
                    <p className="mt-4 text-center text-xs font-medium text-[#2F5D42]">
                      ★ Star #4 already unlocked — craft another treat for fun!
                    </p>
                  )}
                </div>
              )}

              {selectedRecipe && !isComplete && (
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={reset}
                      className="text-xs font-semibold text-[#46544B] hover:text-[#1D3B2A]"
                    >
                      ← Switch Order
                    </button>
                    <span className="font-mono-num rounded-full bg-[#1D3B2A] px-3 py-1 text-[11px] font-bold text-[#F4C453]">
                      GLOW METER {glowPercent}%
                    </span>
                  </div>

                  {/* Glow progress bar */}
                  <div className="mb-5 h-3 overflow-hidden rounded-full bg-[#1D3B2A]/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#EE7B73] via-[#F4C453] to-[#59A84F]"
                      animate={{ width: `${glowPercent}%` }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    />
                  </div>

                  <p className="mb-3 text-center font-display text-lg font-semibold text-[#1D3B2A]">
                    Tap each step to craft: {selectedRecipe.title}
                  </p>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {selectedRecipe.steps.map((step, idx) => {
                      const done = idx < completedSteps;
                      const isNext = idx === completedSteps;
                      return (
                        <motion.button
                          key={step.label}
                          type="button"
                          onClick={() => handleStepTap(idx)}
                          disabled={!isNext}
                          whileTap={isNext ? { scale: 0.96 } : undefined}
                          id={`barista-step-${idx + 1}`}
                          className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                            done
                              ? 'border-[#59A84F]/40 bg-[#59A84F]/12 text-[#1D3B2A]'
                              : isNext
                              ? 'cursor-pointer border-[#EE7B73] bg-[#FDF0EE] text-[#1D3B2A] shadow-md ring-2 ring-[#EE7B73]/30 hover:bg-[#F7C5C2]/45'
                              : 'cursor-not-allowed border-[#1D3B2A]/10 bg-white/50 text-[#46544B]/60'
                          }`}
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                            {done ? <Check className="h-5 w-5 text-[#59A84F] stroke-[3]" /> : step.emoji}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-bold leading-tight">
                              {idx + 1}. {step.label}
                            </p>
                            <p className="mt-0.5 text-[11px] opacity-80">{step.note}</p>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              )}

              {selectedRecipe && isComplete && (
                <motion.div
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center"
                >
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#1D3B2A] px-4 py-1.5 text-xs font-bold text-[#F4C453]">
                    <Sparkles className="h-3.5 w-3.5" />
                    GLOW METER +100%
                  </div>
                  <h4 className="font-display text-2xl font-semibold text-[#1D3B2A]">
                    Your {selectedRecipe.title} is Ready!
                  </h4>
                  <p className="mt-1 text-sm text-[#46544B]">
                    Served with sparkles under the floral garlands — <strong>Star #4 unlocked!</strong>
                  </p>

                  <div className="relative mt-4 overflow-hidden rounded-2xl border-2 border-[#EE7B73]/40 shadow-lg">
                    <img
                      src={selectedRecipe.image}
                      alt={selectedRecipe.title}
                      className="h-48 w-full object-cover"
                    />
                    <div className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#F4C453] text-[#1D3B2A] shadow-md">
                      <Star className="h-5 w-5 fill-[#1D3B2A]" />
                    </div>
                  </div>

                  <div className="mt-5 flex gap-2.5">
                    <button
                      type="button"
                      onClick={reset}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#1D3B2A]/20 bg-white py-3 text-xs font-semibold text-[#1D3B2A] hover:bg-[#F5EEDB]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Craft Another
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#EE7B73] py-3 text-xs font-bold text-[#1E2224] hover:bg-[#f28d86]"
                    >
                      Back to Terrace
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
