/* Initialize Swiper for testimonials when present */
(() => {
  if (!window.Swiper) return;
  const el = document.querySelector('.t-swiper');
  if (!el) return;
  new Swiper(el, {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    speed: 800,
    navigation: { nextEl: '.t-next', prevEl: '.t-prev' },
    breakpoints: {
      720: { slidesPerView: 2 },
      1080: { slidesPerView: 3 }
    }
  });
})();