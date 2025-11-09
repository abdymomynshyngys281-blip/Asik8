// ========== White Light Restaurant Interactive Script ==========

$(document).ready(function () {
  // --- 1️⃣ Плавное появление карточек при загрузке ---
  $(".menu-item").css("opacity", 0); // Скрываем все карточки сначала
  $(".menu-item").each(function (index) {
    $(this)
      .delay(200 * index) // последовательная задержка
      .animate({ opacity: 1, marginTop: "0px" }, 800);
  });

  // --- 2️⃣ Hover-анимация карточек (эффект подъема) ---
  $(".menu-item").hover(
    function () {
      $(this).stop().animate({ marginTop: "-10px" }, 200);
    },
    function () {
      $(this).stop().animate({ marginTop: "0px" }, 200);
    }
  );

  // --- 3️⃣ Фильтрация по категориям ---
  $(".filter-btn").click(function () {
    const category = $(this).attr("data-category");

    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    if (category === "all") {
      $(".menu-item").fadeOut(0).fadeIn(500);
    } else {
      $(".menu-item").fadeOut(200);
      $(".menu-item[data-category='" + category + "']").fadeIn(500);
    }
  });

  // --- 4️⃣ Плавное появление при прокрутке (для длинных страниц) ---
  $(window).on("scroll", function () {
    $(".menu-item").each(function () {
      let itemTop = $(this).offset().top;
      let scrollPos = $(window).scrollTop() + $(window).height();

      if (scrollPos > itemTop + 100) {
        $(this).animate({ opacity: 1, marginTop: "0px" }, 600);
      }
    });
  });
});
