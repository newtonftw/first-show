import React from 'react';
import { Home, MapPin, LayoutGrid, Ticket, User } from 'lucide-react';
import { ScreenId } from '../types';

interface BottomNavProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

const NAV_ITEMS: { id: ScreenId; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'location', label: 'Location', icon: MapPin },
  { id: 'movies', label: 'Movies', icon: LayoutGrid },
  { id: 'tickets', label: 'Tickets', icon: Ticket },
  { id: 'profile', label: 'Profile', icon: User },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  const effectiveActive =
    activeScreen === 'mobile-ticket'
      ? 'tickets'
      : activeScreen === 'notifications' || activeScreen === 'privacy'
        ? 'profile'
        : activeScreen;

  return (
    <div className="sticky bottom-0 z-30 w-full px-3 pb-3 pt-2 pointer-events-none">
      <div
        className="pointer-events-auto relative mx-auto flex h-[74px] w-full items-center justify-around rounded-[34px] border border-[#8dffdf]/25 px-3 shadow-[0_-8px_32px_rgba(0,0,0,0.6)] backdrop-blur-xl"
        style={{
          background:
            'linear-gradient(180deg, rgba(60, 64, 60, 0.72) 0%, rgba(36, 42, 37, 0.92) 100%)',
        }}
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = effectiveActive === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-label={label}
              className="group relative flex flex-col items-center justify-center focus:outline-none"
            >
              {isActive ? (
                <div
                  className="-mt-7 flex size-[62px] items-center justify-center rounded-full border border-[#8dffdf]/70 shadow-[0_0_24px_rgba(141,255,223,0.35)] transition-transform duration-200"
                  style={{
                    background:
                      'radial-gradient(circle at 35% 30%, rgba(110, 120, 114, 0.85), rgba(38, 44, 40, 0.95))',
                  }}
                >
                  <Icon className="size-6 text-white stroke-[2.2]" />
                </div>
              ) : (
                <div className="flex size-11 items-center justify-center rounded-full text-white/80 transition-colors group-hover:text-[#8dffdf]">
                  <Icon className="size-6 stroke-[1.9]" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
