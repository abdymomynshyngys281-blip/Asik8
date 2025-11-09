// ===== Lightbox Effect for Gallery =====
$(document).ready(function () {
  $(".gallery-img").click(function () {
    const imgSrc = $(this).attr("src");
    $("#lightboxImage").attr("src", imgSrc);
    $("#lightboxModal").modal("show");
  });

  // Плавное появление изображений при скролле
  $(window).on("scroll", function () {
    $(".gallery-img").each(function () {
      let top = $(this).offset().top;
      let scroll = $(window).scrollTop() + $(window).height();
      if (scroll > top + 100) {
        $(this).animate({ opacity: 1 }, 600);
      }
    });
  });
});
