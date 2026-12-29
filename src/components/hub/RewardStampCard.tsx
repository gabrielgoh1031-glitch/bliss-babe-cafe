import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Gift, RotateCcw, Sparkles, Star } from 'lucide-react';
import { CAFE_CONFIG, STAMP_LABELS } from '../../config/cafeData';
import type { StarId, ZoneId } from '../../types/cafe';
import { MascotLogo } from '../common/MascotLogo';

interface RewardStampCardProps {
  collectedStars: StarId[];
  voucherCopied: boolean;
  onCopyVoucher: () => void;
  onJumpToZone: (zoneId: ZoneId) => void;
  onResetQuest: () => void;
}

const STAR_TO_ZONE: Record<StarId, ZoneId> = {
  1: 'zone-1',
  2: 'zone-2',
  3: 'zone-3',
  4: 'zone-4',
  5: 'zone-5',
};

export function RewardStampCard({
  collectedStars,
  voucherCopied,
  onCopyVoucher,
  onJumpToZone,
  onResetQuest,
}: RewardStampCardProps) {
  const [justCopied, setJustCopied] = useState(false);
  const complete = collectedStars.length === 5;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_CONFIG.reward.voucherCode);
    } catch {
      /* fallback silent */
    }
    setJustCopied(true);
    onCopyVoucher();
    window.setTimeout(() => setJustCopied(false), 2200);
  };

  return (
    <div
      id="reward-stamp-card"
      className="grain-overlay relative overflow-hidden rounded-[2rem] border-2 border-[#EE7B73]/55 bg-[#FCF9F2] p-6 text-[#1E2224] shadow-2xl sm:p-8"
    >
      <div className="flex flex-col gap-4 border-b border-dashed border-[#1D3B2A]/20 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <MascotLogo size={54} />
          <div>
            <div className="inline-flex items-center gap-1 rounded-full bg-[#F7C5C2]/65 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1D3B2A]">
              <Gift className="h-3 w-3 text-[#D6333D]" />
              {complete ? 'Unlocked Reward' : 'Quest Progress'}
            </div>
            <h3 className="font-display mt-1 text-2xl font-semibold text-[#1D3B2A]">
              {CAFE_CONFIG.reward.title}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono-num rounded-full bg-[#1D3B2A] px-3.5 py-1.5 text-sm font-bold text-[#F4C453]">
            {collectedStars.length} / 5 STARS
          </span>
          {collectedStars.length > 0 && (
            <button
              type="button"
              onClick={onResetQuest}
              title="Reset quest stamps"
              aria-label="Reset quest stamps"
              className="rounded-full border border-[#1D3B2A]/15 p-2 text-[#46544B] transition hover:bg-[#F5EEDB] hover:text-[#1D3B2A]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {([1, 2, 3, 4, 5] as StarId[]).map((id) => {
          const earned = collectedStars.includes(id);
          const info = STAMP_LABELS[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => onJumpToZone(STAR_TO_ZONE[id])}
              className={`group flex flex-col items-center rounded-2xl border-2 p-3 text-center transition ${
                earned
                  ? 'border-[#F4C453] bg-gradient-to-b from-[#FFF9E8] to-[#F7C5C2]/30 shadow-sm'
                  : 'border-dashed border-[#1D3B2A]/20 bg-[#F5EEDB]/55 hover:border-[#EE7B73]'
              }`}
            >
              <motion.div
                initial={false}
                animate={earned ? { scale: [1, 1.2, 1], rotate: [0, -8, 0] } : { scale: 1 }}
                className={`flex h-12 w-12 items-center justify-center rounded-full border-2 ${
                  earned
                    ? 'border-[#1D3B2A] bg-[#F4C453] text-[#1D3B2A] shadow-md'
                    : 'border-[#1D3B2A]/20 bg-white/80 text-[#1D3B2A]/30 group-hover:text-[#EE7B73]'
                }`}
              >
                <Star className={`h-6 w-6 ${earned ? 'fill-[#1D3B2A]' : ''}`} />
              </motion.div>
              <p className="mt-2 text-xs font-bold text-[#1D3B2A]">{info.title}</p>
              <p className="text-[10px] text-[#46544B]">{earned ? 'Stamped!' : info.zone}</p>
            </button>
          );
        })}
      </div>

      <div
        className={`mt-6 rounded-2xl p-5 transition ${
          complete
            ? 'border border-[#F4C453] bg-[#1D3B2A] text-[#FCF9F2] shadow-lg'
            : 'bg-[#F5EEDB] text-[#46544B]'
        }`}
      >
        {complete ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F4C453]">
                <Sparkles className="h-4 w-4" />
                All 5 Collagen Glow Stars Collected!
              </div>
              <p className="font-display mt-1 text-xl font-semibold text-[#FCF9F2]">
                {CAFE_CONFIG.reward.offerHeadline}
              </p>
              <p className="mt-1 max-w-md text-xs text-[#DCE5DF]">
                {CAFE_CONFIG.reward.offerSubtext}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
              <div className="font-mono-num rounded-xl border border-dashed border-[#F4C453] bg-white/10 px-4 py-2 text-lg font-bold tracking-widest text-[#F4C453]">
                {CAFE_CONFIG.reward.voucherCode}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                id="copy-voucher-btn"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EE7B73] px-4 py-2 text-xs font-bold text-[#1E2224] transition hover:bg-[#f28d86] active:scale-95"
              >
                {justCopied || voucherCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Code Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy Voucher Code
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-sm">
              Collect <strong>{5 - collectedStars.length} more star{5 - collectedStars.length === 1 ? '' : 's'}</strong> above to unlock your digital voucher for{' '}
              <strong className="text-[#1D3B2A]">{CAFE_CONFIG.reward.offerHeadline}</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                const nextMissing = ([1, 2, 3, 4, 5] as StarId[]).find(
                  (id) => !collectedStars.includes(id)
                );
                if (nextMissing) onJumpToZone(STAR_TO_ZONE[nextMissing]);
              }}
              className="shrink-0 rounded-full bg-[#EE7B73] px-4 py-2 text-xs font-bold text-[#1E2224] transition hover:bg-[#f28d86]"
            >
              Find Next Star →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
