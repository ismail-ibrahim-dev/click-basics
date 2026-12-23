function togglePassword() {
    const input = document.getElementById("password");
    const btnText = document.getElementById("btnText");
    const btnIcon = document.getElementById("btnIcon");

    if (input.type === "password") {
        input.type = "text";
        btnText.textContent = "Hide";
        btnIcon.className = "fa-solid fa-eye-slash";
    } else {
        input.type = "password";
        btnText.textContent = "Show";
        btnIcon.className = "fa-solid fa-eye";
    }
}