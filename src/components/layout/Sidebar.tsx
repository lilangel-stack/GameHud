import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  Library,
  Gamepad2,
  User,
  X,
  Flame,
  BatteryMedium,
  Sparkles,
} from 'lucide-react';
import type { NavItem } from '../../types/navigation';
import { useLibraryStore } from '../../stores/useLibraryStore';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Explorar', path: '/catalog', icon: Compass },
  { label: 'Biblioteca', path: '/library', icon: Library },
  { label: 'Minijuegos', path: '/minigames', icon: Gamepad2, badge: 'XP+' },
  { label: 'Perfil Gamer', path: '/profile', icon: User },
];

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  // Selector granular: Sidebar solo se re-renderiza si cambia la cantidad de juegos
  const libraryCount = useLibraryStore((state) => state.entries.length);
  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar aside */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-64 bg-[#0e101d] border-r border-slate-800/80 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand / Logo */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-slate-800/60">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-500 shadow-lg shadow-purple-500/20">
              <Flame className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <span className="text-xl font-black tracking-wider text-white">
                GAME<span className="text-purple-400">HUB</span>
              </span>
              <span className="block text-[10px] font-semibold text-slate-500 tracking-widest uppercase">
                Gamer Universe
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 lg:hidden"
            aria-label="Cerrar menú de navegación"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto" aria-label="Menú principal">
          <span className="px-3 text-[11px] font-bold text-slate-500 tracking-wider uppercase">
            Navegación
          </span>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const badgeValue = item.path === '/library' ? libraryCount : item.badge;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                    isActive
                      ? 'bg-purple-600/15 text-purple-300 border-l-4 border-purple-500 shadow-sm shadow-purple-900/30 font-semibold'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40 border-l-4 border-transparent'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${
                          isActive ? 'text-purple-400' : 'text-slate-400 group-hover:text-slate-200'
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>

                    {badgeValue !== undefined && (
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                          isActive
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {badgeValue}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom system status card (Inspirado en el widget de la imagen 1) */}
        <div className="p-4 m-4 rounded-2xl bg-gradient-to-b from-[#16182c] to-[#121324] border border-slate-800 shadow-inner">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold flex items-center gap-1.5 text-slate-300">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Nivel Gamer 12
            </span>
            <span className="text-[10px] font-mono text-purple-400">75% XP</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-500 to-indigo-500 h-1.5 rounded-full w-[75%]" />
          </div>
          <div className="flex items-center justify-between mt-3 text-[11px] text-slate-500">
            <span className="flex items-center gap-1">
              <BatteryMedium className="w-3.5 h-3.5 text-emerald-400" /> Controller
            </span>
            <span className="text-emerald-400 font-mono">Conectado</span>
          </div>
        </div>
      </aside>
    </>
  );
};
