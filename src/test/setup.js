import '@testing-library/jest-dom/vitest';

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState({}, '', '/');
});

class MockIntersectionObserver {
  constructor(callback) {
    this.callback = callback;
  }

  observe(target) {
    this.callback([{ isIntersecting: true, intersectionRatio: 1, target }], this);
  }

  unobserve() {}

  disconnect() {}
}

globalThis.IntersectionObserver = MockIntersectionObserver;
