import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="max-w-3xl">
      <label className="mb-2 block text-sm font-semibold text-[#17312a]" htmlFor="plant-search">
        Search species, families, sections, or uses
      </label>
      <div className="flex min-h-14 items-center rounded-lg border border-[#cfd9c6] bg-white px-4 shadow-sm transition focus-within:border-[#2d6b4f] focus-within:ring-4 focus-within:ring-[#2d6b4f]/10">
        <Search className="mr-3 h-5 w-5 shrink-0 text-[#66786a]" />
        <input
          className="h-12 w-full bg-transparent text-base text-[#17312a] outline-none placeholder:text-[#8a978d]"
          id="plant-search"
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Date palm, native, shade, 9.5.2..."
          type="text"
          value={searchTerm}
        />
        {searchTerm && (
          <button
            aria-label="Clear search"
            className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-md text-[#66786a] transition hover:bg-[#edf5e8] hover:text-[#17312a]"
            onClick={() => setSearchTerm('')}
            title="Clear search"
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
