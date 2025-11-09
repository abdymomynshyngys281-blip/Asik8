// ===== Reservation Form Validation + Animation =====
$(document).ready(function () {
  $("#reservationForm").submit(function (event) {
    event.preventDefault();

    const name = $("#name").val().trim();
    const phone = $("#phone").val().trim();
    const date = $("#date").val();
    const time = $("#time").val();
    const guests = $("#guests").val();

    if (!name || !phone || !date || !time || guests < 1) {
      alert("Please fill in all required fields correctly.");
      return;
    }

    $("#reservationForm")[0].reset();
    $("#confirmModal").modal("show");
  });

  // jQuery анимации при загрузке
  $("#reservationForm, .contact-info").css("opacity", 0).animate({ opacity: 1 }, 1200);
});
