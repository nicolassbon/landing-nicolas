import { validateContactForm, FormSubmissionLock, type ContactFormData } from '../lib/form-state';

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>('#contact-form');
  if (!form || form.dataset.initialized === 'true') return;
  form.dataset.initialized = 'true';

  const lock = new FormSubmissionLock();
  const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const successMsg = document.getElementById('form-status-success');
  const errorMsg = document.getElementById('form-status-error');
  const botMsg = document.getElementById('form-status-bot');
  const statusElements = [successMsg, errorMsg, botMsg].filter(Boolean) as HTMLElement[];

  const hideStatuses = () => statusElements.forEach((element) => { element.hidden = true; });
  const showStatus = (element: HTMLElement | null) => {
    hideStatuses();
    if (element) element.hidden = false;
  };

  hideStatuses();
  form.noValidate = true;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    hideStatuses();

    const formData = new FormData(form);
    const data: Partial<ContactFormData> = {
      name: formData.get('name')?.toString(),
      email: formData.get('email')?.toString(),
      subject: formData.get('subject')?.toString(),
      message: formData.get('message')?.toString(),
      botField: formData.get('bot-field')?.toString(),
    };

    const locale = form.dataset.locale === 'es' ? 'es' : 'en';
    const validation = validateContactForm(data, locale);

    form.querySelectorAll<HTMLElement>('.field-error').forEach((element) => {
      element.hidden = true;
      element.textContent = '';
    });
    form.querySelectorAll<HTMLElement>('[aria-invalid="true"]').forEach((field) => {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    });

    if (validation.isBot) {
      showStatus(botMsg);
      return;
    }

    if (!validation.isValid) {
      let firstInvalid: HTMLElement | null = null;
      Object.keys(validation.errors).forEach((key) => {
        const errEl = document.getElementById(`error-${key}`);
        const field = document.getElementById(`field-${key}`);
        if (errEl) {
          errEl.textContent = validation.errors[key as keyof ContactFormData] || '';
          errEl.hidden = false;
          if (field) {
            field.setAttribute('aria-invalid', 'true');
            field.setAttribute('aria-describedby', errEl.id);
            firstInvalid ||= field;
          }
        }
      });
      firstInvalid?.focus();
      return;
    }

    const attemptId = `attempt-${Date.now()}`;
    if (!lock.acquire(attemptId)) {
      return; // Locked
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      submitBtn.textContent = submitBtn.getAttribute('data-submitting-label') || submitBtn.textContent;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const urlEncodedData = new URLSearchParams();
      formData.forEach((value, key) => {
        urlEncodedData.append(key, value.toString());
      });

      const response = await fetch(form.action || window.location.pathname, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: urlEncodedData.toString(),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        showStatus(successMsg);
        form.reset();
      } else {
        showStatus(errorMsg);
      }
    } catch (err) {
      clearTimeout(timeoutId);
      showStatus(errorMsg);
    } finally {
      lock.release();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
        submitBtn.textContent = submitBtn.getAttribute('data-submit-label') || submitBtn.textContent;
      }
    }
  });
}
