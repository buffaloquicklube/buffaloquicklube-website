// Keep native FormSubmit POST and its spam protection. Only the provider's
// successful redirect can display our confirmation page.
(function () {
  "use strict";
  document.querySelectorAll('.application-form[action^="https://formsubmit.co/"]').forEach(function (form) {
    var button = form.querySelector('button[type="submit"]');
    var status = form.querySelector("[data-submit-status]");
    if (!button || !status) return;
    var originalLabel = button.textContent;
    var submitting = false;
    var preferredDate = form.querySelector("#preferred_date");
    var dateError = form.querySelector("#preferred-date-error");

    function resetSending() {
      submitting = false;
      button.disabled = false;
      button.textContent = originalLabel;
      status.hidden = true;
      status.textContent = "";
    }

    // Returning with Back (including the browser back-forward cache) must
    // never leave an applicant stuck with a disabled send button.
    window.addEventListener("pageshow", resetSending);

    function clearDateError() {
      if (preferredDate && preferredDate.value && dateError) {
        preferredDate.removeAttribute("aria-invalid");
        dateError.hidden = true;
      }
    }
    form.addEventListener("click", clearDateError);
    form.addEventListener("change", clearDateError);

    form.addEventListener("submit", function (event) {
      if (submitting) {
        event.preventDefault();
        return;
      }
      // Read-only inputs are exempt from HTML required-field validation.
      if (preferredDate && !preferredDate.value.trim()) {
        event.preventDefault();
        if (dateError) dateError.hidden = false;
        preferredDate.setAttribute("aria-invalid", "true");
        preferredDate.focus();
        return;
      }
      submitting = true;
      button.disabled = true;
      button.textContent = "Sending…";
      status.textContent = "Please wait for confirmation. Do not send again.";
      status.hidden = false;
      // Do not show success until the provider redirects to thanks.html.
      // A genuine provider outage still needs the provider to recover.
    });
  });
}());

