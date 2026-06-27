"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from "react";

const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});

const listeners = new Set();

function subscribe(onStoreChange) {
  listeners.add(onStoreChange);
  return () => listeners.delete(onStoreChange);
}

function getThemeSnapshot() {
  if (typeof window === "undefined") return "light";
  return localStorage.getItem("fomi-theme") === "dark" ? "dark" : "light";
}

function setThemeValue(next) {
  localStorage.setItem("fomi-theme", next);
  document.documentElement.setAttribute("data-theme", next);
  listeners.forEach((listener) => listener());
}

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, () => "light");

  const toggleTheme = useCallback(() => {
    setThemeValue(theme === "light" ? "dark" : "light");
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
