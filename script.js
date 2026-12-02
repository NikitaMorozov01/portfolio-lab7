
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contact-form");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = form.elements["name"].value.trim();
        const email = form.elements["email"].value.trim();
        const message = form.elements["message"].value.trim();

        if (!name || !email || !message) {
            alert("Пожалуйста, заполните все поля!");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Введите корректный email!");
            return;
        }

        alert(
            "Спасибо, " + name +
            "! Форма успешно проверена. " +
            "Это демонстрационная отправка."
        );

        form.reset();
    });
});
