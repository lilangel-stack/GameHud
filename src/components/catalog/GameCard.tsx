import { Link } from 'react-router-dom';
import { Star, Heart, Monitor, Gamepad } from 'lucide-react';
import type { Game, Platform } from '../../types/game';

interface GameCardProps {
  game: Game;
  isFavorite: boolean;
  onToggleFavorite: (gameId: string) => void;
}

const renderPlatformIcon = (platform: Platform) => {
  switch (platform) {
    case 'PC':
      return <Monitor className="w-3.5 h-3.5" />;
    default:
      return <Gamepad className="w-3.5 h-3.5" />;
  }
};

export const GameCard = ({ game, isFavorite, onToggleFavorite }: GameCardProps) => {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite(game.id);
  };

  return (
    <article
      data-testid={`game-card-${game.id}`}
      className="group relative flex flex-col rounded-2xl bg-[#131525] border border-slate-800/80 overflow-hidden shadow-lg transition-all duration-300 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-950/30 hover:-translate-y-1"
    >
      {/* Cover image container */}
      <Link
        to={`/games/${game.id}`}
        aria-label={`Ver detalles de ${game.title}`}
        className="block relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-slate-900"
      >
        <img
          src={game.coverImage}
          alt={game.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#131525] via-transparent to-black/40" />

        {/* Top bar over image: Rating & Favorite */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between">
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-amber-300 text-xs font-bold border border-white/10">
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
            {game.rating.toFixed(1)}
          </span>

          <button
            type="button"
            onClick={handleFavoriteClick}
            aria-label={isFavorite ? `Quitar ${game.title} de favoritos` : `Agregar ${game.title} a favoritos`}
            className={`p-2 rounded-xl backdrop-blur-md transition-all duration-200 ${
              isFavorite
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 shadow-sm shadow-rose-900/40'
                : 'bg-black/50 text-slate-300 hover:text-white hover:bg-black/80 border border-white/10'
            }`}
          >
            <Heart
              className={`w-4 h-4 transition-transform ${
                isFavorite ? 'fill-rose-500 scale-110 text-rose-500' : 'text-slate-300'
              }`}
            />
          </button>
        </div>

        {/* Platforms icons bottom of image */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
          {game.platforms.map((platform) => (
            <span
              key={platform}
              className="p-1.5 rounded-md bg-black/60 backdrop-blur-md text-slate-300 border border-white/10"
              title={platform}
            >
              {renderPlatformIcon(platform)}
            </span>
          ))}
        </div>
      </Link>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Link to={`/games/${game.id}`} className="hover:underline">
            <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-1">
              {game.title}
            </h3>
          </Link>
          <span className="text-sm font-semibold text-purple-400 whitespace-nowrap">
            {game.price === 0 ? 'Free' : `$${game.price.toFixed(2)}`}
          </span>
        </div>

        <p className="text-xs text-slate-400 line-clamp-2 mb-4 flex-1">
          {game.description}
        </p>

        {/* Genres tags */}
        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-slate-800/60">
          {game.genres.map((genre) => (
            <span
              key={genre}
              className="px-2 py-0.5 rounded-md bg-slate-800/60 text-[11px] font-medium text-slate-400"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};
