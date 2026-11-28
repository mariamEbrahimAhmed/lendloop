// Light / dark mode. colors.css follows the OS unless <html data-theme> forces one.
// Before the user picks, the OS setting is used; their pick is kept in localStorage
// (not a cookie: reading a cookie on the server would stop pages being prerendered).

export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "theme";
const CHANGE_EVENT = "themechange";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * Runs in <head> before the first paint (root layout), so a saved choice applies
 * without a flash of the wrong theme. Keep it tiny and dependency-free.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

/** The mode in use: the saved choice, otherwise the OS setting. */
export function getThemeMode(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // storage blocked (private mode, settings): fall back to the OS
  }
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

export function setThemeMode(mode: ThemeMode): void {
  document.documentElement.setAttribute("data-theme", mode);
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Not saved, but still applied for this visit.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** For useSyncExternalStore: notifies on a new choice (this or another tab) or OS change. */
export function subscribeThemeMode(onChange: () => void): () => void {
  const os = window.matchMedia(DARK_QUERY);
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  os.addEventListener("change", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
    os.removeEventListener("change", onChange);
  };
}
