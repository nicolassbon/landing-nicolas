import { validateContactForm, FormSubmissionLock, type ContactFormData } from '../lib/form-state';

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>('#contact-form');
  if (!form || form.dataset.initialized === 'true') return;
  form.dataset.initialized = 'true';

  const lock = new FormSubmissionLock();
  const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const botMsg = document.getElementById('form-status-bot');
  const dialog = document.getElementById('contact-feedback-dialog') as HTMLDialogElement | null;
  const closeBtn = document.getElementById('contact-feedback-close') as HTMLButtonElement | null;
  const feedbackStates = dialog?.querySelectorAll<HTMLElement>('[data-feedback-state]') ?? [];
  let isFinalState = false;
  let returnFocus: HTMLElement | null = null;

  const setFeedbackState = (state: 'sending' | 'success' | 'error') => {
    feedbackStates.forEach((element) => {
      element.hidden = element.dataset.feedbackState !== state;
    });
    isFinalState = state !== 'sending';
    if (dialog) {
      dialog.setAttribute('aria-labelledby', `contact-feedback-${state}-title`);
    }
    if (closeBtn) {
      closeBtn.hidden = !isFinalState;
    }
  };

  const openFeedbackDialog = () => {
    if (!dialog) return;

    returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : submitBtn;
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    dialog.focus();
  };

  const showFinalFeedback = (state: 'success' | 'error') => {
    setFeedbackState(state);
    closeBtn?.focus();
  };

  if (botMsg) botMsg.hidden = true;
  setFeedbackState('sending');
  form.noValidate = true;

  dialog?.addEventListener('cancel', (event) => {
    if (!isFinalState) event.preventDefault();
  });

  dialog?.addEventListener('close', () => {
    returnFocus?.focus();
    returnFocus = null;
  });

  closeBtn?.addEventListener('click', () => {
    if (isFinalState) dialog?.close();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (botMsg) botMsg.hidden = true;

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
      if (botMsg) botMsg.hidden = false;
      return;
    }

    if (!validation.isValid) {
      let firstInvalid: HTMLElement | null = null;
      for (const key of Object.keys(validation.errors)) {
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
      }
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (!lock.acquire()) {
      return; // Locked
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      submitBtn.textContent = submitBtn.getAttribute('data-submitting-label') || submitBtn.textContent;
    }

    setFeedbackState('sending');
    openFeedbackDialog();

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
        showFinalFeedback('success');
        form.reset();
      } else {
        showFinalFeedback('error');
      }
    } catch {
      clearTimeout(timeoutId);
      showFinalFeedback('error');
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
