/* Калькулятор стоимости (день 8)
   Формула: тариф за 60 минут × (длительность / 60) × количество занятий. */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('calc-form');
  if (!form) return;

  const courseSelect = document.getElementById('calc-course');
  const durationValue = document.getElementById('duration-value');
  const lessonsValue = document.getElementById('lessons-value');
  const tariffValue = document.getElementById('tariff-value');
  const totalEl = document.getElementById('calc-total');
  const breakdownEl = document.getElementById('calc-breakdown');
  const rateEl = document.getElementById('calc-rate');
  const statusEl = document.getElementById('calc-status');
  const signupLink = document.getElementById('calc-signup');

  const courseLabels = {
    any: 'Любой язык',
    english: 'Английский',
    business: 'Бизнес-английский',
    spanish: 'Испанский',
    german: 'Немецкий',
  };

  const tariffLabels = {
    1200: 'Выгодный',
    1800: 'Комфортный',
  };

  const numberFormat = new Intl.NumberFormat('ru-RU');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pluralLessons(count) {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return 'занятие';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'занятия';
    return 'занятий';
  }

  function checkedValue(name) {
    const input = form.querySelector(`input[name="${name}"]:checked`);
    return input ? input.value : '';
  }

  function update() {
    const course = courseSelect.value;
    const duration = Number(checkedValue('duration'));
    const lessons = Number(checkedValue('lessons'));
    const tariff = Number(checkedValue('tariff'));

    const perLesson = Math.round((tariff * duration) / 60);
    const total = perLesson * lessons;
    const coursePrefix = course === 'any' ? '' : `${courseLabels[course]} · `;

    durationValue.textContent = `${duration} мин`;
    lessonsValue.textContent = `${lessons} ${pluralLessons(lessons)}`;
    tariffValue.textContent = tariffLabels[tariff] || 'Стандарт';

    totalEl.textContent = numberFormat.format(total);
    breakdownEl.textContent = `${coursePrefix}${lessons} ${pluralLessons(lessons)} × ${duration} мин`;
    rateEl.textContent = `${numberFormat.format(perLesson)} ₽ за ${duration} минут`;

    signupLink.href = `signup.html?course=${encodeURIComponent(course)}&duration=${duration}&lessons=${lessons}&tariff=${tariff}`;
    statusEl.textContent = `Итого ${numberFormat.format(total)} рублей. ${lessons} ${pluralLessons(lessons)} по ${duration} минут, тариф «${tariffLabels[tariff]}».`;

    if (!reducedMotion) {
      totalEl.classList.remove('is-updated');
      void totalEl.offsetWidth;
      totalEl.classList.add('is-updated');
      window.setTimeout(() => totalEl.classList.remove('is-updated'), 500);
    }
  }

  form.addEventListener('change', update);
  form.addEventListener('submit', (event) => event.preventDefault());

  document.querySelectorAll('.course-card__choose').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      courseSelect.value = link.dataset.course || 'any';
      update();

      document.getElementById('calc')?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      courseSelect.focus({ preventScroll: true });
      history.replaceState(null, '', '#calc');
    });
  });

  update();
});
