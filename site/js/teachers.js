/* Преподаватели: фильтр по языку и опыту */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('teachers-grid');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.teacher-card'));
  const langButtons = Array.from(document.querySelectorAll('.teachers__filter[data-lang]'));
  const yearButtons = Array.from(document.querySelectorAll('.teachers__filter[data-years]'));
  const count = document.getElementById('teachers-count');
  const empty = document.getElementById('teachers-empty');

  const state = { lang: 'all', years: 'all' };

  const plural = (number, one, few, many) => {
    const mod10 = number % 10;
    const mod100 = number % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  };

  const render = () => {
    let visible = 0;

    cards.forEach((card) => {
      const langMatch = state.lang === 'all' || card.dataset.lang === state.lang;
      const yearsMatch = state.years === 'all' || Number(card.dataset.years) >= Number(state.years);
      const show = langMatch && yearsMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (count) {
      const noun = plural(visible, 'преподаватель', 'преподавателя', 'преподавателей');
      count.textContent = state.lang === 'all' && state.years === 'all'
        ? `Показаны все ${visible} ${noun}`
        : `${visible} ${noun} по выбранным фильтрам`;
    }

    if (empty) empty.hidden = visible !== 0;
  };

  const bind = (buttons, key) => {
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        state[key] = button.dataset[key];

        buttons.forEach((item) => {
          const active = item === button;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', String(active));
        });

        render();
      });
    });
  };

  bind(langButtons, 'lang');
  bind(yearButtons, 'years');
});
