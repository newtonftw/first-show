import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { TicketBooking, TicketTab } from '../types';

interface TicketsDashboardScreenProps {
  bookings: TicketBooking[];
  tab: TicketTab;
  onTabChange: (tab: TicketTab) => void;
  onViewTicket: (bookingId: string) => void;
}

export const TicketsDashboardScreen: React.FC<TicketsDashboardScreenProps> = ({
  bookings,
  tab,
  onTabChange,
  onViewTicket,
}) => {
  const [helpShown, setHelpShown] = useState(false);

  const upcomingCount = bookings.filter((b) => b.status === 'upcoming').length;
  const totalSeats = bookings
    .filter((b) => b.status === 'upcoming')
    .reduce((acc, b) => acc + b.seats.length, 0);

  const visibleBookings = bookings.filter((b) => b.status === tab);
  const isPastTab = tab === 'past';

  return (
    <div className="flex flex-col px-5 pt-4 pb-6">
      <p className="text-[10px] font-medium tracking-[0.08em] text-[#8dffdf]">
        YOUR CINEMA, AT A GLANCE
      </p>
      <h1 className="mt-1 text-[25px] font-semibold leading-tight text-[#f7f8f2]">
        My tickets
      </h1>
      <p className="mt-0.5 text-[12px] text-white/65">Your next escape is booked.</p>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-[16px] border border-white/15 bg-[#2a312c]/70 p-3.5">
          <p className="text-[22px] font-bold text-[#8dffdf]">
            {isPastTab ? '11' : String(upcomingCount).padStart(2, '0')}
          </p>
          <p className="text-[11px] text-white/75">
            {isPastTab ? 'Past booking' : 'Upcoming booking'}
          </p>
        </div>
        <div className="rounded-[16px] border border-white/15 bg-[#2a312c]/70 p-3.5">
          <p className="text-[22px] font-bold text-[#8dffdf]">
            {isPastTab ? '43' : String(totalSeats).padStart(2, '0')}
          </p>
          <p className="text-[11px] text-white/75">
            {isPastTab ? 'Full show hours' : 'Seats reserved'}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-4 grid grid-cols-3 rounded-[20px] bg-[#242624] p-1">
        {(
          [
            { id: 'upcoming', label: `Upcoming (${upcomingCount})` },
            { id: 'past', label: 'Past' },
            { id: 'cancelled', label: 'Cancelled' },
          ] as const
        ).map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onTabChange(t.id)}
              aria-pressed={active}
              className={`h-[40px] rounded-[20px] text-[11px] font-semibold transition ${
                active
                  ? t.id === 'cancelled'
                    ? 'bg-[#ff3b43] text-[#190d0d]'
                    : 'bg-[#8dffdf] text-[#14271f]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Ticket Cards */}
      <div className="mt-4 space-y-4">
        {visibleBookings.length === 0 ? (
          <div className="rounded-[18px] border border-white/10 bg-white/5 p-6 text-center text-[13px] text-white/65">
            No {tab} tickets yet.
          </div>
        ) : (
          visibleBookings.map((booking) => (
            <div
              key={booking.id}
              className="overflow-hidden rounded-[22px] border border-white/15 bg-[#28302a]/85 shadow-xl"
            >
              <div className="relative h-[130px] w-full">
                <img
                  src={booking.cardImageUrl ?? booking.posterUrl}
                  alt={booking.movieTitle}
                  className="size-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#28302a] via-black/30 to-transparent" />
                {booking.status === 'upcoming' && (
                  <span className="absolute left-3.5 top-3 rounded-full bg-[#078d37] px-3 py-1 text-[9px] font-bold tracking-wider text-white">
                    CONFIRMED
                  </span>
                )}
                <div className="absolute inset-x-4 bottom-2.5">
                  <h2 className="text-[19px] font-bold text-white">{booking.movieTitle}</h2>
                  <p className="text-[11px] text-white/80">
                    {booking.genresLabel}  /  {booking.format}
                  </p>
                </div>
              </div>

              <div className="px-4 pt-3 pb-4">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <p className="text-[9px] tracking-wider text-white/50">DATE</p>
                    <p className="mt-0.5 text-[14px] font-semibold text-white">
                      {booking.dateLabel}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] tracking-wider text-white/50">SHOWTIME</p>
                    <p className="mt-0.5 text-[14px] font-semibold text-white">
                      {booking.timeLabel}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] tracking-wider text-white/50">SEATS</p>
                    <p className="mt-0.5 text-[14px] font-semibold text-white">
                      {booking.seats.join(', ')}
                    </p>
                  </div>
                </div>

                {booking.status === 'past' ? (
                  <div className="mt-3 flex items-center gap-2 text-[11px] text-white/65">
                    <span>
                      {booking.seats.length} {booking.seats.length === 1 ? 'ticket' : 'tickets'}
                    </span>
                    <span aria-label={`${booking.rating ?? 0} out of 5 stars`} className="flex gap-0.5">
                      {Array.from({ length: booking.rating ?? 0 }, (_, index) => (
                        <Star
                          key={index}
                          aria-hidden="true"
                          className="size-5 fill-[#20c94a] text-[#20c94a]"
                        />
                      ))}
                    </span>
                  </div>
                ) : booking.status === 'upcoming' ? (
                  <p className="mt-3 text-[11px] text-white/65">
                    {booking.seats.length} {booking.seats.length === 1 ? 'ticket' : 'tickets'}  •  Keep your ticket ready at the entrance
                  </p>
                ) : (
                  <p className="mt-3 text-[11px] text-white/65">
                    {booking.seats.length} {booking.seats.length === 1 ? 'ticket' : 'tickets'}
                  </p>
                )}

                <div className="my-3.5 border-t border-dashed border-white/20" />

                {booking.status === 'cancelled' ? (
                  <button
                    type="button"
                    disabled
                    className="h-[44px] w-full cursor-not-allowed rounded-[22px] bg-[#ff3b43] text-[14px] font-semibold text-[#190d0d]"
                  >
                    Cancelled
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onViewTicket(booking.id)}
                      className="h-[44px] w-full rounded-[22px] bg-[#8dffdf] text-[14px] font-semibold text-[#14271f] shadow-[0_0_20px_rgba(141,255,223,0.25)] transition hover:brightness-105"
                    >
                      View ticket
                    </button>
                    <p className="mt-2.5 text-center text-[10px] text-white/60">
                      {booking.status === 'past'
                        ? 'Your past booking is saved.'
                        : 'Your booking is saved and ready to go.'}
                    </p>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer Help */}
      <div className="mt-5">
        <h3 className="text-[15px] font-semibold text-white">All set for movie night</h3>
        <p className="mt-0.5 text-[11px] text-white/65">
          Find your booking details in one place.
        </p>

        <div className="mt-3 flex items-center justify-between rounded-[16px] border border-white/10 bg-[#252826] px-4 py-3">
          <span className="text-[12px] text-white/80">
            {helpShown
              ? 'Support is available 24/7 at help@firstshow.app'
              : 'Need a hand with your tickets?'}
          </span>
          <button
            type="button"
            onClick={() => setHelpShown(!helpShown)}
            className="text-[12px] font-semibold text-[#8dffdf] hover:underline"
          >
            {helpShown ? 'Close' : 'Get help'}
          </button>
        </div>
      </div>
    </div>
  );
};
