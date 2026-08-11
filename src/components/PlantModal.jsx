import React, { useEffect } from 'react';
import { Droplets, Heart, Leaf, Ruler, Sprout, Sun, X } from 'lucide-react';
import { getPlantCode } from '../utils/plantCatalog';

export default function PlantModal({ plant, onClose, toggleFavorite, isFav }) {
  useEffect(() => {
    if (!plant) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [plant, onClose]);

  if (!plant) return null;

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#10241d]/88 p-4 backdrop-blur"
      onClick={onClose}
      role="dialog"
    >
      <div className="mx-auto flex min-h-full max-w-6xl items-center justify-center">
        <div
          className="relative grid w-full overflow-hidden rounded-lg bg-white shadow-2xl lg:grid-cols-[minmax(0,1.05fr)_minmax(380px,0.75fr)]"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            aria-label="Close plant details"
            className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-md bg-white/95 text-[#17312a] shadow-sm transition hover:bg-[#f5cf73]"
            onClick={onClose}
            title="Close"
            type="button"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative min-h-[420px] bg-[#dfe8d6]">
            <img alt={plant.commonName} className="h-full w-full object-cover" src={plant.image} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#17312a]/85 via-[#17312a]/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <span className="inline-flex rounded-md bg-white/92 px-3 py-2 text-xs font-semibold text-[#17312a]">
                {plant.category} | {getPlantCode(plant)}
              </span>
              <h2 className="mt-4 text-4xl font-semibold leading-tight">{plant.commonName}</h2>
              <p className="mt-2 text-base italic text-white/82">{plant.scientificName}</p>
              {plant.arabicName && (
                <p className="mt-2 text-lg font-semibold text-[#d6f3ca]" dir="auto">
                  {plant.arabicName}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col p-6">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase text-[#7a4b2b]">Specification</p>
                <h3 className="mt-1 text-2xl font-semibold text-[#17312a]">Landscape fit</h3>
              </div>
              <button
                aria-pressed={isFav}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition ${
                  isFav
                    ? 'border-[#e85d75] bg-[#fff0f3] text-[#9d2941]'
                    : 'border-[#dce3d4] bg-white text-[#17312a] hover:border-[#2d6b4f]'
                }`}
                onClick={() => toggleFavorite(plant.uid)}
                type="button"
              >
                <Heart className={`h-4 w-4 ${isFav ? 'fill-[#e85d75] text-[#e85d75]' : ''}`} />
                {isFav ? 'Saved' : 'Save'}
              </button>
            </div>

            <p className="text-base leading-7 text-[#5c6b61]">{plant.description}</p>

            <div className="mt-6 grid gap-3">
              <SpecRow icon={<Sun className="h-5 w-5" />} label="Sun exposure" value={plant.sun} />
              <SpecRow icon={<Droplets className="h-5 w-5" />} label="Water demand" value={plant.water} />
              <SpecRow icon={<Sprout className="h-5 w-5" />} label="Soil profile" value={plant.soil} />
              <SpecRow icon={<Ruler className="h-5 w-5" />} label="Landscape use" value={plant.landscapeUse} />
              <SpecRow icon={<Leaf className="h-5 w-5" />} label="Maintenance" value={plant.maintenance} />
            </div>

            <div className="mt-6 border-t border-[#dce3d4] pt-5">
              <p className="mb-3 text-sm font-semibold text-[#17312a]">Planting tags</p>
              <div className="flex flex-wrap gap-2">
                {plant.tags.map((tag) => (
                  <span
                    className="rounded-sm bg-[#edf5e8] px-2.5 py-1.5 text-xs font-semibold text-[#2d6b4f]"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <button
              className="mt-7 min-h-12 rounded-md bg-[#17312a] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2d6b4f]"
              onClick={onClose}
              type="button"
            >
              Close details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecRow({ icon, label, value }) {
  return (
    <div className="grid grid-cols-[44px_minmax(0,1fr)] gap-3 rounded-md border border-[#dce3d4] bg-[#f8faf5] p-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-md bg-white text-[#2d6b4f]">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase text-[#7a4b2b]">{label}</p>
        <p className="mt-1 text-sm font-semibold leading-6 text-[#17312a]">{value}</p>
      </div>
    </div>
  );
}
