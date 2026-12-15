import React, { useState } from 'react';
import { Ticket, Bell, ShieldCheck, ChevronRight, LogOut } from 'lucide-react';
import { ScreenId } from '../types';

interface ProfileScreenProps {
  userName: string;
  userHandle: string;
  onNavigate: (screen: ScreenId) => void;
  onSignOut: () => void;
}

const ALL_GENRES = ['Sci-fi', 'Thriller', 'Action', 'Comedy', 'Horror', 'Drama'];

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  userName,
  userHandle,
  onNavigate,
  onSignOut,
}) => {
  const [favoriteGenres, setFavoriteGenres] = useState<string[]>(['Sci-fi', 'Thriller', 'Action']);
  const [managingGenres, setManagingGenres] = useState(false);

  const toggleGenre = (g: string) => {
    setFavoriteGenres((prev) =>
      prev.includes(g) ? prev.filter((item) => item !== g) : [...prev, g]
    );
  };

  return (
    <div className="flex flex-col px-5 pt-4 pb-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-medium tracking-[0.08em] text-[#8dffdf]">
            YOUR MOVIE WORLD
          </p>
          <h1 className="mt-1 text-[25px] font-semibold leading-tight text-[#f7f8f2]">
            My profile
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setManagingGenres(!managingGenres)}
          className="mt-3 text-[12px] font-medium text-[#8dffdf] hover:underline"
        >
          {managingGenres ? 'Done' : 'Edit profile'}
        </button>
      </div>

      {/* User Card */}
      <div className="mt-5 flex items-center gap-4">
        <div className="relative size-[82px] shrink-0 overflow-hidden rounded-full border-2 border-[#8dffdf]/80 shadow-[0_0_24px_rgba(141,255,223,0.2)]">
          <img
            src="/assets/4c2adb297b5f9426.png"
            alt={userName}
            className="size-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-[20px] font-bold text-white">{userName}</h2>
          <p className="text-[12px] text-white/60">{userHandle}</p>
          <span className="mt-2 inline-block rounded-full border border-[#8dffdf]/30 bg-[#1f3b2c] px-4 py-1 text-[11px] font-medium text-[#8dffdf]">
            Movie lover
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 divide-x divide-white/10 rounded-[18px] border border-white/15 bg-[#2a312c]/70 py-4 text-center">
        <div>
          <p className="text-[22px] font-bold text-[#8dffdf]">24</p>
          <p className="text-[10px] text-white/70">Movies watched</p>
        </div>
        <div>
          <p className="text-[22px] font-bold text-[#8dffdf]">12</p>
          <p className="text-[10px] text-white/70">Watchlist</p>
        </div>
        <div>
          <p className="text-[22px] font-bold text-[#8dffdf]">8</p>
          <p className="text-[10px] text-white/70">Reviews</p>
        </div>
      </div>

      {/* Favorite Genres */}
      <div className="mt-6 flex items-center justify-between">
        <h3 className="text-[15px] font-semibold text-white">Your favorite genres</h3>
        <button
          type="button"
          onClick={() => setManagingGenres(!managingGenres)}
          className="text-[12px] font-medium text-[#8dffdf] hover:underline"
        >
          {managingGenres ? 'Save' : 'Manage'}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2.5">
        {(managingGenres ? ALL_GENRES : favoriteGenres).map((g) => {
          const active = favoriteGenres.includes(g);
          return (
            <button
              key={g}
              type="button"
              onClick={() => managingGenres && toggleGenre(g)}
              className={`rounded-full border px-5 py-2 text-[12px] font-medium transition ${
                active
                  ? 'border-[#8dffdf]/40 bg-[#233a2d] text-[#8dffdf]'
                  : 'border-white/15 bg-white/5 text-white/60'
              }`}
            >
              {g}
            </button>
          );
        })}
      </div>

      {/* Account & preferences */}
      <h3 className="mt-6 text-[15px] font-semibold text-white">Account &amp; preferences</h3>
      <div className="mt-3 divide-y divide-white/10 rounded-[18px] border border-white/15 bg-[#2a312c]/65">
        <button
          type="button"
          onClick={() => onNavigate('tickets')}
          className="flex w-full items-center justify-between px-4 py-3.5 text-left transition hover:bg-white/5"
        >
          <div className="flex items-center gap-3.5">
            <Ticket className="size-5 text-[#8dffdf]" />
            <div>
              <p className="text-[14px] font-medium text-white">My bookings</p>
              <p className="text-[11px] text-white/60">Upcoming &amp; past tickets</p>
            </div>
          </div>
          <ChevronRight className="size-4 text-white/60" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('notifications')}
          className="flex w-full items-center justify-between px-4 py-3.5 text-left transition hover:bg-white/5"
        >
          <div className="flex items-center gap-3.5">
            <Bell className="size-5 text-[#8dffdf]" />
            <div>
              <p className="text-[14px] font-medium text-white">Notifications</p>
              <p className="text-[11px] text-white/60">Movie news &amp; reminders</p>
            </div>
          </div>
          <ChevronRight className="size-4 text-white/60" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('privacy')}
          className="flex w-full items-center justify-between px-4 py-3.5 text-left transition hover:bg-white/5"
        >
          <div className="flex items-center gap-3.5">
            <ShieldCheck className="size-5 text-[#8dffdf]" />
            <div>
              <p className="text-[14px] font-medium text-white">Privacy &amp; security</p>
              <p className="text-[11px] text-white/60">Keep your account safe</p>
            </div>
          </div>
          <ChevronRight className="size-4 text-white/60" />
        </button>
      </div>

      <button
        type="button"
        onClick={onSignOut}
        className="mt-6 flex items-center justify-center gap-2 py-2 text-[14px] font-medium text-white/80 transition hover:text-[#8dffdf]"
      >
        <LogOut className="size-4" />
        <span>Sign out</span>
      </button>
    </div>
  );
};
