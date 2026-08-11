import React from 'react';
import { Grid3X3, Heart, SearchX } from 'lucide-react';
import PlantCard from './PlantCard';

export default function PlantGrid({
  plants,
  selectedCategory,
  favorites,
  toggleFavorite,
  onSelect,
  emptyStateText,
}) {
  const title = selectedCategory === 'All' ? 'Complete plant palette' : selectedCategory;

  if (plants.length === 0) {
    return (
      <div className="rounded-lg border border-[#dce3d4] bg-white p-10 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-md bg-[#edf5e8] text-[#2d6b4f]">
          {selectedCategory === 'Favorites' ? <Heart className="h-7 w-7" /> : <SearchX className="h-7 w-7" />}
        </div>
        <h3 className="text-2xl font-semibold text-[#17312a]">
          {emptyStateText || 'No matching plants found'}
        </h3>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#5c6b61]">
          {emptyStateText || 'Adjust the search or choose a different planting group.'}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 border-b border-[#dce3d4] pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase text-[#7a4b2b]">
            <Grid3X3 className="h-4 w-4" />
            Plant directory
          </p>
          <h2 className="text-3xl font-semibold text-[#17312a]">{title}</h2>
        </div>
        <p className="text-sm text-[#5c6b61]">
          Showing <span className="font-semibold text-[#17312a]">{plants.length}</span>{' '}
          {plants.length === 1 ? 'selection' : 'selections'}
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {plants.map((plant) => (
          <li className="min-w-0" key={plant.uid}>
            <PlantCard
              isFav={favorites.includes(plant.uid)}
              onClick={() => onSelect(plant)}
              onToggleFav={toggleFavorite}
              plant={plant}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
