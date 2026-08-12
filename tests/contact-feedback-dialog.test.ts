import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { enContent, esContent } from '../src/content';

const root = process.cwd();
const source = (relativePath: string) => readFileSync(path.join(root, relativePath), 'utf8');

describe('Contact feedback dialog', () => {
  it('defines localized dialog copy for each supported locale', () => {
    for (const content of [esContent, enContent]) {
      expect(content.contact.form.sendingTitle).not.toBe('');
      expect(content.contact.form.successTitle).not.toBe('');
      expect(content.contact.form.errorTitle).not.toBe('');
      expect(content.contact.form.closeButton).not.toBe('');
    }
  });

  it('renders sending, success, and error dialog states without changing Netlify form fields', () => {
    const component = source('src/components/ContactForm.astro');

    expect(component).toContain('<dialog id="contact-feedback-dialog"');
    expect(component).toContain('data-feedback-state="sending"');
    expect(component).toContain('data-feedback-state="success"');
    expect(component).toContain('data-feedback-state="error"');
    expect(component).toContain('name="contact"');
    expect(component).toContain('data-netlify="true"');
    expect(component).toContain('name="form-name" value="contact"');
  });

  it('opens on valid submission, blocks dismissal while sending, and focuses the final close action', () => {
    const script = source('src/scripts/contact.ts');

    expect(script).toContain("setFeedbackState('sending');");
    expect(script).toContain('dialog.showModal()');
    expect(script).toContain("if (!isFinalState) event.preventDefault();");
    expect(script).toContain("showFinalFeedback('success');");
    expect(script).toContain("showFinalFeedback('error');");
    expect(script).toContain('closeBtn?.focus();');
    expect(script).toContain('returnFocus?.focus();');
  });
});
