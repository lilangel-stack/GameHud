import { describe, it, expect, beforeEach } from 'vitest';
import {
  useLibraryStore,
  INITIAL_LIBRARY_ENTRIES,
  INITIAL_CUSTOM_LISTS,
} from './useLibraryStore';

describe('useLibraryStore (Zustand)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useLibraryStore.setState({
      entries: [...INITIAL_LIBRARY_ENTRIES],
      favoriteIds: ['game-elden-ring'],
      customLists: INITIAL_CUSTOM_LISTS.map((l) => ({ ...l, gameIds: [...l.gameIds] })),
    });
  });

  it('adds a game to library without duplicating existing ones', () => {
    const { addGame } = useLibraryStore.getState();

    addGame('game-cyberpunk-2077');
    expect(useLibraryStore.getState().entries).toHaveLength(3);
    expect(useLibraryStore.getState().entries[0].gameId).toBe('game-cyberpunk-2077');
    expect(useLibraryStore.getState().entries[0].status).toBe('backlog');

    // Intentar agregar el mismo juego no debe duplicarlo
    addGame('game-cyberpunk-2077');
    expect(useLibraryStore.getState().entries).toHaveLength(3);
  });

  it('removes a game from library and also cleans it from custom lists', () => {
    const { removeGame } = useLibraryStore.getState();

    removeGame('game-elden-ring');

    const state = useLibraryStore.getState();
    expect(state.entries.some((e) => e.gameId === 'game-elden-ring')).toBe(false);
    expect(state.customLists[0].gameIds).not.toContain('game-elden-ring');
  });

  it('updates game status and clamps negative hours to 0', () => {
    const { updateStatus, updateHours } = useLibraryStore.getState();

    updateStatus('game-elden-ring', 'completed');
    updateHours('game-elden-ring', -15);

    const entry = useLibraryStore
      .getState()
      .entries.find((e) => e.gameId === 'game-elden-ring');

    expect(entry?.status).toBe('completed');
    expect(entry?.hoursPlayed).toBe(0);

    updateHours('game-elden-ring', 12.36);
    const updated = useLibraryStore
      .getState()
      .entries.find((e) => e.gameId === 'game-elden-ring');
    expect(updated?.hoursPlayed).toBe(12.4);
  });

  it('toggles favorites correctly', () => {
    const { toggleFavorite } = useLibraryStore.getState();

    toggleFavorite('game-hollow-knight');
    expect(useLibraryStore.getState().favoriteIds).toContain('game-hollow-knight');

    toggleFavorite('game-hollow-knight');
    expect(useLibraryStore.getState().favoriteIds).not.toContain('game-hollow-knight');
  });

  it('creates, updates and deletes custom lists', () => {
    const { createCustomList, toggleGameInList, deleteCustomList } =
      useLibraryStore.getState();

    // No debe crear listas con nombre vacío
    createCustomList('   ', 'Sin nombre');
    expect(useLibraryStore.getState().customLists).toHaveLength(1);

    createCustomList('Top Indies', 'Mis favoritos independientes');
    const lists = useLibraryStore.getState().customLists;
    expect(lists).toHaveLength(2);
    const createdId = lists[1].id;

    toggleGameInList(createdId, 'game-hollow-knight');
    expect(
      useLibraryStore.getState().customLists.find((l) => l.id === createdId)?.gameIds
    ).toContain('game-hollow-knight');

    deleteCustomList(createdId);
    expect(useLibraryStore.getState().customLists).toHaveLength(1);
  });
});
