import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ScreenId } from '../types';

interface StartScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onNavigate }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onNavigate('login');
    }, 1800);
    return () => clearTimeout(timer);
  }, [onNavigate]);

  return (
    <div
      className="relative flex min-h-full w-full flex-col items-center justify-between px-8 py-14"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(31, 69, 43, 0.35) 0%, #191816 70%)',
      }}
    >
      <div />
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex flex-col items-center text-center"
      >
        <div className="relative flex items-center justify-center">
          <div className="absolute -inset-6 rounded-full bg-[#8dffdf]/15 blur-2xl" />
          <h1
            className="relative select-none text-[46px] font-extrabold tracking-tight text-transparent bg-clip-text"
            style={{
              backgroundImage: 'linear-gradient(180deg, #e7fff7 0%, #98b4aa 100%)',
              WebkitTextStroke: '1px rgba(141, 255, 223, 0.65)',
            }}
          >
            FirstShow
          </h1>
        </div>
        <p className="mt-3 text-[12px] tracking-[0.22em] uppercase text-[#8dffdf]/85">
          Your Next Great Escape
        </p>
      </motion.div>

      <div className="flex w-full flex-col gap-3">
        <button
          type="button"
          onClick={() => onNavigate('login')}
          className="h-[50px] w-full rounded-[16px] bg-[#8dffdf] text-[15px] font-semibold text-[#14271f] shadow-[0_0_24px_rgba(141,255,223,0.3)] transition hover:brightness-105 active:scale-[0.99]"
        >
          Get Started
        </button>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="h-[46px] w-full rounded-[16px] border border-white/15 bg-white/5 text-[14px] font-medium text-white/85 transition hover:bg-white/10"
        >
          Browse Movies as Guest
        </button>
      </div>
    </div>
  );
};
