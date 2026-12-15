import React, { useState } from 'react';
import { User, Mail, Smartphone, Lock, Eye, EyeOff, Video } from 'lucide-react';
import { ScreenId } from '../types';
import { ToggleSwitch } from '../components/ToggleSwitch';

interface SignUpScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onSignUp: (name: string, email: string) => void;
}

export const SignUpScreen: React.FC<SignUpScreenProps> = ({ onNavigate, onSignUp }) => {
  const [name, setName] = useState('Evelyn Vance');
  const [email, setEmail] = useState('evelyn@cinemapass.com');
  const [phone, setPhone] = useState('7893090812');
  const [password, setPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [imaxAlerts, setImaxAlerts] = useState(true);
  const [agreed, setAgreed] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    onSignUp(name.trim() || 'Evelyn Vance', email.trim() || 'evelyn@cinemapass.com');
  };

  return (
    <div
      className="flex min-h-full w-full flex-col justify-between px-5 py-7"
      style={{
        background:
          'radial-gradient(circle at 50% 20%, rgba(31, 69, 43, 0.35) 0%, #191816 68%)',
      }}
    >
      <div>
        <h1 className="text-[24px] font-bold leading-tight text-white">
          Experience Cinema Reimagined
        </h1>
        <p className="mt-1.5 text-[11px] leading-relaxed text-white/65">
          Join Firstshow for instant seat reservations, curated film perks, and zero digital booking fees.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <div>
            <label className="text-[13px] font-medium text-white/85">Full Name</label>
            <div className="mt-1.5 flex h-[46px] items-center gap-2.5 rounded-[14px] border border-white/25 bg-gradient-to-b from-white/10 to-white/5 px-3.5 focus-within:border-[#8dffdf]">
              <User className="size-4 text-[#8dffdf]" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Evelyn Vance.."
                className="w-full bg-transparent text-[13px] text-white placeholder:text-white/40 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[13px] font-medium text-white/85">Email Address</label>
            <div className="mt-1.5 flex h-[46px] items-center gap-2.5 rounded-[14px] border border-white/25 bg-gradient-to-b from-white/10 to-white/5 px-3.5 focus-within:border-[#8dffdf]">
              <Mail className="size-4 text-[#8dffdf]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@cinemapass.com.."
                className="w-full bg-transparent text-[13px] text-white placeholder:text-white/40 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[13px] font-medium text-white/85">Phone Number</label>
            <div className="mt-1.5 flex gap-2">
              <div className="flex h-[46px] w-[78px] shrink-0 items-center justify-center rounded-[14px] border border-white/25 bg-white/10 text-[13px] text-white">
                +91 ▾
              </div>
              <div className="flex h-[46px] flex-1 items-center gap-2 rounded-[14px] border border-white/25 bg-gradient-to-b from-white/10 to-white/5 px-3.5 focus-within:border-[#8dffdf]">
                <Smartphone className="size-4 text-[#8dffdf]" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="78930908.."
                  className="w-full bg-transparent text-[13px] text-white placeholder:text-white/40 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="text-[13px] font-medium text-white/85">Create Password</label>
            <div className="mt-1.5 flex h-[46px] items-center gap-2.5 rounded-[14px] border border-white/25 bg-gradient-to-b from-white/10 to-white/5 px-3.5 focus-within:border-[#8dffdf]">
              <Lock className="size-4 text-[#8dffdf]" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create Password"
                className="w-full bg-transparent text-[13px] text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[#8dffdf]/80 hover:text-[#8dffdf]"
              >
                {showPassword ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-[16px] border border-[#2d7a40]/60 bg-[#1c3521]/85 px-3.5 py-3">
            <div className="flex items-center gap-3">
              <Video className="size-5 shrink-0 text-[#18d45c]" />
              <div>
                <p className="text-[13px] font-semibold text-[#54b878]">IMAX Midnight Alerts</p>
                <p className="text-[10px] leading-snug text-white/75">
                  Instant alerts when 70mm &amp; laser tickets drop.
                </p>
              </div>
            </div>
            <ToggleSwitch
              checked={imaxAlerts}
              onChange={setImaxAlerts}
              ariaLabel="IMAX Midnight Alerts"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-[11px] leading-snug text-white/75">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 size-4 shrink-0 accent-[#16962c]"
            />
            <span>
              I agree to the{' '}
              <span className="text-[#16c648] underline">Terms of Service</span>, Membership Rules,
              and acknowledge the <span className="text-[#16c648] underline">Privacy Policy</span>.
            </span>
          </label>

          <button
            type="submit"
            disabled={!agreed}
            className="h-[48px] w-full rounded-[14px] bg-[#36653e] text-[15px] font-semibold text-white shadow-lg transition hover:bg-[#41794b] disabled:opacity-50"
          >
            Create Firstshow Account
          </button>
        </form>

        <div className="mt-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-[10px] font-semibold tracking-wider text-white/50">
            OR SIGN UP WITH
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-3">
          {['Google', 'Apple'].map((provider) => (
            <button
              key={provider}
              type="button"
              onClick={() => onSignUp(name, email)}
              className="flex h-[44px] items-center justify-center rounded-[12px] border border-white/10 bg-[#252725] text-[13px] font-medium text-white transition hover:border-[#8dffdf]/40"
            >
              {provider}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-center text-[12px] text-white/80">
        Already have an account?{' '}
        <button
          type="button"
          onClick={() => onNavigate('login')}
          className="font-semibold text-[#16c648] underline underline-offset-2"
        >
          Sign In
        </button>
      </p>
    </div>
  );
};
