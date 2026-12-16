$(document).ready(function () {

  var graphicSwiper = new Swiper('.graphic-swiper', {
    slidesPerView: 4,
    spaceBetween: 24,
    loop: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false
    },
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

  var goalList = [];

  $('.bar-wrap').each(function (i) {
    var $wrap = $(this);
    var $bar = $wrap.find('.bar-fill');
    var $num = $wrap.find('.bar-top strong');

    var numVal = parseInt($num.text(), 10);
    var inlineStyle = $bar.attr('style') || '';
    var found = inlineStyle.match(/width\s*:\s*(\d+)\s*%/i);
    var barVal = found ? parseInt(found[1], 10) : numVal;

    if (isNaN(barVal)) {
      barVal = 0;
    }
    if (isNaN(numVal)) {
      numVal = barVal;
    }

    goalList[i] = {
      bar: barVal,
      num: numVal
    };

    $bar.removeAttr('style');
    $bar.css('width', '0%');
    $num.text('0%');
  });

  function countPercent($targetEl, goalNum) {
    var nowNum = 0;
    var timer = setInterval(function () {
      nowNum = nowNum + 2;
      if (nowNum >= goalNum) {
        nowNum = goalNum;
        clearInterval(timer);
      }
      $targetEl.text(nowNum + '%');
    }, 18);
  }

  function checkProjectAnim() {
    var winBottom = $(window).scrollTop() + $(window).height();

    $('.project-sec').each(function () {
      var $sec = $(this);
      var secTop = $sec.offset().top;

      if (winBottom > secTop + 60 && !$sec.hasClass('done')) {
        $sec.addClass('done');
        $sec.addClass('is-show');

        $sec.find('.bar-wrap').each(function () {
          var $wrap = $(this);
          var idx = $('.bar-wrap').index($wrap);
          var itemGoal = goalList[idx] || { bar: 0, num: 0 };
          var $bar = $wrap.find('.bar-fill');
          var $num = $wrap.find('.bar-top strong');

          $bar.animate({
            width: itemGoal.bar + '%'
          }, 800);

          countPercent($num, itemGoal.num);
        });
      }
    });
  }

  checkProjectAnim();

  $(window).scroll(function () {
    checkProjectAnim();
  });

  $('.top-btn').click(function () {
    $('html, body').scrollTop(0);
  });

});