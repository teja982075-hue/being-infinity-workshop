const buttons = document.querySelectorAll("#card button");

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        buttons.forEach((item) => item.classList.remove("selected"));
        button.classList.add("selected");
    });
});
