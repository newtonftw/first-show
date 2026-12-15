import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ScanFace } from 'lucide-react';
import { ScreenId } from '../types';

interface LoginScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onLogin: (email: string) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigate, onLogin }) => {
  const [email, setEmail] = useState('alex.morgan@cinemapass.com');
  const [password, setPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email.trim() || 'alex.morgan@cinemapass.com');
  };

  return (
    <div
      className="flex min-h-full w-full flex-col justify-between px-5 py-8"
      style={{
        background:
          'radial-gradient(circle at 50% 25%, rgba(31, 69, 43, 0.45) 0%, #191816 68%)',
      }}
    >
      <div className="flex flex-col items-center">
        <div className="relative flex items-center justify-center py-2">
          <div className="absolute -left-2 size-[88px] rounded-full border border-[#8dffdf]/60 bg-black/30 shadow-[0_0_20px_rgba(141,255,223,0.2)]" />
          <h1
            className="relative text-[40px] font-extrabold tracking-tight text-transparent bg-clip-text"
            style={{
              backgroundImage: 'linear-gradient(180deg, #e7fff7 0%, #98b4aa 100%)',
              WebkitTextStroke: '1px rgba(141, 255, 223, 0.55)',
            }}
          >
            FirstShow
          </h1>
        </div>

        <h2 className="mt-3 text-[24px] font-bold text-white">Welcome Back</h2>
        <p className="mt-1 max-w-[280px] text-center text-[12px] leading-relaxed text-white/70">
          Sign in to access your booked tickets, rewards, and personalized showtimes.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 w-full rounded-[22px] border border-white/10 bg-[#232523]/85 p-5 shadow-2xl backdrop-blur-md"
        >
          <label className="block text-[13px] font-medium text-white/85">
            Email or Member ID
          </label>
          <div className="mt-2 flex h-[48px] items-center gap-2.5 rounded-[14px] border border-white/25 bg-gradient-to-b from-white/10 to-white/5 px-3.5 focus-within:border-[#8dffdf]">
            <Mail className="size-4 text-white/50" />
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@cinemapass.com"
              className="w-full bg-transparent text-[13px] text-white placeholder:text-white/40 focus:outline-none"
            />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <label className="text-[13px] font-medium text-white/85">Password</label>
            <button
              type="button"
              onClick={() => setNotice('Password reset link sent to your email.')}
              className="text-[11px] font-medium text-[#8dffdf] hover:underline"
            >
              Forget Password?
            </button>
          </div>
          <div className="mt-2 flex h-[48px] items-center gap-2.5 rounded-[14px] border border-white/25 bg-gradient-to-b from-white/10 to-white/5 px-3.5 focus-within:border-[#8dffdf]">
            <Lock className="size-4 text-white/50" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
              className="w-full bg-transparent text-[13px] text-white placeholder:text-white/40 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="text-white/50 hover:text-white"
            >
              {showPassword ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <label className="flex cursor-pointer items-center gap-2 text-[12px] text-white/80">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="size-4 accent-[#16962c] rounded"
              />
              Remember me
            </label>
            <button
              type="button"
              onClick={() => onLogin(email)}
              className="flex items-center gap-1.5 rounded-[10px] border border-[#2d7a40] bg-[#17321e] px-3 py-1.5 text-[12px] font-medium text-white transition hover:bg-[#1f4529]"
            >
              <ScanFace className="size-4 text-[#8dffdf]" />
              Face ID
            </button>
          </div>

          {notice && (
            <p className="mt-3 text-center text-[11px] text-[#8dffdf]">{notice}</p>
          )}

          <button
            type="submit"
            className="mt-5 h-[48px] w-full rounded-[14px] bg-[#36653e] text-[15px] font-semibold text-white shadow-lg transition hover:bg-[#41794b] active:scale-[0.99]"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 flex w-full items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-[10px] font-semibold tracking-wider text-white/50">
            OR CONTINUE WITH
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="mt-4 grid w-full grid-cols-3 gap-3">
          {['Apple', 'Google', 'Passkey'].map((provider) => (
            <button
              key={provider}
              type="button"
              onClick={() => onLogin(email)}
              className="flex h-[46px] items-center justify-center rounded-[12px] border border-white/10 bg-[#252725] text-[13px] font-medium text-white transition hover:border-[#8dffdf]/40 hover:bg-[#2d302d]"
            >
              {provider}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className="text-[12px] text-white/80">
          Don&apos;t have an account?{' '}
          <button
            type="button"
            onClick={() => onNavigate('signup')}
            className="font-semibold text-[#16c648] underline underline-offset-2"
          >
            Sign Up
          </button>
        </p>
        <p className="mt-2 text-[10px] text-[#8dffdf]/75">
          Protected by Firstshow Security • GDPR Compliant
        </p>
      </div>
    </div>
  );
};
