import React, { useState } from 'react';
import { ArrowLeft, MoreVertical } from 'lucide-react';
import { Movie } from '../types';
import { DATES, SHOWTIMES } from '../data/mockData';

interface ReservationScreenProps {
  movie: Movie;
  initialDate: string;
  initialTime: string;
  onBack: () => void;
  onConfirmDateTime: (dateLabel: string, timeLabel: string) => void;
}

const ARCH_OFFSETS = ['translate-y-7', 'translate-y-3', 'translate-y-0', 'translate-y-3', 'translate-y-7'];

export const ReservationScreen: React.FC<ReservationScreenProps> = ({
  movie,
  initialDate,
  initialTime,
  onBack,
  onConfirmDateTime,
}) => {
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [selectedTime, setSelectedTime] = useState(initialTime);

  return (
    <div className="relative flex min-h-full w-full flex-col bg-[#191816]">
      {/* Poster Backdrop */}
      <div className="relative h-[430px] w-full shrink-0 overflow-hidden">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="size-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(25,24,22,0.25) 0%, rgba(25,24,22,0.1) 40%, rgba(25,24,22,0.92) 82%, #191816 100%)',
          }}
        />

        {/* Top Bar */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="flex size-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition hover:border-[#8dffdf]"
          >
            <ArrowLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="More options"
            className="flex size-11 items-center justify-center rounded-full border border-[#8dffdf]/40 bg-black/40 text-white backdrop-blur-md transition hover:border-[#8dffdf]"
          >
            <MoreVertical className="size-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div
        className="-mt-16 relative z-10 flex flex-1 flex-col justify-between px-6 pb-8"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(36, 75, 38, 0.45) 0%, #191816 70%)',
        }}
      >
        <div>
          <p className="text-center text-[14px] leading-relaxed text-white/90">
            {movie.synopsis}
          </p>

          <p className="mt-6 text-center text-[15px] font-medium text-white">
            Select date and time
          </p>

          {/* Arced Date Selector */}
          <div className="mt-6 flex items-end justify-between gap-2 pb-6">
            {DATES.map((d, idx) => {
              const label = `${d.day} ${d.num}`;
              const isActive = selectedDate === label;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDate(label)}
                  className={`flex flex-col items-center justify-center rounded-[12px] border border-[#8dffdf] transition-all ${
                    ARCH_OFFSETS[idx]
                  } ${
                    isActive
                      ? 'h-[98px] w-[68px] scale-105 shadow-[0_0_20px_rgba(141,255,223,0.28)]'
                      : 'h-[78px] w-[52px] opacity-90 hover:opacity-100'
                  }`}
                  style={{
                    backgroundImage: isActive
                      ? 'linear-gradient(125deg, rgba(52, 190, 69, 0.28) 20%, rgba(21, 39, 27, 0.65) 80%)'
                      : 'linear-gradient(132deg, rgb(137, 157, 44) 0%, rgb(25, 24, 22) 92%)',
                  }}
                >
                  <span className={isActive ? 'text-[15px] font-bold text-white' : 'text-[13px] text-white/90'}>
                    {d.day}
                  </span>
                  <span className={isActive ? 'text-[16px] font-bold text-white' : 'text-[14px] text-white/90'}>
                    {d.num}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Arced Time Selector */}
          <div className="mt-4 flex items-center justify-between gap-2 pb-4">
            {SHOWTIMES.map((time, idx) => {
              const isActive = selectedTime === time;
              return (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTime(time)}
                  className={`flex h-[40px] items-center justify-center rounded-[10px] border border-[#8dffdf] transition-all ${
                    ARCH_OFFSETS[idx]
                  } ${
                    isActive
                      ? 'w-[68px] font-bold text-white shadow-[0_0_16px_rgba(141,255,223,0.25)]'
                      : 'w-[52px] text-[13px] text-white/90'
                  }`}
                  style={{
                    backgroundImage:
                      'linear-gradient(135deg, rgb(137, 157, 44) 0%, rgb(25, 24, 22) 92%)',
                  }}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onConfirmDateTime(selectedDate, selectedTime)}
          className="mt-8 flex h-[56px] w-full items-center justify-center rounded-[20px] border border-[#34be45]/50 text-[16px] font-medium text-white shadow-xl transition hover:brightness-110 active:scale-[0.99]"
          style={{
            backgroundImage:
              'linear-gradient(144deg, rgba(52, 190, 69, 0.25) 26%, rgba(21, 39, 27, 0.35) 60%)',
          }}
        >
          Reservation
        </button>
      </div>
    </div>
  );
};
