import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search movies, cinemas…',
}) => {
  return (
    <div
      className="flex h-[48px] w-full items-center gap-2.5 rounded-[16px] border border-white/85 px-3.5 shadow-inner transition focus-within:border-[#8dffdf]"
      style={{
        backgroundImage:
          'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(237, 237, 237, 0.16) 15%, rgba(153, 153, 153, 0.65) 88%), linear-gradient(90deg, rgb(75, 77, 75) 0%, rgb(75, 77, 75) 100%)',
      }}
    >
      <Search className="size-[18px] shrink-0 text-white/90" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-[13px] text-white placeholder:text-white/85 focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="rounded-full p-0.5 text-white/70 hover:text-white"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
};
