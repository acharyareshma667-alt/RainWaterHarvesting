function toggleMode() {
    document.body.classList.toggle("light-mode");

    const btn = document.querySelector(".toggle-btn");
    if (document.body.classList.contains("light-mode")) {
        btn.textContent = "Switch to Dark Mode";
    } else {
        btn.textContent = "Switch to Light Mode";
    }
}