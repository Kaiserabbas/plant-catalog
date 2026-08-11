import React from 'react';

export default function CategoryPills({
  categories,
  categoryCounts = {},
  favoritesCount = 0,
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <div className="mb-7 overflow-x-auto pb-2 no-scrollbar">
      <div className="flex min-w-max items-center gap-2">
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          const count = category === 'Favorites' ? favoritesCount : categoryCounts[category] || 0;

          return (
            <button
              aria-pressed={isActive}
              className={`inline-flex h-11 items-center gap-2 rounded-md border px-3 text-sm font-semibold transition ${
                isActive
                  ? 'border-[#17312a] bg-[#17312a] text-white'
                  : 'border-[#d6dfce] bg-white text-[#43564b] hover:border-[#2d6b4f] hover:text-[#17312a]'
              }`}
              key={category}
              onClick={() => setSelectedCategory(category)}
              type="button"
            >
              <span>{category}</span>
              <span
                className={`rounded-sm px-1.5 py-0.5 text-xs ${
                  isActive ? 'bg-white/15 text-white' : 'bg-[#edf5e8] text-[#2d6b4f]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
