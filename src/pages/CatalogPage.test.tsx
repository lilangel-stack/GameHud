import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { CatalogPage } from './CatalogPage';

describe('CatalogPage Integration', () => {
  const renderCatalog = () => render(<MemoryRouter><CatalogPage /></MemoryRouter>);

  it('renders the catalog title and initial game cards', () => {
    renderCatalog();

    expect(screen.getByRole('heading', { name: /explorador de juegos/i })).toBeInTheDocument();
    expect(screen.getByText('Elden Ring')).toBeInTheDocument();
    expect(screen.getByText("Baldur's Gate 3")).toBeInTheDocument();
  });

  it('filters games by text search input', async () => {
    const user = userEvent.setup();
    renderCatalog();

    const searchInput = screen.getByRole('searchbox', { name: /buscar juegos por título/i });
    await user.type(searchInput, 'Hollow');

    await waitFor(() => {
      expect(screen.getByText('Hollow Knight')).toBeInTheDocument();
      expect(screen.queryByText('Elden Ring')).not.toBeInTheDocument();
    });
  });

  it('filters games when clicking a genre pill button', async () => {
    const user = userEvent.setup();
    renderCatalog();

    const sportsPill = screen.getByRole('button', { name: /^sports$/i });
    await user.click(sportsPill);

    expect(screen.getByText('Forza Horizon 5')).toBeInTheDocument();
    expect(screen.queryByText('Elden Ring')).not.toBeInTheDocument();
  });

  it('shows empty state when no games match and restores when resetting', async () => {
    const user = userEvent.setup();
    renderCatalog();

    const searchInput = screen.getByRole('searchbox', { name: /buscar juegos por título/i });
    await user.type(searchInput, 'JuegoInexistente123');

    expect(await screen.findByText(/no se encontraron videojuegos/i)).toBeInTheDocument();

    const resetButton = screen.getByRole('button', { name: /restablecer todos los filtros/i });
    await user.click(resetButton);

    expect(await screen.findByText('Elden Ring')).toBeInTheDocument();
  });
});
