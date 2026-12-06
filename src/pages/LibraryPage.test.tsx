import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { LibraryPage } from './LibraryPage';
import {
  useLibraryStore,
  INITIAL_LIBRARY_ENTRIES,
  INITIAL_CUSTOM_LISTS,
} from '../stores/useLibraryStore';

describe('LibraryPage Integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useLibraryStore.setState({
      entries: [...INITIAL_LIBRARY_ENTRIES],
      favoriteIds: ['game-elden-ring'],
      customLists: INITIAL_CUSTOM_LISTS.map((l) => ({ ...l, gameIds: [...l.gameIds] })),
    });
  });

  const renderLibrary = () =>
    render(
      <MemoryRouter>
        <LibraryPage />
      </MemoryRouter>
    );

  it('renders derived library statistics and initial games', () => {
    renderLibrary();

    expect(screen.getByTestId('stat-total-games')).toHaveTextContent('2');
    expect(screen.getByTestId('stat-playing-games')).toHaveTextContent('1');
    expect(screen.getByTestId('stat-completed-games')).toHaveTextContent('1');
    expect(screen.getByTestId('stat-total-hours')).toHaveTextContent('80.5h');

    expect(screen.getByText('Elden Ring')).toBeInTheDocument();
    expect(screen.getByText('Hollow Knight')).toBeInTheDocument();
  });

  it('filters library games by status tab', async () => {
    const user = userEvent.setup();
    renderLibrary();

    await user.click(screen.getByRole('button', { name: 'Completados' }));

    expect(screen.getByText('Hollow Knight')).toBeInTheDocument();
    expect(screen.queryByText('Elden Ring')).not.toBeInTheDocument();
  });

  it('increments hours played and updates derived total hours immediately', async () => {
    const user = userEvent.setup();
    renderLibrary();

    await user.click(screen.getByRole('button', { name: /sumar 1 hora a elden ring/i }));

    expect(screen.getByTestId('stat-total-hours')).toHaveTextContent('81.5h');
  });

  it('removes a game from the library', async () => {
    const user = userEvent.setup();
    renderLibrary();

    await user.click(screen.getByRole('button', { name: /eliminar hollow knight de la biblioteca/i }));

    expect(screen.queryByText('Hollow Knight')).not.toBeInTheDocument();
    expect(screen.getByTestId('stat-total-games')).toHaveTextContent('1');
  });

  it('creates a custom list through the controlled modal form', async () => {
    const user = userEvent.setup();
    renderLibrary();

    await user.click(screen.getByRole('button', { name: /nueva lista/i }));

    const nameInput = screen.getByLabelText(/nombre de la lista/i);
    await user.type(nameInput, 'Joyas Indie');
    await user.click(screen.getByRole('button', { name: /crear lista/i }));

    expect(screen.getByRole('button', { name: /joyas indie \(0\)/i })).toBeInTheDocument();
  });
});
