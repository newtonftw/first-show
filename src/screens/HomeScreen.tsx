import React, { useState } from 'react';
import { MapPin, Clock, Film, ChevronRight, Bell, Check } from 'lucide-react';
import { HomeTab, Movie, ScreenId, TicketBooking } from '../types';
import { SearchBar } from '../components/SearchBar';

interface HomeScreenProps {
  movies: Movie[];
  selectedCinemaName: string;
  upcomingBooking?: TicketBooking;
  onNavigate: (screen: ScreenId) => void;
  onSelectMovieForBooking: (movie: Movie) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  movies,
  selectedCinemaName,
  upcomingBooking,
  onNavigate,
  onSelectMovieForBooking,
}) => {
  const [activeTab, setActiveTab] = useState<HomeTab>('now-showing');
  const [search, setSearch] = useState('');
  const [notifiedIds, setNotifiedIds] = useState<Record<string, boolean>>({});

  const filteredMovies = movies.filter((m) => {
    const matchesSearch =
      !search.trim() ||
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.genres.some((g) => g.toLowerCase().includes(search.toLowerCase()));
    if (!matchesSearch) return false;
    if (activeTab === 'now-showing') return m.status === 'now-showing';
    if (activeTab === 'coming-soon') return m.status === 'coming-soon';
    return m.isImax;
  });

  const toggleNotify = (id: string) => {
    setNotifiedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col px-5 pt-4 pb-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-medium tracking-[0.08em] text-[#8dffdf]">
            YOUR NEXT GREAT ESCAPE
          </p>
          <h1 className="mt-1 text-[25px] font-semibold leading-tight text-[#f7f8f2]">
            What’s on tonight?
          </h1>
          <p className="mt-0.5 text-[11px] text-white/60">{selectedCinemaName}</p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('location')}
          aria-label="Choose cinema location"
          className="flex h-[48px] w-[54px] shrink-0 items-center justify-center rounded-[17px] border border-white/80 shadow-md transition hover:border-[#8dffdf]"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(237,237,237,0.18) 14%, rgb(153,153,153) 82%), linear-gradient(90deg, rgb(41,48,40) 0%, rgb(41,48,40) 100%)',
          }}
        >
          <MapPin className="size-5 text-white" />
        </button>
      </div>

      {/* Search */}
      <div className="mt-4">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Filter Pills */}
      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('now-showing')}
          className={`flex h-[36px] items-center gap-2 rounded-[18px] px-4 text-[12px] transition ${
            activeTab === 'now-showing'
              ? 'bg-[#8dffdf] font-semibold text-[#14271f] shadow-[0_0_16px_rgba(141,255,223,0.3)]'
              : 'border border-white/75 text-white'
          }`}
          style={
            activeTab !== 'now-showing'
              ? {
                  backgroundImage:
                    'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(237,237,237,0.18) 14%, rgb(153,153,153) 82%), linear-gradient(90deg, rgb(41,48,40) 0%, rgb(41,48,40) 100%)',
                }
              : undefined
          }
        >
          <span>Now showing</span>
          {activeTab === 'now-showing' && (
            <img src="/assets/9e9904012a5ff15e.svg" alt="" className="size-[18px]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('coming-soon')}
          className={`flex h-[36px] items-center gap-1.5 rounded-[18px] px-3.5 text-[12px] transition ${
            activeTab === 'coming-soon'
              ? 'bg-[#8dffdf] font-semibold text-[#14271f] shadow-[0_0_16px_rgba(141,255,223,0.3)]'
              : 'border border-white/75 text-white'
          }`}
          style={
            activeTab !== 'coming-soon'
              ? {
                  backgroundImage:
                    'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(237,237,237,0.18) 14%, rgb(153,153,153) 82%), linear-gradient(90deg, rgb(41,48,40) 0%, rgb(41,48,40) 100%)',
                }
              : undefined
          }
        >
          <span>Coming soon</span>
          {activeTab === 'coming-soon' && <Clock className="size-4 text-[#14271f]" />}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('imax')}
          className={`flex h-[36px] items-center gap-1.5 rounded-[18px] px-4 text-[12px] transition ${
            activeTab === 'imax'
              ? 'bg-[#8dffdf] font-semibold text-[#14271f] shadow-[0_0_16px_rgba(141,255,223,0.3)]'
              : 'border border-white/75 text-white'
          }`}
          style={
            activeTab !== 'imax'
              ? {
                  backgroundImage:
                    'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(237,237,237,0.18) 14%, rgb(153,153,153) 82%), linear-gradient(90deg, rgb(41,48,40) 0%, rgb(41,48,40) 100%)',
                }
              : undefined
          }
        >
          <span>IMAX</span>
          {activeTab === 'imax' && <Film className="size-4 text-[#14271f]" />}
        </button>
      </div>

      {/* Movie Cards */}
      <div className="mt-4 space-y-4">
        {filteredMovies.length === 0 ? (
          <div className="rounded-[20px] border border-white/10 bg-white/5 p-6 text-center text-[13px] text-white/65">
            No movies match &ldquo;{search}&rdquo;.
          </div>
        ) : (
          filteredMovies.map((movie) => {
            const isNotified = !!notifiedIds[movie.id];
            return (
              <div
                key={movie.id}
                className="relative h-[304px] w-full overflow-hidden rounded-[22px] border border-white/15 shadow-2xl"
              >
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="absolute inset-0 size-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,18,16,0.15) 0%, rgba(16,18,16,0.35) 45%, rgba(16,18,16,0.92) 85%, #121512 100%)',
                  }}
                />

                {/* Top Badges */}
                <div className="relative z-10 flex items-center justify-between px-4 pt-3.5">
                  <span
                    className={`rounded-full px-3.5 py-1 text-[9px] font-semibold tracking-wider text-white ${
                      movie.badgeVariant === 'purple'
                        ? 'bg-gradient-to-r from-[#5b249e] to-[#4b1d85]'
                        : movie.badgeVariant === 'warm'
                          ? 'bg-gradient-to-r from-[#b8864f] to-[#4c1c6e]'
                          : 'bg-gradient-to-r from-white/70 to-[#2b2d2c]/80 text-[#111]'
                    }`}
                  >
                    {movie.badge}
                  </span>

                  {movie.releaseDate && (
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-medium ${
                        movie.badgeVariant === 'warm'
                          ? 'bg-gradient-to-r from-[#a9794c] to-[#4c1c6e] text-white'
                          : 'bg-gradient-to-r from-white/75 to-[#2b2d2c]/85 text-[#14271f]'
                      }`}
                    >
                      {movie.releaseDate}
                    </span>
                  )}
                </div>

                {/* Bottom Content */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-4">
                  <h2 className="text-[22px] font-semibold leading-snug text-white">
                    {movie.title}
                  </h2>
                  <p className="mt-0.5 text-[11px] text-white/80">
                    {movie.genres.join('  •  ')}  •  {movie.formats.join(' / ')}
                  </p>

                  {movie.status === 'now-showing' ? (
                    <button
                      type="button"
                      onClick={() => onSelectMovieForBooking(movie)}
                      className="mt-3.5 flex h-[44px] w-full items-center justify-center rounded-[14px] border border-[#34be45]/60 text-[14px] font-semibold text-white transition hover:brightness-110 active:scale-[0.99]"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(16, 48, 22, 0.92) 0%, rgba(28, 72, 34, 0.92) 100%)',
                      }}
                    >
                      Book tickets
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleNotify(movie.id)}
                      className={`mt-3.5 flex h-[44px] w-full items-center justify-center gap-2 rounded-[14px] border text-[14px] font-semibold transition ${
                        isNotified
                          ? 'border-[#8dffdf] bg-[#14271f]/90 text-[#8dffdf]'
                          : movie.badgeVariant === 'warm'
                            ? 'border-white/25 bg-gradient-to-r from-[#9e744e]/90 to-[#481768]/90 text-white'
                            : 'border-white/30 bg-gradient-to-r from-white/70 via-white/35 to-black/75 text-white'
                      }`}
                    >
                      {isNotified ? (
                        <>
                          <Check className="size-4" />
                          <span>Notified</span>
                        </>
                      ) : (
                        <>
                          <Bell className="size-4" />
                          <span>Notify</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Your next movie */}
      {activeTab === 'now-showing' && upcomingBooking && (
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[16px] font-semibold text-white">Your next movie</h3>
            <button
              type="button"
              onClick={() => onNavigate('mobile-ticket')}
              className="text-[12px] font-medium text-[#8dffdf] hover:underline"
            >
              View ticket
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('mobile-ticket')}
            className="mt-2.5 flex w-full items-center justify-between rounded-[18px] border border-[#8dffdf]/55 p-3 text-left transition hover:border-[#8dffdf]"
            style={{
              background:
                'linear-gradient(125deg, rgba(25,24,22,0.92) 0%, rgba(80,86,82,0.55) 75%, rgba(160,165,160,0.4) 100%)',
            }}
          >
            <div className="flex items-center gap-3.5">
              <img
                src={upcomingBooking.posterUrl}
                alt={upcomingBooking.movieTitle}
                className="h-[74px] w-[54px] rounded-[10px] object-cover"
              />
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-[#8dffdf]">
                  YOU&apos;RE GOING
                </p>
                <p className="mt-0.5 text-[15px] font-semibold text-white">
                  {upcomingBooking.movieTitle}
                </p>
                <p className="mt-0.5 text-[11px] text-white/80">
                  {upcomingBooking.dateLabel}  •  {upcomingBooking.timeLabel}  •  {upcomingBooking.format}
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-white/90">
                  Seats {upcomingBooking.seats.join(', ')}
                </p>
              </div>
            </div>
            <ChevronRight className="size-5 text-[#8dffdf]" />
          </button>
        </div>
      )}
    </div>
  );
};
