import React, { useState } from 'react';
import { ArrowLeft, MoreVertical } from 'lucide-react';
import { TicketBooking } from '../types';

interface MobileTicketScreenProps {
  bookings: TicketBooking[];
  onBack: () => void;
}

export const MobileTicketScreen: React.FC<MobileTicketScreenProps> = ({
  bookings,
  onBack,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const ticket = bookings[activeIndex] ?? bookings[0];

  return (
    <div
      className="flex min-h-full w-full flex-col justify-between px-5 pt-5 pb-6"
      style={{
        background:
          'radial-gradient(circle at 50% 85%, rgba(56, 86, 48, 0.55) 0%, #191816 65%)',
      }}
    >
      <div>
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="flex size-10 items-center justify-center rounded-full border border-[#8dffdf]/40 bg-white/10 text-white transition hover:border-[#8dffdf]"
          >
            <ArrowLeft className="size-5" />
          </button>
          <h1 className="text-[18px] font-semibold text-white">Mobile Ticket</h1>
          <button
            type="button"
            aria-label="Ticket options"
            className="flex size-10 items-center justify-center rounded-full border border-[#8dffdf]/40 bg-white/10 text-white"
          >
            <MoreVertical className="size-5" />
          </button>
        </div>

        <p className="mx-auto mt-6 max-w-[230px] text-center text-[13px] leading-snug text-white/85">
          Once you buy a movie ticket simply scan the barcode.
        </p>

        {/* Perforated Ticket Card */}
        {ticket && (
          <div className="mx-auto mt-6 w-[276px] overflow-hidden rounded-[26px] border border-[#8dffdf]/55 bg-[#202320] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
            <div className="relative h-[300px] w-full">
              <img
                src={ticket.posterUrl}
                alt={ticket.movieTitle}
                className="size-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#c9ccc8] to-transparent" />
            </div>

            {/* Perforation Notch Divider */}
            <div className="relative flex items-center bg-[#c9ccc8] px-4 py-1">
              <div className="-ml-7 size-6 rounded-full bg-[#191816]" />
              <div className="mx-2 flex-1 border-t-2 border-dashed border-[#6b706b]" />
              <div className="-mr-7 size-6 rounded-full bg-[#191816]" />
            </div>

            <div className="bg-[#c9ccc8] px-5 pt-1 pb-5 text-center text-[#141614]">
              <h2 className="text-[17px] font-bold">{ticket.movieTitle}</h2>
              <p className="mt-0.5 text-[11px] font-medium text-[#2f342f]">
                {ticket.dateLabel}  •  {ticket.timeLabel}  •  {ticket.format}
              </p>
              <p className="mt-1.5 text-[18px] font-bold tracking-wide">
                {ticket.seats.join(', ')}
              </p>

              <div className="mt-3 overflow-hidden rounded-[8px] bg-[#c9ccc8] px-2">
                <img
                  src={ticket.barcodeUrl}
                  alt="Ticket barcode"
                  className="mx-auto h-[58px] w-full object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        )}

        {/* Carousel Dots */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {bookings.map((b, i) => (
            <button
              key={b.id}
              type="button"
              aria-label={`View ticket ${i + 1}`}
              onClick={() => setActiveIndex(i)}
              className={`size-2 rounded-full transition ${
                i === activeIndex ? 'bg-[#8dffdf] w-4' : 'bg-white/35'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
