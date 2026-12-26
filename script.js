$(document).ready(function () {
  // Display the current year in the footer.
  $("#year").text(new Date().getFullYear());

  // Mobile navigation menu.
  $(".menu-toggle").on("click", function () {
    $(".nav-links").toggleClass("open");
    const isExpanded = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!isExpanded));
  });

  // Close the mobile menu after selecting a page.
  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
    $(".menu-toggle").attr("aria-expanded", "false");
  });

  // Demonstration contact form (front-end only).
  $("#contact-form").on("submit", function (event) {
    event.preventDefault();
    const visitorName = $("#visitor-name").val().trim();
    $("#form-message").text("Thank you, " + visitorName + "! This demo form is working.");
    this.reset();
  });
});
