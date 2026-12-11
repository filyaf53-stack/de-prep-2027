/* Расписание: фильтр по направлению и подсветка текущего дня */
document.addEventListener('DOMContentLoaded', () => {
  const body = document.getElementById('schedule-body');
  if (!body) return;

  const rows = Array.from(body.querySelectorAll('.schedule__row'));
  const filters = Array.from(document.querySelectorAll('.schedule__filter'));
  const count = document.getElementById('schedule-count');
  const empty = document.getElementById('schedule-empty');

  const plural = (number, one, few, many) => {
    const mod10 = number % 10;
    const mod100 = number % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  };

  const renderCount = (visible) => {
    if (!count) return;
    if (visible === rows.length) {
      count.textContent = `${visible} ${plural(visible, 'группа', 'группы', 'групп')} на этой неделе`;
    } else {
      count.textContent = `Показано ${visible} ${plural(visible, 'группа', 'группы', 'групп')}`;
    }
  };

  filters.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      filters.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });

      let visible = 0;
      rows.forEach((row) => {
        const match = filter === 'all' || row.dataset.course === filter;
        row.hidden = !match;
        if (match) visible += 1;
      });

      if (empty) empty.hidden = visible !== 0;
      renderCount(visible);
    });
  });

  // Подсветка строки текущего дня недели
  const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const today = days[new Date().getDay()];

  rows.forEach((row) => {
    if (row.dataset.day !== today) return;
    row.classList.add('is-today');

    const cell = row.querySelector('td');
    if (cell && !cell.querySelector('.schedule__today')) {
      const badge = document.createElement('span');
      badge.className = 'schedule__today';
      badge.textContent = 'сегодня';
      cell.appendChild(badge);
    }
  });
});
