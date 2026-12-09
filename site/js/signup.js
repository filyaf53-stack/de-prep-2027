/* Демо-форма записи: маска телефона и клиентская валидация */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signup-form');
  if (!form) return;

  const nameInput = document.getElementById('signup-name');
  const phoneInput = document.getElementById('signup-phone');
  const courseInput = document.getElementById('signup-course');
  const consentInput = document.getElementById('signup-consent');
  const successBox = document.getElementById('signup-success');

  const errors = {
    name: document.getElementById('name-error'),
    phone: document.getElementById('phone-error'),
    course: document.getElementById('course-error'),
    consent: document.getElementById('consent-error'),
  };

  const courseLabels = {
    any: 'Ещё не выбрал(а)',
    english: 'Английский',
    business: 'Бизнес-английский',
    spanish: 'Испанский',
    german: 'Немецкий',
  };

  const query = new URLSearchParams(window.location.search);
  const presetCourse = query.get('course');
  if (presetCourse && courseLabels[presetCourse]) {
    courseInput.value = presetCourse;
  }

  function phoneDigits(value) {
    let digits = value.replace(/\D/g, '');
    if (digits.startsWith('8')) digits = `7${digits.slice(1)}`;
    if (digits.startsWith('9')) digits = `7${digits}`;
    if (!digits.startsWith('7')) digits = `7${digits}`;
    return digits.slice(0, 11);
  }

  function formatPhone(value) {
    const digits = phoneDigits(value);
    if (digits.length <= 1) return '+7 ';

    const parts = [
      digits.slice(1, 4),
      digits.slice(4, 7),
      digits.slice(7, 9),
      digits.slice(9, 11),
    ];

    let result = '+7';
    if (parts[0]) result += ` (${parts[0]}`;
    if (parts[0].length === 3) result += ')';
    if (parts[1]) result += ` ${parts[1]}`;
    if (parts[2]) result += `-${parts[2]}`;
    if (parts[3]) result += `-${parts[3]}`;
    return result;
  }

  phoneInput.addEventListener('focus', () => {
    if (!phoneInput.value) phoneInput.value = '+7 ';
  });

  phoneInput.addEventListener('input', () => {
    phoneInput.value = formatPhone(phoneInput.value);
  });

  function setError(field, message) {
    if (errors[field]) errors[field].textContent = message;
    const input = field === 'consent' ? consentInput : field === 'course' ? courseInput : field === 'phone' ? phoneInput : nameInput;
    if (input) {
      if (message) {
        input.setAttribute('aria-invalid', 'true');
      } else {
        input.removeAttribute('aria-invalid');
      }
    }
  }

  function validate() {
    let valid = true;

    if (nameInput.value.trim().length < 2) {
      setError('name', 'Введите имя — хотя бы 2 символа.');
      valid = false;
    } else {
      setError('name', '');
    }

    if (phoneDigits(phoneInput.value).length !== 11) {
      setError('phone', 'Введите телефон в формате +7 (999) 123-45-67.');
      valid = false;
    } else {
      setError('phone', '');
    }

    if (!courseLabels[courseInput.value]) {
      setError('course', 'Выберите курс.');
      valid = false;
    } else {
      setError('course', '');
    }

    if (!consentInput.checked) {
      setError('consent', 'Нужно согласие на обработку данных.');
      valid = false;
    } else {
      setError('consent', '');
    }

    return valid;
  }

  [nameInput, phoneInput, courseInput, consentInput].forEach((input) => {
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') validate();
    });
    input.addEventListener('change', () => {
      if (input.getAttribute('aria-invalid') === 'true') validate();
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    successBox.hidden = true;

    if (!validate()) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    successBox.hidden = false;
    successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    form.reset();
    courseInput.value = presetCourse && courseLabels[presetCourse] ? presetCourse : 'any';
    [nameInput, phoneInput, courseInput, consentInput].forEach((input) => input.removeAttribute('aria-invalid'));
  });
});
