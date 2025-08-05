
    let captchaText = "";

    function generateCaptcha() {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        captchaText = "";
        for (let i = 0; i < 6; i++) {
            captchaText += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        document.getElementById("captcha").innerText = captchaText;
    }

    // Generate captcha on page load
    window.onload = generateCaptcha;

    // Form validation
    document.getElementById("loginForm").addEventListener("submit", function(e) {
        e.preventDefault();
        const userCaptcha = document.getElementById("captchaInput").value;
        if (userCaptcha === captchaText) {
            alert("Login successful!");
        } else {
            alert("Invalid captcha. Please try again.");
            generateCaptcha();
        }
    });


