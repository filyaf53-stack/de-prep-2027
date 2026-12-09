/* Слайдер отзывов на главной странице */
document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.slider');
  const slides = document.querySelectorAll('.review-card');
  const prevBtn = document.querySelector('.slider__arrow--prev');
  const nextBtn = document.querySelector('.slider__arrow--next');
  const dots = document.querySelectorAll('.slider__dot');

  if (!slider || !slides.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentIndex = 0;
  let timerId = null;

  function showSlide(index) {
    if (index < 0) {
      currentIndex = slides.length - 1;
    } else if (index >= slides.length) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }

    slides.forEach((slide, i) => {
      slide.hidden = i !== currentIndex;
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === currentIndex);
    });
  }

  function stopAutoplay() {
    if (!timerId) return;
    clearInterval(timerId);
    timerId = null;
  }

  function startAutoplay() {
    stopAutoplay();
    if (reducedMotion) return;

    timerId = setInterval(() => {
      showSlide(currentIndex + 1);
    }, 5000);
  }

  prevBtn?.addEventListener('click', () => {
    showSlide(currentIndex - 1);
    startAutoplay();
  });

  nextBtn?.addEventListener('click', () => {
    showSlide(currentIndex + 1);
    startAutoplay();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      startAutoplay();
    });
  });

  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);

  showSlide(0);
  startAutoplay();
});
