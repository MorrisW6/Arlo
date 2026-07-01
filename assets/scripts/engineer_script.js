const theNodes = document.querySelectorAll(".activator");

theNodes.forEach(button => {
    button.addEventListener("click", () => {
        const img = button.querySelector("img");
        img.classList.toggle("disabled")
    })
})