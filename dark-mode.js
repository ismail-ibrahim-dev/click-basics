function toggleMode() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    const title = document.getElementById("modeTitle");
    const text = document.getElementById("modeText");
    const btnText = document.getElementById("btnText");
    const btnIcon = document.getElementById("btnIcon");
    if (isDark) {
        title.textContent = "Dark Mode";
        text.textContent = "The page is dark now.";
        btnText.textContent = "Light Mode";
        btnIcon.className = "fa-solid fa-sun";
    } else {
        title.textContent = "Light Mode";
        text.textContent ="The page is light now.";
        btnText.textContent = "Dark Mode";
         btnIcon.className = "fa-solid fa-moon";
    }
}