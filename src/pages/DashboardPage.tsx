export const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-white lg:text-4xl">
          Dashboard Principal
        </h1>
        <p className="text-slate-400">
          Bienvenido de vuelta, gamer. Aquí tienes el resumen de tus juegos y actividades.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#141625] border border-slate-800/80 shadow-lg">
          <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">Juegos Activos</span>
          <p className="text-2xl font-bold text-white mt-1">12 Juegos</p>
        </div>
        <div className="p-5 rounded-2xl bg-[#141625] border border-slate-800/80 shadow-lg">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Horas Registradas</span>
          <p className="text-2xl font-bold text-white mt-1">258 hrs</p>
        </div>
        <div className="p-5 rounded-2xl bg-[#141625] border border-slate-800/80 shadow-lg">
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Logros Desbloqueados</span>
          <p className="text-2xl font-bold text-white mt-1">45 / 120</p>
        </div>
      </div>
    </div>
  );
};
