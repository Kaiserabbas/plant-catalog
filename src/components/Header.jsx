import React from 'react';
import { Heart, Leaf, Trash2, TreePine } from 'lucide-react';

export default function Header({
  favoritesCount = 0,
  isFavoritesActive = false,
  onClearFavorites,
  onShowFavorites,
  totalPlants = 0,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#dce3d4] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-4 px-5 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#17312a] text-[#f5cf73]">
            <Leaf className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-xl font-semibold text-[#17312a]">Evergreen Landscape Co.</h1>
            <p className="truncate text-xs text-[#69776c]">Plant palette studio</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-md border border-[#dce3d4] bg-[#f6f7f1] px-3 py-2 text-sm text-[#43564b] md:flex">
            <TreePine className="h-4 w-4 text-[#2d6b4f]" />
            <span>{totalPlants || 259} species</span>
          </div>

          <button
            aria-label="Show saved plants"
            aria-pressed={isFavoritesActive}
            className={`relative inline-flex h-11 items-center gap-2 rounded-md border px-3 text-sm font-semibold transition ${
              isFavoritesActive
                ? 'border-[#2d6b4f] bg-[#2d6b4f] text-white'
                : 'border-[#dce3d4] bg-white text-[#17312a] hover:border-[#2d6b4f]'
            }`}
            onClick={onShowFavorites}
            title="Saved plants"
            type="button"
          >
            <Heart className={`h-4 w-4 ${favoritesCount > 0 ? 'fill-[#e85d75] text-[#e85d75]' : ''}`} />
            <span className="hidden md:inline">Saved</span>
            <span className="min-w-5 rounded-sm bg-[#f5cf73] px-1.5 py-0.5 text-center text-xs font-bold text-[#17312a]">
              {favoritesCount}
            </span>
          </button>

          {favoritesCount > 0 && onClearFavorites && (
            <button
              aria-label="Clear saved plants"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#dce3d4] bg-white text-[#6a4633] transition hover:border-[#c36b3c] hover:bg-[#fff4ec]"
              onClick={onClearFavorites}
              title="Clear saved plants"
              type="button"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
