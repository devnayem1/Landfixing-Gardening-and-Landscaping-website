(function ($) {
  $(function () {
    var $form = $("#contact_form");
    if (!$form.length) return;

    if (typeof $.fn.validate !== "function" || typeof $.fn.ajaxSubmit !== "function") {
      console.warn("Contact form: jquery.validate or jquery.form is missing.");
      return;
    }

    $form.attr("novalidate", "novalidate");

    $form.validate({
      errorClass: "is-invalid",
      validClass: "is-valid",
      submitHandler: function (form) {
        var $formEl = $(form);
        var $btn = $formEl.find('button[type="submit"]');
        $("#form-result").remove();
        $btn.before(
          '<div id="form-result" class="alert" role="alert" style="display:none;margin-bottom:15px;"></div>'
        );
        var oldHtml = $btn.html();
        $btn.prop("disabled", true).html($btn.data("loading-text") || "Please wait...");

        $formEl.ajaxSubmit({
          url: $formEl.attr("action"),
          type: "POST",
          dataType: "json",
          error: function (xhr) {
            var msg = "Something went wrong. Please try again.";
            if (xhr.responseText) {
              try {
                var parsed = $.parseJSON(xhr.responseText);
                if (parsed && parsed.message) msg = parsed.message;
              } catch (err) {}
            }
            $btn.prop("disabled", false).html(oldHtml);
            $("#form-result")
              .removeClass("alert-success")
              .addClass("alert-danger")
              .html(msg)
              .fadeIn("slow");
          },
          success: function (data) {
            if (data && data.status === "true") {
              $formEl.find(".form-control").val("");
              $("#form-result")
                .removeClass("alert-danger")
                .addClass("alert-success");
            } else {
              $("#form-result")
                .removeClass("alert-success")
                .addClass("alert-danger");
            }
            $btn.prop("disabled", false).html(oldHtml);
            $("#form-result")
              .html((data && data.message) || "Request completed.")
              .fadeIn("slow");
            setTimeout(function () {
              $("#form-result").fadeOut("slow");
            }, 8000);
          },
        });

        return false;
      },
    });
  });
})(jQuery);