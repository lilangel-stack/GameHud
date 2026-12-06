import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Library,
  Clock,
  CheckCircle2,
  Gamepad2,
  FolderPlus,
  Trash2,
  Compass,
} from 'lucide-react';
import { MOCK_GAMES } from '../data/mockGames';
import { useLibraryStore } from '../stores/useLibraryStore';
import { LibraryGameCard } from '../components/library/LibraryGameCard';
import { CustomListModal } from '../components/library/CustomListModal';
import type { GamePlayStatus } from '../types/library';

type LibraryFilterTab = 'all' | 'favorites' | GamePlayStatus;

const FILTER_TABS: readonly { id: LibraryFilterTab; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'playing', label: 'Jugando' },
  { id: 'completed', label: 'Completados' },
  { id: 'backlog', label: 'Backlog' },
  { id: 'abandoned', label: 'Abandonados' },
  { id: 'favorites', label: 'Favoritos' },
];

export const LibraryPage = () => {
  const entries = useLibraryStore((state) => state.entries);
  const favoriteIds = useLibraryStore((state) => state.favoriteIds);
  const customLists = useLibraryStore((state) => state.customLists);
  const updateStatus = useLibraryStore((state) => state.updateStatus);
  const updateHours = useLibraryStore((state) => state.updateHours);
  const removeGame = useLibraryStore((state) => state.removeGame);
  const toggleFavorite = useLibraryStore((state) => state.toggleFavorite);
  const createCustomList = useLibraryStore((state) => state.createCustomList);
  const deleteCustomList = useLibraryStore((state) => state.deleteCustomList);
  const toggleGameInList = useLibraryStore((state) => state.toggleGameInList);

  const [activeTab, setActiveTab] = useState<LibraryFilterTab>('all');
  const [selectedListId, setSelectedListId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  // Mapa rápido ID -> Game en O(1) para combinar LibraryEntry con los datos del catálogo
  const gamesById = useMemo(
    () => new Map(MOCK_GAMES.map((game) => [game.id, game])),
    []
  );

  // Estado Derivado: estadísticas agregadas calculadas siempre desde `entries`
  const stats = useMemo(() => {
    const totalGames = entries.length;
    const completedGames = entries.filter((e) => e.status === 'completed').length;
    const playingGames = entries.filter((e) => e.status === 'playing').length;
    const totalHours = entries.reduce((acc, e) => acc + e.hoursPlayed, 0);

    return {
      totalGames,
      completedGames,
      playingGames,
      totalHours: Math.round(totalHours * 10) / 10,
    };
  }, [entries]);

  // Estado Derivado: entradas filtradas por tab y/o lista personalizada
  const filteredEntries = useMemo(() => {
    const activeList = selectedListId
      ? customLists.find((list) => list.id === selectedListId)
      : null;

    return entries.filter((entry) => {
      if (activeList && !activeList.gameIds.includes(entry.gameId)) {
        return false;
      }
      if (activeTab === 'all') return true;
      if (activeTab === 'favorites') return favoriteSet.has(entry.gameId);
      return entry.status === activeTab;
    });
  }, [entries, activeTab, selectedListId, customLists, favoriteSet]);

  const handleDeleteList = (listId: string) => {
    if (selectedListId === listId) {
      setSelectedListId(null);
    }
    deleteCustomList(listId);
  };

  return (
    <div className="space-y-8">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white lg:text-4xl">
            Mi Biblioteca
          </h1>
          <p className="text-slate-400 mt-1">
            Administra tu colección, registra tus horas de juego y organiza listas personalizadas.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors shadow-lg shadow-purple-900/30 cursor-pointer shrink-0"
        >
          <FolderPlus className="w-4 h-4" /> Nueva Lista
        </button>
      </div>

      {/* Tarjetas de Estadísticas Derivadas */}
      <section aria-label="Resumen de biblioteca" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-[#131525] border border-slate-800/80">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
            <Library className="w-4 h-4 text-purple-400" /> En Biblioteca
          </span>
          <p className="text-2xl font-black text-white mt-1" data-testid="stat-total-games">
            {stats.totalGames}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#131525] border border-slate-800/80">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
            <Gamepad2 className="w-4 h-4 text-sky-400" /> Jugando
          </span>
          <p className="text-2xl font-black text-white mt-1" data-testid="stat-playing-games">
            {stats.playingGames}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#131525] border border-slate-800/80">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Completados
          </span>
          <p className="text-2xl font-black text-white mt-1" data-testid="stat-completed-games">
            {stats.completedGames}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#131525] border border-slate-800/80">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-amber-400" /> Horas Totales
          </span>
          <p className="text-2xl font-black text-white mt-1" data-testid="stat-total-hours">
            {stats.totalHours}h
          </p>
        </div>
      </section>

      {/* Filtros por Estado y Listas Personalizadas */}
      <div className="space-y-4 p-4 rounded-2xl bg-[#111322] border border-slate-800/80">
        {/* Pestañas de estado */}
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-900/40'
                    : 'bg-[#181b2e] text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Listas Personalizadas */}
        {customLists.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-800/60">
            <span className="text-xs font-semibold text-slate-500 mr-1">Mis Listas:</span>
            <button
              type="button"
              onClick={() => setSelectedListId(null)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                selectedListId === null
                  ? 'bg-indigo-600/30 text-indigo-200 border border-indigo-500/50'
                  : 'bg-[#181b2e] text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              Todas las listas
            </button>

            {customLists.map((list) => {
              const isSelected = selectedListId === list.id;
              return (
                <div
                  key={list.id}
                  className={`inline-flex items-center rounded-lg border text-xs ${
                    isSelected
                      ? 'bg-indigo-600/30 text-indigo-200 border-indigo-500/50'
                      : 'bg-[#181b2e] text-slate-300 border-slate-800'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedListId(list.id)}
                    className="px-3 py-1 font-medium cursor-pointer"
                    title={list.description || list.name}
                  >
                    {list.name} ({list.gameIds.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteList(list.id)}
                    aria-label={`Eliminar lista ${list.name}`}
                    className="pr-2 pl-1 py-1 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Listado de Juegos en Biblioteca */}
      {filteredEntries.length > 0 ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {filteredEntries.map((entry) => {
            const game = gamesById.get(entry.gameId);
            if (!game) return null;

            return (
              <LibraryGameCard
                key={entry.gameId}
                game={game}
                entry={entry}
                isFavorite={favoriteSet.has(entry.gameId)}
                customLists={customLists}
                onStatusChange={updateStatus}
                onHoursChange={updateHours}
                onToggleFavorite={toggleFavorite}
                onRemove={removeGame}
                onToggleInList={toggleGameInList}
              />
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl bg-[#131525] border border-slate-800 space-y-4">
          <Library className="w-12 h-12 text-slate-600" />
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white">No hay juegos en esta vista</h2>
            <p className="text-sm text-slate-400 max-w-md">
              {entries.length === 0
                ? 'Tu biblioteca está vacía. Explora el catálogo para agregar tus videojuegos favoritos.'
                : 'Ningún juego coincide con el filtro o la lista seleccionada.'}
            </p>
          </div>
          {entries.length === 0 ? (
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors"
            >
              <Compass className="w-4 h-4" /> Explorar Catálogo
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                setActiveTab('all');
                setSelectedListId(null);
              }}
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Ver toda mi biblioteca
            </button>
          )}
        </div>
      )}

      {/* Modal de Creación de Lista Personalizada */}
      <CustomListModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={createCustomList}
      />
    </div>
  );
};
