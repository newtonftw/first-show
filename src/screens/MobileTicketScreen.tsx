import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { TicketBooking } from '../types';

interface MobileTicketScreenProps {
  bookings: TicketBooking[];
  selectedBookingId: string;
  onBack: () => void;
}

// Ticket silhouette (with side notches) used to clip the poster and info panel.
const TICKET_MASK_STYLE: React.CSSProperties = {
  maskImage: 'url(/assets/f51a9c3e11f49b6a.svg)',
  WebkitMaskImage: 'url(/assets/f51a9c3e11f49b6a.svg)',
  maskSize: '250px 450px',
  WebkitMaskSize: '250px 450px',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
  maskMode: 'alpha',
};

// Seat labels: the row letter is 20px Medium, the seat number is 16px Bold.
const SeatLabel: React.FC<{ seats: string[] }> = ({ seats }) => (
  <p className="whitespace-nowrap text-[20px] font-medium leading-normal text-black">
    {seats.map((seat, i) => (
      <React.Fragment key={seat}>
        {i > 0 && ', '}
        {seat.charAt(0)}
        <span className="text-[16px] font-bold">{seat.slice(1)}</span>
      </React.Fragment>
    ))}
  </p>
);

export const MobileTicketScreen: React.FC<MobileTicketScreenProps> = ({
  bookings,
  selectedBookingId,
  onBack,
}) => {
  const [activeIndex, setActiveIndex] = useState(() => {
    const selectedIndex = bookings.findIndex((booking) => booking.id === selectedBookingId);
    return selectedIndex === -1 ? 0 : selectedIndex;
  });
  const ticket = bookings[activeIndex] ?? bookings[0];
  const dotCount = Math.max(3, bookings.length);

  return (
    <div className="relative flex min-h-full w-full flex-col items-center overflow-hidden bg-[#191816] px-[26px] pt-5 pb-8">
      {/* Bottom glows */}
      <img
        src="/assets/cd47faeaecf5ced9.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[20px] -left-[21px] h-[166px] w-[189px] max-w-none"
      />
      <img
        src="/assets/c2cf68f90c673867.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-[8px] bottom-[63px] h-[166px] w-[189px] max-w-none"
      />

      {/* Top navigation */}
      <div className="relative z-10 flex h-[44px] w-full items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="relative flex size-[44px] items-center justify-center transition active:scale-95"
        >
          <img
            src="/assets/f62cd15b361426fe.svg"
            alt=""
            className="absolute inset-0 size-full max-w-none"
          />
          <ArrowLeft className="relative size-6 text-white" strokeWidth={2.5} />
        </button>

        <h1 className="text-[20px] font-bold leading-normal text-white">
          Mobile Ticket
        </h1>

        <button
          type="button"
          aria-label="Ticket options"
          className="relative flex size-[44px] items-center justify-center transition active:scale-95"
        >
          <img
            src="/assets/f62cd15b361426fe.svg"
            alt=""
            className="absolute inset-0 size-full max-w-none"
          />
          <img
            src="/assets/24ca2ff1a0373e44.svg"
            alt=""
            className="relative size-[15px] max-w-none"
          />
        </button>
      </div>

      <p className="relative z-10 mt-[25px] text-center text-[14px] leading-normal text-white">
        Once you buy a movie ticket
        <br />
        simply scan the barcode.
      </p>

      {/* Mobile ticket */}
      {ticket && (
        <div className="relative z-10 mt-8 h-[450px] w-[250px] shrink-0">
          {/* Mint outline */}
          <div className="absolute inset-0">
            <div className="absolute inset-[-0.44%_-0.8%]">
              <img
                src="/assets/29ee3d1523714562.svg"
                alt=""
                className="block size-full max-w-none"
              />
            </div>
          </div>

          {/* Poster + frosted info panel, clipped to the ticket shape */}
          <div className="absolute inset-0 overflow-hidden" style={TICKET_MASK_STYLE}>
            <img
              src={ticket.posterUrl}
              alt={ticket.movieTitle}
              width={250}
              height={450}
              className="absolute inset-0 size-full max-w-none object-cover"
            />
            <div className="absolute left-0 top-[322px] h-[129px] w-full bg-white/60 backdrop-blur-[20px]">
              <img
                src={ticket.barcodeUrl}
                alt="Ticket barcode"
                className="pointer-events-none absolute left-[10px] top-[44px] h-[102px] w-[231px] max-w-none object-cover"
              />
            </div>
            <img
              src="/assets/36b6a8c675c2a0ff.svg"
              alt=""
              aria-hidden="true"
              className="absolute left-[24.5px] top-[323px] h-[2px] w-[207.5px] max-w-none"
            />
          </div>

          {/* Movie name, date and time, seats */}
          <div className="absolute inset-x-0 top-[324px] flex flex-col items-center">
            <p className="whitespace-nowrap text-[16px] font-semibold leading-normal text-black">
              {ticket.movieTitle}
            </p>
            <p className="whitespace-pre text-[12px] leading-normal text-[#292929]">
              {`${ticket.dateLabel}  •  ${ticket.timeLabel}  •  ${ticket.format}`}
            </p>
            <div className="mt-[1px]">
              <SeatLabel seats={ticket.seats} />
            </div>
          </div>
        </div>
      )}

      {/* Pagination dots */}
      <div className="relative z-10 mt-[34px] flex items-center justify-center gap-[6px]">
        {Array.from({ length: dotCount }).map((_, i) => {
          const booking = bookings[i];
          return (
            <button
              key={booking?.id ?? `placeholder-${i}`}
              type="button"
              aria-label={`View ticket ${i + 1}`}
              disabled={!booking}
              onClick={() => booking && setActiveIndex(i)}
              className={`size-[8px] rounded-full transition ${
                i === activeIndex ? 'bg-white/85' : 'bg-white/40'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};
