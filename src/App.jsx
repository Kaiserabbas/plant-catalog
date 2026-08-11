import React, { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryPills from './components/CategoryPills';
import FeaturedCarousel from './components/FeaturedCarousel';
import PlantGrid from './components/PlantGrid';
import PlantModal from './components/PlantModal';
import { normalizePlant, sanitizeFavoriteKeys } from './utils/plantCatalog';

const FAVORITES_STORAGE_KEY = 'plantCatalogFavorites';
const CATEGORY_STORAGE_KEY = 'plantCatalogCategory';

function loadStoredFavorites() {
  if (typeof window === 'undefined') return [];

  try {
    const stored = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    return sanitizeFavoriteKeys(stored ? JSON.parse(stored) : []);
  } catch {
    return [];
  }
}

function getSearchText(plant) {
  return [
    plant.commonName,
    plant.scientificName,
    plant.arabicName,
    plant.family,
    plant.category,
    plant.sectionRef,
    plant.landscapeUse,
    ...(plant.tags || []),
  ]
    .join(' ')
    .toLowerCase();
}

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(() => {
    if (typeof window === 'undefined') return 'All';
    return window.localStorage.getItem(CATEGORY_STORAGE_KEY) || 'All';
  });
  const [favorites, setFavorites] = useState(loadStoredFavorites);
  const [plants, setPlants] = useState([]);
  const [categories, setCategories] = useState(['All', 'Favorites']);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [selectedPlant, setSelectedPlant] = useState(null);

  useEffect(() => {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    window.localStorage.setItem(CATEGORY_STORAGE_KEY, selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    async function loadData() {
      try {
        const response = await fetch('/plants.json');
        if (!response.ok) throw new Error(`Failed to load plants.json: ${response.status}`);

        const json = await response.json();
        const normalizedPlants = (json.plants || []).map(normalizePlant);

        setPlants(normalizedPlants);
        setCategories(['All', 'Favorites', ...(json.categories || [])]);
        setFavorites((current) => sanitizeFavoriteKeys(current, normalizedPlants));
        setLoadError('');
      } catch (error) {
        console.error(error);
        setLoadError('Plant data could not be loaded. Please refresh the catalog.');
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  const favoritePlantSet = useMemo(() => new Set(favorites), [favorites]);

  const categoryCounts = useMemo(() => {
    const counts = plants.reduce(
      (acc, plant) => {
        acc.All += 1;
        acc[plant.category] = (acc[plant.category] || 0) + 1;
        return acc;
      },
      { All: 0, Favorites: favorites.length },
    );

    return counts;
  }, [plants, favorites.length]);

  const featuredPlants = useMemo(() => {
    const preferredCategories = [
      'Local Environmental Species',
      'Palm Trees',
      'Trees and Bushes',
      'Flowers',
      'Fruit-bearing Trees',
      'Climbers',
    ];

    return preferredCategories
      .map((category) => plants.find((plant) => plant.category === category))
      .filter(Boolean);
  }, [plants]);

  const filteredPlants = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    return plants.filter((plant) => {
      const favoritesMode = selectedCategory === 'Favorites';
      const matchesCategory =
        selectedCategory === 'All' || favoritesMode || plant.category === selectedCategory;
      const matchesFavorites = !favoritesMode || favoritePlantSet.has(plant.uid);
      const matchesSearch = !q || getSearchText(plant).includes(q);

      return matchesCategory && matchesFavorites && matchesSearch;
    });
  }, [plants, searchTerm, selectedCategory, favoritePlantSet]);

  const toggleFavorite = (uid) => {
    setFavorites((prev) => (prev.includes(uid) ? prev.filter((key) => key !== uid) : [...prev, uid]));
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  const showFavorites = () => {
    setSelectedCategory('Favorites');
  };

  return (
    <div className="min-h-screen bg-[#f6f7f1] text-[#17312a]">
      <Header
        favoritesCount={favorites.length}
        isFavoritesActive={selectedCategory === 'Favorites'}
        onClearFavorites={clearFavorites}
        onShowFavorites={showFavorites}
        totalPlants={plants.length}
      />

      <main>
        <section className="border-b border-[#dce3d4] bg-white">
          <div className="mx-auto grid max-w-[1440px] gap-6 px-5 py-7 lg:grid-cols-[minmax(0,1fr)_440px] lg:px-8">
            <div className="flex min-w-0 flex-col justify-between gap-6">
              <div className="max-w-3xl">
                <p className="mb-3 text-sm font-semibold uppercase text-[#7a4b2b]">
                  Landscape and garden planting catalog
                </p>
                <h2 className="max-w-2xl text-4xl font-semibold leading-tight text-[#17312a]">
                  Professional plant palettes for UAE outdoor projects
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-[#5c6b61]">
                  A curated working library for residential compounds, villa gardens,
                  hospitality landscapes, and civic planting schedules.
                </p>
              </div>

              <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

              <div className="grid gap-3 md:grid-cols-3">
                <div className="border-l-4 border-[#2d6b4f] bg-[#edf5e8] px-4 py-3">
                  <p className="text-2xl font-semibold text-[#17312a]">{plants.length}</p>
                  <p className="text-sm text-[#5c6b61]">catalog species</p>
                </div>
                <div className="border-l-4 border-[#c36b3c] bg-[#fff4ec] px-4 py-3">
                  <p className="text-2xl font-semibold text-[#17312a]">{categories.length - 2}</p>
                  <p className="text-sm text-[#5c6b61]">planting groups</p>
                </div>
                <div className="border-l-4 border-[#4b8f9f] bg-[#edf7f8] px-4 py-3">
                  <p className="text-2xl font-semibold text-[#17312a]">{favorites.length}</p>
                  <p className="text-sm text-[#5c6b61]">saved selections</p>
                </div>
              </div>
            </div>

            <FeaturedCarousel
              favorites={favorites}
              onSelect={setSelectedPlant}
              plants={featuredPlants}
              toggleFavorite={toggleFavorite}
            />
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 py-7 lg:px-8">
          {isLoading ? (
            <div className="border border-[#dce3d4] bg-white p-10 text-center text-[#5c6b61]">
              Loading plant data...
            </div>
          ) : loadError ? (
            <div className="border border-[#e7b7a8] bg-[#fff2ef] p-10 text-center text-[#8f332a]">
              {loadError}
            </div>
          ) : (
            <>
              <CategoryPills
                categories={categories}
                categoryCounts={categoryCounts}
                favoritesCount={favorites.length}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />

              <PlantGrid
                emptyStateText={
                  selectedCategory === 'Favorites' && favorites.length === 0
                    ? 'No saved plants yet.'
                    : undefined
                }
                favorites={favorites}
                onSelect={setSelectedPlant}
                plants={filteredPlants}
                selectedCategory={selectedCategory}
                toggleFavorite={toggleFavorite}
              />
            </>
          )}
        </section>
      </main>

      <PlantModal
        isFav={selectedPlant ? favoritePlantSet.has(selectedPlant.uid) : false}
        onClose={() => setSelectedPlant(null)}
        plant={selectedPlant}
        toggleFavorite={toggleFavorite}
      />
    </div>
  );
}
