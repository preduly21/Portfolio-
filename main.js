$(document).ready(function () {

  var graphicSwiper = new Swiper('.graphic-swiper', {
    slidesPerView: 4,
    spaceBetween: 24,
    // loop:1,
    pagination: {
      el: '.graphic-swiper .swiper-pagination',
      clickable: true
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 16
      },
      769: {
        slidesPerView: 2,
        spaceBetween: 20
      },
      1201: {
        slidesPerView: 4,
        spaceBetween: 24
      }
    }
  });

  $('.top-btn').click(function () {
    $('html, body').scrollTop(0);
  });

});