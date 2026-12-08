import { SITE_INFO } from '../data/siteData.js';

/**
 * Contact page form validation, query pre-fill, and honest submission summary state.
 */

function setFieldError(field, errorEl, message) {
  if (!field || !errorEl) return;
  if (message) {
    field.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
  } else {
    field.removeAttribute('aria-invalid');
    errorEl.textContent = '';
  }
}

function validatePhone(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function initContactForm() {
  const form = document.querySelector('#contact-form');
  const successBox = document.querySelector('#form-success');
  const resetBtn = document.querySelector('#form-reset-btn');
  if (!form || !successBox) return;

  const fields = {
    name: form.querySelector('#contact-name'),
    phone: form.querySelector('#contact-phone'),
    email: form.querySelector('#contact-email'),
    projectType: form.querySelector('#contact-project-type'),
    message: form.querySelector('#contact-message'),
  };

  const errors = {
    name: form.querySelector('#error-name'),
    phone: form.querySelector('#error-phone'),
    email: form.querySelector('#error-email'),
    projectType: form.querySelector('#error-project-type'),
    message: form.querySelector('#error-message'),
  };

  // Pre-fill service or project from URL query parameters
  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get('service');
  const projectParam = params.get('project');

  if (serviceParam && fields.projectType) {
    const matchingOption = Array.from(fields.projectType.options).find((opt) =>
      opt.value.toLowerCase().includes(serviceParam.toLowerCase()) ||
      serviceParam.toLowerCase().includes(opt.value.toLowerCase())
    );
    if (matchingOption) {
      fields.projectType.value = matchingOption.value;
    }
  }

  if (projectParam && fields.message && !fields.message.value.trim()) {
    fields.message.value = `I would like to discuss a project similar to "${projectParam}".`;
  }

  const validateSingle = (key) => {
    const field = fields[key];
    const errorEl = errors[key];
    if (!field || !errorEl) return true;

    const val = field.value.trim();

    if (key === 'name') {
      if (val.length < 2) {
        setFieldError(field, errorEl, 'Please enter your full name (at least 2 characters).');
        return false;
      }
    } else if (key === 'phone') {
      if (!val) {
        setFieldError(field, errorEl, 'Please enter your phone or WhatsApp number.');
        return false;
      }
      if (!validatePhone(val)) {
        setFieldError(field, errorEl, 'Please enter a valid 10 to 15 digit phone number.');
        return false;
      }
    } else if (key === 'email') {
      if (!val) {
        setFieldError(field, errorEl, 'Please enter your email address.');
        return false;
      }
      if (!validateEmail(val)) {
        setFieldError(field, errorEl, 'Please enter a valid email address (e.g. name@example.com).');
        return false;
      }
    } else if (key === 'projectType') {
      if (!val) {
        setFieldError(field, errorEl, 'Please select a project type.');
        return false;
      }
    } else if (key === 'message') {
      if (val.length < 10) {
        setFieldError(
          field,
          errorEl,
          'Please share a brief description of your plot or requirements (at least 10 characters).'
        );
        return false;
      }
    }

    setFieldError(field, errorEl, '');
    return true;
  };

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field) return;
    const eventName = field.tagName === 'SELECT' ? 'change' : 'input';
    field.addEventListener(eventName, () => {
      if (field.getAttribute('aria-invalid') === 'true') {
        validateSingle(key);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalidField = null;
    let isFormValid = true;

    Object.keys(fields).forEach((key) => {
      const valid = validateSingle(key);
      if (!valid) {
        isFormValid = false;
        if (!firstInvalidField) {
          firstInvalidField = fields[key];
        }
      }
    });

    if (!isFormValid) {
      firstInvalidField?.focus();
      return;
    }

    const submission = {
      name: fields.name.value.trim(),
      phone: fields.phone.value.trim(),
      email: fields.email.value.trim(),
      projectType: fields.projectType.value.trim(),
      message: fields.message.value.trim(),
    };

    // Populate honest confirmation summary
    const summaryName = successBox.querySelector('#summary-name');
    const summaryPhone = successBox.querySelector('#summary-phone');
    const summaryEmail = successBox.querySelector('#summary-email');
    const summaryType = successBox.querySelector('#summary-type');
    const summaryMessage = successBox.querySelector('#summary-message');
    const whatsappSend = successBox.querySelector('#send-via-whatsapp');
    const mailtoSend = successBox.querySelector('#send-via-email');

    if (summaryName) summaryName.textContent = submission.name;
    if (summaryPhone) summaryPhone.textContent = submission.phone;
    if (summaryEmail) summaryEmail.textContent = submission.email;
    if (summaryType) summaryType.textContent = submission.projectType;
    if (summaryMessage) summaryMessage.textContent = submission.message;

    const formattedText = [
      `Hello AR Construction & Consultant,`,
      `Name: ${submission.name}`,
      `Phone: ${submission.phone}`,
      `Email: ${submission.email}`,
      `Project Type: ${submission.projectType}`,
      `Message: ${submission.message}`,
    ].join('\n');

    if (whatsappSend) {
      whatsappSend.href = `${SITE_INFO.whatsappHref}?text=${encodeURIComponent(formattedText)}`;
    }
    if (mailtoSend) {
      mailtoSend.href = `${SITE_INFO.emailHref}?subject=${encodeURIComponent(
        `Project Inquiry: ${submission.projectType} - ${submission.name}`
      )}&body=${encodeURIComponent(formattedText)}`;
    }

    form.hidden = true;
    successBox.hidden = false;
    successBox.focus();
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    Object.keys(fields).forEach((key) => setFieldError(fields[key], errors[key], ''));
    successBox.hidden = true;
    form.hidden = false;
    fields.name?.focus();
  });
}

document.addEventListener('DOMContentLoaded', initContactForm);
