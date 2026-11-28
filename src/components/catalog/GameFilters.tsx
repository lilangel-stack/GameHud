import { Search, X, SlidersHorizontal } from 'lucide-react';
import type { GameGenre, Platform, SortOption, CatalogFilterState } from '../../types/game';

interface GameFiltersProps {
  filters: CatalogFilterState;
  onFilterChange: <K extends keyof CatalogFilterState>(key: K, value: CatalogFilterState[K]) => void;
  onResetFilters: () => void;
  totalResults: number;
}

const GENRES: readonly (GameGenre | 'All')[] = [
  'All',
  'Action',
  'RPG',
  'Adventure',
  'Strategy',
  'Sports',
  'Shooter',
  'Indie',
  'Platformer',
];

const PLATFORMS: readonly (Platform | 'All')[] = [
  'All',
  'PC',
  'PlayStation',
  'Xbox',
  'Nintendo Switch',
];

const SORT_OPTIONS: readonly { label: string; value: SortOption }[] = [
  { label: 'Popularidad', value: 'popularity' },
  { label: 'Mejor calificados', value: 'rating-desc' },
  { label: 'Nombre (A - Z)', value: 'title-asc' },
  { label: 'Más recientes', value: 'release-desc' },
];

export const GameFilters = ({
  filters,
  onFilterChange,
  onResetFilters,
  totalResults,
}: GameFiltersProps) => {
  const hasActiveFilters =
    filters.search !== '' ||
    filters.genre !== 'All' ||
    filters.platform !== 'All' ||
    filters.sortBy !== 'popularity';

  return (
    <div className="space-y-4 p-5 rounded-2xl bg-[#111322] border border-slate-800/80 shadow-md">
      {/* Top search & dropdowns row */}
      <div className="flex flex-col md:flex-row gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            placeholder="Buscar por título de juego..."
            aria-label="Buscar juegos por título"
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#16182c] border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => onFilterChange('search', '')}
              aria-label="Borrar búsqueda"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Platform Selector */}
        <div className="w-full md:w-48">
          <select
            value={filters.platform}
            onChange={(e) => onFilterChange('platform', e.target.value as Platform | 'All')}
            aria-label="Filtrar por plataforma"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#16182c] border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-purple-500 transition-colors cursor-pointer"
          >
            {PLATFORMS.map((plat) => (
              <option key={plat} value={plat}>
                {plat === 'All' ? 'Todas las plataformas' : plat}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Selector */}
        <div className="w-full md:w-48">
          <select
            value={filters.sortBy}
            onChange={(e) => onFilterChange('sortBy', e.target.value as SortOption)}
            aria-label="Ordenar por"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#16182c] border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-purple-500 transition-colors cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Genre Pills Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar">
        <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 pr-1 shrink-0">
          <SlidersHorizontal className="w-3.5 h-3.5" /> Género:
        </span>
        {GENRES.map((genre) => {
          const isActive = filters.genre === genre;
          return (
            <button
              key={genre}
              type="button"
              onClick={() => onFilterChange('genre', genre)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-900/40 font-semibold'
                  : 'bg-[#16182c] text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              {genre === 'All' ? 'Todos los géneros' : genre}
            </button>
          );
        })}
      </div>

      {/* Filter Stats & Reset */}
      <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/60">
        <span>
          Mostrando <strong className="text-purple-300 font-semibold">{totalResults}</strong>{' '}
          videojuegos encontrados
        </span>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="text-xs text-purple-400 hover:text-purple-300 underline underline-offset-4 transition-colors font-medium"
          >
            Restablecer filtros
          </button>
        )}
      </div>
    </div>
  );
};
