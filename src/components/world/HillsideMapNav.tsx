import { Check, MapPin } from 'lucide-react';
import { ZONES } from '../../config/cafeData';
import type { StarId, ZoneId } from '../../types/cafe';

interface HillsideMapNavProps {
  activeZone: ZoneId;
  collectedStars: StarId[];
  onJumpToZone: (zoneId: ZoneId) => void;
}

/**
 * Stepped hillside trail indicator:
 * - Vertical compact rail on desktop right edge
 * - Scrollable pill strip at bottom on mobile
 */
export function HillsideMapNav({ activeZone, collectedStars, onJumpToZone }: HillsideMapNavProps) {
  return (
    <>
      {/* Desktop right-side stepped elevation rail */}
      <nav
        aria-label="Cafe Hillside Zones"
        className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1.5 rounded-2xl border border-[#F5EEDB]/25 bg-[#1D3B2A]/82 p-2 text-[#F5EEDB] shadow-xl backdrop-blur-md lg:flex"
      >
        <div className="flex items-center gap-1 px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#F7C5C2]">
          <MapPin className="h-3 w-3" />
          Hillside Trail
        </div>
        {ZONES.map((zone) => {
          const isActive = activeZone === zone.id;
          const earned = zone.starId ? collectedStars.includes(zone.starId) : false;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => onJumpToZone(zone.id)}
              className={`group flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left transition ${
                isActive
                  ? 'bg-[#EE7B73] text-[#1E2224] shadow-sm'
                  : 'text-[#F5EEDB]/85 hover:bg-white/10'
              }`}
            >
              <span
                className={`font-mono-num flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                  earned
                    ? 'bg-[#F4C453] text-[#1D3B2A]'
                    : isActive
                    ? 'bg-[#1D3B2A] text-[#FCF9F2]'
                    : 'bg-white/15 text-[#F5EEDB]'
                }`}
              >
                {earned ? <Check className="h-3 w-3 stroke-[3]" /> : zone.number}
              </span>
              <span className="text-xs font-semibold leading-none">{zone.shortTitle}</span>
            </button>
          );
        })}
      </nav>

      {/* Mobile bottom floating trail dock */}
      <nav
        aria-label="Mobile Hillside Zone Navigation"
        className="fixed inset-x-0 bottom-3 z-30 flex justify-center px-3 lg:hidden"
      >
        <div className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-[#F5EEDB]/30 bg-[#1D3B2A]/90 px-2 py-1.5 shadow-2xl backdrop-blur-md">
          {ZONES.map((zone) => {
            const isActive = activeZone === zone.id;
            const earned = zone.starId ? collectedStars.includes(zone.starId) : false;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onJumpToZone(zone.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  isActive ? 'bg-[#EE7B73] text-[#1E2224]' : 'text-[#F5EEDB]/85 hover:bg-white/10'
                }`}
              >
                <span
                  className={`font-mono-num flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold ${
                    earned
                      ? 'bg-[#F4C453] text-[#1D3B2A]'
                      : isActive
                      ? 'bg-[#1D3B2A] text-[#FCF9F2]'
                      : 'bg-white/15 text-[#F5EEDB]'
                  }`}
                >
                  {earned ? <Check className="h-2.5 w-2.5 stroke-[3]" /> : zone.number}
                </span>
                <span>{zone.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
