const STORAGE_KEY = "feifei-theme";
const DEFAULT_THEME = "reading";
const VALID_THEMES = new Set(["reading", "piano", "fresh"]);

const buttons = Array.from(document.querySelectorAll("[data-theme-option]"));

function applyTheme(theme) {
  const nextTheme = VALID_THEMES.has(theme) ? theme : DEFAULT_THEME;
  document.body.dataset.theme = nextTheme;

  buttons.forEach((button) => {
    const isActive = button.dataset.themeOption === nextTheme;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Theme switching should still work when localStorage is unavailable.
  }
}

function readSavedTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedTheme = button.dataset.themeOption;
    applyTheme(selectedTheme);
    saveTheme(selectedTheme);
  });
});

applyTheme(readSavedTheme() || DEFAULT_THEME);
