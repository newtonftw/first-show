import React from 'react';
import { ScreenId } from '../types';

interface BottomNavProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

type NavItem = {
  id: ScreenId;
  label: string;
  icon: string;
  // Glyph size, from the Figma icon exports.
  iconW: number;
  iconH: number;
  // Slot size in the Figma icon row (home / location carry 10px padding).
  slotW: number;
  slotH: number;
};

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: '/assets/nav-home.svg', iconW: 36, iconH: 36, slotW: 56, slotH: 56 },
  { id: 'location', label: 'Location', icon: '/assets/nav-location.svg', iconW: 36, iconH: 36, slotW: 56, slotH: 56 },
  { id: 'movies', label: 'Movies', icon: '/assets/nav-grid.svg', iconW: 38, iconH: 38, slotW: 38, slotH: 38 },
  { id: 'tickets', label: 'Tickets', icon: '/assets/nav-ticket.svg', iconW: 43.2, iconH: 27, slotW: 54, slotH: 55 },
  { id: 'profile', label: 'Profile', icon: '/assets/nav-profile.svg', iconW: 42, iconH: 40, slotW: 42, slotH: 40 },
];

// The active ring is 80px, centered 12px below the top edge of the 90px bar.
// The icon row's center sits 39px below that edge, so the ring is raised 27px.
const RING_RAISE = 27;

export const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  const effectiveActive =
    activeScreen === 'mobile-ticket'
      ? 'tickets'
      : activeScreen === 'notifications' || activeScreen === 'privacy'
        ? 'profile'
        : activeScreen;

  return (
    <div className="sticky bottom-0 z-30 h-[90px] w-full shrink-0">
      {/* Base: full-width docked bar (Figma: 402x90, mint 30% border). The Figma fill is a
          white 60% overlay-blend layer; blend modes don't reach the screen behind this
          stacking context, so the same dark frosted-glass result is painted directly. */}
      <div
        className="absolute inset-0 border border-[#8dffdf]/30 backdrop-blur-xl"
        style={{
          background:
            'linear-gradient(180deg, rgba(58, 64, 58, 0.78) 0%, rgba(30, 36, 31, 0.96) 100%)',
        }}
      />

      {/* Icon row (Figma: gap 20, top 11px inside the bar) */}
      <div className="absolute left-1/2 top-[11px] flex -translate-x-1/2 items-center gap-[20px]">
        {NAV_ITEMS.map(({ id, label, icon, iconW, iconH, slotW, slotH }) => {
          const isActive = effectiveActive === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              className="group relative flex shrink-0 items-center justify-center focus:outline-none"
              style={{ width: slotW, height: slotH }}
            >
              {isActive && (
                <>
                  {/* Active ring (92x92 export; the circle center is at 46,40) */}
                  <img
                    src="/assets/nav-active-ring.svg"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute h-[92px] w-[92px] max-w-none"
                    style={{
                      left: `calc(50% - 46px)`,
                      top: `calc(50% - ${40 + RING_RAISE}px)`,
                    }}
                  />
                  <img
                    src={icon}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute max-w-none"
                    style={{
                      width: iconW,
                      height: iconH,
                      left: `calc(50% - ${iconW / 2}px)`,
                      top: `calc(50% - ${iconH / 2 + RING_RAISE}px)`,
                    }}
                  />
                </>
              )}

              <img
                src={icon}
                alt=""
                aria-hidden="true"
                className={`max-w-none transition-opacity ${
                  isActive ? 'opacity-0' : 'group-hover:opacity-80'
                }`}
                style={{ width: iconW, height: iconH }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};
