import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage Hook', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('returns initial value when localStorage is empty', () => {
    const { result } = renderHook(() =>
      useLocalStorage<string>('test_key', 'valor_inicial')
    );

    expect(result.current[0]).toBe('valor_inicial');
  });

  it('reads existing value from localStorage on initialization', () => {
    window.localStorage.setItem('user_name', JSON.stringify('GamerMaster'));

    const { result } = renderHook(() =>
      useLocalStorage<string>('user_name', 'Invitado')
    );

    expect(result.current[0]).toBe('GamerMaster');
  });

  it('updates state and persists to localStorage when setter is called', () => {
    const { result } = renderHook(() =>
      useLocalStorage<number>('player_xp', 100)
    );

    act(() => {
      const setXp = result.current[1];
      setXp(250);
    });

    expect(result.current[0]).toBe(250);
    expect(window.localStorage.getItem('player_xp')).toBe(JSON.stringify(250));
  });

  it('falls back to initialValue if localStorage contains corrupted JSON', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    window.localStorage.setItem('corrupted_key', '{not_valid_json');

    const { result } = renderHook(() =>
      useLocalStorage<{ score: number }>('corrupted_key', { score: 0 })
    );

    expect(result.current[0]).toEqual({ score: 0 });
    expect(warnSpy).toHaveBeenCalled();
  });
});
