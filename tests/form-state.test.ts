import { describe, it, expect } from 'vitest';
import { validateContactForm, FormSubmissionLock, getValidationMessage, type ContactFormData } from '../src/lib/form-state';

describe('Contact Form Validation & State Machine', () => {
  const validData: ContactFormData = {
    name: 'Nicolás Test',
    email: 'test@example.com',
    subject: 'Consulta sobre desarrollo web',
    message: 'Me gustaría consultar sobre un desarrollo web.',
  };

  it('validates a complete, correct submission', () => {
    const result = validateContactForm(validData);
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('detects missing required fields', () => {
    const result = validateContactForm({
      name: '',
      email: '',
      subject: '',
      message: '',
    });

    expect(result.isValid).toBe(false);
    expect(result.errors.name).toBeDefined();
    expect(result.errors.email).toBeDefined();
    expect(result.errors.subject).toBeDefined();
    expect(result.errors.message).toBeDefined();
  });

  it('detects malformed email addresses', () => {
    const result = validateContactForm({
      ...validData,
      email: 'not-an-email',
    });

    expect(result.isValid).toBe(false);
    expect(result.errors.email).toBeDefined();
  });

  it('detects a missing subject', () => {
    const result = validateContactForm({
      ...validData,
      subject: '   ',
    });

    expect(result.isValid).toBe(false);
    expect(result.errors.subject).toBeDefined();
  });

  it('locks submission during active attempt to prevent duplicate submits', () => {
    const lock = new FormSubmissionLock();
    expect(lock.acquire('attempt-1')).toBe(true);
    expect(lock.acquire('attempt-2')).toBe(false); // Second acquire while locked fails
    expect(lock.isLocked()).toBe(true);

    lock.release();
    expect(lock.isLocked()).toBe(false);
    expect(lock.acquire('attempt-3')).toBe(true); // Re-acquire after release succeeds
  });

  it('handles honeypot field fill as suspected abuse without throw', () => {
    const dataWithHoneypot: ContactFormData = {
      ...validData,
      botField: 'spam-bot-fill',
    };

    const result = validateContactForm(dataWithHoneypot);
    expect(result.isBot).toBe(true);
    expect(result.isValid).toBe(false);
  });

  it('returns localized validation messages for each supported locale', () => {
    expect(getValidationMessage('name', 'es')).toBe('El nombre es obligatorio.');
    expect(getValidationMessage('email', 'en')).toBe('A valid email is required.');
  });
});
