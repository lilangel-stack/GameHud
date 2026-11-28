import '@testing-library/jest-dom/vitest';

// Mock de window.scrollTo para entorno JSDOM
Object.defineProperty(window, 'scrollTo', {
  value: () => {},
  writable: true,
});
