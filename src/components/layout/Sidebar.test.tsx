import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Sidebar } from './Sidebar';

describe('Sidebar Component', () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
  };

  const renderWithRouter = (ui: React.ReactElement, initialRoute = '/') => {
    return render(
      <MemoryRouter initialEntries={[initialRoute]}>
        {ui}
      </MemoryRouter>
    );
  };

  it('renders brand name and all navigation links', () => {
    renderWithRouter(<Sidebar {...defaultProps} />);

    expect(screen.getByText('GAME')).toBeInTheDocument();
    expect(screen.getByText('HUB')).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /dashboard/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /explorar/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /biblioteca/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /minijuegos/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /perfil gamer/i })).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked on mobile', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    renderWithRouter(<Sidebar isOpen={true} onClose={handleClose} />);

    const closeButton = screen.getByLabelText(/cerrar menú de navegación/i);
    await user.click(closeButton);

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when a navigation item is clicked', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    renderWithRouter(<Sidebar isOpen={true} onClose={handleClose} />);

    const libraryLink = screen.getByRole('link', { name: /biblioteca/i });
    await user.click(libraryLink);

    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
