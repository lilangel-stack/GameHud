import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CustomList, GamePlayStatus, LibraryEntry } from '../types/library';

export interface LibraryState {
  entries: LibraryEntry[];
  favoriteIds: string[];
  customLists: CustomList[];

  // Acciones de Biblioteca
  addGame: (gameId: string) => void;
  removeGame: (gameId: string) => void;
  updateStatus: (gameId: string, status: GamePlayStatus) => void;
  updateHours: (gameId: string, hours: number) => void;

  // Acciones de Favoritos (unificado entre Catálogo, Detalle y Biblioteca)
  toggleFavorite: (gameId: string) => void;

  // Acciones de Listas Personalizadas
  createCustomList: (name: string, description: string) => void;
  deleteCustomList: (listId: string) => void;
  toggleGameInList: (listId: string, gameId: string) => void;
}

export const INITIAL_LIBRARY_ENTRIES: LibraryEntry[] = [
  {
    gameId: 'game-elden-ring',
    status: 'playing',
    hoursPlayed: 42.5,
    dateAdded: '2026-01-15T10:00:00.000Z',
    lastPlayed: '2026-02-20T21:30:00.000Z',
  },
  {
    gameId: 'game-hollow-knight',
    status: 'completed',
    hoursPlayed: 38,
    dateAdded: '2026-01-10T15:00:00.000Z',
    lastPlayed: '2026-02-01T19:00:00.000Z',
  },
];

export const INITIAL_CUSTOM_LISTS: CustomList[] = [
  {
    id: 'list-weekend',
    name: 'Fin de Semana',
    description: 'Juegos ideales para sesiones largas',
    gameIds: ['game-elden-ring'],
  },
];

export const useLibraryStore = create<LibraryState>()(
  persist(
    (set) => ({
      entries: INITIAL_LIBRARY_ENTRIES,
      favoriteIds: ['game-elden-ring'],
      customLists: INITIAL_CUSTOM_LISTS,

      addGame: (gameId) =>
        set((state) => {
          if (state.entries.some((entry) => entry.gameId === gameId)) {
            return state;
          }
          const newEntry: LibraryEntry = {
            gameId,
            status: 'backlog',
            hoursPlayed: 0,
            dateAdded: new Date().toISOString(),
          };
          return { entries: [newEntry, ...state.entries] };
        }),

      removeGame: (gameId) =>
        set((state) => ({
          entries: state.entries.filter((entry) => entry.gameId !== gameId),
          // Integridad referencial: también lo quitamos de las listas personalizadas
          customLists: state.customLists.map((list) => ({
            ...list,
            gameIds: list.gameIds.filter((id) => id !== gameId),
          })),
        })),

      updateStatus: (gameId, status) =>
        set((state) => ({
          entries: state.entries.map((entry) =>
            entry.gameId === gameId
              ? { ...entry, status, lastPlayed: new Date().toISOString() }
              : entry
          ),
        })),

      updateHours: (gameId, hours) =>
        set((state) => {
          const safeHours = Number.isFinite(hours)
            ? Math.max(0, Math.round(hours * 10) / 10)
            : 0;

          return {
            entries: state.entries.map((entry) =>
              entry.gameId === gameId
                ? {
                    ...entry,
                    hoursPlayed: safeHours,
                    lastPlayed: new Date().toISOString(),
                  }
                : entry
            ),
          };
        }),

      toggleFavorite: (gameId) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(gameId)
            ? state.favoriteIds.filter((id) => id !== gameId)
            : [...state.favoriteIds, gameId],
        })),

      createCustomList: (name, description) =>
        set((state) => {
          const cleanName = name.trim();
          if (!cleanName) return state;

          const newList: CustomList = {
            id: `list-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name: cleanName,
            description: description.trim(),
            gameIds: [],
          };
          return { customLists: [...state.customLists, newList] };
        }),

      deleteCustomList: (listId) =>
        set((state) => ({
          customLists: state.customLists.filter((list) => list.id !== listId),
        })),

      toggleGameInList: (listId, gameId) =>
        set((state) => ({
          customLists: state.customLists.map((list) => {
            if (list.id !== listId) return list;
            const exists = list.gameIds.includes(gameId);
            return {
              ...list,
              gameIds: exists
                ? list.gameIds.filter((id) => id !== gameId)
                : [...list.gameIds, gameId],
            };
          }),
        })),
    }),
    {
      name: 'gamehub-library-storage',
    }
  )
);
