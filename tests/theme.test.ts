import { describe, expect, it } from 'vitest';
import { getThemeToggleLabel } from '../src/scripts/theme';

describe('Theme toggle labels', () => {
  it('describes the available action for both themes', () => {
    expect(getThemeToggleLabel('dark', 'Switch to light theme', 'Switch to dark theme')).toBe('Switch to light theme');
    expect(getThemeToggleLabel('light', 'Switch to light theme', 'Switch to dark theme')).toBe('Switch to dark theme');
  });
});
