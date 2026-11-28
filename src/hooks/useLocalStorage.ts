import { useState, useEffect } from 'react';

/**
 * Custom Hook para sincronizar un estado de React con localStorage.
 * Soporta TypeScript genérico <T> y previene crashes si el JSON está corrupto.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, React.Dispatch<React.SetStateAction<T>>] {
  // Inicialización perezosa (lazy initial state) para evitar leer de disco en cada render
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        return JSON.parse(item) as T;
      }
    } catch (error) {
      console.warn(`[useLocalStorage] Error leyendo la clave "${key}":`, error);
    }
    return initialValue;
  });

  // Efecto que sincroniza en localStorage cada vez que cambia la clave o el valor
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`[useLocalStorage] Error guardando la clave "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
