import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { GameDetailPage } from './GameDetailPage';

describe('GameDetailPage Component', () => {
  beforeEach(() => {
    window.localStorage.clear();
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

  it('toggles favorite status and persists it to localStorage', async () => {
    const user = userEvent.setup();
    renderWithRoute('/games/game-elden-ring');

    // Inicialmente Elden Ring viene como favorito por defecto en nuestra configuración
    const favButton = screen.getByRole('button', { name: /quitar de favoritos/i });
    expect(favButton).toBeInTheDocument();

    // Hacemos click para quitarlo
    await user.click(favButton);

    const updatedButton = screen.getByRole('button', { name: /agregar a favoritos/i });
    expect(updatedButton).toBeInTheDocument();

    // Verificamos que se sincronizó en localStorage
    const savedFavs = JSON.parse(window.localStorage.getItem('gamehub_favorites') || '[]');
    expect(savedFavs).not.toContain('game-elden-ring');
  });

  it('renders not found state when gameId does not exist', () => {
    renderWithRoute('/games/juego-fantasma-inexistente');

    expect(screen.getByRole('heading', { level: 1, name: /videojuego no encontrado/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /volver al catálogo/i })).toBeInTheDocument();
  });
});
