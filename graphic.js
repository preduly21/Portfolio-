$(document).ready(function () {

  $('.cat-menu a').click(function () {
    $('.cat-menu a').removeClass('active');
    $(this).addClass('active');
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