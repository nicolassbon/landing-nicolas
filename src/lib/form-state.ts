export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  botField?: string;
}

export type FieldErrors = Partial<Record<keyof ContactFormData, string>>;

export interface ValidationResult {
  isValid: boolean;
  isBot: boolean;
  errors: FieldErrors;
}

export type ValidationField = keyof ContactFormData;

const VALIDATION_MESSAGES = {
  es: {
    name: 'El nombre es obligatorio.',
    email: 'Se requiere un correo electrónico válido.',
    subject: 'El asunto es obligatorio.',
    message: 'El mensaje es obligatorio.',
    botField: 'No se pudo procesar el envío.',
  },
  en: {
    name: 'Name is required.',
    email: 'A valid email is required.',
    subject: 'Subject is required.',
    message: 'Message is required.',
    botField: 'The submission could not be processed.',
  },
} as const;

export function getValidationMessage(field: ValidationField, locale: 'es' | 'en'): string {
  return VALIDATION_MESSAGES[locale][field as keyof typeof VALIDATION_MESSAGES.es] ?? '';
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(data: Partial<ContactFormData>, locale: 'es' | 'en' = 'en'): ValidationResult {
  const errors: FieldErrors = {};

  if (data.botField && data.botField.trim().length > 0) {
    return {
      isValid: false,
      isBot: true,
      errors: { botField: getValidationMessage('botField', locale) },
    };
  }

  if (!data.name || data.name.trim().length === 0) {
    errors.name = getValidationMessage('name', locale);
  }

  if (!data.email || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = getValidationMessage('email', locale);
  }

  if (!data.subject || data.subject.trim().length === 0) {
    errors.subject = getValidationMessage('subject', locale);
  }

  if (!data.message || data.message.trim().length === 0) {
    errors.message = getValidationMessage('message', locale);
  }

  return {
    isValid: Object.keys(errors).length === 0,
    isBot: false,
    errors,
  };
}

export class FormSubmissionLock {
  private locked = false;
  private currentAttemptId: string | null = null;

  public acquire(attemptId: string): boolean {
    if (this.locked) {
      return false;
    }
    this.locked = true;
    this.currentAttemptId = attemptId;
    return true;
  }

  public release(): void {
    this.locked = false;
    this.currentAttemptId = null;
  }

  public isLocked(): boolean {
    return this.locked;
  }

  public getAttemptId(): string | null {
    return this.currentAttemptId;
  }
}
