// jQuery эффект появления карточек при прокрутке
$(document).ready(function () {
  $(window).on("scroll", function () {
    $(".card").each(function () {
      let cardTop = $(this).offset().top;
      let scrollPos = $(window).scrollTop() + $(window).height();

      if (scrollPos > cardTop + 100) {
        $(this).addClass("animate__animated animate__fadeInUp");
      }
    });
  });
});
