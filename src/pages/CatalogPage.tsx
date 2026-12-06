import { useState, useMemo } from 'react';
import { Gamepad2 } from 'lucide-react';
import { MOCK_GAMES } from '../data/mockGames';
import { GameCard } from '../components/catalog/GameCard';
import { GameFilters } from '../components/catalog/GameFilters';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useDebounce } from '../hooks/useDebounce';
import type { CatalogFilterState } from '../types/game';

const INITIAL_FILTERS: CatalogFilterState = {
  search: '',
  genre: 'All',
  platform: 'All',
  sortBy: 'popularity',
};

export const CatalogPage = () => {
  const [filters, setFilters] = useState<CatalogFilterState>(INITIAL_FILTERS);
  const debouncedSearch = useDebounce(filters.search, 300);
  const [favoriteIds, setFavoriteIds] = useLocalStorage<string[]>(
    'gamehub_favorites',
    ['game-elden-ring']
  );

  // Convertimos a Set para búsquedas en tiempo O(1)
  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const handleFilterChange = <K extends keyof CatalogFilterState>(
    key: K,
    value: CatalogFilterState[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const handleToggleFavorite = (gameId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(gameId) ? prev.filter((id) => id !== gameId) : [...prev, gameId]
    );
  };

  // Estado Derivado puro con useMemo (usando debouncedSearch para evitar filtrar en cada tecla)
  const filteredAndSortedGames = useMemo(() => {
    const cleanSearch = debouncedSearch.trim().toLowerCase();

    return MOCK_GAMES.filter((game) => {
      // 1. Filtro por búsqueda de texto en título o descripción
      const matchesSearch =
        cleanSearch === '' ||
        game.title.toLowerCase().includes(cleanSearch) ||
        game.description.toLowerCase().includes(cleanSearch);

      // 2. Filtro por género
      const matchesGenre =
        filters.genre === 'All' || game.genres.includes(filters.genre);

      // 3. Filtro por plataforma
      const matchesPlatform =
        filters.platform === 'All' || game.platforms.includes(filters.platform);

      return matchesSearch && matchesGenre && matchesPlatform;
    }).sort((a, b) => {
      // 4. Ordenamiento puro
      switch (filters.sortBy) {
        case 'popularity':
          return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
        case 'rating-desc':
          return b.rating - a.rating;
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'release-desc':
          return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
        default:
          return 0;
      }
    });
  }, [debouncedSearch, filters.genre, filters.platform, filters.sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-3xl font-extrabold tracking-tight text-white lg:text-4xl">
          Explorador de Juegos
        </h1>
        <p className="text-slate-400">
          Encuentra tu próxima gran aventura entre los mejores títulos del catálogo.
        </p>
      </div>

      {/* Componente de Filtros */}
      <GameFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onResetFilters={handleResetFilters}
        totalResults={filteredAndSortedGames.length}
      />

      {/* Grid de Videojuegos o Estado Vacío */}
      {filteredAndSortedGames.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          {filteredAndSortedGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              isFavorite={favoriteSet.has(game.id)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl bg-[#131525] border border-slate-800 space-y-3">
          <Gamepad2 className="w-12 h-12 text-slate-600 animate-bounce" />
          <h2 className="text-xl font-bold text-white">No se encontraron videojuegos</h2>
          <p className="text-slate-400 text-sm max-w-md">
            No hay ningún juego que coincida con tus criterios de búsqueda o filtros seleccionados.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-4 py-2 text-sm font-semibold text-white bg-purple-600 rounded-xl hover:bg-purple-500 transition-colors shadow-lg shadow-purple-900/30 cursor-pointer"
          >
            Restablecer todos los filtros
          </button>
        </div>
      )}
    </div>
  );
};
