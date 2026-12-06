import { useState, useEffect } from 'react';

/**
 * Custom Hook que retrasa la actualización de un valor hasta que haya pasado
 * el tiempo especificado (`delay`) sin nuevos cambios.
 * Útil para optimizar búsquedas en tiempo real y evitar cómputos o peticiones excesivas.
 */
export function useDebounce<T>(value: T, delay = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Función de limpieza: cancela el temporizador anterior si `value` o `delay` cambian antes de tiempo
    return () => {
      window.clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
