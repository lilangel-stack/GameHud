import { Link } from 'react-router-dom';
import { Clock, Heart, Trash2, Plus, FolderPlus } from 'lucide-react';
import type { Game } from '../../types/game';
import type { CustomList, GamePlayStatus, LibraryEntry } from '../../types/library';

interface LibraryGameCardProps {
  game: Game;
  entry: LibraryEntry;
  isFavorite: boolean;
  customLists: readonly CustomList[];
  onStatusChange: (gameId: string, status: GamePlayStatus) => void;
  onHoursChange: (gameId: string, hours: number) => void;
  onToggleFavorite: (gameId: string) => void;
  onRemove: (gameId: string) => void;
  onToggleInList: (listId: string, gameId: string) => void;
}

const STATUS_OPTIONS: readonly { value: GamePlayStatus; label: string; badgeClass: string }[] = [
  { value: 'playing', label: 'Jugando', badgeClass: 'text-sky-300 border-sky-500/30 bg-sky-500/15' },
  { value: 'completed', label: 'Completado', badgeClass: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/15' },
  { value: 'backlog', label: 'Backlog', badgeClass: 'text-purple-300 border-purple-500/30 bg-purple-500/15' },
  { value: 'abandoned', label: 'Abandonado', badgeClass: 'text-slate-400 border-slate-700 bg-slate-800/60' },
];

export const LibraryGameCard = ({
  game,
  entry,
  isFavorite,
  customLists,
  onStatusChange,
  onHoursChange,
  onToggleFavorite,
  onRemove,
  onToggleInList,
}: LibraryGameCardProps) => {
  const currentStatusMeta =
    STATUS_OPTIONS.find((opt) => opt.value === entry.status) ?? STATUS_OPTIONS[2];

  const handleHoursInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseFloat(e.target.value);
    onHoursChange(game.id, Number.isNaN(parsed) ? 0 : parsed);
  };

  return (
    <article
      data-testid={`library-card-${game.id}`}
      className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-[#131525] border border-slate-800/80 hover:border-purple-500/40 transition-all shadow-lg"
    >
      {/* Portada */}
      <Link
        to={`/games/${game.id}`}
        className="relative w-full sm:w-36 h-44 sm:h-auto shrink-0 rounded-xl overflow-hidden bg-slate-900 group"
      >
        <img
          src={game.coverImage}
          alt={game.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </Link>

      {/* Contenido y Controles */}
      <div className="flex flex-col flex-1 justify-between gap-4 min-w-0">
        {/* Cabecera: título, estado badge y botones rápidos */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/games/${game.id}`}
              className="text-lg font-bold text-white hover:text-purple-300 transition-colors line-clamp-1"
            >
              {game.title}
            </Link>
            <div className="flex flex-wrap items-center gap-2 mt-1.5">
              <span
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${currentStatusMeta.badgeClass}`}
              >
                {currentStatusMeta.label}
              </span>
              {game.genres.slice(0, 2).map((genre) => (
                <span
                  key={genre}
                  className="px-2 py-0.5 rounded-md bg-slate-800/70 text-[11px] text-slate-400"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(game.id)}
              aria-label={
                isFavorite
                  ? `Quitar ${game.title} de favoritos`
                  : `Marcar ${game.title} como favorito`
              }
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-rose-500/15 text-rose-400 border-rose-500/40'
                  : 'bg-[#181b2e] text-slate-400 hover:text-white border-slate-800'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => onRemove(game.id)}
              aria-label={`Eliminar ${game.title} de la biblioteca`}
              className="p-2 rounded-xl bg-[#181b2e] text-slate-400 hover:text-rose-400 hover:border-rose-500/40 border border-slate-800 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Controles de Estado y Horas Jugadas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800/60">
          {/* Selector de Estado */}
          <label className="flex flex-col gap-1 text-xs text-slate-400">
            <span className="font-medium">Estado de juego</span>
            <select
              value={entry.status}
              onChange={(e) => onStatusChange(game.id, e.target.value as GamePlayStatus)}
              aria-label={`Estado de ${game.title}`}
              className="px-3 py-2 rounded-xl bg-[#181b2e] border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-purple-500 cursor-pointer"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          {/* Registro de Horas Jugadas */}
          <div className="flex flex-col gap-1 text-xs text-slate-400">
            <span className="font-medium flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-purple-400" /> Horas jugadas
            </span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                step={0.5}
                value={entry.hoursPlayed}
                onChange={handleHoursInput}
                aria-label={`Horas jugadas de ${game.title}`}
                className="w-full px-3 py-2 rounded-xl bg-[#181b2e] border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-purple-500"
              />
              <button
                type="button"
                onClick={() => onHoursChange(game.id, entry.hoursPlayed + 1)}
                aria-label={`Sumar 1 hora a ${game.title}`}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/35 text-purple-300 border border-purple-500/30 text-xs font-semibold shrink-0 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> 1h
              </button>
            </div>
          </div>
        </div>

        {/* Asignación a Listas Personalizadas */}
        {customLists.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/60">
            <span className="text-[11px] text-slate-500 flex items-center gap-1 mr-1">
              <FolderPlus className="w-3.5 h-3.5" /> Listas:
            </span>
            {customLists.map((list) => {
              const isInList = list.gameIds.includes(game.id);
              return (
                <button
                  key={list.id}
                  type="button"
                  onClick={() => onToggleInList(list.id, game.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                    isInList
                      ? 'bg-indigo-600/25 text-indigo-300 border-indigo-500/50'
                      : 'bg-[#181b2e] text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {isInList ? `✓ ${list.name}` : `+ ${list.name}`}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
};
