import { Search, Bell, Settings, Menu } from 'lucide-react';

interface HeaderProps {
  onOpenSidebar: () => void;
}

export const Header = ({ onOpenSidebar }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-6 lg:px-8 bg-[#0c0d14]/85 backdrop-blur-md border-b border-slate-800/60">
      {/* Left: Mobile trigger & Search bar */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 lg:hidden"
          aria-label="Abrir menú"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            placeholder="Buscar videojuegos, categorías, amigos..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#141625] border border-slate-800/80 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500/80 focus:ring-2 focus:ring-purple-500/20 transition-all"
          />
        </div>
      </div>

      {/* Right: Actions and User Profile */}
      <div className="flex items-center gap-3 ml-4">
        <button
          type="button"
          className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-[#141625] border border-transparent hover:border-slate-800 transition-colors relative"
          aria-label="Ver notificaciones"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-purple-500" />
        </button>

        <button
          type="button"
          className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-[#141625] border border-transparent hover:border-slate-800 transition-colors hidden sm:flex"
          aria-label="Configuración"
        >
          <Settings className="w-5 h-5" />
        </button>

        <div className="h-6 w-[1px] bg-slate-800 hidden sm:block mx-1" />

        {/* User Card */}
        <div className="flex items-center gap-3 pl-1">
          <img
            src="https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=120&h=120&q=80"
            alt="Avatar de Alex Ryan"
            className="w-9 h-9 rounded-xl object-cover ring-2 ring-purple-500/40"
          />
          <div className="hidden md:flex flex-col text-left">
            <span className="text-sm font-semibold text-white leading-tight">Alex Ryan</span>
            <span className="text-xs text-purple-400 font-mono">@alex.gg</span>
          </div>
        </div>
      </div>
    </header>
  );
};
