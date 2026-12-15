import React, { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { GenreItem, Movie } from '../types';
import { SearchBar } from '../components/SearchBar';

interface MoviesScreenProps {
  genres: GenreItem[];
  movies: Movie[];
  onSelectMovieForBooking: (movie: Movie) => void;
}

export const MoviesScreen: React.FC<MoviesScreenProps> = ({
  genres,
  movies,
  onSelectMovieForBooking,
}) => {
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const filteredGenres = genres.filter(
    (g) => !search.trim() || g.name.toLowerCase().includes(search.toLowerCase())
  );

  const matchingMovies = selectedGenre
    ? movies.filter((m) =>
        m.genres.some((g) => g.toLowerCase() === selectedGenre.toLowerCase())
      )
    : [];

  return (
    <div className="flex flex-col px-5 pt-4 pb-6">
      <p className="text-[10px] font-medium tracking-[0.08em] text-[#8dffdf]">
        YOUR NEXT GREAT WATCH
      </p>
      <h1 className="mt-1 text-[25px] font-semibold leading-tight text-[#f7f8f2]">
        What’s your mood?
      </h1>
      <p className="mt-0.5 text-[12px] text-white/65">
        Find a movie for every kind of night.
      </p>

      <div className="mt-4">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      <div className="mt-5 flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-white">Browse by genre</h2>
        <span className="text-[11px] font-medium text-[#8dffdf]">
          {filteredGenres.length} categories
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        {filteredGenres.map((genre) => (
          <button
            key={genre.id}
            type="button"
            onClick={() => setSelectedGenre(genre.name)}
            className="group relative h-[112px] overflow-hidden rounded-[16px] border border-white/10 text-left transition hover:border-[#8dffdf]/60"
          >
            <img
              src={genre.imageUrl}
              alt={genre.name}
              className="absolute inset-0 size-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between">
              <span className="text-[14px] font-semibold text-white">{genre.name}</span>
              <ChevronRight className="size-4 text-[#8dffdf]" />
            </div>
          </button>
        ))}
      </div>

      {/* Genre Detail Drawer / Modal */}
      {selectedGenre && (
        <div className="mt-5 rounded-[18px] border border-[#8dffdf]/40 bg-[#1e2620]/95 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-semibold text-[#8dffdf]">
              {selectedGenre} Picks
            </h3>
            <button
              type="button"
              onClick={() => setSelectedGenre(null)}
              className="rounded-full p-1 text-white/60 hover:text-white"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="mt-3 space-y-2.5">
            {(matchingMovies.length > 0 ? matchingMovies : movies).map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between gap-3 rounded-[14px] bg-black/30 p-2.5"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={m.posterUrl}
                    alt={m.title}
                    className="size-12 rounded-[10px] object-cover"
                  />
                  <div>
                    <p className="text-[13px] font-semibold text-white">{m.title}</p>
                    <p className="text-[11px] text-white/60">{m.formats.join(' / ')}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectMovieForBooking(m)}
                  className="rounded-[10px] bg-[#8dffdf] px-3 py-1.5 text-[11px] font-semibold text-[#14271f]"
                >
                  Book
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
