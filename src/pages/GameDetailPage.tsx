import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  Heart,
  Calendar,
  Gamepad,
  Sparkles,
  Share2,
  Tag,
  Monitor,
  Check,
  Plus,
} from 'lucide-react';
import { MOCK_GAMES } from '../data/mockGames';
import { useLibraryStore } from '../stores/useLibraryStore';
import type { Platform } from '../types/game';

const renderPlatformIcon = (platform: Platform) => {
  switch (platform) {
    case 'PC':
      return <Monitor className="w-4 h-4" />;
    default:
      return <Gamepad className="w-4 h-4" />;
  }
};

export const GameDetailPage = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();

  // Estado global desde Zustand con selectores granulares
  const isFavorite = useLibraryStore((state) =>
    gameId ? state.favoriteIds.includes(gameId) : false
  );
  const isInLibrary = useLibraryStore((state) =>
    gameId ? state.entries.some((entry) => entry.gameId === gameId) : false
  );
  const toggleFavorite = useLibraryStore((state) => state.toggleFavorite);
  const addGame = useLibraryStore((state) => state.addGame);
  const removeGame = useLibraryStore((state) => state.removeGame);

  // Asegurar que la página inicie arriba en cada transición
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [gameId]);

  const game = MOCK_GAMES.find((g) => g.id === gameId);

  // Caso límite: Juego no encontrado
  if (!game) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
        <div className="p-4 rounded-2xl bg-[#141625] border border-slate-800 text-purple-400">
          <Gamepad className="w-12 h-12 stroke-[1.5]" />
        </div>
        <h1 className="text-2xl font-bold text-white">Videojuego no encontrado</h1>
        <p className="text-slate-400 max-w-md text-sm">
          El juego con identificador <code className="text-purple-400 font-mono">"{gameId}"</code> no existe en el catálogo o ha sido retirado.
        </p>
        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-sm transition-colors shadow-lg shadow-purple-900/30"
        >
          <ArrowLeft className="w-4 h-4" /> Volver al catálogo
        </Link>
      </div>
    );
  }

  const handleToggleFavorite = () => {
    toggleFavorite(game.id);
  };

  const handleToggleLibrary = () => {
    if (isInLibrary) {
      removeGame(game.id);
    } else {
      addGame(game.id);
    }
  };

  // Formato legible de fecha
  const formattedReleaseDate = new Date(game.releaseDate).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Botón Volver */}
      <div>
        <button
          type="button"
          onClick={() => navigate('/catalog')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-400 hover:text-white bg-[#141625] hover:bg-slate-800/80 border border-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Volver al Explorador
        </button>
      </div>

      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900">
        <div className="relative aspect-[21/9] min-h-[300px] w-full">
          <img
            src={game.bannerImage}
            alt={game.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d14] via-[#0c0d14]/60 to-transparent" />
        </div>

        {/* Floating Info Overlay */}
        <div className="absolute bottom-0 inset-x-0 p-6 md:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1 px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md text-amber-300 text-xs font-bold border border-white/10">
                <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                {game.rating.toFixed(1)} / 5.0
              </span>

              {game.isPopular && (
                <span className="flex items-center gap-1 px-3 py-1 rounded-lg bg-purple-600/70 backdrop-blur-md text-white text-xs font-semibold">
                  <Sparkles className="w-3 h-3" /> Popular
                </span>
              )}

              <span className="px-3 py-1 rounded-lg bg-emerald-500/20 backdrop-blur-md text-emerald-400 text-xs font-semibold border border-emerald-500/30">
                {game.price === 0 ? 'Free to Play' : `$${game.price.toFixed(2)}`}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
              {game.title}
            </h1>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleFavorite}
              aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
              className={`p-3.5 rounded-2xl backdrop-blur-md transition-all duration-200 border cursor-pointer ${
                isFavorite
                  ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 shadow-lg shadow-rose-900/40'
                  : 'bg-[#141625] text-slate-300 hover:text-white border-slate-800 hover:border-slate-700'
              }`}
            >
              <Heart
                className={`w-5 h-5 transition-transform ${
                  isFavorite ? 'fill-rose-500 scale-110 text-rose-500' : 'text-slate-300'
                }`}
              />
            </button>

            <button
              type="button"
              onClick={handleToggleLibrary}
              className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm tracking-wide transition-all hover:scale-[1.02] cursor-pointer ${
                isInLibrary
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-rose-500/20 hover:text-rose-300 hover:border-rose-500/40'
                  : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-xl shadow-purple-900/40'
              }`}
            >
              {isInLibrary ? (
                <>
                  <Check className="w-4 h-4" /> En tu Biblioteca
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" /> Agregar a Biblioteca
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Synopsis and Media */}
        <div className="lg:col-span-2 space-y-6">
          <section className="p-6 rounded-2xl bg-[#111322] border border-slate-800 space-y-3">
            <h2 className="text-xl font-bold text-white">Acerca del juego</h2>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base">
              {game.description}
            </p>
          </section>

          <section className="p-6 rounded-2xl bg-[#111322] border border-slate-800 space-y-4">
            <h2 className="text-xl font-bold text-white">Plataformas Soportadas</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {game.platforms.map((platform) => (
                <div
                  key={platform}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#16182c] border border-slate-800 text-slate-300"
                >
                  {renderPlatformIcon(platform)}
                  <span className="text-xs font-semibold">{platform}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Technical Metadata Card */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-[#111322] border border-slate-800 space-y-5">
            <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
              Ficha Técnica
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-400 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-purple-400" /> Lanzamiento:
                </span>
                <span className="text-slate-200 font-medium">{formattedReleaseDate}</span>
              </div>

              <div className="flex items-center justify-between py-1">
                <span className="text-slate-400 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-indigo-400" /> Géneros:
                </span>
                <div className="flex flex-wrap gap-1 justify-end max-w-[60%]">
                  {game.genres.map((g) => (
                    <span
                      key={g}
                      className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-purple-300 font-medium"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between py-1">
                <span className="text-slate-400 flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-pink-400" /> Estado:
                </span>
                <span className="text-emerald-400 font-semibold">Disponible</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
