import React, { useState } from 'react';
import {
  ArrowLeft,
  BellOff,
  Clock,
  QrCode,
  DoorOpen,
  Sparkles,
  Heart,
  Film,
  MapPin,
  Popcorn,
  Award,
} from 'lucide-react';
import { ToggleSwitch } from '../components/ToggleSwitch';

interface NotificationsScreenProps {
  onBack: () => void;
}

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({ onBack }) => {
  const [settings, setSettings] = useState({
    pauseAll: false,
    showtimeReminders: true,
    ticketReady: true,
    gateChanges: true,
    watchlistDrops: true,
    genreReleases: true,
    trailers: false,
    arrivalProximity: true,
    snacksCombos: true,
    clubRewards: false,
  });

  const setKey = (key: keyof typeof settings) => (val: boolean) =>
    setSettings((prev) => ({ ...prev, [key]: val }));

  return (
    <div className="flex flex-col px-5 pt-4 pb-6">
      <button
        type="button"
        onClick={onBack}
        aria-label="Go back"
        className="flex size-10 items-center justify-center rounded-full border border-[#8dffdf]/40 bg-white/10 text-white transition hover:border-[#8dffdf]"
      >
        <ArrowLeft className="size-5" />
      </button>

      <p className="mt-4 text-[10px] font-medium tracking-[0.08em] text-[#8dffdf]">
        MOVIE ALERTS
      </p>
      <h1 className="mt-1 text-[25px] font-semibold text-[#f7f8f2]">Notifications</h1>
      <p className="mt-1 text-[11px] leading-relaxed text-white/70">
        Stay updated on showtimes, ticket drops, and exclusive theatre perks.
      </p>

      {/* Pause All */}
      <div className="mt-4 flex items-center justify-between gap-3 rounded-[18px] border border-white/15 bg-[#2a312c]/70 px-4 py-3.5">
        <div className="flex items-center gap-3.5">
          <BellOff className="size-6 shrink-0 text-[#8dffdf]" />
          <div>
            <p className="text-[14px] font-semibold text-white">Pause All Notification</p>
            <p className="text-[10px] text-white/65">
              Temporarily mute all alerts and signals
            </p>
          </div>
        </div>
        <ToggleSwitch
          checked={settings.pauseAll}
          onChange={setKey('pauseAll')}
          ariaLabel="Pause All Notification"
        />
      </div>

      {/* Bookings & Showtimes */}
      <p className="mt-5 text-[11px] font-medium tracking-wider text-white/75">
        BOOKINGS &amp; SHOWTIMES
      </p>
      <div className="mt-2 divide-y divide-white/10 rounded-[18px] border border-white/15 bg-[#2a312c]/70">
        {[
          {
            key: 'showtimeReminders' as const,
            icon: Clock,
            title: 'Showtime Reminders',
            desc: '2 hours & 30 minutes before your booked movie begins',
          },
          {
            key: 'ticketReady' as const,
            icon: QrCode,
            title: 'Ticket Ready & QR Pass',
            desc: 'Instant prompt with fast wallet pass access at the gate',
          },
          {
            key: 'gateChanges' as const,
            icon: DoorOpen,
            title: 'Auditorium & Gate Changes',
            desc: 'Urgent notifications if screening room or seat details update',
          },
        ].map(({ key, icon: Icon, title, desc }) => (
          <div key={key} className="flex items-center justify-between gap-3 px-4 py-3.5">
            <div className="flex items-center gap-3.5">
              <Icon className="size-5 shrink-0 text-[#8dffdf]" />
              <div>
                <p className="text-[13px] font-semibold text-white">{title}</p>
                <p className="text-[10px] leading-snug text-white/65">{desc}</p>
              </div>
            </div>
            <ToggleSwitch
              checked={!settings.pauseAll && settings[key]}
              onChange={setKey(key)}
              ariaLabel={title}
            />
          </div>
        ))}
      </div>

      {/* Discovery & Pre-sales */}
      <p className="mt-5 text-[11px] font-medium tracking-wider text-white/75">
        DISCOVERY &amp; PRE-SALES
      </p>
      <div className="mt-2 divide-y divide-white/10 rounded-[18px] border border-white/15 bg-[#2a312c]/70">
        {[
          {
            key: 'watchlistDrops' as const,
            icon: Sparkles,
            title: 'Watchlist & Midnight Drops',
            desc: 'First access when reservations open for anticipated titles',
          },
          {
            key: 'genreReleases' as const,
            icon: Heart,
            title: 'Favorite Genre Releases',
            desc: 'Tailored picks for Sci-fi, Thriller, and Action',
          },
          {
            key: 'trailers' as const,
            icon: Film,
            title: 'Trailers & Cast Reveals',
            desc: 'Teaser alerts and director video commentary drops',
          },
        ].map(({ key, icon: Icon, title, desc }) => (
          <div key={key} className="flex items-center justify-between gap-3 px-4 py-3.5">
            <div className="flex items-center gap-3.5">
              <Icon className="size-5 shrink-0 text-[#8dffdf]" />
              <div>
                <p className="text-[13px] font-semibold text-white">{title}</p>
                <p className="text-[10px] leading-snug text-white/65">{desc}</p>
              </div>
            </div>
            <ToggleSwitch
              checked={!settings.pauseAll && settings[key]}
              onChange={setKey(key)}
              ariaLabel={title}
            />
          </div>
        ))}
      </div>

      {/* Cinema Experience & Perks */}
      <p className="mt-5 text-[13px] font-medium text-white/85">Cinema Experience &amp; Perks</p>
      <div className="mt-2 divide-y divide-white/10 rounded-[18px] border border-white/15 bg-[#2a312c]/70">
        {[
          {
            key: 'arrivalProximity' as const,
            icon: MapPin,
            title: 'Theatre Arrival Proximity',
            desc: 'Surfaces digital ticket when approaching cinema doors',
          },
          {
            key: 'snacksCombos' as const,
            icon: Popcorn,
            title: 'Snacks & Lounge Combos',
            desc: 'Flash 20% off popcorn and artisan beverage deals',
          },
          {
            key: 'clubRewards' as const,
            icon: Award,
            title: 'Cinema Club Rewards',
            desc: 'Alerts when credits expire or Gold Tier milestone is near',
          },
        ].map(({ key, icon: Icon, title, desc }) => (
          <div key={key} className="flex items-center justify-between gap-3 px-4 py-3.5">
            <div className="flex items-center gap-3.5">
              <Icon className="size-5 shrink-0 text-[#8dffdf]" />
              <div>
                <p className="text-[13px] font-semibold text-white">{title}</p>
                <p className="text-[10px] leading-snug text-white/65">{desc}</p>
              </div>
            </div>
            <ToggleSwitch
              checked={!settings.pauseAll && settings[key]}
              onChange={setKey(key)}
              ariaLabel={title}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
