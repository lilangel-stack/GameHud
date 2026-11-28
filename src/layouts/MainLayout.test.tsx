import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './MainLayout';

describe('MainLayout Integration', () => {
  const renderLayout = (initialRoute = '/') => {
    return render(
      <MemoryRouter initialEntries={[initialRoute]}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<div>Dashboard Child Page</div>} />
            <Route path="library" element={<div>Library Child Page</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );
  };

  it('renders header, sidebar, and initial child route via Outlet', () => {
    renderLayout('/');

    expect(screen.getByPlaceholderText(/buscar videojuegos/i)).toBeInTheDocument();
    expect(screen.getByText('Alex Ryan')).toBeInTheDocument();
    expect(screen.getByText('Dashboard Child Page')).toBeInTheDocument();
  });

  it('navigates to another page when clicking sidebar link', async () => {
    const user = userEvent.setup();
    renderLayout('/');

    const libraryLink = screen.getByRole('link', { name: /biblioteca/i });
    await user.click(libraryLink);

    expect(screen.getByText('Library Child Page')).toBeInTheDocument();
  });
});
