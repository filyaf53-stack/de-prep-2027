/* FAQ: одновременно открыт только один ответ */
document.addEventListener('DOMContentLoaded', () => {
  const items = Array.from(document.querySelectorAll('.faq__item'));
  if (!items.length) return;

  items.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;

      items.forEach((other) => {
        if (other !== item && other.open) other.open = false;
      });
    });
  });
});
