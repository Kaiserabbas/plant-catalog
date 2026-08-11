import React from 'react';
import { Droplets, Heart, Leaf, Ruler, Sun } from 'lucide-react';
import { getPlantCode } from '../utils/plantCatalog';

export default function PlantCard({ plant, isFav, onToggleFav, onClick }) {
  return (
    <article
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-lg border border-[#dce3d4] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#2d6b4f] hover:shadow-lg hover:shadow-[#17312a]/10"
      onClick={onClick}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#dfe8d6]">
        <img
          alt={plant.commonName}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
          src={plant.image}
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#17312a]/80 to-transparent p-4">
          <span className="inline-flex max-w-full rounded-md bg-white/90 px-2 py-1 text-xs font-semibold text-[#17312a]">
            <span className="truncate">{plant.category}</span>
          </span>
        </div>
        <button
          aria-label={isFav ? 'Remove from saved plants' : 'Save plant'}
          aria-pressed={isFav}
          className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/92 text-[#17312a] shadow-sm backdrop-blur transition hover:bg-[#f5cf73]"
          onClick={(event) => {
            event.stopPropagation();
            onToggleFav(plant.uid);
          }}
          title={isFav ? 'Remove from saved plants' : 'Save plant'}
          type="button"
        >
          <Heart className={`h-5 w-5 ${isFav ? 'fill-[#e85d75] text-[#e85d75]' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-3 flex items-center justify-between gap-3 text-xs font-semibold text-[#6a7a70]">
          <span className="truncate">{plant.family}</span>
          <span className="shrink-0 rounded-sm bg-[#f1f5ec] px-2 py-1 text-[#2d6b4f]">
            {getPlantCode(plant)}
          </span>
        </div>

        <h3 className="text-2xl font-semibold leading-tight text-[#17312a]">{plant.commonName}</h3>
        <p className="mt-1 text-sm italic text-[#66786a]">{plant.scientificName}</p>
        {plant.arabicName && (
          <p className="mt-2 text-sm font-semibold text-[#2d6b4f]" dir="auto">
            {plant.arabicName}
          </p>
        )}

        <p className="mt-4 clamp-3 text-sm leading-6 text-[#5c6b61]">{plant.description}</p>

        <div className="mt-4 grid gap-2 text-sm text-[#43564b]">
          <div className="flex min-h-11 items-center gap-2 rounded-md bg-[#f6f7f1] px-3">
            <Sun className="h-4 w-4 text-[#c36b3c]" />
            <span className="truncate">{plant.sun}</span>
          </div>
          <div className="flex min-h-11 items-center gap-2 rounded-md bg-[#edf7f8] px-3">
            <Droplets className="h-4 w-4 text-[#4b8f9f]" />
            <span className="truncate">{plant.water}</span>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          <span className="inline-flex items-center gap-1 rounded-sm bg-[#edf5e8] px-2 py-1 text-xs font-semibold text-[#2d6b4f]">
            <Leaf className="h-3.5 w-3.5" />
            {plant.resilience}
          </span>
          <span className="inline-flex items-center gap-1 rounded-sm bg-[#fff4ec] px-2 py-1 text-xs font-semibold text-[#7a4b2b]">
            <Ruler className="h-3.5 w-3.5" />
            {plant.landscapeUse}
          </span>
        </div>
      </div>
    </article>
  );
}
