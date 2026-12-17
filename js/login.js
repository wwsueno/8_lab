document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        // Не передаём логин и пароль в URL: это только демонстрация навигации.
        window.location.href = new URL("./portfolio.html", window.location.href).href;
    });
});
