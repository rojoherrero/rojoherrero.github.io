(() => {
  "use strict";

  const STORAGE_KEY = "theme";
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const label = document.getElementById("theme-toggle-label");

  if (!toggle || !label) return;

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

  const readTheme = () => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  };

  const writeTheme = (theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  };

  const getActiveTheme = () => {
    const saved = readTheme();
    if (saved === "light" || saved === "dark") return saved;
    return prefersDark.matches ? "dark" : "light";
  };

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    const isDark = theme === "dark";
    toggle.setAttribute("aria-pressed", String(isDark));
    label.textContent = isDark ? "Light mode" : "Dark mode";
  };

  applyTheme(getActiveTheme());

  toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    writeTheme(next);
    applyTheme(next);
  });

  prefersDark.addEventListener("change", (event) => {
    if (!readTheme()) {
      applyTheme(event.matches ? "dark" : "light");
    }
  });
})();
