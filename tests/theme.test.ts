import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { getThemeToggleLabel, updateThemeState } from '../src/scripts/theme';

const root = process.cwd();
const source = (relativePath: string) => readFileSync(path.join(root, relativePath), 'utf8');

function relativeLuminance(hex: string): number {
  const channels = hex.match(/[a-f\d]{2}/gi)?.map((channel) => Number.parseInt(channel, 16) / 255) ?? [];
  const [red, green, blue] = channels.map((channel) => (
    channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  ));

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(first: string, second: string): number {
  const [lighter, darker] = [relativeLuminance(first), relativeLuminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

describe('Theme toggle labels', () => {
  it('describes the available action for both themes', () => {
    expect(getThemeToggleLabel('dark', 'Switch to light theme', 'Switch to dark theme')).toBe('Switch to light theme');
    expect(getThemeToggleLabel('light', 'Switch to light theme', 'Switch to dark theme')).toBe('Switch to dark theme');
  });

  it('uses a Catppuccin Latte focus token with at least 3:1 contrast against the page background', () => {
    const tokens = source('src/styles/tokens.css');
    const lightTheme = tokens.match(/html\[data-theme='light'\]\s*\{([\s\S]*?)\n\}/)?.[1];
    const focus = lightTheme?.match(/--color-focus:\s*(#[a-f\d]{6});/i)?.[1];

    expect(focus).toBe('#1e66f5');
    expect(contrastRatio(focus!, '#eff1f5')).toBeGreaterThanOrEqual(3);
  });

  it('updates UI state when theme persistence is unavailable', () => {
    const originalDocument = globalThis.document;
    const originalStorage = globalThis.localStorage;
    const attributes = new Map<string, string>();
    const rootStyle = { colorScheme: '' };
    const themeColor = { content: '', setAttribute: (_name: string, value: string) => { themeColor.content = value; } };
    const sunIcon = { style: { display: '' } };
    const moonIcon = { style: { display: '' } };
    const toggle = {
      getAttribute: (name: string) => ({ 'data-label-light': 'Switch to light theme', 'data-label-dark': 'Switch to dark theme' })[name] ?? null,
      setAttribute: (name: string, value: string) => { attributes.set(name, value); },
      querySelector: (selector: string) => selector === '.sun-icon' ? sunIcon : moonIcon,
    } as unknown as HTMLElement;

    Object.defineProperty(globalThis, 'document', {
      configurable: true,
      value: {
        documentElement: { setAttribute: (name: string, value: string) => { attributes.set(name, value); }, style: rootStyle },
        querySelector: () => themeColor,
      },
    });
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: { setItem: () => { throw new Error('Storage disabled'); } },
    });

    try {
      expect(() => updateThemeState(toggle, 'light')).not.toThrow();
      expect(attributes.get('data-theme')).toBe('light');
      expect(rootStyle.colorScheme).toBe('light');
      expect(themeColor.content).toBe('#eff1f5');
      expect(attributes.get('aria-label')).toBe('Switch to dark theme');
      expect(attributes.get('title')).toBe('Switch to dark theme');
      expect(sunIcon.style.display).toBe('none');
      expect(moonIcon.style.display).toBe('inline-block');
    } finally {
      Object.defineProperty(globalThis, 'document', { configurable: true, value: originalDocument });
      Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: originalStorage });
    }
  });
});
