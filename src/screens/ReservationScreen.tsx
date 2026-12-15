import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, MoreVertical } from 'lucide-react';
import { Movie } from '../types';
import { DATES, SHOWTIMES } from '../data/mockData';

interface ReservationScreenProps {
  movie: Movie;
  initialDate?: string | null;
  initialTime?: string | null;
  onBack: () => void;
  onConfirmDateTime: (dateLabel: string, timeLabel: string) => void;
}

const ARCH_OFFSETS = [28, 12, 0, 12, 28];

export const ReservationScreen: React.FC<ReservationScreenProps> = ({
  movie,
  initialDate = null,
  initialTime = null,
  onBack,
  onConfirmDateTime,
}) => {
  const [selectedDate, setSelectedDate] = useState<string | null>(initialDate);
  const [selectedTime, setSelectedTime] = useState<string | null>(initialTime);

  const canReserve = Boolean(selectedDate && selectedTime);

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

          {/* Arced Date Selector (0.6s EASE_OUT Smart Animate) */}
          <div className="mt-6 flex items-end justify-between gap-2 pb-6">
            {DATES.map((d, idx) => {
              const label = `${d.day} ${d.num}`;
              const isActive = selectedDate === label;
              return (
                <motion.button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDate(label)}
                  animate={{
                    y: ARCH_OFFSETS[idx],
                    scale: isActive ? 1.06 : 1,
                  }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className={`flex flex-col items-center justify-center rounded-[12px] border border-[#8dffdf] ${
                    isActive
                      ? 'h-[98px] w-[68px] shadow-[0_0_20px_rgba(141,255,223,0.3)]'
                      : 'h-[78px] w-[52px] opacity-90 hover:opacity-100'
                  }`}
                  style={{
                    backgroundImage: isActive
                      ? 'linear-gradient(125deg, rgba(52, 190, 69, 0.35) 20%, rgba(21, 39, 27, 0.7) 80%)'
                      : 'linear-gradient(132deg, rgb(137, 157, 44) 0%, rgb(25, 24, 22) 92%)',
                  }}
                >
                  <span className={isActive ? 'text-[15px] font-bold text-white' : 'text-[13px] text-white/90'}>
                    {d.day}
                  </span>
                  <span className={isActive ? 'text-[16px] font-bold text-white' : 'text-[14px] text-white/90'}>
                    {d.num}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Arced Time Selector (0.6s EASE_IN Smart Animate) */}
          <div className="mt-4 flex items-center justify-between gap-2 pb-4">
            {SHOWTIMES.map((time, idx) => {
              const isActive = selectedTime === time;
              return (
                <motion.button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTime(time)}
                  animate={{
                    y: ARCH_OFFSETS[idx],
                    scale: isActive ? 1.08 : 1,
                  }}
                  transition={{ duration: 0.6, ease: 'easeIn' }}
                  className={`flex h-[40px] items-center justify-center rounded-[10px] border border-[#8dffdf] ${
                    isActive
                      ? 'w-[68px] font-bold text-white shadow-[0_0_18px_rgba(141,255,223,0.3)]'
                      : 'w-[52px] text-[13px] text-white/90'
                  }`}
                  style={{
                    backgroundImage: isActive
                      ? 'linear-gradient(125deg, rgba(52, 190, 69, 0.35) 20%, rgba(21, 39, 27, 0.7) 80%)'
                      : 'linear-gradient(135deg, rgb(137, 157, 44) 0%, rgb(25, 24, 22) 92%)',
                  }}
                >
                  {time}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Reservation CTA slides in once date & time are selected */}
        <div className="mt-8 h-[56px]">
          <AnimatePresence>
            {canReserve && selectedDate && selectedTime ? (
              <motion.button
                key="reserve-btn"
                type="button"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                onClick={() => onConfirmDateTime(selectedDate, selectedTime)}
                className="flex h-[56px] w-full items-center justify-center rounded-[20px] border border-[#34be45]/60 text-[16px] font-medium text-white shadow-xl transition hover:brightness-110 active:scale-[0.99]"
                style={{
                  backgroundImage:
                    'linear-gradient(144deg, rgba(52, 190, 69, 0.3) 26%, rgba(21, 39, 27, 0.45) 60%)',
                }}
              >
                Reservation
              </motion.button>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.55 }}
                exit={{ opacity: 0 }}
                className="pt-4 text-center text-[12px] text-white"
              >
                Tap a date and showtime to continue
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
