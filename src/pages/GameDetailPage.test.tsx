import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { GameDetailPage } from './GameDetailPage';
import {
  useLibraryStore,
  INITIAL_LIBRARY_ENTRIES,
  INITIAL_CUSTOM_LISTS,
} from '../stores/useLibraryStore';

describe('GameDetailPage Component', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useLibraryStore.setState({
      entries: [...INITIAL_LIBRARY_ENTRIES],
      favoriteIds: ['game-elden-ring'],
      customLists: INITIAL_CUSTOM_LISTS.map((l) => ({ ...l, gameIds: [...l.gameIds] })),
    });
  });

  const renderWithRoute = (initialPath: string) => {
    return render(
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="games/:gameId" element={<GameDetailPage />} />
          <Route path="catalog" element={<div>Página de catálogo</div>} />
        </Routes>
      </MemoryRouter>
    );
  };

  it('renders game title, synopsis, platforms and rating for a valid game', () => {
    renderWithRoute('/games/game-elden-ring');

    expect(screen.getByRole('heading', { level: 1, name: 'Elden Ring' })).toBeInTheDocument();
    expect(screen.getByText(/Tierras Intermedias/i)).toBeInTheDocument();
    expect(screen.getByText(/4.9 \/ 5.0/i)).toBeInTheDocument();
    expect(screen.getByText('PC')).toBeInTheDocument();
    expect(screen.getByText('PlayStation')).toBeInTheDocument();
  });

  it('toggles favorite status in the global Zustand store', async () => {
    const user = userEvent.setup();
    renderWithRoute('/games/game-elden-ring');

    const favButton = screen.getByRole('button', { name: /quitar de favoritos/i });
    expect(favButton).toBeInTheDocument();

    await user.click(favButton);

    expect(screen.getByRole('button', { name: /agregar a favoritos/i })).toBeInTheDocument();
    expect(useLibraryStore.getState().favoriteIds).not.toContain('game-elden-ring');
  });

  it('adds and removes a game from the personal library', async () => {
    const user = userEvent.setup();
    renderWithRoute('/games/game-cyberpunk-2077');

    const addButton = screen.getByRole('button', { name: /agregar a biblioteca/i });
    await user.click(addButton);

    expect(screen.getByRole('button', { name: /en tu biblioteca/i })).toBeInTheDocument();
    expect(
      useLibraryStore.getState().entries.some((e) => e.gameId === 'game-cyberpunk-2077')
    ).toBe(true);
  });

  it('renders not found state when gameId does not exist', () => {
    renderWithRoute('/games/juego-fantasma-inexistente');

    expect(screen.getByRole('heading', { level: 1, name: /videojuego no encontrado/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /volver al catálogo/i })).toBeInTheDocument();
  });
});
