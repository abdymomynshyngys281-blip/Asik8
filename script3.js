// Анимация появления блоков при скролле на странице About
$(window).on("scroll", function () {
  $(".animate__animated").each(function () {
    let elementTop = $(this).offset().top;
    let scrollBottom = $(window).scrollTop() + $(window).height();

    if (scrollBottom > elementTop + 100) {
      $(this).addClass("animate__fadeInUp");
    }
  });
});
