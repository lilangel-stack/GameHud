import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { GameCard } from './GameCard';
import type { Game } from '../../types/game';

const MOCK_GAME: Game = {
  id: 'test-game',
  title: 'Cyberpunk Odyssey',
  description: 'Un juego futurista de exploración y combate.',
  coverImage: 'https://example.com/cover.jpg',
  bannerImage: 'https://example.com/banner.jpg',
  genres: ['Action', 'RPG'],
  platforms: ['PC', 'PlayStation'],
  releaseDate: '2024-01-01',
  rating: 4.8,
  isPopular: true,
  price: 49.99,
};

describe('GameCard Component', () => {
  const renderWithRouter = (ui: React.ReactElement) => {
    return render(<MemoryRouter>{ui}</MemoryRouter>);
  };

  it('renders title, rating, genres and price correctly', () => {
    renderWithRouter(
      <GameCard
        game={MOCK_GAME}
        isFavorite={false}
        onToggleFavorite={vi.fn()}
      />
    );

    expect(screen.getByText('Cyberpunk Odyssey')).toBeInTheDocument();
    expect(screen.getByText('4.8')).toBeInTheDocument();
    expect(screen.getByText('$49.99')).toBeInTheDocument();
    expect(screen.getByText('Action')).toBeInTheDocument();
    expect(screen.getByText('RPG')).toBeInTheDocument();
  });

  it('triggers onToggleFavorite with the game id when favorite button is clicked', async () => {
    const user = userEvent.setup();
    const handleToggle = vi.fn();

    renderWithRouter(
      <GameCard
        game={MOCK_GAME}
        isFavorite={false}
        onToggleFavorite={handleToggle}
      />
    );

    const favButton = screen.getByLabelText(/agregar cyberpunk odyssey a favoritos/i);
    await user.click(favButton);

    expect(handleToggle).toHaveBeenCalledTimes(1);
    expect(handleToggle).toHaveBeenCalledWith('test-game');
  });

  it('displays correct aria-label when game is already favorite', () => {
    renderWithRouter(
      <GameCard
        game={MOCK_GAME}
        isFavorite={true}
        onToggleFavorite={vi.fn()}
      />
    );

    expect(
      screen.getByLabelText(/quitar cyberpunk odyssey de favoritos/i)
    ).toBeInTheDocument();
  });
});
