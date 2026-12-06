import { useState } from 'react';
import { X, FolderPlus } from 'lucide-react';

interface CustomListModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (name: string, description: string) => void;
}

export const CustomListModal = ({ isOpen, onClose, onCreate }: CustomListModalProps) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();

    if (cleanName.length < 2) {
      setError('El nombre de la lista debe tener al menos 2 caracteres.');
      return;
    }

    onCreate(cleanName, description);
    setName('');
    setDescription('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-list-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#131525] border border-slate-800 shadow-2xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h2
            id="custom-list-modal-title"
            className="text-lg font-bold text-white flex items-center gap-2"
          >
            <FolderPlus className="w-5 h-5 text-purple-400" />
            Nueva Lista Personalizada
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="list-name" className="block text-xs font-semibold text-slate-300">
              Nombre de la lista *
            </label>
            <input
              id="list-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Ej. Top RPGs, Cooperativo con amigos..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#181b2e] border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            />
            {error && <p className="text-xs text-rose-400">{error}</p>}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="list-description"
              className="block text-xs font-semibold text-slate-300"
            >
              Descripción (opcional)
            </label>
            <textarea
              id="list-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="¿Qué tienen en común estos videojuegos?"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#181b2e] border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-slate-800/70 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-sm font-semibold text-white bg-purple-600 hover:bg-purple-500 transition-colors shadow-lg shadow-purple-900/30 cursor-pointer"
            >
              Crear Lista
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
