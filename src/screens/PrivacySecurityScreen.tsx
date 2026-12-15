import React, { useState } from 'react';
import {
  ArrowLeft,
  Shield,
  KeyRound,
  ScanFace,
  ChevronRight,
  Smartphone,
  Monitor,
  LogOut,
  Download,
  Trash2,
} from 'lucide-react';
import { ToggleSwitch } from '../components/ToggleSwitch';

interface PrivacySecurityScreenProps {
  onBack: () => void;
}

export const PrivacySecurityScreen: React.FC<PrivacySecurityScreenProps> = ({ onBack }) => {
  const [twoFactor, setTwoFactor] = useState(true);
  const [faceId, setFaceId] = useState(true);
  const [movieRecs, setMovieRecs] = useState(true);
  const [imaxPresale, setImaxPresale] = useState(false);
  const [macRevoked, setMacRevoked] = useState(false);
  const [archiveRequested, setArchiveRequested] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  return (
    <div className="flex flex-col px-5 pt-4 pb-6">
      <button
        type="button"
        onClick={onBack}
        aria-label="Go back"
        className="flex size-10 items-center justify-center rounded-full border border-[#8dffdf]/40 bg-white/10 text-white transition hover:border-[#8dffdf]"
      >
        <ArrowLeft className="size-5" />
      </button>

      <p className="mt-4 text-[10px] font-medium tracking-[0.08em] text-[#8dffdf]">
        ACCOUNT &amp; DATA PROTECTION
      </p>
      <h1 className="mt-1 text-[25px] font-semibold text-[#f7f8f2]">Privacy &amp; Security</h1>
      <p className="mt-1 text-[11px] leading-relaxed text-white/70">
        Manage your login credentials, active sessions, and personal cinema data permissions.
      </p>

      {/* Authentication & Access */}
      <p className="mt-5 text-[11px] font-medium tracking-wider text-white/75">
        AUTHENTICATION &amp; ACCESS
      </p>
      <div className="mt-2 divide-y divide-white/10 rounded-[18px] border border-white/15 bg-[#2a312c]/70">
        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <div className="flex items-center gap-3.5">
            <Shield className="size-5 shrink-0 text-[#8dffdf]" />
            <div>
              <p className="text-[13px] font-semibold text-white">Two-Factor Auth</p>
              <p className="text-[10px] text-white/65">Authenticator &amp; SMS passcode</p>
            </div>
          </div>
          <ToggleSwitch checked={twoFactor} onChange={setTwoFactor} ariaLabel="Two-Factor Auth" />
        </div>

        <button
          type="button"
          className="flex w-full items-center justify-between px-4 py-3.5 text-left hover:bg-white/5"
        >
          <div className="flex items-center gap-3.5">
            <KeyRound className="size-5 shrink-0 text-[#8dffdf]" />
            <div>
              <p className="text-[13px] font-semibold text-white">Change Password</p>
              <p className="text-[10px] text-white/65">Updated 3 months ago</p>
            </div>
          </div>
          <ChevronRight className="size-4 text-white/60" />
        </button>

        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <div className="flex items-center gap-3.5">
            <ScanFace className="size-5 shrink-0 text-[#8dffdf]" />
            <div>
              <p className="text-[13px] font-semibold text-white">Face ID/Touch ID</p>
              <p className="text-[10px] text-white/65">Keep your app safe</p>
            </div>
          </div>
          <ToggleSwitch checked={faceId} onChange={setFaceId} ariaLabel="Face ID or Touch ID" />
        </div>
      </div>

      {/* Active Sessions */}
      <p className="mt-5 text-[11px] font-medium tracking-wider text-white/75">
        ACTIVE SESSIONS
      </p>
      <div className="mt-2 space-y-2.5">
        <div className="flex items-center gap-3.5 rounded-[16px] border border-white/15 bg-[#2a312c]/70 px-4 py-3">
          <Smartphone className="size-6 shrink-0 text-[#8dffdf]" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-[13px] font-semibold text-white">IPhone 15 Pro</p>
              <span className="rounded-full bg-[#8dffdf] px-2.5 py-0.5 text-[9px] font-bold text-[#14271f]">
                This Device
              </span>
            </div>
            <p className="mt-0.5 text-[10px] text-white/65">
              ● New Delhi, India • Cinema Pass v4.8 • Active Now
            </p>
          </div>
        </div>

        {!macRevoked && (
          <div className="flex items-center justify-between gap-3 rounded-[16px] border border-white/15 bg-[#2a312c]/70 px-4 py-3">
            <div className="flex items-center gap-3.5">
              <Monitor className="size-6 shrink-0 text-[#8dffdf]" />
              <div>
                <p className="text-[13px] font-semibold text-white">MacBook Air (Chrome Web)</p>
                <p className="text-[10px] text-white/65">
                  London, UK • IP: 82.165.xx.xx • 2 days ago
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMacRevoked(true)}
              className="rounded-[10px] border border-[#e05252]/60 bg-[#522424] px-3 py-1.5 text-[11px] font-semibold text-[#ff8d8d] hover:bg-[#6a2e2e]"
            >
              Revoke
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setMacRevoked(true)}
          className="flex h-[40px] w-full items-center justify-center gap-2 rounded-[14px] border border-white/10 bg-[#2a2e2c] text-[12px] font-medium text-white/90 hover:bg-white/10"
        >
          <LogOut className="size-4" />
          <span>{macRevoked ? 'All Other Devices Logged Out' : 'Log Out of All Other Devices'}</span>
        </button>
      </div>

      {/* Data Permissions */}
      <p className="mt-5 text-[11px] font-medium tracking-wider text-white/75">
        DATA PERMISSIONS
      </p>
      <div className="mt-2 divide-y divide-white/10 rounded-[18px] border border-white/15 bg-[#2a312c]/70">
        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <div>
            <p className="text-[13px] font-semibold text-white">Movie Recommendations</p>
            <p className="text-[10px] leading-snug text-white/65">
              Personalized curation using watch history &amp; genre bookmarks (Sci-Fi, Thriller).
            </p>
          </div>
          <ToggleSwitch checked={movieRecs} onChange={setMovieRecs} ariaLabel="Movie Recommendations" />
        </div>

        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <div>
            <p className="text-[13px] font-semibold text-white">Precise Cinema Proximity</p>
            <p className="text-[10px] leading-snug text-white/65">
              Auto-detect Leicester Square &amp; West End theaters for fast entry QR check-in.
            </p>
          </div>
          <span className="flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#18d45c]">
            While Using <ChevronRight className="size-3.5 text-white/60" />
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <div>
            <p className="text-[13px] font-semibold text-white">IMAX Pre-sale Signals</p>
            <p className="text-[10px] leading-snug text-white/65">
              Push priority notifications for midnight premieres and Dolby Atmos seating.
            </p>
          </div>
          <ToggleSwitch checked={imaxPresale} onChange={setImaxPresale} ariaLabel="IMAX Pre-sale Signals" />
        </div>
      </div>

      {/* Download or Delete */}
      <p className="mt-5 text-[13px] font-medium text-white/85">Download or Delete</p>
      <div className="mt-2 space-y-3">
        <div className="flex items-center justify-between gap-3 rounded-[16px] border border-white/15 bg-[#2a312c]/70 px-4 py-3.5">
          <div className="flex items-center gap-3.5">
            <Download className="size-5 shrink-0 text-[#8dffdf]" />
            <div>
              <p className="text-[13px] font-semibold text-white">Download Data Archive</p>
              <p className="text-[10px] text-white/65">
                Export tickets, reviews &amp; billing in JSON/CSV
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setArchiveRequested(true)}
            className="rounded-[10px] border border-[#2d7a40] bg-[#14591c] px-3 py-1.5 text-[11px] font-semibold text-[#8dffdf]"
          >
            {archiveRequested ? 'Requested' : 'Request'}
          </button>
        </div>

        <div className="rounded-[18px] border border-[#e05252]/40 bg-gradient-to-br from-[#3b1b1b] to-[#231414] p-4">
          <div className="flex items-start gap-3.5">
            <Trash2 className="mt-0.5 size-5 shrink-0 text-[#ff5a5a]" />
            <div>
              <p className="text-[13px] font-semibold text-white">Delete Cinema Account</p>
              <p className="mt-1 text-[10px] leading-relaxed text-white/75">
                Permanently purge your profile, 24 watched films history, saved cinema passes, and movie club badges.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDeleteConfirm(!deleteConfirm)}
            className="mt-3.5 h-[36px] w-full rounded-[12px] border border-[#ff5a5a]/40 bg-[#522424] text-[12px] font-semibold text-[#ff7676] hover:bg-[#662b2b]"
          >
            {deleteConfirm ? 'Deletion Request Submitted' : 'Request Account Deletion'}
          </button>
        </div>
      </div>
    </div>
  );
};
