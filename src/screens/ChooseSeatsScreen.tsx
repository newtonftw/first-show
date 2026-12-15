import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Movie } from '../types';
import { BACK_ROW_SEATS, SEAT_ROWS } from '../data/mockData';

interface ChooseSeatsScreenProps {
  movie: Movie;
  dateLabel: string;
  timeLabel: string;
  onBack: () => void;
  onCompletePayment: (seats: string[], total: number) => void;
}

const PAYMENT_METHODS = ['G Pay', 'Apple Pay', 'Card'];

export const ChooseSeatsScreen: React.FC<ChooseSeatsScreenProps> = ({
  movie,
  dateLabel,
  timeLabel,
  onBack,
  onCompletePayment,
}) => {
  const [selectedSeats, setSelectedSeats] = useState<string[]>(['F5', 'F6']);
  const [paymentIndex, setPaymentIndex] = useState(0);

  const toggleSeat = (seatId: string, isTaken: boolean) => {
    if (isTaken) return;
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    );
  };

  const total = selectedSeats.length * movie.pricePerSeat;
  const sortedSeats = [...selectedSeats].sort();

  const renderSeatButton = (seatId: string, isTaken: boolean) => {
    const isSelected = selectedSeats.includes(seatId);
    return (
      <button
        key={seatId}
        type="button"
        disabled={isTaken}
        onClick={() => toggleSeat(seatId, isTaken)}
        aria-label={`Seat ${seatId} ${isTaken ? 'taken' : isSelected ? 'selected' : 'available'}`}
        className={`relative flex h-[22px] w-[26px] items-center justify-center rounded-t-[6px] rounded-b-[4px] border-b-[3px] transition-transform ${
          isTaken
            ? 'cursor-not-allowed bg-[#a7dc6c] border-[#7ab344] opacity-90'
            : isSelected
              ? 'bg-[#179628] border-[#0e6419] scale-105 shadow-[0_0_12px_rgba(23,150,40,0.65)]'
              : 'bg-[#e6e7e4] border-[#b2b5ae] hover:scale-105 hover:bg-white'
        }`}
      >
        <span
          className={`h-[9px] w-[14px] rounded-[2px] border ${
            isTaken
              ? 'border-[#6ca238]/60'
              : isSelected
                ? 'border-[#8dffdf]/60'
                : 'border-black/20'
          }`}
        />
      </button>
    );
  };

  return (
    <div className="relative flex min-h-full w-full flex-col justify-between overflow-hidden bg-[#191816]">
      {/* Header */}
      <div className="px-5 pt-5">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="flex size-10 items-center justify-center rounded-full border border-[#8dffdf]/40 bg-white/10 text-white transition hover:border-[#8dffdf]"
          >
            <ArrowLeft className="size-5" />
          </button>
          <h1 className="text-[18px] font-semibold text-white">Choose Seats</h1>
        </div>

        <div className="mt-4">
          <h2 className="text-[22px] font-bold text-white">{movie.title}</h2>
          <p className="mt-0.5 text-[12px] text-white/70">
            {dateLabel}  •  {timeLabel}  •  {movie.formats[0]}
          </p>
        </div>

        {/* Glowing Screen Arc */}
        <div className="mt-5 flex flex-col items-center">
          <svg viewBox="0 0 320 26" className="w-[88%] overflow-visible">
            <defs>
              <filter id="screenGlow" x="-20%" y="-80%" width="140%" height="260%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M 10 22 Q 160 -4 310 22"
              fill="none"
              stroke="#20c737"
              strokeWidth="4"
              strokeLinecap="round"
              filter="url(#screenGlow)"
            />
          </svg>
          <span className="-mt-1 text-[10px] tracking-[0.28em] text-white/60">
            SCREEN
          </span>
        </div>

        {/* Seat Grid */}
        <div className="mt-5 space-y-3.5">
          {SEAT_ROWS.map((r) => (
            <div key={r.row} className="flex items-center justify-between px-2">
              <div className="flex gap-2">
                {r.left.map((id) => renderSeatButton(id, r.taken.includes(id)))}
              </div>
              <div className="flex gap-2">
                {r.right.map((id) => renderSeatButton(id, r.taken.includes(id)))}
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between px-1 pt-3">
            {BACK_ROW_SEATS.seats.map((id) =>
              renderSeatButton(id, BACK_ROW_SEATS.taken.includes(id))
            )}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-5 flex items-center justify-around text-[11px] text-white/75">
          <div className="flex items-center gap-2">
            <span className="size-3.5 rounded-[4px] bg-white" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-3.5 rounded-[4px] bg-[#179628]" />
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-3.5 rounded-[4px] bg-[#a7dc6c]" />
            <span>Taken</span>
          </div>
        </div>

        {/* Selection Summary */}
        <div className="mt-5 border-t border-white/10 pt-4">
          <h3 className="text-[16px] font-semibold text-white">Select your seats</h3>
          <p className="text-[11px] text-white/60">Find your favorite view.</p>

          <div className="mt-3 flex items-end justify-between">
            <div>
              <p className="text-[11px] text-white/60">Your seats</p>
              <p className="text-[18px] font-semibold text-white">
                {sortedSeats.length > 0 ? sortedSeats.join(', ') : 'None'}
              </p>
              <p className="text-[11px] text-[#8dffdf]/85">
                {sortedSeats.length} standard {sortedSeats.length === 1 ? 'ticket' : 'tickets'}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-white/60">Total</p>
              <p className="text-[20px] font-bold text-white">₹{total.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Green Bottom Payment Arc */}
      <div className="relative mt-4 flex h-[142px] w-full flex-col items-center justify-end overflow-hidden pb-4">
        <div
          className="absolute -bottom-[150px] left-1/2 h-[290px] w-[460px] -translate-x-1/2 rounded-full border-t-2 border-[#8dffdf]/60 shadow-[0_-12px_40px_rgba(32,199,55,0.45)]"
          style={{
            background:
              'radial-gradient(circle at 50% 25%, #37b74a 0%, #1d6d29 55%, #113417 100%)',
          }}
        />

        <div className="relative z-10 flex w-full items-center justify-between px-6 pb-1">
          <button
            type="button"
            onClick={() => setPaymentIndex((i) => (i + PAYMENT_METHODS.length - 1) % PAYMENT_METHODS.length)}
            aria-label="Previous payment method"
            className="flex items-center gap-1 text-[10px] text-white/80 hover:text-white"
          >
            <ArrowUpRight className="size-4" />
            <span>Roll</span>
          </button>

          <div className="flex flex-col items-center">
            <button
              type="button"
              disabled={sortedSeats.length === 0}
              onClick={() => onCompletePayment(sortedSeats, total)}
              className="text-[24px] font-bold text-white transition hover:scale-105 disabled:opacity-50"
            >
              Pay ₹{total}
            </button>
            <button
              type="button"
              disabled={sortedSeats.length === 0}
              onClick={() => onCompletePayment(sortedSeats, total)}
              className="mt-1.5 flex h-[34px] items-center justify-center rounded-full border border-white/80 bg-[#191816]/90 px-5 text-[13px] font-semibold text-white shadow-lg transition hover:bg-black disabled:opacity-50"
            >
              {PAYMENT_METHODS[paymentIndex]}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPaymentIndex((i) => (i + 1) % PAYMENT_METHODS.length)}
            aria-label="Next payment method"
            className="flex items-center gap-1 text-[10px] text-white/80 hover:text-white"
          >
            <span>Change</span>
            <ArrowDownRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
