(() => {
  "use strict";

  const STORAGE_KEY = "theme";
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const label = document.getElementById("theme-toggle-label");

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

  if (toggle && label) {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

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
  }

  // Highlight active project in the pinned sidebar navigation while scrolling
  const navLinks = Array.from(document.querySelectorAll(".side-nav a"));
  if (navLinks.length > 0 && "IntersectionObserver" in window) {
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute("href")?.slice(1);
        const target = id ? document.getElementById(id) : null;
        return target ? { id, link, target } : null;
      })
      .filter(Boolean);

    const setActive = (activeId) => {
      for (const { id, link } of sections) {
        const isCurrent = id === activeId;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    for (const { target } of sections) {
      observer.observe(target);
    }
  }
})();
