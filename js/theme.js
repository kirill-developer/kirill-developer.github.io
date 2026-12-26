const THEME_STORAGE_KEY = 'ki-theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';
const THEME_COLORS = {
  light: '#F8F9FA',
  dark: '#090D16'
};

/**
 * Safely read the persisted theme preference from localStorage.
 * @returns {'light' | 'dark' | null}
 */
function readStoredTheme() {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

/**
 * Safely persist the user's explicit theme preference.
 * @param {'light' | 'dark'} theme
 */
function writeStoredTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage unavailable (private mode or restricted context).
  }
}

/**
 * Resolve current system color scheme preference.
 * @returns {'light' | 'dark'}
 */
function getSystemTheme() {
  if (typeof window.matchMedia !== 'function') {
    return 'light';
  }
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

/**
 * Apply theme to document root, toggle button ARIA state, and meta theme-color.
 * @param {'light' | 'dark'} theme
 * @param {HTMLElement | null} toggleButton
 */
function applyTheme(theme, toggleButton) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = theme;

  if (toggleButton) {
    toggleButton.setAttribute('aria-pressed', String(isDark));
    toggleButton.setAttribute(
      'aria-label',
      isDark ? 'Switch to light theme' : 'Switch to dark theme'
    );
  }

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', THEME_COLORS[theme]);
  }
}

/**
 * Initialize light/dark theme switching with persistence and OS sync.
 */
export function initTheme() {
  const toggleButton = document.getElementById('theme-toggle');
  const storedTheme = readStoredTheme();
  const initialTheme = storedTheme ?? (
    document.documentElement.dataset.theme === 'dark' || document.documentElement.dataset.theme === 'light'
      ? document.documentElement.dataset.theme
      : getSystemTheme()
  );

  applyTheme(initialTheme, toggleButton);

  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      const currentTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme, toggleButton);
      writeStoredTheme(nextTheme);
    });
  }

  if (typeof window.matchMedia === 'function') {
    const mediaQuery = window.matchMedia(DARK_QUERY);
    const handleSystemChange = (event) => {
      if (readStoredTheme() === null) {
        applyTheme(event.matches ? 'dark' : 'light', toggleButton);
      }
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleSystemChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handleSystemChange);
    }
  }
}
