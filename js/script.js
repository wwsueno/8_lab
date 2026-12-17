// Проверки формы регистрации для статического сайта на GitHub Pages.
// GitHub Pages не принимает POST-запросы и не хранит аккаунты.
// После успешной проверки выполняется переход на страницу портфолио.

document.addEventListener("DOMContentLoaded", () => {
    const form = document.forms["test"];
    if (!form) return;

    const birthInput = document.getElementById("date");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirmPassword");

    const passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*_\-])[A-Za-z\d!@#$%^&*_\-]{4,20}$/;

    function isAdult(value) {
        if (!value) return false;
        const birth = new Date(`${value}T00:00:00`);
        if (Number.isNaN(birth.getTime())) return false;

        const today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        const birthdayNotReached =
            today.getMonth() < birth.getMonth() ||
            (today.getMonth() === birth.getMonth() &&
             today.getDate() < birth.getDate());

        if (birthdayNotReached) age--;
        return age >= 18 && birth <= today;
    }

    function clearPasswordErrors() {
        passwordInput?.classList.remove("password-error");
        confirmPasswordInput?.classList.remove("password-error");
    }

    passwordInput?.addEventListener("input", clearPasswordErrors);
    confirmPasswordInput?.addEventListener("input", clearPasswordErrors);

    form.addEventListener("submit", (event) => {
        // Не отправляем форму на сервер: GitHub Pages — статический хостинг.
        event.preventDefault();

        // Проверяем все обязательные поля формы средствами браузера.
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (!birthInput?.value) {
            alert("Заполните поле с датой рождения.");
            birthInput?.focus();
            return;
        }

        if (!isAdult(birthInput.value)) {
            alert("Отправить заявку можно только по достижении 18 лет.");
            birthInput.focus();
            return;
        }

        const password = passwordInput?.value ?? "";
        const confirmation = confirmPasswordInput?.value ?? "";

        if (!passwordPattern.test(password)) {
            passwordInput?.classList.add("password-error");
            alert(
                "Пароль должен содержать от 4 до 20 символов, " +
                "строчные и прописные латинские буквы, цифру " +
                "и специальный символ из списка: ! @ # $ % ^ & * _ -"
            );
            passwordInput?.focus();
            return;
        }

        if (password !== confirmation) {
            passwordInput?.classList.add("password-error");
            confirmPasswordInput?.classList.add("password-error");
            alert("Пароли не совпадают. Пожалуйста, проверьте ввод.");
            confirmPasswordInput?.focus();
            return;
        }

        // Данные формы не добавляются в URL и не сохраняются на GitHub Pages.
        window.location.href = new URL("./portfolio.html", window.location.href).href;
    });
});
