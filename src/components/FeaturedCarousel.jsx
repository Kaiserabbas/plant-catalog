import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Heart, MapPin } from 'lucide-react';
import { getPlantCode } from '../utils/plantCatalog';

export default function FeaturedCarousel({ plants, favorites, toggleFavorite, onSelect }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [plants.length]);

  if (plants.length === 0) return null;

  const activePlant = plants[activeIndex] || plants[0];
  const isFav = favorites.includes(activePlant.uid);

  const goToPrevious = () => {
    setActiveIndex((current) => (current === 0 ? plants.length - 1 : current - 1));
  };

  const goToNext = () => {
    setActiveIndex((current) => (current === plants.length - 1 ? 0 : current + 1));
  };

  return (
    <section className="min-h-[420px] overflow-hidden rounded-lg border border-[#d5ddcc] bg-[#17312a] shadow-xl shadow-[#17312a]/10">
      <div className="relative min-h-[420px]">
        <img
          alt={activePlant.commonName}
          className="absolute inset-0 h-full w-full object-cover"
          src={activePlant.image}
        />
        <div className="absolute inset-0 bg-[#10241d]/70" />

        <div className="relative z-10 flex min-h-[420px] flex-col justify-between p-5 text-white">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase text-[#b9ddaa]">Signature selection</p>
              <p className="mt-1 text-xs text-white/75">{activeIndex + 1} of {plants.length}</p>
            </div>
            <div className="flex gap-2">
              <button
                aria-label="Previous featured plant"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
                onClick={goToPrevious}
                type="button"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                aria-label="Next featured plant"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
                onClick={goToNext}
                type="button"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div>
            <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-2 text-xs text-white/90 backdrop-blur">
              <MapPin className="h-4 w-4 text-[#b9ddaa]" />
              <span className="truncate">{activePlant.category}</span>
              <span className="text-white/50">{getPlantCode(activePlant)}</span>
            </div>

            <h3 className="text-3xl font-semibold leading-tight">{activePlant.commonName}</h3>
            <p className="mt-2 text-sm italic text-white/80">{activePlant.scientificName}</p>
            {activePlant.arabicName && (
              <p className="mt-2 text-base text-[#d6f3ca]" dir="auto">
                {activePlant.arabicName}
              </p>
            )}
            <p className="mt-4 clamp-3 text-sm leading-6 text-white/82">{activePlant.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#f5cf73] px-4 py-2 text-sm font-semibold text-[#17312a] transition hover:bg-[#ffd978]"
                onClick={() => onSelect(activePlant)}
                type="button"
              >
                View details
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                aria-pressed={isFav}
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                onClick={() => toggleFavorite(activePlant.uid)}
                type="button"
              >
                <Heart className={`h-4 w-4 ${isFav ? 'fill-[#e85d75] text-[#e85d75]' : ''}`} />
                {isFav ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-6 gap-2">
            {plants.map((plant, index) => (
              <button
                aria-label={`Show ${plant.commonName}`}
                aria-pressed={index === activeIndex}
                className={`h-2 rounded-sm transition ${
                  index === activeIndex ? 'bg-[#f5cf73]' : 'bg-white/35 hover:bg-white/60'
                }`}
                key={plant.uid}
                onClick={() => setActiveIndex(index)}
                type="button"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
