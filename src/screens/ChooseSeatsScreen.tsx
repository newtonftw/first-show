import React, { useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { Movie } from '../types';
import { BACK_ROW_SEATS, SEAT_ROWS } from '../data/mockData';

interface ChooseSeatsScreenProps {
  movie: Movie;
  dateLabel: string;
  timeLabel: string;
  onBack: () => void;
  onCompletePayment: (seats: string[], total: number) => void;
}

const SEAT_SVG_AVAILABLE = '/assets/75cf5eeb38a551b8.svg';
const SEAT_SVG_SELECTED = '/assets/39eef6a913b7fe5b.svg';
const SEAT_SVG_TAKEN = '/assets/ac2ba2587b79758c.svg';

export const ChooseSeatsScreen: React.FC<ChooseSeatsScreenProps> = ({
  movie,
  dateLabel,
  timeLabel,
  onBack,
  onCompletePayment,
}) => {
  const [selectedSeats, setSelectedSeats] = useState<string[]>(['F5', 'F6']);

  const toggleSeat = (seatId: string, isTaken: boolean) => {
    if (isTaken) return;
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    );
  };

  const sortedSeats = [...selectedSeats].sort();
  const total = sortedSeats.length * movie.pricePerSeat;

  const renderSeat = (seatId: string, isTaken: boolean, widthClass = 'w-[30px]') => {
    const isSelected = selectedSeats.includes(seatId);
    const src = isTaken
      ? SEAT_SVG_TAKEN
      : isSelected
        ? SEAT_SVG_SELECTED
        : SEAT_SVG_AVAILABLE;

    return (
      <button
        key={seatId}
        type="button"
        disabled={isTaken}
        onClick={() => toggleSeat(seatId, isTaken)}
        aria-label={`Seat ${seatId} ${isTaken ? 'taken' : isSelected ? 'selected' : 'available'}`}
        className={`relative h-[22px] ${widthClass} transition-transform ${
          isTaken ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-110 active:scale-95'
        }`}
      >
        <img alt="" className="absolute inset-0 block size-full max-w-none" src={src} />
      </button>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative h-[852px] w-full overflow-hidden bg-[#191816]"
        data-name="Choose Seat & Checkout"
        data-node-id="4:13"
      >
        {/* Top Navigation */}
        <div
          className="absolute left-[22px] top-[24px] h-[44px] w-[358px]"
          data-name="Top Navigation"
          data-node-id="4:175"
        >
          <p
            className="absolute left-1/2 top-[7px] -translate-x-1/2 font-bold text-[20px] leading-normal text-white whitespace-nowrap"
            data-node-id="4:173"
          >
            Choose Seats
          </p>
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="absolute left-0 top-0 size-[44px] cursor-pointer transition-transform hover:scale-105"
            data-name="Arrow Left Button"
            data-node-id="634:3686"
          >
            <img
              alt=""
              className="absolute inset-0 block size-full max-w-none"
              src="/assets/f2700294deec2c15.svg"
            />
          </button>
        </div>

        {/* Movie name & Date and Time */}
        <div
          className="absolute left-[26px] top-[90px]"
          data-name="Movie name & Date and TIme"
          data-node-id="7:354"
        >
          <p
            className="text-[25px] font-semibold leading-normal text-white whitespace-nowrap"
            data-node-id="6:29"
          >
            {movie.title}
          </p>
          <p
            className="mt-1 text-[14px] font-normal leading-normal text-[#d3d5cc] whitespace-pre"
            data-node-id="6:30"
          >
            {`${dateLabel}  •  ${timeLabel}  •  ${movie.formats[0] ?? '2D'}`}
          </p>
        </div>

        {/* Screen & Rows */}
        <div className="contents" data-name="Row & screen" data-node-id="13:3917">
          <div
            className="absolute left-1/2 top-[178px] h-[29px] w-[330px] -translate-x-1/2"
            data-name="Screen"
            data-node-id="4:187"
          >
            <div className="absolute inset-[-69.23%_-6.06%_-69.24%_-6.06%]">
              <img
                alt=""
                className="block size-full max-w-none"
                src="/assets/69699a4deba0f65b.svg"
              />
            </div>
          </div>

          <p
            className="absolute left-1/2 top-[190px] -translate-x-1/2 text-[10px] font-normal leading-normal text-[#b6b7ae] whitespace-nowrap"
            data-node-id="6:34"
          >
            S C R E E N
          </p>

          {/* Rows 1 - 5 */}
          {[252, 293, 333, 373, 415].map((topPx, rowIdx) => {
            const row = SEAT_ROWS[rowIdx];
            return (
              <div
                key={row.row}
                style={{ top: `${topPx}px` }}
                className="absolute inset-x-[44px] flex items-center justify-between"
              >
                <div className="flex items-center gap-[10px]">
                  {row.left.map((id, i) =>
                    renderSeat(id, row.taken.includes(id), i < 2 ? 'w-[29px]' : 'w-[30px]')
                  )}
                </div>
                <div className="flex items-center gap-[11px]">
                  {row.right.map((id) => renderSeat(id, row.taken.includes(id), 'w-[30px]'))}
                </div>
              </div>
            );
          })}

          {/* Row 6 (Back Row) */}
          <div
            className="absolute inset-x-[24px] top-[477px] flex items-center justify-between"
            data-name="Row 6"
            data-node-id="4:218"
          >
            {BACK_ROW_SEATS.seats.map((id, i) =>
              renderSeat(id, BACK_ROW_SEATS.taken.includes(id), i < 2 ? 'w-[29px]' : 'w-[30px]')
            )}
          </div>
        </div>

        {/* Seat Status Legend */}
        <div className="contents" data-name="Seat status" data-node-id="7:352">
          <div
            className="absolute left-[24px] top-[524px] size-[12px] rounded-[3px] bg-white"
            data-name="Available legend"
            data-node-id="7:342"
          />
          <p
            className="absolute left-[43px] top-[521px] text-[11px] font-normal text-[#b6b7ae] whitespace-nowrap"
            data-node-id="7:343"
          >
            Available
          </p>
          <div
            className="absolute left-[132px] top-[524px] size-[12px] rounded-[3px] bg-[#239931]"
            data-name="Selected legend"
            data-node-id="7:344"
          />
          <p
            className="absolute left-[151px] top-[521px] text-[11px] font-normal text-[#b6b7ae] whitespace-nowrap"
            data-node-id="7:345"
          >
            Selected
          </p>
          <div
            className="absolute left-[240px] top-[524px] size-[12px] rounded-[3px] bg-[#b5d97d]"
            data-name="Taken legend"
            data-node-id="7:346"
          />
          <p
            className="absolute left-[259px] top-[521px] text-[11px] font-normal text-[#b6b7ae] whitespace-nowrap"
            data-node-id="7:347"
          >
            Taken
          </p>
        </div>

        {/* Select your seats */}
        <div className="contents" data-name="Select your Seats" data-node-id="7:355">
          <p
            className="absolute left-[22px] top-[549px] text-[20px] font-medium text-white whitespace-nowrap"
            data-node-id="7:349"
          >
            Select your seats
          </p>
          <p
            className="absolute left-[22px] top-[579px] text-[12px] font-normal text-[#b6b7ae] whitespace-nowrap"
            data-node-id="7:350"
          >
            Find your favorite view.
          </p>
        </div>

        {/* Booking Summary */}
        <div
          className="absolute left-px top-[609px] h-[197px] w-[402px] overflow-clip"
          data-name="Booking summary"
          data-node-id="6:20"
        >
          <div
            className="absolute left-[26px] top-0 h-px w-[350px] bg-[#3c4031]"
            data-name="Summary divider"
            data-node-id="6:106"
          />
          <p
            className="absolute left-[26px] top-[18px] text-[12px] font-normal text-[#b6b7ae] whitespace-nowrap"
            data-node-id="6:107"
          >
            Your seats
          </p>
          <p
            className="absolute left-[26px] top-[40px] text-[20px] font-medium text-white whitespace-nowrap"
            data-node-id="6:108"
          >
            {sortedSeats.length > 0 ? sortedSeats.join(', ') : 'None'}
          </p>
          <p
            className="absolute left-[318px] top-[18px] text-[12px] font-normal text-[#b6b7ae] whitespace-nowrap"
            data-node-id="6:109"
          >
            Total
          </p>
          <p
            className="absolute right-[26px] top-[40px] text-[20px] font-semibold text-white whitespace-nowrap"
            data-node-id="6:110"
          >
            ₹{total.toFixed(2)}
          </p>
          <p
            className="absolute left-[26px] top-[78px] text-[12px] font-normal text-[#b6b7ae] whitespace-nowrap"
            data-node-id="6:111"
          >
            {sortedSeats.length} standard {sortedSeats.length === 1 ? 'ticket' : 'tickets'}
          </p>
        </div>

        {/* Buy Button 2 (Card Pay Rotating Wheel - Figma Motion 7:1718) */}
        <div
          className="absolute left-[-74px] top-[703px] h-[552px] w-[551px] overflow-visible pointer-events-none"
          data-node-id="7:1718"
        >
          <motion.div
            className="relative size-full"
            style={{
              transformOrigin: '50% 50%',
              '--motion-design-transform': 'initial',
              '--motion-design-transform-inverse': 'initial',
              '--motion-layout-transform': 'translate(0px)',
            } as React.CSSProperties}
            transformTemplate={(_, generated) =>
              `var(--motion-layout-transform, translate(0px)) ${generated === 'none' ? '' : generated}`
            }
            initial={{ rotate: 180 }}
            animate={{ rotate: [180, 360, 360] }}
            transition={{
              duration: 2,
              times: [0, 0.4956, 1],
              ease: [[0.5, 0, 0.5, 1], 'linear'],
              repeat: Infinity,
            }}
            data-motion-for="7:1718"
            data-name="Buy button 2"
          >
            <div
              className="absolute left-[calc(50%+0.5px)] top-[2px] size-[550px] -translate-x-1/2"
              data-node-id="7:1697"
            >
              <div className="absolute inset-[-16.36%]">
                <img
                  alt=""
                  className="block size-full max-w-none"
                  src="/assets/6e58903b6476305f.svg"
                />
              </div>
            </div>
            <div
              className="absolute left-[calc(50%+0.5px)] top-[2px] size-[550px] -translate-x-1/2"
              data-node-id="7:1698"
            >
              <div className="absolute inset-[-16.36%]">
                <img
                  alt=""
                  className="block size-full max-w-none"
                  src="/assets/6e58903b6476305f.svg"
                />
              </div>
            </div>
            <div
              className="absolute left-[calc(50%-0.5px)] top-[70px] h-[300px] w-[320px] -translate-x-1/2"
              data-node-id="7:1699"
            >
              <img
                alt=""
                className="absolute inset-0 block size-full max-w-none"
                src="/assets/a187f9b674fedeeb.svg"
              />
            </div>
            <div
              className="absolute left-[calc(50%-0.5px)] top-0 size-[550px] -translate-x-1/2"
              data-node-id="7:1700"
            >
              <img
                alt=""
                className="absolute inset-0 block size-full max-w-none"
                src="/assets/9fce705087c186f1.svg"
              />
            </div>
            <p
              className="absolute left-1/2 top-[13px] -translate-x-1/2 text-[36px] font-semibold leading-normal text-white whitespace-nowrap"
              data-node-id="7:1710"
            >
              Pay ₹{total}
            </p>
            <div
              className="absolute left-[245px] top-[77px] size-[55px]"
              data-name="mingcute:card-pay-line"
              data-node-id="7:1726"
            >
              <img
                alt="Card Pay"
                className="absolute inset-0 block size-full max-w-none"
                src="/assets/b24f5780a873861b.svg"
              />
            </div>
          </motion.div>
        </div>

        {/* Buy Button (G Pay Rotating Wheel - Figma Motion 7:407) */}
        <motion.div
          className="pointer-events-none absolute left-[-74px] top-[703px] grid h-[1104px] w-[551px] grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(4,minmax(0,1fr))]"
          style={{
            transformOrigin: '50% 50%',
            '--motion-design-transform': 'initial',
            '--motion-design-transform-inverse': 'initial',
            '--motion-layout-transform': 'translate(0px)',
          } as React.CSSProperties}
          transformTemplate={(_, generated) =>
            `var(--motion-layout-transform, translate(0px)) ${generated === 'none' ? '' : generated}`
          }
          initial={{ rotate: 0 }}
          animate={{ rotate: [0, 182.502, 182.502] }}
          transition={{
            duration: 2,
            times: [0, 0.4956, 1],
            ease: [[0.5, 0, 0.5, 1], 'linear'],
            repeat: Infinity,
          }}
          data-name="Buy Button"
          data-node-id="7:407"
        >
          <div
            className="relative col-1 row-3 aspect-[500/500] shrink-0 justify-self-stretch"
            data-node-id="7:358"
          >
            <img
              alt=""
              className="absolute inset-0 block size-full max-w-none"
              src="/assets/7ca64d415e49d975.svg"
            />
          </div>
          <div
            className="relative col-1 row-[1/span_2] shrink-0 self-stretch justify-self-stretch"
            data-node-id="7:359"
          >
            <div className="absolute inset-[-16.3%_-16.33%]">
              <img
                alt=""
                className="block size-full max-w-none"
                src="/assets/2fb7be0b68fc2ec5.svg"
              />
            </div>
          </div>
          <div
            className="relative col-1 row-4 aspect-[500/500] shrink-0 justify-self-stretch"
            data-node-id="7:1670"
          >
            <div className="absolute inset-[-16.36%_-16.33%]">
              <img
                alt=""
                className="block size-full max-w-none"
                src="/assets/fe017993f0528080.svg"
              />
            </div>
          </div>
          <div
            className="absolute left-[calc(50%-0.5px)] top-[70px] h-[300px] w-[320px] -translate-x-1/2"
            data-node-id="7:362"
          >
            <img
              alt=""
              className="absolute inset-0 block size-full max-w-none"
              src="/assets/20bb7b97d91f8450.svg"
            />
          </div>
          <p
            className="absolute left-1/2 top-[13px] -translate-x-1/2 text-[36px] font-semibold leading-normal text-white whitespace-nowrap"
            data-node-id="7:387"
          >
            Pay ₹{total}
          </p>
          <div
            className="absolute left-[210px] top-[67px] h-[71px] w-[126px]"
            data-name="Untitled design (5) 1"
            data-node-id="7:378"
          >
            <img
              alt="G Pay"
              className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
              src="/assets/06679da7c38b5361.png"
            />
          </div>
        </motion.div>

        {/* Diagonal Roll Arrows */}
        <div
          className="pointer-events-none absolute right-[40px] bottom-[34px] flex size-[26px] items-center justify-center"
          data-node-id="7:408"
        >
          <div className="size-[18px] -rotate-135">
            <img
              alt=""
              className="block size-full max-w-none"
              src="/assets/03f7b320cd61f8f7.svg"
            />
          </div>
        </div>
        <div
          className="pointer-events-none absolute left-[35px] bottom-[30px] flex size-[26px] items-center justify-center"
          data-node-id="7:410"
        >
          <div className="size-[18px] rotate-140">
            <img
              alt=""
              className="block size-full max-w-none"
              src="/assets/d0b101ab947c8a14.svg"
            />
          </div>
        </div>

        {/* Clickable Payment Overlay */}
        <button
          type="button"
          disabled={sortedSeats.length === 0}
          onClick={() => onCompletePayment(sortedSeats, total)}
          aria-label={`Pay ₹${total}`}
          className="absolute inset-x-0 bottom-0 z-20 h-[145px] cursor-pointer bg-transparent focus:outline-none disabled:cursor-not-allowed"
        />
      </div>
    </MotionConfig>
  );
};
