export function getThemeToggleLabel(theme: 'dark' | 'light', lightLabel: string, darkLabel: string): string {
  return theme === 'dark' ? lightLabel : darkLabel;
}

export function initThemeToggle(): void {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (!toggleBtn || toggleBtn.dataset.initialized === 'true') return;
  toggleBtn.dataset.initialized = 'true';

  function updateThemeState(newTheme: 'dark' | 'light'): void {
    document.documentElement.setAttribute('data-theme', newTheme);
    document.documentElement.style.colorScheme = newTheme === 'dark' ? 'dark' : 'light';
    localStorage.setItem('theme', newTheme);

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    const color = newTheme === 'dark' ? '#1e1e2e' : '#eff1f5';
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', color);
    }

    const lightLabel = toggleBtn.getAttribute('data-label-light') || '';
    const darkLabel = toggleBtn.getAttribute('data-label-dark') || '';
    const label = getThemeToggleLabel(newTheme, lightLabel, darkLabel);
    toggleBtn.setAttribute('aria-label', label);
    toggleBtn.setAttribute('title', label);

    const sunIcon = toggleBtn?.querySelector('.sun-icon') as HTMLElement | null;
    const moonIcon = toggleBtn?.querySelector('.moon-icon') as HTMLElement | null;
    if (sunIcon && moonIcon) {
      if (newTheme === 'dark') {
        sunIcon.style.display = 'inline-block';
        moonIcon.style.display = 'none';
      } else {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'inline-block';
      }
    }
  }

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    updateThemeState(nextTheme);
  });
}
