// Override Node 25's broken localStorage stub with jsdom's real implementation.
// Node 25 registers a global `localStorage` (backed by SQLite) that vitest's
// populateGlobal skips because the key already exists in globalThis. We grab
// the real jsdom Storage instance and redefine the global getter.
const jsdomInstance = (globalThis as any).jsdom as { window: Window } | undefined;
if (jsdomInstance?.window) {
  const realLS = jsdomInstance.window.localStorage;
  const realSS = jsdomInstance.window.sessionStorage;
  Object.defineProperty(globalThis, 'localStorage', {
    get: () => realLS,
    set: (v) => { Object.defineProperty(globalThis, 'localStorage', { value: v, writable: true, configurable: true }); },
    configurable: true,
  });
  Object.defineProperty(globalThis, 'sessionStorage', {
    get: () => realSS,
    set: (v) => { Object.defineProperty(globalThis, 'sessionStorage', { value: v, writable: true, configurable: true }); },
    configurable: true,
  });
}
