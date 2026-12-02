// Runtime configuration placeholder.
//
// The blossom proxy serves this path with values from its environment (see
// proxy/blossom/src/index.ts). Local dev and static builds keep it empty so
// src/api.ts falls back to VITE_BACKEND_URL and the built-in default.
window.__BLOSSOM_CONSOLE_CONFIG__ = {};
