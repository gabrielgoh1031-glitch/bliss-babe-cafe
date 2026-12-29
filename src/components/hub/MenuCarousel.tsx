import { useState } from 'react';
import { motion } from 'framer-motion';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../config/cafeData';
import type { MenuCategory } from '../../types/cafe';
import { soundEngine } from '../../utils/soundEngine';

export function MenuCarousel() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('coffee');

  const items = MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleSelect = (id: MenuCategory) => {
    soundEngine.playChime(659.25);
    setActiveCategory(id);
  };

  return (
    <div id="cafe-menu" className="scroll-mt-24">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#F7C5C2]">
            Crafted Fresh in the Hills
          </span>
          <h3 className="font-display mt-1 text-3xl font-semibold text-[#FCF9F2]">
            Signature Menu
          </h3>
        </div>
        <p className="text-xs text-[#DCE5DF]/80">
          * Prices & photos are placeholders — update cleanly inside <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px]">src/config/cafeData.ts</code>
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Menu Categories"
        className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1"
      >
        {MENU_CATEGORIES.map((cat) => {
          const isActive = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelect(cat.id)}
              id={`menu-tab-${cat.id}`}
              className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-bold transition ${
                isActive
                  ? 'bg-[#EE7B73] text-[#1E2224] shadow-md'
                  : 'border border-white/20 bg-white/10 text-[#FCF9F2] hover:bg-white/20'
              }`}
            >
              <span className="hidden sm:inline">{cat.label}</span>
              <span className="sm:hidden">{cat.shortLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06, duration: 0.35 }}
            className="flex flex-col overflow-hidden rounded-3xl border border-[#F5EEDB]/25 bg-[#FCF9F2] text-[#1E2224] shadow-xl"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
              {item.badge && (
                <span
                  className="absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#FCF9F2] shadow-md"
                  style={{ backgroundColor: item.highlightColor }}
                >
                  {item.badge}
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-display text-lg font-semibold leading-snug text-[#1D3B2A]">
                  {item.name}
                </h4>
                <span className="font-mono-num shrink-0 rounded-lg bg-[#F5EEDB] px-2.5 py-1 text-xs font-bold text-[#1D3B2A]">
                  {item.price}
                </span>
              </div>

              <p className="mt-2 flex-1 text-xs leading-relaxed text-[#46544B]">
                {item.description}
              </p>

              {item.tags && item.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#1D3B2A]/12 bg-[#F7C5C2]/30 px-2.5 py-0.5 text-[10px] font-semibold text-[#1D3B2A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
