import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";

const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const listeners = new Set<() => void>();

// index.html sets the starting value before the first paint, so the page never flashes the wrong theme.
const currentTheme = () => document.documentElement.dataset.theme as Theme;

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  listeners.forEach((listener) => listener());
};

// Storage can be blocked by browser settings. The button still works then, but the choice is not remembered.
const hasSavedTheme = () => {
  try {
    return localStorage.getItem("theme") !== null;
  } catch {
    return false;
  }
};

const saveTheme = (theme: Theme) => {
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Nothing to do, see above.
  }
};

// Follow the system setting until the visitor picks a theme.
darkQuery.addEventListener("change", (event) => {
  if (!hasSavedTheme()) applyTheme(event.matches ? "dark" : "light");
});

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const switchTheme = () => {
  const theme = currentTheme() === "dark" ? "light" : "dark";
  saveTheme(theme);
  applyTheme(theme);
};

// Tells theme.css where the circle starts and how far it must grow to cover the farthest corner.
const setRevealOrigin = (origin: Element) => {
  const { left, top, width, height } = origin.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const { style } = document.documentElement;
  style.setProperty("--reveal-x", `${x}px`);
  style.setProperty("--reveal-y", `${y}px`);
  style.setProperty("--reveal-radius", `${radius}px`);
};

// Spreads the new theme out from the clicked button (animation in theme.css).
// Switches instantly where that is unsupported or unwanted.
export const toggleTheme = (origin: Element) => {
  if (!document.startViewTransition || reducedMotionQuery.matches) {
    switchTheme();
    return;
  }
  setRevealOrigin(origin);
  const transition = document.startViewTransition(() => flushSync(switchTheme));
  // A second click cuts the running animation short, which rejects this promise. The theme still switches.
  transition.ready.catch(() => {});
};

export const useTheme = () => useSyncExternalStore(subscribe, currentTheme);
