import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDebounce } from './useDebounce';

describe('useDebounce Hook', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns the initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('Elden', 300));
    expect(result.current).toBe('Elden');
  });

  it('updates debounced value only after the specified delay', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: '', delay: 300 } }
    );

    rerender({ value: 'Zelda', delay: 300 });

    // Antes de los 300ms mantiene el valor anterior
    act(() => {
      vi.advanceTimersByTime(299);
    });
    expect(result.current).toBe('');

    // Al cumplir los 300ms se actualiza
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current).toBe('Zelda');
  });

  it('cancels previous timer when value changes rapidly (cleanup)', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      { initialProps: { value: '' } }
    );

    rerender({ value: 'H' });
    act(() => {
      vi.advanceTimersByTime(150);
    });

    rerender({ value: 'Ho' });
    act(() => {
      vi.advanceTimersByTime(150);
    });

    rerender({ value: 'Hollow' });
    act(() => {
      vi.advanceTimersByTime(200);
    });

    // Aunque ya pasaron 500ms en total, desde el último cambio solo pasaron 200ms
    expect(result.current).toBe('');

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(result.current).toBe('Hollow');
  });
});
