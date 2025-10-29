document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector('#theme-toggle');
    const icon = button.querySelector("i");

    button.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        if (document.body.classList.contains("dark-mode")) {
            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");
        } else {
            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");
        }
    });
});