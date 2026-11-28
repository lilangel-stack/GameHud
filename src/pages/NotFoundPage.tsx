import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
      <span className="text-6xl font-black text-purple-500">404</span>
      <h1 className="text-2xl font-bold text-white">Zona no explorada</h1>
      <p className="text-slate-400 max-w-md">
        La página o nivel que buscas no existe o ha sido movido a otro mapa.
      </p>
      <Link
        to="/"
        className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium transition-colors"
      >
        Regresar al Dashboard
      </Link>
    </div>
  );
};
