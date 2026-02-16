// Simple interaction example
document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {
        button.addEventListener("mouseenter", () => {
            button.style.opacity = "0.8";
        });

        button.addEventListener("mouseleave", () => {
            button.style.opacity = "1";
        });
    });
});