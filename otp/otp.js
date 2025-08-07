document.addEventListener("DOMContentLoaded", function () {
  const otpBoxes = document.querySelectorAll(".otp-box");
  const form = document.getElementById("otp-form");
  const otpSuccessModal = new bootstrap.Modal(document.getElementById("otpSuccessModal"));
  const errorText = document.getElementById("otp-error");

  // Move focus automatically
  otpBoxes.forEach((box, idx) => {
    box.addEventListener("input", (e) => {
      if (e.inputType === "insertText" && box.value && idx < otpBoxes.length - 1) {
        otpBoxes[idx + 1].focus();
      }
    });

    box.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !box.value && idx > 0) {
        otpBoxes[idx - 1].focus();
      }
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let otp = "";
    otpBoxes.forEach(box => otp += box.value.trim());
    if (/^\d{6}$/.test(otp)) {
      errorText.style.display = "none";
      otpSuccessModal.show();
    } else {
      errorText.style.display = "block";
    }
  });

  document.getElementById("resend-otp").addEventListener("click", () => {
    alert("OTP has been resent to your registered email.");
    otpBoxes.forEach(box => box.value = "");
    otpBoxes[0].focus();
  });

  otpBoxes[0].focus();
});
