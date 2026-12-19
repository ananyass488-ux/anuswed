
$(document).ready(function () {

    // Display current year
    $("#year").text(new Date().getFullYear());

    // Mobile navigation
    $(".menu-toggle").on("click", function () {

        $(".nav-links").toggleClass("open");

        const expanded =
            $(this).attr("aria-expanded") === "true";

        $(this).attr(
            "aria-expanded",
            String(!expanded)
        );
    });

    // Close mobile menu
    $(".nav-links a").on("click", function () {

        $(".nav-links").removeClass("open");

        $(".menu-toggle").attr(
            "aria-expanded",
            "false"
        );
    });


    // Contact form email submission
    $("#contact-form").on("submit", function (event) {

        event.preventDefault();

        const form = this;
        const button = $("#send-btn");
        const message = $("#form-message");

        // Show submitting status
        button.prop("disabled", true);
        button.text("Submitting...");

        message.text("Please wait, sending your message...");
        message.css("color", "#2563eb");

        // Send form using AJAX
        $.ajax({

            url: "https://formsubmit.co/ajax/ananyass488@gmail.com",

            method: "POST",

            data: $(form).serialize(),

            dataType: "json",

            success: function (response) {

                if (response.success === "true" ||
                    response.success === true) {

                    message.text(
                        "Thank you, " +
                        $("#visitor-name").val() +
                        "! Your message has been submitted successfully."
                    );

                    message.css("color", "green");

                    form.reset();

                } else {

                    message.text(
                        "Message could not be submitted. Please try again."
                    );

                    message.css("color", "red");
                }
            },

            error: function () {

                message.text(
                    "Unable to send message. Please check your internet connection and try again."
                );

                message.css("color", "red");
            },

            complete: function () {

                button.prop("disabled", false);
                button.text("Send Message");

            }

        });

    });

});
