$(document).ready(function () {

  $('.cat-menu a').click(function () {
    $('.cat-menu a').removeClass('active');
    $(this).addClass('active');
  });

  function updateCategoryByScroll() {
    var scrollPos = $(window).scrollTop() + 180;
    var activeId = '';

    $('.cat-box').each(function () {
      var $box = $(this);
      var boxTop = $box.offset().top;

      if (scrollPos >= boxTop) {
        activeId = $box.attr('id');
      }
    });

    if (activeId !== '') {
      $('.cat-menu a').removeClass('active');
      $('.cat-menu a[href="#' + activeId + '"]').addClass('active');
    }
  }

  updateCategoryByScroll();

  $(window).scroll(function () {
    updateCategoryByScroll();
  });

  $('.detail-open-btn').click(function () {
    var popupImg = $(this).attr('data-popup');
    $('.pop .cont img').attr('src', popupImg);
    $('.pop').show();
  });

  $('.pop .bg').click(function () {
    $('.pop').hide();
  });

  $('.top-btn').click(function () {
    $('html, body').scrollTop(0);
  });

});