document.addEventListener('DOMContentLoaded', function () {
  new Swiper('.hero-slider', {
    loop: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
  });
});

