import { Clock, ExternalLink, MapPin, MessageCircle, RotateCcw } from 'lucide-react';
import { CAFE_CONFIG, getWhatsAppUrl } from '../../config/cafeData';
import { MascotLogo } from '../common/MascotLogo';

interface VisitSectionProps {
  onReplayDrone: () => void;
}

export function VisitSection({ onReplayDrone }: VisitSectionProps) {
  return (
    <div id="visit-info" className="scroll-mt-24">
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Address & Operating Hours Card */}
        <div className="rounded-[2rem] border border-[#F5EEDB]/30 bg-[#1D3B2A]/90 p-6 text-[#FCF9F2] shadow-2xl backdrop-blur-md sm:p-8 lg:col-span-7">
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#F7C5C2]">
            Plan Your Hillside Escape
          </span>
          <h3 className="font-display mt-1 text-3xl font-semibold text-[#FCF9F2]">
            Visit {CAFE_CONFIG.brand.name}
          </h3>
          <p className="mt-1 text-sm text-[#DCE5DF]">{CAFE_CONFIG.location.areaNote}</p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {/* Location */}
            <div className="rounded-2xl bg-white/8 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F4C453]">
                <MapPin className="h-4 w-4" />
                Address
              </div>
              <p className="mt-2 text-sm font-semibold text-[#FCF9F2]">
                {CAFE_CONFIG.location.addressLine1}
              </p>
              <p className="text-sm text-[#DCE5DF]">{CAFE_CONFIG.location.addressLine2}</p>
              <p className="mt-2 text-[11px] text-[#F7C5C2]">{CAFE_CONFIG.location.wazeHint}</p>
            </div>

            {/* Hours */}
            <div className="rounded-2xl bg-white/8 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F4C453]">
                <Clock className="h-4 w-4" />
                Operating Hours
              </div>
              <ul className="mt-2 space-y-2 text-xs">
                {CAFE_CONFIG.hours.map((row) => (
                  <li key={row.days} className="flex flex-col border-b border-white/10 pb-1.5 last:border-0 last:pb-0">
                    <span className="font-semibold text-[#FCF9F2]">{row.days}</span>
                    <span className="font-mono-num text-[#DCE888]">{row.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={CAFE_CONFIG.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="cta-google-maps"
              className="inline-flex items-center gap-2 rounded-full bg-[#EE7B73] px-5 py-3 text-sm font-bold text-[#1E2224] shadow-lg transition hover:bg-[#f28d86] active:scale-95"
            >
              <MapPin className="h-4 w-4" />
              Get Directions (Google Maps)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              id="cta-whatsapp"
              className="inline-flex items-center gap-2 rounded-full bg-[#59A84F] px-5 py-3 text-sm font-bold text-[#FCF9F2] shadow-lg transition hover:bg-[#66b85c] active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              Reserve a Table / WhatsApp
            </a>

            <button
              type="button"
              onClick={onReplayDrone}
              id="cta-replay-drone"
              className="inline-flex items-center gap-2 rounded-full border border-[#F5EEDB]/35 bg-white/10 px-5 py-3 text-sm font-semibold text-[#FCF9F2] transition hover:bg-white/20"
            >
              <RotateCcw className="h-4 w-4" />
              Replay Drone Tour
            </button>
          </div>
        </div>

        {/* Stylized Illustrated Hillside Mini-Map Card + Logo Swap Note */}
        <div className="flex flex-col justify-between rounded-[2rem] border border-[#F5EEDB]/30 bg-[#F5EEDB] p-6 text-[#1E2224] shadow-2xl lg:col-span-5">
          <div>
            <div className="overflow-hidden rounded-2xl border border-[#1D3B2A]/15 bg-[#DCEAE3]">
              <svg viewBox="0 0 360 190" className="block h-auto w-full" aria-label="Stylized map of Palimbayan hillside location">
                <rect width="360" height="190" fill="#D4E8E0" />
                <path d="M0 130 Q100 95 210 120 T360 90 L360 190 L0 190 Z" fill="#59A84F" opacity="0.55" />
                <path d="M0 155 Q130 128 240 150 T360 135 L360 190 L0 190 Z" fill="#2F5D42" opacity="0.7" />
                {/* Winding road */}
                <path d="M-10 92 C70 96, 120 44, 195 72 C245 92, 280 122, 370 112" fill="none" stroke="#FCF9F2" strokeWidth="14" strokeLinecap="round" />
                <path d="M-10 92 C70 96, 120 44, 195 72 C245 92, 280 122, 370 112" fill="none" stroke="#6E7F89" strokeWidth="1.5" strokeDasharray="6 6" />
                {/* Lake dot */}
                <ellipse cx="264" cy="148" rx="44" ry="18" fill="#A8C8B9" stroke="#6C9B8A" strokeWidth="1.5" />
                {/* Cafe Pin */}
                <g transform="translate(198, 72)">
                  <circle cx="0" cy="0" r="20" fill="#EE7B73" opacity="0.28" />
                  <path d="M0 -28 C-11 -28 -18 -20 -18 -11 C-18 2 0 14 0 14 C0 14 18 2 18 -11 C18 -20 11 -28 0 -28 Z" fill="#D6333D" stroke="#FCF9F2" strokeWidth="2.5" />
                  <circle cx="0" cy="-11" r="6" fill="#FCF9F2" />
                </g>
                <text x="20" y="34" fill="#1D3B2A" fontSize="11" fontWeight="700">TTDI Hills</text>
                <text x="220" y="42" fill="#1D3B2A" fontSize="10" fontWeight="600">Jalan Palimbayan</text>
                <text x="242" y="152" fill="#1D3B2A" fontSize="9" fontWeight="700">Lake</text>
              </svg>
            </div>

            <div className="mt-5 flex items-center gap-3.5 rounded-2xl border border-[#1D3B2A]/12 bg-white p-3.5">
              <MascotLogo size={46} showSwapBadge={false} />
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-[#1D3B2A]">
                  {CAFE_CONFIG.brand.awardBadge}
                </p>
                <p className="text-[11px] leading-snug text-[#46544B]">
                  {CAFE_CONFIG.brand.logoSwapNote}.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-[11px] text-[#46544B]/80">
            Owner note: WhatsApp number, promo voucher code (<code className="font-mono font-semibold">{CAFE_CONFIG.reward.voucherCode}</code>), menu prices, and real photography paths live in{' '}
            <code className="rounded bg-[#1D3B2A]/10 px-1 py-0.5 font-mono">src/config/cafeData.ts</code>.
          </p>
        </div>
      </div>
    </div>
  );
}
