import React, { useState } from 'react';
import { MapPin, ChevronRight } from 'lucide-react';
import { Cinema } from '../types';
import { SearchBar } from '../components/SearchBar';

interface LocationScreenProps {
  cinemas: Cinema[];
  selectedCinemaId: string;
  onSelectCinema: (cinema: Cinema) => void;
}

export const LocationScreen: React.FC<LocationScreenProps> = ({
  cinemas,
  selectedCinemaId,
  onSelectCinema,
}) => {
  const [search, setSearch] = useState('');
  const [draftId, setDraftId] = useState(selectedCinemaId);
  const [locatedNotice, setLocatedNotice] = useState(false);

  const filtered = cinemas.filter(
    (c) =>
      !search.trim() ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.address.toLowerCase().includes(search.toLowerCase())
  );

  const handleUseLocation = () => {
    setDraftId(cinemas[0].id);
    setLocatedNotice(true);
    setTimeout(() => setLocatedNotice(false), 2500);
  };

  const chosen = cinemas.find((c) => c.id === draftId) ?? cinemas[0];

  return (
    <div className="flex flex-col px-5 pt-4 pb-6">
      <p className="text-[10px] font-medium tracking-[0.08em] text-[#8dffdf]">
        YOUR NEXT GREAT ESCAPE
      </p>
      <h1 className="mt-1 text-[25px] font-semibold leading-tight text-[#f7f8f2]">
        Find your cinema
      </h1>
      <p className="mt-0.5 text-[12px] text-white/65">Great movies, closer to you.</p>

      <div className="mt-4">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Use my location */}
      <button
        type="button"
        onClick={handleUseLocation}
        className="mt-4 flex w-full items-center justify-between rounded-[18px] border border-white/40 px-4 py-3.5 text-left transition hover:border-[#8dffdf]"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(160,165,160,0.45) 100%)',
        }}
      >
        <div className="flex items-center gap-3.5">
          <div className="flex size-10 items-center justify-center rounded-[12px] bg-white/15">
            <MapPin className="size-5 text-white" />
          </div>
          <div>
            <p className="text-[14px] font-semibold text-white">Use my location</p>
            <p className="text-[11px] text-white/75">
              {locatedNotice ? 'Nearest cinema selected: West End Cinema' : 'Find cinemas near you'}
            </p>
          </div>
        </div>
        <ChevronRight className="size-4 text-[#8dffdf]" />
      </button>

      {/* Cinemas List */}
      <div className="mt-6 flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-white">Cinemas in London</h2>
        <span className="text-[11px] font-medium text-[#8dffdf]">
          {filtered.length} nearby
        </span>
      </div>

      <div className="mt-3 space-y-3">
        {filtered.map((cinema) => {
          const isSelected = cinema.id === draftId;
          return (
            <button
              key={cinema.id}
              type="button"
              onClick={() => setDraftId(cinema.id)}
              className={`flex w-full items-center justify-between rounded-[18px] border px-4 py-3.5 text-left transition ${
                isSelected
                  ? 'border-[#8dffdf] bg-[#1e3829]/85 shadow-[0_0_20px_rgba(141,255,223,0.12)]'
                  : 'border-white/10 bg-[#252624]/90 hover:border-white/25'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`flex size-10 items-center justify-center rounded-[12px] ${
                    isSelected ? 'bg-white/15' : 'bg-white/5'
                  }`}
                >
                  <MapPin className="size-5 text-white" />
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-white">{cinema.name}</p>
                  <p className="text-[11px] text-white/60">{cinema.address}</p>
                  <p
                    className={`mt-1 text-[10px] font-medium ${
                      isSelected ? 'text-[#8dffdf]' : 'text-white/55'
                    }`}
                  >
                    {cinema.features.join('  •  ')}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                <div
                  className={`flex size-5 items-center justify-center rounded-full border ${
                    isSelected
                      ? 'border-[#8dffdf] bg-[#8dffdf]'
                      : 'border-white/40 bg-transparent'
                  }`}
                >
                  {isSelected && <span className="size-2 rounded-full bg-[#14271f]" />}
                </div>
                <span className="text-[10px] text-white/60">{cinema.distance}</span>
              </div>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onSelectCinema(chosen)}
        className="mt-5 h-[48px] w-full rounded-[24px] bg-[#8dffdf] text-[14px] font-semibold text-[#14271f] shadow-[0_0_24px_rgba(141,255,223,0.3)] transition hover:brightness-105 active:scale-[0.99]"
      >
        Choose this cinema
      </button>
    </div>
  );
};
